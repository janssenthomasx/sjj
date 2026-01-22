/**
 * Module: module_878
 * Original ID: 878
 */

(e, t, i) => {

    var n = i(2135),
    s = i(674),
    o = i(8751),
    r = i(5490),
    a = i(5277),
    l = i(3473),
    c = i(8518),
    h = i(7702),
    d = Object.prototype.hasOwnProperty;
    e.exports = function(e) {

        if (null  ==  e) return !0;
        if (a(e)  &&  (r(e)  ||  "string"  ==  typeof e  ||  "function"  ==  typeof e.splice  ||  l(e)  ||  h(e)  ||  o(e))) return !e.length;
        var t = s(e);
        if ("[object Map]"  ==  t  ||  "[object Set]"  ==  t) return !e.size;
        if (c(e)) return !n(e).length;
        for (var i in e)
        if (d.call(e, i)) return !1;
        return !0
    }
}
