interface Authenticable {
    email: string;
    password: string;

    login(): void;
    logout(): void;
};

interface Authenticable {
    role: string;
};

interface AuthenticableAdmin extends Authenticable {
    role: 'admin' | 'superadmin';
}

let user : Authenticable;

user = {
    email: '',
    password: '',
    login() {
        console.log('Logic to create login session');
    },
    logout() {
        console.log('Clear');
    },
    role: 'USER'
};

/* Function type declaration using type and interfaces */

type sumFn = (a: number, b: number) => number;

let sum: sumFn;
sum = (a, b) => a + b;

interface sumFn1 {
    (a: number, b: number): number;
}

let sum1: sumFn1;
sum1 = (a, b) => a + b;

abstract class UIElement {
    constructor(public identifier: string) {}

    clone(targetLocation: string) {}
}

// Not allowed to create object from abstract class
// let uiElement = new UIElement();

class SideDrawer extends UIElement {
    constructor(public identifier: string, public position: 'left' | 'right') {
        super(identifier);
    }
}