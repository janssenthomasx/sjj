/**
 * Module: module_4636
 * Original ID: 4636
 */

function(e, t, n) {

    var r = n(2545),
    i = n(5694),
    o = n(1469),
    a = n(4144),
    u = n(5776),
    s = n(6719),
    l = Object.prototype.hasOwnProperty;
    e.exports = function(e, t) {

        var n = o(e),
        c = !n  &&  i(e),
        f = !n  &&  !c  &&  a(e),
        d = !n  &&  !c  &&  !f  &&  s(e),
        p = n  ||  c  ||  f  ||  d,
        h = p ? r(e.length, String) : [],
        v = h.length;
        for (var m in e) !t  &&  !l.call(e, m)  ||  p  &&  ("length"  ==  m  ||  f  &&  ("offset"  ==  m  ||  "parent"  ==  m)  ||  d  &&  ("buffer"  ==  m  ||  "byteLength"  ==  m  ||  "byteOffset"  ==  m)  ||  u(m, v))  ||  h.push(m);
        return h
    }
}
