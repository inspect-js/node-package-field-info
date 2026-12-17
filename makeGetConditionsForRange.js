'use strict';

var $RangeError = require('es-errors/range');

var intersect = require('./helpers/intersect');

/** @import { Condition } from './types' */

/** @type {typeof import('./makeGetConditionsForRange')} */
module.exports = function makeGetConditionsForRange(
	getCategoriesForRange,
	getConditionsForCategory
) {
	return function getConditionsForRange(range, moduleSystem) {
		var categories = getCategoriesForRange(range);
		if (categories.length === 0) {
			throw new $RangeError('no categories found for range ' + range);
		}

		/** @type {Condition[] | null} */
		var result = null;
		for (var i = 0; i < categories.length; i += 1) {
			var conditions = arguments.length > 1
				? getConditionsForCategory(categories[i], moduleSystem)
				: getConditionsForCategory(categories[i]);
			if (conditions === null) {
				// some version in the range does not support the field at all, so no conditions are guaranteed
				return null;
			}
			result = result === null ? conditions : intersect(result, conditions);
		}
		return result;
	};
};
