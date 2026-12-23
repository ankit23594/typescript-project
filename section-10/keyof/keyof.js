"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let validKeys;
validKeys = 'name';
validKeys = 'age';
/* Usage example */
function getProp(obj, key) {
    const val = obj[key]; // this will now never throw error due to types defined for getProp above.
    if (val == undefined || val == null) {
        throw new Error('Value does not exists');
    }
    return val;
}
const data = { id: 1, isStored: false, values: [{ name: 'Jon', min: 1 }, '2'] };
const result = getProp(data, 'isStored');
//# sourceMappingURL=keyof.js.map