class ListNode<T> {
    public next?: ListNode<T>;

    constructor(public value: T) {}
}

class LinkedList<T> {
    private root?: ListNode<T>;
    private tail?: ListNode<T>;
    private length = 0;

    add(value: T) {
        const node = new ListNode<T>(value);
        if (!this.root || !this.tail) {
            this.root = node;
            this.tail = node;
        } else {
            this.tail.next = node;
            this.tail = node;
        }
        ++this.length;
    }

    getNumberOfElements() {
        return this.length;
    }

    print() {
        let curr = this.root;

        while(curr) {
            console.log(curr.value);
            curr = curr.next;
        }
    }
}

const namelist = new LinkedList<string>();
const numberlist = new LinkedList<number>();

numberlist.add(1);
numberlist.add(2);
numberlist.add(88);
console.log('Length is: ' + numberlist.getNumberOfElements());
numberlist.print();