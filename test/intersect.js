'use strict';

var test = require('tape');

var intersect = require('../helpers/intersect');

test('intersect', function (t) {
	t.deepEqual(intersect([], []), [], 'two empty arrays yield an empty array');
	t.deepEqual(intersect(['a', 'b'], []), [], 'an empty second array yields an empty array');
	t.deepEqual(intersect([], ['a', 'b']), [], 'an empty first array yields an empty array');

	t.deepEqual(intersect(['a', 'b', 'c'], ['c', 'a']), ['a', 'c'], 'yields the shared items, in the first array\'s order');
	t.deepEqual(intersect(['a', 'b'], ['c', 'd']), [], 'disjoint arrays yield an empty array');
	t.deepEqual(intersect(['a', 'b', 'a'], ['a']), ['a', 'a'], 'keeps duplicates from the first array');
	t.deepEqual(intersect(['a'], ['a', 'a']), ['a'], 'does not duplicate items repeated in the second array');

	t.deepEqual(intersect([NaN, 0, -0], [NaN, 0]), [0, -0], 'compares with strict equality');

	var a = ['a', 'b'];
	var result = intersect(a, a);
	t.notEqual(result, a, 'yields a new array, even when intersecting an array with itself');
	t.deepEqual(result, a, 'intersecting an array with itself yields an equal array');

	t.test('does not rely on Array.prototype methods', function (st) {
		var originalIndexOf = Array.prototype.indexOf;
		var originalPush = Array.prototype.push;
		var originalSlice = Array.prototype.slice;
		var thrower = function () { throw new EvalError('should not be called'); };

		var output;
		try {
			Array.prototype.indexOf = thrower; // eslint-disable-line no-extend-native
			Array.prototype.push = thrower; // eslint-disable-line no-extend-native
			Array.prototype.slice = thrower; // eslint-disable-line no-extend-native
			output = intersect(['a', 'b', 'c'], ['b', 'c']);
		} finally {
			Array.prototype.indexOf = originalIndexOf; // eslint-disable-line no-extend-native
			Array.prototype.push = originalPush; // eslint-disable-line no-extend-native
			Array.prototype.slice = originalSlice; // eslint-disable-line no-extend-native
		}

		st.deepEqual(output, ['b', 'c'], 'works with `indexOf`, `push`, and `slice` replaced by throwing functions');
		st.end();
	});

	t.end();
});
