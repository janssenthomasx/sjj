/**
 * Module: module_208582
 * Original ID: 208582
 */

(A, t, e) => {

    var r = e(3721),
    n = e(412995),
    i = e(962726),
    o = e(109565),
    a = e(79216),
    g = e(989514),
    I = Object.prototype.hasOwnProperty;
    A.exports = function(A, t) {

        var e = i(A),
        s = !e  &&  n(A),
        u = !e  &&  !s  &&  o(A),
        C = !e  &&  !s  &&  !u  &&  g(A),
        f = e  ||  s  ||  u  ||  C,
        c = f ? r(A.length, String) : [],
        l = c.length;
        for (var B in A) !t  &&  !I.call(A, B)  ||  f  &&  ("length"  ==  B  ||  u  &&  ("offset"  ==  B  ||  "parent"  ==  B)  ||  C  &&  ("buffer"  ==  B  ||  "byteLength"  ==  B  ||  "byteOffset"  ==  B)  ||  a(B, l))  ||  c.push(B);
        return c
    }
}
