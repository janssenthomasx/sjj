/**
 * Module: module_812653
 * Original ID: 812653
 */

(e, n, t) => {

    var r = t(595956),
    a = "object"  ==  typeof window ? window : {
    },
o = a.__oFetch_  ||  a.fetch;
o = "function"  ==  typeof o ? o : void 0,
e.exports = function(e, n) {

    var t = -1;
    "object"  ==  typeof e  &&  (t = e.z, e = r.serialize(e));
    var i = n + e;
    if (o) return o(i, {

        method: "HEAD",
        mode: "no-cors"
    }).catch(r.noop);
if (a.document  &&  a.document.createElement) {

    var l = "__request_hold_" + t,
    c = a[l] = new Image;
    c.onload = c.onerror = function() {

        a[l] = void 0
    },
c.src = i,
c = null
}
}
}
