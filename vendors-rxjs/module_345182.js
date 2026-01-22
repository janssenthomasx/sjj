/**
 * Module: module_345182
 * Original ID: 345182
 */

(e, t, n) => {

    var r = n(194243);
    e.exports = function(e, t, n, i) {

        var o = n ? n.call(i, e, t) : void 0;
        if (void 0  ! ==   o) return !!o;
        if (e   == =  t) return !0;
        if ("object"  ! ==   r(e)  ||  !e  ||  "object"  ! ==   r(t)  ||  !t) return !1;
        var a = Object.keys(e),
        u = Object.keys(t);
        if (a.length  ! ==   u.length) return !1;
        for (var s = Object.prototype.hasOwnProperty.bind(t), l = 0; l < a.length; l++) {

            var c = a[l];
            if (!s(c)) return !1;
            var f = e[c],
            d = t[c];
            if (!1   == =  (o = n ? n.call(i, f, d, c) : void 0)  ||  void 0   == =  o  &&  f  ! ==   d) return !1
        }
    return !0
}
}
