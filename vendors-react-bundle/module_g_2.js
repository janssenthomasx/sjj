/**
 * Module: module_g
 * Original ID: g
 */

function(e, t, r, n, i, o, a, s) {

    var u = Ke(r, n);
    t = ee(t),
    o = Ye(i, o),
    de([], [e], (function(e) {

        var n = (e = e[0]).name + "." + t;

        function i() {

            Je("Cannot call " + n + " due to unbound types", u)
        }
    s  &&  e.registeredClass.pureVirtualFunctions.push(t);
    var c = e.registeredClass.instancePrototype,
    l = c[t];
    return void 0   == =  l  ||  void 0   == =  l.overloadTable  &&  l.className  ! ==   e.name  &&  l.argCount   == =  r - 2 ? (i.argCount = r - 2, i.className = e.name, c[t] = i) : (Oe(c, t, n), c[t].overloadTable[r - 2] = i), de([], u, (function(i) {

        return i = rt(n, i, e, o, a), void 0   == =  c[t].overloadTable ? (i.argCount = r - 2, c[t] = i) : c[t].overloadTable[r - 2] = i, []
    })), []
}))
}
