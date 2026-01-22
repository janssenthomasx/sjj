/**
 * Module: module_a
 * Original ID: a
 */

function(A, t, e, r, n, i, o, a) {

    var g = Ct(e, r);
    t = sA(t),
    i = gt(n, i),
    wA([], [A], (function(A) {

        var r = (A = A[0]).name + "." + t;

        function n() {

            ut("Cannot call " + r + " due to unbound types", g)
        }
    a  &&  A.registeredClass.pureVirtualFunctions.push(t);
    var I = A.registeredClass.instancePrototype,
    s = I[t];
    return void 0   == =  s  ||  void 0   == =  s.overloadTable  &&  s.className  ! ==   A.name  &&  s.argCount   == =  e - 2 ? (n.argCount = e - 2, n.className = A.name, I[t] = n) : (LA(I, t, r), I[t].overloadTable[e - 2] = n), wA([], g, (function(n) {

        var a = ct(r, n, A, i, o);
        return void 0   == =  I[t].overloadTable ? (a.argCount = e - 2, I[t] = a) : I[t].overloadTable[e - 2] = a, []
    })), []
}))
}
