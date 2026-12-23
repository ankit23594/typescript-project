"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/* curious cases of typeof keyword in TS (note it differs from JS typeof)  */
const userName = 'Max';
console.log(typeof userName); // this is JS based typeof
let adminName = 'Alex';
/* Use of typeof in declaring type from an object */
const settings = {
    difficulty: 'easy',
    minLevel: 10,
    didStart: false,
    players: ['Jon', 'Jane']
};
function loadData(settings) {
    // logic for load data
}
loadData(settings);
/* Use of typeof in declaring type from a function */
function sum(a, b) {
    return a + b;
}
function subtract(a, b) {
    return a - b;
}
function performMathAction(a, b, cb) {
    return cb(a, b);
}
//# sourceMappingURL=typeof.js.map