/**
 * Module: module_has
 * Original ID: has
 */

function(t) {

    var r = b(t, this),
    e = r.length;
    return this.filter((function() {

        for (var t = 0; t < e; t++)
        if (b.contains(this, r[t])) return !0
    }))
}
