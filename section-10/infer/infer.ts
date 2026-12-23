function add(a: number, b: number) {
    return a + b;
}

type AddFn = typeof add;
type ReturnValueType<T> = T extends (...args: any[]) => infer RV ? RV : never;

type AddFnReturnValueType = ReturnValueType<AddFn>;

// We can also use a Utility type provided by TS in place of ReturnValueType<AddFn>; it uses
// the same infer implementation under the hood.

type AddFnReturnValueType1 = ReturnType<AddFn>          // Replaced our own built ReturnValueType<AddFn>
