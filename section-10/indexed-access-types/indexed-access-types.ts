type AppUser = {
    name: string;
    age: number;
    permissions: {
        id: string;
        title: string;
        description: string;
    }[]
};

// If we had an object like this, then we could have derived the above directly using typeof, For ex:-

const user = {name: 'Alex', age: 23, permissions: [{id: 1, title: 'HO user', description: 'Has admin access'}]};
type AppUser1 = typeof user;

// If we want to extract a part of an object type into a separate type, we can use index access

type Perms = AppUser['permissions'];

// Notice that using number in extracting index return a single type from Perms array and assigns to Perm
type Perm = Perms[number];

/* Similar example */
type Names = string[];
type Name = Names[number];

