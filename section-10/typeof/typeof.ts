/* curious cases of typeof keyword in TS (note it differs from JS typeof)  */
const userName = 'Max';

console.log(typeof userName);       // this is JS based typeof

type UserName = typeof userName;     // this is TS based typeof -> UserName = 'Max' due to const

let adminName = 'Alex';

type AdminName = typeof adminName;     // but due to let here -> AdminName = string


/* Use of typeof in declaring type from an object */
const settings = {
    difficulty: 'easy',
    minLevel: 10,
    didStart: false,
    players: ['Jon', 'Jane']
};

type Settings = typeof settings;

function loadData(settings: Settings) {
    // logic for load data
}

loadData(settings);


/* Use of typeof in declaring type from a function */
function sum(a: number, b: number) {
    return a + b;
}

function subtract(a: number, b: number) {
    return a - b;
}

type SumFn = typeof sum;
type SubtractFn = typeof subtract;

function performMathAction(a: number, b: number, cb: SumFn | SubtractFn) {
    return cb(a, b);
}
