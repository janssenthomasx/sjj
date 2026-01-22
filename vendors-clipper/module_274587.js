/**
 * Module: module_274587
 * Original ID: 274587
 */

(A, t, e) => {

    A = e.nmd(A);
    var r = e(194243),
    n = e(116078),
    i = "object"  ==  r(t)  &&  t  &&  !t.nodeType  &&  t,
    o = i  &&  "object"  ==  r(A)  &&  A  &&  !A.nodeType  &&  A,
    a = o  &&  o.exports   == =  i ? n.Buffer : void 0,
    g = a ? a.allocUnsafe : void 0;
    A.exports = function(A, t) {

        if (t) return A.slice();
        var e = A.length,
        r = g ? g(e) : new A.constructor(e);
        return A.copy(r),
        r
    }
}
