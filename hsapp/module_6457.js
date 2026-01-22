/**
 * Module: module_6457
 * Original ID: 6457
 */

(e, t, i) => {

    var n = i(6190),
    s = i(9971),
    o = i(4425),
    r = i(7106),
    a = i(9090),
    l = i(8552),
    c = n ? n.prototype : void 0,
    h = c ? c.valueOf : void 0;
    e.exports = function(e, t, i, n, c, d, u) {

        switch (i) {

            case "[object DataView]":
            if (e.byteLength  !=  t.byteLength  ||  e.byteOffset  !=  t.byteOffset) return !1;
            e = e.buffer,
            t = t.buffer;
            case "[object ArrayBuffer]":
            return !(e.byteLength  !=  t.byteLength  ||  !d(new s(e), new s(t)));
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
            var p = a;
            case "[object Set]":
            var g = 1 & n;
            if (p  ||  (p = l), e.size  !=  t.size  &&  !g) return !1;
            var m = u.get(e);
            if (m) return m  ==  t;
            n |= 2,
            u.set(e, t);
            var f = r(p(e), p(t), n, c, d, u);
            return u.delete(e),
            f;
            case "[object Symbol]":
            if (h) return h.call(e)  ==  h.call(t)
        }
    return !1
}
}
