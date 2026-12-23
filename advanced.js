"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    _firstName = '';
    _lastName = '';
    set firstName(name) {
        if (name.trim() == '') {
            throw new Error('Invalid name.');
        }
        this._firstName = name;
    }
    set lastName(name) {
        if (name.trim() == '') {
            throw new Error('Invalid name.');
        }
        this._lastName = name;
    }
    get fullName() {
        return this._firstName + ' ' + this._lastName;
    }
    static eid = 'USER';
    static greet() {
        console.log('Hello!');
    }
}
const user = new User();
user.firstName = 'Max';
user.lastName = 'Dune';
console.log(user.fullName);
class Employee extends User {
    jobTitle;
    constructor(jobTitle) {
        super();
        this.jobTitle = jobTitle;
    }
}
;
//# sourceMappingURL=advanced.js.map