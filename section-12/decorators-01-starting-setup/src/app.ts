function Logger8(constructor: Function) {                // Decorators are executed when your class is defined and not when it is instantiated.
    console.log('Logging...');
    console.log(constructor);
}

@Logger8
class Person8 {
    name = 'Alex';

    constructor() {
        console.log('Creating person object...');
    }
}

const pers8 = new Person8();

console.log(pers8);

// New Code.

