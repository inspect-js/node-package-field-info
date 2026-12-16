'use strict';

var test = require('tape');

var makeGetCategoryInfo = require('../makeGetCategoryInfo');
var makeGetConditionsForCategory = require('../makeGetConditionsForCategory');
var makeGetCategoryFlags = require('../makeGetCategoryFlags');
var makeIsCategory = require('../makeIsCategory');
var makeGetCategoriesForRange = require('../makeGetCategoriesForRange');
var makeGetConditionsForRange = require('../makeGetConditionsForRange');
var makeGetFlagsForRange = require('../makeGetFlagsForRange');

var fixtures = require('./fixtures');

test('makeGetCategoryInfo', function (t) {
	var isCategory = makeIsCategory(fixtures.ranges);
	var getConditionsForCategory = makeGetConditionsForCategory(isCategory, fixtures.conditionTables);
	var getCategoryFlags = makeGetCategoryFlags(isCategory, fixtures.flagTables);
	var getCategoryInfo = makeGetCategoryInfo(getConditionsForCategory, getCategoryFlags);

	t.equal(typeof getCategoryInfo, 'function', 'returns a function');

	t.deepEqual(
		getCategoryInfo('d'),
		{
			conditions: ['node-addons', 'node', 'require', 'default'],
			flags: { foo: true, bar: true }
		},
		'combines conditions (require mode by default) and flags'
	);

	t.deepEqual(
		getCategoryInfo('d', 'import'),
		{
			conditions: ['import', 'node-addons', 'node', 'default'],
			flags: { foo: true, bar: true }
		},
		'passes the moduleSystem through to the conditions'
	);

	t.deepEqual(
		getCategoryInfo('a'),
		{ conditions: null, flags: { foo: false, bar: false } },
		'a null-conditions category yields null conditions'
	);

	t.end();
});

test('makeGetCategoryInfo, with range accessors', function (t) {
	var getCategoriesForRange = makeGetCategoriesForRange(fixtures.ranges);
	var isCategory = makeIsCategory(fixtures.ranges);
	var getConditionsForRange = makeGetConditionsForRange(
		getCategoriesForRange,
		makeGetConditionsForCategory(isCategory, fixtures.conditionTables)
	);
	var getFlagsForRange = makeGetFlagsForRange(
		getCategoriesForRange,
		makeGetCategoryFlags(isCategory, fixtures.flagTables),
		fixtures.polarities
	);
	var getInfoForRange = makeGetCategoryInfo(getConditionsForRange, getFlagsForRange);

	t.deepEqual(
		getInfoForRange('>= 4'),
		{
			conditions: ['node-addons', 'node', 'require', 'default'],
			flags: { foo: true, bar: true }
		},
		'combines range conditions (require mode by default) and range flags'
	);

	t.deepEqual(
		getInfoForRange('>= 3', 'import'),
		{
			conditions: ['import', 'node', 'default'],
			flags: { foo: true, bar: true }
		},
		'passes the moduleSystem through to the range conditions'
	);

	t.end();
});
