/**
 * Module: module_82120
 * Original ID: 82120
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.isEqualArrays = function(e, t) {

    if (e   == =  t) return !0;
    if (!e  ||  !t) return !1;
    var n = e.length;
    if (t.length  ! ==   n) return !1;
    for (var r = 0; r < n; r++)
    if (e[r]  ! ==   t[r]) return !1;
    return !0
}
}
