"use strict";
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
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
Object.defineProperty(exports, "__esModule", { value: true });
function Logger(constructor) {
    console.log('Logging...');
    console.log(constructor);
}
let Person = (() => {
    let _classDecorators = [Logger];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    var Person = class {
        static { _classThis = this; }
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
            Person = _classThis = _classDescriptor.value;
            if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
            __runInitializers(_classThis, _classExtraInitializers);
        }
        name = 'Alex';
        constructor() {
            console.log('Creating person object...');
        }
    };
    return Person = _classThis;
})();
const pers = new Person();
console.log(pers);
/* We can also create a decorator factory that returns a decorator which JS will attach to the class.
This helps us to pass values as arguments to the factory fn which can be further used inside decorator. */
function Logger1(logString) {
    return function (constructor) {
        console.log(logString);
        console.log(constructor);
    };
}
let Person1 = (() => {
    let _classDecorators = [Logger1('LOGGING - Person')];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    var Person1 = class {
        static { _classThis = this; }
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
            Person1 = _classThis = _classDescriptor.value;
            if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
            __runInitializers(_classThis, _classExtraInitializers);
        }
        name = 'Max';
        constructor() {
            console.log('Creating person object...');
        }
    };
    return Person1 = _classThis;
})();
const pers1 = new Person1();
console.log(pers1);
/* Adding Multiple Decorators */
function Logger2(logString) {
    console.log('Logger2 is called....');
    return function (constructor) {
        console.log('Decorator of Logger2 attached....');
        console.log(logString);
        console.log(constructor);
    };
}
function WithTemplate(template, hookId) {
    console.log('WithTemplate is called....');
    return function (constructor) {
        console.log('Decorator of WithTemplate attached....');
        const p = new constructor();
        let hookEl = document.getElementById(hookId);
        if (hookEl) {
            hookEl.innerHTML = template;
            hookEl.querySelector('h1').textContent = p.name;
        }
    };
}
let Person2 = (() => {
    let _classDecorators = [Logger2('LOGGING - Person'), WithTemplate('<h1>My Person object</h1>', 'app')];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    var Person2 = class {
        static { _classThis = this; }
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
            Person2 = _classThis = _classDescriptor.value;
            if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
            __runInitializers(_classThis, _classExtraInitializers);
        }
        name = 'Max';
        constructor() {
            console.log('Creating person object...');
        }
    };
    return Person2 = _classThis;
})();
const pers2 = new Person2();
console.log(pers1);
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
//# sourceMappingURL=app.js.map