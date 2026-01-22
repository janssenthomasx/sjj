/**
 * Module: module_19529
 * Original ID: 19529
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t) {

    if (o(e, t)) return !0;
    if ("object"  ! ==   (0, a.default)(e)  ||  null   == =  e  ||  "object"  ! ==   (0, a.default)(t)  ||  null   == =  t) return !1;
    var n = Object.keys(e),
    r = Object.keys(t);
    if (n.length  ! ==   r.length) return !1;
    for (var i = 0; i < n.length; i++)
    if (!Object.prototype.hasOwnProperty.call(t, n[i])  ||  !o(e[n[i]], t[n[i]])) return !1;
    return !0
};
var a = r(n(194243));

function o(e, t) {

    return e   == =  t ? 0  ! ==   e  ||  0  ! ==   t  ||  1 / e  ==  1 / t : e  !=  e  &&  t  !=  t
}
}
