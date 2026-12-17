'use strict';

/** @type {typeof import('./intersect')} */
module.exports = function intersect(a, b) {
	/** @type {(typeof a)[number][]} */
	var result = [];
	for (var i = 0; i < a.length; i += 1) {
		var found = false;
		for (var j = 0; !found && j < b.length; j += 1) {
			found = a[i] === b[j];
		}
		if (found) {
			result[result.length] = a[i];
		}
	}
	return result;
};
