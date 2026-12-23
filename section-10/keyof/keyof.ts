type User = {
    name: string;
    age: number;
};

type UserKeys = keyof User;

let validKeys: UserKeys;

validKeys = 'name';
validKeys = 'age';

/* Usage example */

function getProp<T extends object, U extends keyof T>(obj: T, key: U) {
    const val = obj[key];                        // this will now never throw error due to types defined for getProp above.

    if (val == undefined || val == null) {
        throw new Error('Value does not exists');
    }

    return val;
}

const data = { id: 1, isStored: false, values: [{name: 'Jon', min: 1}, '2']};
const result  = getProp(data, 'isStored');
