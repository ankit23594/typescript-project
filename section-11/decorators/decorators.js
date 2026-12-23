"use strict";
// Here we will learn about Class, Method, Field decorators AND Decorator factory.
// ==================================================================
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
Object.defineProperty(exports, "__esModule", { value: true });
/* An example decorator to extend a class and change its properties  */
// Class decorator
function logger(target, ctx) {
    console.log('Logger decorator');
    return class extends target {
        constructor(...args) {
            super(...args);
            console.log('class constructor');
            console.log(this);
        }
    };
}
// Method decorator
function autobind(target, ctx) {
    console.log('Autobind decorator');
    console.log(target, ctx);
}
let Person = (() => {
    let _classDecorators = [logger];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _instanceExtraInitializers = [];
    let _greet_decorators;
    var Person = class {
        static { _classThis = this; }
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _greet_decorators = [autobind];
            __esDecorate(this, null, _greet_decorators, { kind: "method", name: "greet", static: false, private: false, access: { has: obj => "greet" in obj, get: obj => obj.greet }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
            Person = _classThis = _classDescriptor.value;
            if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
            __runInitializers(_classThis, _classExtraInitializers);
        }
        name = (__runInitializers(this, _instanceExtraInitializers), 'Max');
        greet() {
            console.log('Hi this is ' + this.name);
        }
    };
    return Person = _classThis;
})();
;
const user = new Person();
console.log(user);
/* Demo for using method decorators to solve a common problem(of bind) in JS */
class Person1 {
    name = 'Max';
    greet() {
        console.log('Hi this is ' + this.name);
    }
}
;
const user1 = new Person();
const greet = user1.greet; // copied reference of function prop to a different fn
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
}
;
const user2 = new Person2();
const greet2 = user2.greet;
greet2(); // now no error, output:- Hi this is Max
// This can also be done using method decorator.
// Here benefit is that constructor doesn't get messy with too many fn bind lines,
// but simply plugin a mthod decorator before the fn prop which has to deal with "this" issue.
function autobind1(target, ctx) {
    ctx.addInitializer(function () {
        this[ctx.name] = this[ctx.name].bind(this); // of instance from underlying class completes. So it acts like adding some code
    }); // to the constructor of the class.
}
let Person3 = (() => {
    let _instanceExtraInitializers = [];
    let _greet_decorators;
    return class Person3 {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _greet_decorators = [autobind1];
            __esDecorate(this, null, _greet_decorators, { kind: "method", name: "greet", static: false, private: false, access: { has: obj => "greet" in obj, get: obj => obj.greet }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        name = (__runInitializers(this, _instanceExtraInitializers), 'Max');
        greet() {
            console.log('Hi this is ' + this.name);
        }
    };
})();
;
const user3 = new Person3();
const greet3 = user3.greet;
greet3(); // works same as above.
/* We can replace a method completely using decorator */
function autobind2(target, ctx) {
    ctx.addInitializer(function () {
        this[ctx.name] = this[ctx.name].bind(this);
    });
    return function () {
        console.log('You can add some extra code here...');
        target.apply(this); // IMP Note: target here can have "this" issue, since
    }; // inside addInitializer -> we are binding using an instance of class 
} // when obj will be created using that class but target is a reference to greet.  
let Person4 = (() => {
    let _instanceExtraInitializers = [];
    let _greet_decorators;
    return class Person4 {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _greet_decorators = [autobind2];
            __esDecorate(this, null, _greet_decorators, { kind: "method", name: "greet", static: false, private: false, access: { has: obj => "greet" in obj, get: obj => obj.greet }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        name = (__runInitializers(this, _instanceExtraInitializers), 'Max');
        greet() {
            console.log('Hi this is ' + this.name);
        }
    };
})();
;
const user4 = new Person4();
const greet4 = user4.greet;
greet4();
// In above example, we enhanced the method greet using decorator by adding some extra code before its actual call.
// Field decorator
function fieldLogger(target, ctx) {
    return (initalValue) => {
        console.log('initalValue is the actual value i.e. Max ', initalValue); // is done initializing. This is different from class, method.
        return 'Alex';
    };
}
let Person5 = (() => {
    let _instanceExtraInitializers = [];
    let _name_decorators;
    let _name_initializers = [];
    let _name_extraInitializers = [];
    let _greet_decorators;
    return class Person5 {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _name_decorators = [fieldLogger];
            _greet_decorators = [autobind2];
            __esDecorate(this, null, _greet_decorators, { kind: "method", name: "greet", static: false, private: false, access: { has: obj => "greet" in obj, get: obj => obj.greet }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(null, null, _name_decorators, { kind: "field", name: "name", static: false, private: false, access: { has: obj => "name" in obj, get: obj => obj.name, set: (obj, value) => { obj.name = value; } }, metadata: _metadata }, _name_initializers, _name_extraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        name = (__runInitializers(this, _instanceExtraInitializers), __runInitializers(this, _name_initializers, 'Max'));
        greet() {
            console.log('Hi this is ' + this.name);
        }
        constructor() {
            __runInitializers(this, _name_extraInitializers);
        }
    };
})();
;
const user5 = new Person5();
const greet5 = user5.greet;
greet5(); // output:- Hi this is Alex
// Decorator factory -> a fn that produces decorators.
function replacer(initValue) {
    return function replacerDecorator(target, ctx) {
        return (initalValue) => {
            return initValue;
        };
    };
}
let Person6 = (() => {
    let _instanceExtraInitializers = [];
    let _name_decorators;
    let _name_initializers = [];
    let _name_extraInitializers = [];
    let _greet_decorators;
    return class Person6 {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _name_decorators = [replacer('Jane')];
            _greet_decorators = [autobind2];
            __esDecorate(this, null, _greet_decorators, { kind: "method", name: "greet", static: false, private: false, access: { has: obj => "greet" in obj, get: obj => obj.greet }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(null, null, _name_decorators, { kind: "field", name: "name", static: false, private: false, access: { has: obj => "name" in obj, get: obj => obj.name, set: (obj, value) => { obj.name = value; } }, metadata: _metadata }, _name_initializers, _name_extraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        name = (__runInitializers(this, _instanceExtraInitializers), __runInitializers(this, _name_initializers, 'Max'));
        greet() {
            console.log('Hi this is ' + this.name);
        }
        constructor() {
            __runInitializers(this, _name_extraInitializers);
        }
    };
})();
;
const user6 = new Person6();
const greet6 = user6.greet;
greet6(); // output:- Hi this is Jane
//# sourceMappingURL=decorators.js.map