/**
 * Module: module_find
 * Original ID: find
 */

function(t) {

    var r,
    e,
    n = this.length,
    i = this;
    if ("string"  !=  typeof t) return this.pushStack(b(t).filter((function() {

        for (r = 0; r < n; r++)
        if (b.contains(i[r], this)) return !0
    })));
for (e = this.pushStack([]), r = 0; r < n; r++) b.find(t, i[r], e);
return n > 1 ? b.uniqueSort(e) : e
}
