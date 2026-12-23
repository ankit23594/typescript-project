"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    name;
    age;
    hobbies = [];
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    greet() {
        console.log('My age: ' + this.age);
    }
}
const max = new User('Max', 36);
const fred = new User('Fred', 30);
console.log(max, fred);
//# sourceMappingURL=basics.js.map