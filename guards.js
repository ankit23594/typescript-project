"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function isFile(source) {
    return source.type === 'file';
}
function loadSource(source) {
    if (isFile(source)) {
        // Do file related stuff here.
        return;
    }
    // source.connectionUrl is now free to use after above guard or check
}
/* Another example */
class User {
    name;
    constructor(name) {
        this.name = name;
    }
    join() { }
}
;
class Admin {
    constructor(permissions) { }
    scan() { }
}
;
const user = new User('Max');
const admin = new Admin(['ban', 'restore']);
function init(entity) {
    if (entity instanceof User) {
        entity.join();
        return;
    }
    entity.scan();
}
//# sourceMappingURL=guards.js.map