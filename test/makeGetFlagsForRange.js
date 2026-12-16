'use strict';

var test = require('tape');

var makeGetFlagsForRange = require('../makeGetFlagsForRange');
var makeGetCategoriesForRange = require('../makeGetCategoriesForRange');
var makeGetCategoryFlags = require('../makeGetCategoryFlags');
var makeIsCategory = require('../makeIsCategory');

var fixtures = require('./fixtures');

test('makeGetFlagsForRange', function (t) {
	var getCategoriesForRange = makeGetCategoriesForRange(fixtures.ranges);
	var isCategory = makeIsCategory(fixtures.ranges);
	var getCategoryFlags = makeGetCategoryFlags(isCategory, fixtures.flagTables);
	var getFlagsForRange = makeGetFlagsForRange(getCategoriesForRange, getCategoryFlags, fixtures.polarities);

	t.equal(typeof getFlagsForRange, 'function', 'returns a function');

	t['throws'](
		function () { getFlagsForRange('not a version'); },
		TypeError,
		'an invalid range throws'
	);

	t['throws'](
		function () { getFlagsForRange('>= 3 < 2'); },
		RangeError,
		'a range matching no category throws'
	);

	t.deepEqual(getFlagsForRange('1.x'), { foo: false, bar: false }, 'a range within one category yields its flags: `a`');
	t.deepEqual(getFlagsForRange('2.x'), { foo: true, bar: false }, 'a range within one category yields its flags: `b`');
	t.deepEqual(getFlagsForRange('5.1'), { foo: true, bar: true }, 'a range within one category yields its flags: `e`');

	t.deepEqual(
		getFlagsForRange('2 - 3'),
		{ foo: true, bar: false },
		'categories that agree on every flag yield those flags'
	);

	t.deepEqual(
		getFlagsForRange('>= 1'),
		{ foo: false, bar: true },
		'a feature flag is true only if every category has it; a restriction flag is true if any category has it'
	);

	t.deepEqual(
		getFlagsForRange('3 - 4'),
		{ foo: true, bar: true },
		'a restriction flag in only the newer category applies to the whole range'
	);

	t.deepEqual(
		getFlagsForRange('1 - 2'),
		{ foo: false, bar: false },
		'a feature flag in only the newer category does not apply to the whole range'
	);

	t.test('reversed polarities', function (st) {
		var getReversed = makeGetFlagsForRange(getCategoriesForRange, getCategoryFlags, {
			foo: 'restriction',
			bar: 'feature'
		});

		st.deepEqual(getReversed('>= 1'), { foo: true, bar: false }, 'polarity determines how each flag combines');
		st.deepEqual(getReversed('3 - 4'), { foo: true, bar: false }, 'a feature flag missing from one category is false');
		st.deepEqual(getReversed('1 - 2'), { foo: true, bar: false }, 'a restriction flag present in one category is true');

		st.end();
	});

	t.test('invalid polarities', function (st) {
		var getMissing = makeGetFlagsForRange(
			getCategoriesForRange,
			getCategoryFlags,
			{ foo: 'feature' }
		);
		st['throws'](
			function () { getMissing('2.x'); },
			TypeError,
			'a flag with no polarity throws'
		);

		var getInvalid = makeGetFlagsForRange(
			getCategoriesForRange,
			getCategoryFlags,
			// @ts-expect-error
			{ foo: 'feature', bar: 'nonsense' }
		);
		st['throws'](
			function () { getInvalid('2.x'); },
			TypeError,
			'a flag with an invalid polarity throws'
		);

		st.end();
	});

	t.end();
});
