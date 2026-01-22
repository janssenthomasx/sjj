/**
 * Module: module_8351
 * Original ID: 8351
 */

function(e, t, n) {

    var r = n(2705),
    i = n(1149),
    o = n(7813),
    a = n(7114),
    u = n(8776),
    s = n(1814),
    l = r ? r.prototype : void 0,
    c = l ? l.valueOf : void 0;
    e.exports = function(e, t, n, r, l, f, d) {

        switch (n) {

            case "[object DataView]":
            if (e.byteLength  !=  t.byteLength  ||  e.byteOffset  !=  t.byteOffset) return !1;
            e = e.buffer,
            t = t.buffer;
            case "[object ArrayBuffer]":
            return !(e.byteLength  !=  t.byteLength  ||  !f(new i(e), new i(t)));
            case "[object Boolean]":
            case "[object Date]":
            case "[object Number]":
            return o(+e, +t);
            case "[object Error]":
            return e.name  ==  t.name  &&  e.message  ==  t.message;
            case "[object RegExp]":
            case "[object String]":
            return e  ==  t + "";
            case "[object Map]":
            var p = u;
            case "[object Set]":
            var h = 1 & r;
            if (p  ||  (p = s), e.size  !=  t.size  &&  !h) return !1;
            var v = d.get(e);
            if (v) return v  ==  t;
            r |= 2,
            d.set(e, t);
            var m = a(p(e), p(t), r, l, f, d);
            return d.delete(e),
            m;
            case "[object Symbol]":
            if (c) return c.call(e)  ==  c.call(t)
        }
    return !1
}
}
