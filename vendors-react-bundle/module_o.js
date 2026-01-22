/**
 * Module: module_o
 * Original ID: o
 */

function(e, t, r, n) {

    e = lt(e);
    var i = _t[t];
    return i  ||  (i = function(e) {

        for (var t = "", r = 0; r < e; ++r) t  +=  (0  ! ==   r ? ", " : "") + "arg" + r;
        var n = "return function emval_allocator_" + e + "(constructor, argTypes, args) {
            \n";
            for (r = 0; r < e; ++r) n  +=  "var argType" + r + " = requireRegisteredType(Module['HEAP32'][(argTypes >> 2) + " + r + '], "parameter ' + r + '");
            \nvar arg' + r + " = argType" + r + ".readValueFromPointer(args);
            \nargs  +=  argType" + r + "['argPackAdvance'];
            \n";
            return n  +=  "var obj = new constructor(" + t + ");
            \nreturn __emval_register(obj);
            \n
        }\n", new Function("requireRegisteredType", "Module", "__emval_register", n)(pt, o, ut)
}(t), _t[t] = i),
i(e, r, n)
}
