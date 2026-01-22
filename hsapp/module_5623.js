/**
 * Module: module_5623
 * Original ID: 5623
 */

(e, t, i) => {

    e = i.nmd(e);
    var n = i(394),
    s = t  &&  !t.nodeType  &&  t,
    o = s  &&  e  &&  !e.nodeType  &&  e,
    r = o  &&  o.exports   == =  s ? n.Buffer : void 0,
    a = r ? r.allocUnsafe : void 0;
    e.exports = function(e, t) {

        if (t) return e.slice();
        var i = e.length,
        n = a ? a(i) : new e.constructor(i);
        return e.copy(n),
        n
    }
}
