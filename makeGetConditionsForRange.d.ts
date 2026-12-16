import type { Condition, ModuleSystem } from './types';

declare function makeGetConditionsForRange<C extends string>(
	getCategoriesForRange: (range: string) => C[],
	getConditionsForCategory: (
		category: C,
		moduleSystem?: ModuleSystem,
	) => Condition[] | null,
): (range: string, moduleSystem?: ModuleSystem) => Condition[] | null;

export = makeGetConditionsForRange;
