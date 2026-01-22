/**
 * Module: module_add
 * Original ID: add
 */

function(e) {

    var n = {

        item: e,
        next: null
    },
t = this.tail;
t ? t.next = n : this.head = n,
this.tail = n
}
