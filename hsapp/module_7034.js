/**
 * Module: module_7034
 * Original ID: 7034
 */

(e, t, i) => {

    var n = i(3733),
    s = i(8751),
    o = i(5490),
    r = i(3473),
    a = i(6372),
    l = i(7702),
    c = Object.prototype.hasOwnProperty;
    e.exports = function(e, t) {

        var i = o(e),
        h = !i  &&  s(e),
        d = !i  &&  !h  &&  r(e),
        u = !i  &&  !h  &&  !d  &&  l(e),
        p = i  ||  h  ||  d  ||  u,
        g = p ? n(e.length, String) : [],
        m = g.length;
        for (var f in e) !t  &&  !c.call(e, f)  ||  p  &&  ("length"  ==  f  ||  d  &&  ("offset"  ==  f  ||  "parent"  ==  f)  ||  u  &&  ("buffer"  ==  f  ||  "byteLength"  ==  f  ||  "byteOffset"  ==  f)  ||  a(f, m))  ||  g.push(f);
        return g
    }
}
