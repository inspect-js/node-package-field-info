'use strict';

var test = require('tape');

var makeGetConditionsForRange = require('../makeGetConditionsForRange');
var makeGetCategoriesForRange = require('../makeGetCategoriesForRange');
var makeGetConditionsForCategory = require('../makeGetConditionsForCategory');
var makeIsCategory = require('../makeIsCategory');

var fixtures = require('./fixtures');

test('makeGetConditionsForRange', function (t) {
	var getCategoriesForRange = makeGetCategoriesForRange(fixtures.ranges);
	var isCategory = makeIsCategory(fixtures.ranges);
	var getConditionsForCategory = makeGetConditionsForCategory(isCategory, fixtures.conditionTables);
	var getConditionsForRange = makeGetConditionsForRange(getCategoriesForRange, getConditionsForCategory);

	t.equal(typeof getConditionsForRange, 'function', 'returns a function');

	t['throws'](
		function () { getConditionsForRange('not a version'); },
		TypeError,
		'an invalid range throws'
	);

	t['throws'](
		function () { getConditionsForRange('>= 3 < 2'); },
		RangeError,
		'a range matching no category throws'
	);

	t['throws'](
		// @ts-expect-error
		function () { getConditionsForRange('4.x', 'nonsense'); },
		TypeError,
		'an invalid moduleSystem throws'
	);

	t.deepEqual(
		getConditionsForRange('4.x'),
		getConditionsForCategory('d'),
		'a range within one category yields its conditions'
	);
	t.deepEqual(
		getConditionsForRange('4.x', 'import'),
		getConditionsForCategory('d', 'import'),
		'a range within one category yields its conditions, in import mode'
	);

	t.equal(getConditionsForRange('1.x'), null, 'a range within a null category yields null');
	t.equal(
		getConditionsForRange('>= 1'),
		null,
		'a range including a null category yields null, even when other categories have conditions'
	);
	t.equal(getConditionsForRange('>= 1', 'require'), null, 'a range including a null category yields null, in require mode');

	t.deepEqual(
		getConditionsForRange('>= 2'),
		['default'],
		'a range including a default-only category yields only `default`'
	);

	t.deepEqual(
		getConditionsForRange('>= 3'),
		['import', 'node', 'require', 'default'],
		'yields only the conditions present in every category, in order'
	);
	t.deepEqual(
		getConditionsForRange('>= 3', 'require'),
		['node', 'require', 'default'],
		'yields only the conditions present in every category, in require mode'
	);
	t.deepEqual(
		getConditionsForRange('>= 3', 'import'),
		['import', 'node', 'default'],
		'yields only the conditions present in every category, in import mode'
	);

	t.deepEqual(
		getConditionsForRange('>= 4'),
		['import', 'node-addons', 'node', 'require', 'default'],
		'`module-sync` is omitted when only some categories support it'
	);

	t.notEqual(
		getConditionsForRange('5.x'),
		getConditionsForRange('5.x'),
		'yields a fresh array each time'
	);
	t.notEqual(
		getConditionsForRange('4.x'),
		getConditionsForCategory('d'),
		'a range within one category does not yield the category\'s own conditions array'
	);

	t.end();
});
