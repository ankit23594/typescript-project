class User {
    public hobbies: string[] = [];

    constructor(public name: string, private age: number) {}

    greet() {
        console.log('My age: ' + this.age);
    }
}

const max = new User('Max', 36);
const fred = new User('Fred', 30);
console.log(max, fred);
