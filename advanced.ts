class User {
    private _firstName: string = '';
    private _lastName: string = '';

    set firstName(name: string) {
        if (name.trim() == '') {
            throw new Error('Invalid name.');
        }
        this._firstName = name;
    }

    set lastName(name: string) {
        if (name.trim() == '') {
            throw new Error('Invalid name.');
        }
        this._lastName = name;
    }

    get fullName() {
        return this._firstName + ' ' + this._lastName;
    }

    static eid: string = 'USER';

    static greet() {
        console.log('Hello!');
    }
}

const user = new User();
user.firstName = 'Max';
user.lastName = 'Dune';
console.log(user.fullName);

class Employee extends User {
    constructor(public jobTitle: string) {
        super();
    }
};