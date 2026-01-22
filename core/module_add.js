/**
 * Module: module_add
 * Original ID: add
 */

function (e) {

    var t = {

        item: e,
        next: null
    },
o = this.tail;
o ? o.next = t : this.head = t,
this.tail = t
}
