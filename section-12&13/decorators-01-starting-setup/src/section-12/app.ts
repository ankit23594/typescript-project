function Logger(constructor: Function) {                // Decorators are executed when your class is defined and not when it is instantiated.
    console.log('Logging...');
    console.log(constructor);
}

@Logger
class Person {
    name = 'Alex';

    constructor() {
        console.log('Creating person object...');
    }
}

const pers = new Person();

console.log(pers);

/* We can also create a decorator factory that returns a decorator which JS will attach to the class.
This helps us to pass values as arguments to the factory fn which can be further used inside decorator. */

function Logger1(logString: string) {
    return function(constructor: Function) {
        console.log(logString);
        console.log(constructor);
    }
}

@Logger1('LOGGING - Person')
class Person1 {
    name = 'Max';

    constructor() {
        console.log('Creating person object...');
    }
}

const pers1 = new Person1();

console.log(pers1);


/* Adding Multiple Decorators */

function Logger2(logString: string) {
    console.log('Logger2 is called....');
    return function(constructor: Function) {
        console.log('Decorator of Logger2 attached....');
        console.log(logString);
        console.log(constructor);
    }
}

function WithTemplate(template: string, hookId: string) {  
    console.log('WithTemplate is called....'); 
    return function(constructor: any) {                     // a decorator to embbed any DOM element passed as arguments.
        console.log('Decorator of WithTemplate attached....');
        const p = new constructor();
        let hookEl = document.getElementById(hookId);
        if (hookEl) {
            hookEl.innerHTML = template;
            hookEl.querySelector('h1')!.textContent = p.name;
        }
    }
}

@Logger2('LOGGING - Person')
@WithTemplate('<h1>My Person object</h1>', 'app')
class Person2 {
    name = 'Max';

    constructor() {
        console.log('Creating person object...');
    }
}

const pers2 = new Person2();

console.log(pers2);

// NOTE: decorators are always attached in bottom -to-> top order. Thus decorator returned by WithTemplate factory fn gets attached first to
// the class and then the decorator from Logger2. BUT remember that the Logger2 will be called first and then the WithTemplate factory Fn, since
// JS runs code top to bottom and Logger2, WithTemplate are mere function calls to javascript. And thus the below output we get in this order.
/*
Output:-
Logger2 is called....
WithTemplate is called....
Decorator of WithTemplate attached....
Decorator of Logger2 attached....
*/


/* Adding Field Decorators */

// Decorator added to property title.
function Log(target: any, propertyName: string | Symbol) {
    console.log('Property Decorator!');
    console.log(target, propertyName);
}

// Decorator added to accessor method of price.
function Log2(target: any, propertyName: string | Symbol, descriptor: PropertyDescriptor) {
    console.log('Accessor decorator!');
    console.log(target);
    console.log(propertyName);
    console.log(descriptor);
}

// Decorator added to a class method.
function Log3(target: any, propertyName: string | Symbol, descriptor: PropertyDescriptor) {
    console.log('Method decorator!');
    console.log(target);
    console.log(propertyName);
    console.log(descriptor);
}

// Decorator added to an argument of class method.
function Log4(target: any, methodName: string | Symbol, position: number) {
    console.log('Parameter decorator!');
    console.log(target);
    console.log(methodName);
    console.log(position);
}


// Note: Why argument target has type "any" in all the above? Ans:- target argument above is the Prototype of the "Object",
// but if it is static method then target is the constructor function of the class. Thus we kept type as any.

class Product {
    @Log
    title: string;
    private _price: number;

    @Log2
    set price(val: number) {
        if (val > 0) {
            this._price = val;
        } else {
            throw new Error('Invalid Price - should be positive!');
        }
    }

    constructor(t: string, p: number) {
        this.title = t;
        this._price = p;
    }

    @Log3
    getPriceWithTax(@Log4 tax: number) {
        return this._price * (1 + tax);
    }
};

// Q. When does all these above 4 decorators execute? Ans:- Since we never instantiate any product,
// it executes when your class definition is registered by JS. So, no matter how many objects you create from this
// class, but the decorators execute only once during the class creation by JS.


/* Return value of different types of decorator (NOTE:- not the return of factory Fn) */

