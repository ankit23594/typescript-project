"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
;
;
let user;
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
let sum;
sum = (a, b) => a + b;
let sum1;
sum1 = (a, b) => a + b;
class UIElement {
    identifier;
    constructor(identifier) {
        this.identifier = identifier;
    }
    clone(targetLocation) { }
}
// Not allowed to create object from abstract class
// let uiElement = new UIElement();
class SideDrawer extends UIElement {
    identifier;
    position;
    constructor(identifier, position) {
        super(identifier);
        this.identifier = identifier;
        this.position = position;
    }
}
//# sourceMappingURL=interfaces.js.map