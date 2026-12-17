'use strict';

var $RangeError = require('es-errors/range');
var $TypeError = require('es-errors/type');
var entries = require('object.entries');

/** @type {typeof import('./makeGetFlagsForRange')} */
module.exports = function makeGetFlagsForRange(
	getCategoriesForRange,
	getCategoryFlags,
	polarities
) {
	return function getFlagsForRange(range) {
		var categories = getCategoriesForRange(range);
		if (categories.length === 0) {
			throw new $RangeError('no categories found for range ' + range);
		}

		/** @type {ReturnType<typeof getCategoryFlags>[]} */
		var allFlags = [];
		for (var i = 0; i < categories.length; i += 1) {
			allFlags[allFlags.length] = getCategoryFlags(categories[i]);
		}

		var flagEntries = entries(allFlags[0]);

		var result = /** @type {typeof allFlags[number]} */ ({});
		for (var j = 0; j < flagEntries.length; j += 1) {
			var flag = flagEntries[j][0];
			var polarity = polarities[flag];
			if (polarity !== 'feature' && polarity !== 'restriction') {
				throw new $TypeError('flag `' + flag + '` must have a polarity of `\'feature\'` or `\'restriction\'`; got ' + polarity);
			}

			// a feature is only guaranteed if every category has it; a restriction applies if any category has it
			var isFeature = polarity === 'feature';
			var value = isFeature;
			for (var k = 0; k < allFlags.length; k += 1) {
				var categoryValue = !!allFlags[k][flag];
				value = isFeature ? value && categoryValue : value || categoryValue;
			}
			result[flag] = /** @type {typeof result[typeof flag]} */ (value);
		}
		return result;
	};
};