// NOTE:- We cannot have return value for parameter decorators & field decorators, since their return value is
// ignored by JS. So we can have return values only for class, method and prop-accessor(get/set) decorators only.


// Class decorator return value can replace the entire class to which it is attached to.
function WithTemplate1(template: string, hookId: string) {  
    return function<T extends {new(...args: any[]): { name: string }}>(originalConstructor: T) {                     // a decorator to embbed any DOM element passed as arguments.
        return class extends originalConstructor {
            constructor(..._: any[]) {
                super();

                let hookEl = document.getElementById(hookId);
                if (hookEl) {
                    hookEl.innerHTML = template;
                    hookEl.querySelector('h1')!.textContent = this.name;
                }
            }
        }
    }
}

@WithTemplate1('<h1>My Person object</h1>', 'app')
class Person3 {
    name = 'Max';

    constructor() {
        console.log('Creating person object...');
    }
}

const pers3 = new Person3();

console.log(pers3);

// NOTE:- by doing this class replacement through decorator, we have now made our logic of inserting
// the DOM element(template) to run whenever the class is instantiated every time and not when the class is 
// defined. Now our logic doesn't run only once when the class was defined before its instantiation but it runs whenever
// the class is instantiated and also every time when instantiated.


// Using return value of Method and accessor decorators, you can return brand new propertyDescriptor from them.

function Autobind(_: any, _2: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    const adjustedDescriptor: PropertyDescriptor = {
        configurable:true,
        enumerable: false,
        get() {
            return originalMethod.bind(this);
        }
    }

    return adjustedDescriptor;
}

class Printer {
    message = 'This works!'

    @Autobind
    showMessage() {
        console.log(this.message);
    }   
}

const p = new Printer();

const button = document.querySelector('button')!;
button.addEventListener('click', p.showMessage);    // this returned "undefined" on button click before the Autobind decorator attached.[fn() "this" issue]. Fix was -> p.showMessage.bind(p)
// p.showMessage()                                 // JS concept:- this prints "This works!" in console but above line does not because this method is copied by reference and passed as callback to addEventListener. 



/* Validation using Decorators */

interface ValidatorConfig {
    [property: string]: {
        [validatableProp: string]: string[]     // ['required', 'positive']
    }
}

const registeredValidators: ValidatorConfig = {};

function Required(target: any, propName: string) {
    const constructorName = target.constructor.name;

    registeredValidators[constructorName] = {
        ...registeredValidators[constructorName],
        [propName]: [...(registeredValidators[constructorName]?.[propName] ?? []), 'required']
    };
}

function PositiveNumber(target: any, propName: string) {
    const constructorName = target.constructor.name;

    registeredValidators[constructorName] = {
        ...registeredValidators[constructorName],
        [propName]: [...(registeredValidators[constructorName]?.[propName] ?? []), 'positive']
    };
}

function validate(obj: any) {
    const objValidatorConfig = registeredValidators[obj.constructor.name];
    if (!objValidatorConfig) {
        return true;
    }

    let isValid = true;

    for (const prop in objValidatorConfig) {
        for (const validator of objValidatorConfig[prop]) {
            switch(validator) {
                case 'required':
                    isValid = isValid && !!obj[prop];
                    break;
                case 'positive':
                    isValid = isValid && obj[prop] > 0;
                    break;
            }
        }
    }

    return isValid;
}

class Course {
    @Required
    title: string;
    @PositiveNumber
    price: number;

    constructor(t: string, p: number) {
        this.title = t;
        this.price = p;
    }
}

const courseForm = document.querySelector('form')!;
courseForm.addEventListener('submit', event => {
    event.preventDefault();
    const titleEl = document.getElementById('title') as HTMLInputElement;
    const priceEl = document.getElementById('price') as HTMLInputElement;

    const title = titleEl.value;
    const price = +priceEl.value;

    const createdCourse = new Course(title, price);
    if (!validate(createdCourse)) {
        alert('Invalid input, please try again!');
        return;
    }
    console.log(createdCourse);                         // Before attaching the decorators, this allowed empty inputs of title,price also to be saved as course-> INVALID entry.
});
