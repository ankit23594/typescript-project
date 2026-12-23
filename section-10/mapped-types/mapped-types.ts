type Operations = {
    add: (a: number, b: number) => number;
    subtract: (a: number, b: number) => number;
}

let mathOperations: Operations = {
    add(a: number, b: number) {
        return a + b;
    },
    subtract(a: number, b: number) {
        return a - b;
    }
}

// Above is to define an object that has functions in values of its keys.
// But if want results(i.e. number) only then below. Results type

type Results = {
    add: number;            // to store value returned from add operation
    subtract: number;
}

let mathResults: Results = {
    add: mathOperations.add(1, 3),
    subtract: mathOperations.subtract(4, 5)
};

// If we have a condition that always the structure of results object will exactly
// be same as operations object then we can use mapped index here.

type Results1<T> = {
    [K in keyof T]: number;             // mapped type
};

let mathResults1: Results1<Operations> = {
    add: mathOperations.add(1, 3),
    subtract: mathOperations.subtract(4, 5)
};

// Mapped types can also be used to
// 1. make properties optional and 2. make properties non-optional as well
// in derived type properties(or keys) irrespective of its base type.

type Results2<T> = {
    [K in keyof T]?: number         // 1. make properties optional
};

// Now for 2. make properties non-optional, suppose we had props in Operations type as optional
type Operations1 = {
    add?: (a: number, b: number) => number;         // add prop is optional here.
    subtract: (a: number, b: number) => number;
}

type Results3<T> = {
    [K in keyof T]-?: number         // 2. make properties non-optional. In results add prop must be present now.
};

// Similar way we can use mapped types to make props 
// 1. readonly and 2. to remove readonly from a props as well
// in derived type properties(or keys) irrespective of its base type.

type Results4<T> = {
    readonly [K in keyof T]: number         // 1. make readonly
};

// Now for 2. to remove readonly from a props, suppose we had props in Operations type as optional
type Operations2 = {
    readonly add: (a: number, b: number) => number;         // add prop is readonly here.
    subtract: (a: number, b: number) => number;
}

type Results5<T> = {
    -readonly [K in keyof T]-?: number         // 2. removed readonly from add prop in results.
};
