// Here we will learn about Class, Method, Field decorators AND Decorator factory.
// ==================================================================

/* An example decorator to extend a class and change its properties  */

// Class decorator
function logger<T extends new (...args: any[]) => any>(target: T, ctx: ClassDecoratorContext) {
    console.log('Logger decorator');
    
    return class extends target {
        constructor(...args: any[]) {
            super(...args);
            console.log('class constructor');
            console.log(this);
        }
    };
}

// Method decorator
function autobind(target: (...args: any[]) => any, ctx: ClassMethodDecoratorContext) {
    console.log('Autobind decorator');
    console.log(target, ctx);
}

@logger
class Person {
    name = 'Max';

    @autobind
    greet() {
        console.log('Hi this is ' + this.name);
    }
};

const user = new Person();
console.log(user);

/* Demo for using method decorators to solve a common problem(of bind) in JS */

class Person1 {
    name = 'Max';

    greet() {
        console.log('Hi this is ' + this.name);
    }
};

const user1 = new Person();
const greet = user1.greet;      // copied reference of function prop to a different fn
// greet()                      // this throws error since this is undefined when called

// To solve this issue in JS, we use bind in constructor

class Person2 {
    name = 'Max';

    constructor() {
        this.greet = this.greet.bind(this);
    }

    greet() {
        console.log('Hi this is ' + this.name);
    }
};

const user2 = new Person2();
const greet2 = user2.greet;
greet2()                    // now no error, output:- Hi this is Max


// This can also be done using method decorator.
// Here benefit is that constructor doesn't get messy with too many fn bind lines,
// but simply plugin a mthod decorator before the fn prop which has to deal with "this" issue.

function autobind1(target: (...args: any[]) => any, ctx: ClassMethodDecoratorContext) {
    ctx.addInitializer(function(this: any) {            // the callback fn of addInitializer is called right after the initialization
        this[ctx.name] = this[ctx.name].bind(this);     // of instance from underlying class completes. So it acts like adding some code
    });                                                 // to the constructor of the class.
}

class Person3 {
    name = 'Max';

    @autobind1                              // easy to use. No contructor bind
    greet() {
        console.log('Hi this is ' + this.name);
    }
};

const user3 = new Person3();
const greet3 = user3.greet;
greet3();                                   // works same as above.


/* We can replace a method completely using decorator */

function autobind2(target: (...args: any[]) => any, ctx: ClassMethodDecoratorContext) {
    ctx.addInitializer(function(this: any) {
        this[ctx.name] = this[ctx.name].bind(this);
    });

    return function(this: any) {
        console.log('You can add some extra code here...');
        target.apply(this);                                   // IMP Note: target here can have "this" issue, since
    }                                                        // inside addInitializer -> we are binding using an instance of class 
}                                                           // when obj will be created using that class but target is a reference to greet.  

class Person4 {
    name = 'Max';

    @autobind2
    greet() {
        console.log('Hi this is ' + this.name);
    }
};

const user4 = new Person4();
const greet4 = user4.greet;
greet4(); 

// In above example, we enhanced the method greet using decorator by adding some extra code before its actual call.


// Field decorator

function fieldLogger(target: undefined, ctx: ClassFieldDecoratorContext) {        // Type of target will always be undefined here, since
    return (initalValue: any) => {                                                // this decorator code will be executed before the field
        console.log('initalValue is the actual value i.e. Max ', initalValue);    // is done initializing. This is different from class, method.
        return 'Alex';
    };                                                                       
}

class Person5 {
    @fieldLogger
    name = 'Max';

    @autobind2
    greet() {
        console.log('Hi this is ' + this.name);
    }
};

const user5 = new Person5();
const greet5 = user5.greet;
greet5();                                                    // output:- Hi this is Alex


// Decorator factory -> a fn that produces decorators.

function replacer<T>(initValue: T) {                        // Just need to return a decorator fn, and JS will call it for you.
    return function replacerDecorator(target: undefined, ctx: ClassFieldDecoratorContext) {
        return (initalValue: any) => {
            return initValue;
        }
    }
}

class Person6 {
    @replacer('Jane')                                       // A Decorator factor.
    name = 'Max';

    @autobind2
    greet() {
        console.log('Hi this is ' + this.name);
    }
};

const user6 = new Person6();
const greet6 = user6.greet;
greet6();                                                   // output:- Hi this is Jane
