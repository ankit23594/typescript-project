/* example of a built-in generic type */
let names: Array<string> = [];

/* type defining for flexible key names for an object */
type DataStoreObj = {
    [key: string]: string | number
};

let storeObj: DataStoreObj = {};
storeObj.name = 'Max';
storeObj.age = 36;
// storeObj.isAdmin = false;  // Note: this will throw error as bool isn't allowed


/* Generics for creating different objects from same defined type */
type DataStore<T> = {
    [key: string]: T
};

const store: DataStore<string | number> = {};

store.name = 'Alex';
store.age = 29;

const storeVar: DataStore<string | boolean> = {};

storeVar.name = 'Ben';
storeVar.isAdmin = false;

/* Generics for creating different functions from same defined type */
function merge<T>(a: T, b: T) {
    return [a, b];
}

let ids = merge(1, 2);

// Now lets see multiple types for arguments apart from the same T type
function mergeNew<T, U>(a: T, b: U) {
    return [a, b];
}

let idsNew = mergeNew(1, 'Max');
// we can also explicitly do like this above: let idsNew = mergeNew<number, string>(1, 'Max);

/* Using extends for type T */
function mergeObj<T extends object, U extends object>(a: T, b: U) {
    return { ...a, ...b };
};

let idsMerge = mergeObj({usr: 'Min'}, { age: 35 });

/* Generic classes, interfaces create */
class User<T> {
    constructor(public id: T) {}
}

const usr1 = new User(1);
const usr2 = new User('Alex');
const usr3 = new User(false);

// Now each object has a different type for id
console.log(usr1.id);
console.log(usr2.id);
console.log(usr3.id);

interface Role<T> {
    name: T;
};

const obj: Role<string> = {name: ''};

class Admin implements Role<number> {
    name = 1;
}
