"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let text = 1;
let name = 'Alex';
let strArr = ['a', 'b', 'c'];
function getFullName(person) {
    if ('firstName' in person && 'lastName' in person && person.firstName && person.lastName) {
        return `${person.firstName} ${person.lastName}`;
    }
    throw new Error('No first name and/or last name found!');
}
console.log(getFullName({}));
console.log(getFullName({ firstName: 'Alex' }));
console.log(getFullName({ firstName: 'Alex', lastName: 'Dupe' })); // only this will return a string
// Here above, the getFullName can either return a string or not return anything due to error.
// Thus created the consditional type FullNameOrNothing<T> to match the exact return type behaviour of getFullName.
//# sourceMappingURL=conditional.js.map