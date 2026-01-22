/**
 * Module: module_b
 * Original ID: b
 */

function(A, t, e, r, n, i, o, a) {

    var g = ct(e, r);
    t = CA(t),
    i = st(n, i),
    vA([], [A], (function(A) {

        var r = (A = A[0]).name + "." + t;

        function n() {

            ft("Cannot call " + r + " due to unbound types", g)
        }
    a  &&  A.registeredClass.pureVirtualFunctions.push(t);
    var I = A.registeredClass.instancePrototype,
    s = I[t];
    return void 0   == =  s  ||  void 0   == =  s.overloadTable  &&  s.className  ! ==   A.name  &&  s.argCount   == =  e - 2 ? (n.argCount = e - 2, n.className = A.name, I[t] = n) : (TA(I, t, r), I[t].overloadTable[e - 2] = n), vA([], g, (function(n) {

        var a = Bt(r, n, A, i, o);
        return void 0   == =  I[t].overloadTable ? (a.argCount = e - 2, I[t] = a) : I[t].overloadTable[e - 2] = a, []
    })), []
}))
}
