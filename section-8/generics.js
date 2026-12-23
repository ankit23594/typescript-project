"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/* example of a built-in generic type */
let names = [];
let storeObj = {};
storeObj.name = 'Max';
storeObj.age = 36;
const store = {};
store.name = 'Alex';
store.age = 29;
const storeVar = {};
storeVar.name = 'Ben';
storeVar.isAdmin = false;
/* Generics for creating different functions from same defined type */
function merge(a, b) {
    return [a, b];
}
let ids = merge(1, 2);
// Now lets see multiple types for arguments apart from the same T type
function mergeNew(a, b) {
    return [a, b];
}
let idsNew = mergeNew(1, 'Max');
// we can also explicitly do like this above: let idsNew = mergeNew<number, string>(1, 'Max);
/* Using extends for type T */
function mergeObj(a, b) {
    return { ...a, ...b };
}
;
let idsMerge = mergeObj({ usr: 'Min' }, { age: 35 });
/* Generic classes, interfaces create */
class User {
    id;
    constructor(id) {
        this.id = id;
    }
}
const usr1 = new User(1);
const usr2 = new User('Alex');
const usr3 = new User(false);
// Now each object has a different type for id
console.log(usr1.id);
console.log(usr2.id);
console.log(usr3.id);
;
const obj = { name: '' };
class Admin {
    name = 1;
}
//# sourceMappingURL=generics.js.map