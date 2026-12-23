type FileSource = {
    type: 'file';
    path: string;
}

type DatabaseSource = {
    type: 'db';
    connectionUrl: string;
}

type Source = FileSource | DatabaseSource;

function isFile(source: Source) {
    return source.type === 'file';
}

function loadSource(source: Source) {
    if (isFile(source)) {
        // Do file related stuff here.
        return;
    }
    // source.connectionUrl is now free to use after above guard or check
}

/* Another example */

class User {
    constructor(public name: string) {}

    join() {}
};

class Admin {
    constructor(permissions: string[]) {}

    scan() {}
};

const user = new User('Max');
const admin = new Admin(['ban', 'restore']);

type Entity = User | Admin;

function init(entity: Entity) {
    if (entity instanceof User) {
        entity.join();
        return;
    }
    entity.scan();
}