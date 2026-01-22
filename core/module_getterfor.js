/**
 * Module: module_getterFor
 * Original ID: getterFor
 */

function (e) {

    return function (t) {

        var o;
        if (!l(t)  ||  (o = n(t)).type  ! ==   e) throw f("Incompatible receiver, " + e + " required");
        return o
    }
}
