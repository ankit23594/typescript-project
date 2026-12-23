"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ListNode {
    value;
    next;
    constructor(value) {
        this.value = value;
    }
}
class LinkedList {
    root;
    tail;
    length = 0;
    add(value) {
        const node = new ListNode(value);
        if (!this.root || !this.tail) {
            this.root = node;
            this.tail = node;
        }
        else {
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
        while (curr) {
            console.log(curr.value);
            curr = curr.next;
        }
    }
}
const namelist = new LinkedList();
const numberlist = new LinkedList();
numberlist.add(1);
numberlist.add(2);
numberlist.add(88);
console.log('Length is: ' + numberlist.getNumberOfElements());
numberlist.print();
//# sourceMappingURL=linked-list.js.map