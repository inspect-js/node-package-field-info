import type { FlagPolarity } from './types';

declare function makeGetFlagsForRange<
	C extends string,
	F extends { [flag in keyof F]: boolean },
>(
	getCategoriesForRange: (range: string) => C[],
	getCategoryFlags: (category: C) => F,
	polarities: { [flag in keyof F]: FlagPolarity },
): (range: string) => F;

export = makeGetFlagsForRange;
