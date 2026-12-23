type GetElementType<T> = T extends any[] ? T[number] : T;       // ternary in TS to extract element type from array or return type itself if not an array

let text = 1;
let name = 'Alex';
let strArr = ['a', 'b', 'c'];
type stringArray = string[];

type Example1 = GetElementType<typeof text>;
type Example2 = GetElementType<typeof name>;
type Example3 = GetElementType<typeof strArr>;
type Example4 = GetElementType<stringArray>;


/* Another example */

type FullNamePerson = { firstName: string, lastName: string };
type FullNameOrNothing<T> = T extends FullNamePerson ? string : never;

function getFullName<T extends object>(person: T): FullNameOrNothing<T> {
    if ('firstName' in person && 'lastName' in person && person.firstName && person.lastName) {
        return `${person.firstName} ${person.lastName}` as FullNameOrNothing<T>;
    }

    throw new Error('No first name and/or last name found!');
}

console.log(getFullName({}));
console.log(getFullName({ firstName: 'Alex' }));
console.log(getFullName({ firstName: 'Alex', lastName: 'Dupe' }));      // only this will return a string

// Here above, the getFullName can either return a string or not return anything due to error.
// Thus created the consditional type FullNameOrNothing<T> to match the exact return type behaviour of getFullName.
