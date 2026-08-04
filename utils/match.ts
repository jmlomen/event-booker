export function match<T extends string, R>(
    value: T,
    cases: Record<string, R>,
    defaultValue?: R
): R {
    if (value in cases) return cases[value];
    if (defaultValue !== undefined) return defaultValue;
    throw new Error(`No match for value: ${value}`);
}