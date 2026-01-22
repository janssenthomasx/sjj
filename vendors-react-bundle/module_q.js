/**
 * Module: module_q
 * Original ID: q
 */

function(e, t) {

    for (var r = function(e, t) {

        for (var r = new Array(e), n = 0; n < e; ++n) r[n] = pt(O[(t >> 2) + n], "parameter " + n);
        return r
    }(e, t), n = (t = r[0]).name + "_$" + r.slice(1).map((function(e) {

    return e.name
})).join("_") + "$", i = ["retType"], o = [t], a = "", s = 0; s < e - 1; ++s) a  +=  (0  ! ==   s ? ", " : "") + "arg" + s,
i.push("argType" + s),
o.push(r[1 + s]);
var u = "return function " + ae("methodCaller_" + n) + "(handle, name, destructors, args) {
    \n",
    c = 0;
    for (s = 0; s < e - 1; ++s) u  +=  " var arg" + s + " = argType" + s + ".readValueFromPointer(args" + (c ? "+" + c : "") + ");
    \n",
    c  +=  r[s + 1].argPackAdvance;
    for (u  +=  " var rv = handle[name](" + a + ");\n", s = 0; s < e - 1; ++s) r[s + 1].deleteObject  &&  (u  +=  " argType" + s + ".deleteObject(arg" + s + ");
    \n");
    return t.isVoid  ||  (u  +=  " return retType.toWireType(destructors, rv);
    \n"),
    i.push(u  +=  "
};
\n"),
function(e) {

    var t = ht.length;
    return ht.push(e),
    t
}(tt(Function, i).apply(null, o))
}
