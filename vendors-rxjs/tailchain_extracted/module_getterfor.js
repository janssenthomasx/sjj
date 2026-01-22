/**
 * Module: module_getterFor
 * Original ID: getterFor
 */

function(e) {

    return function(t) {

        var n;
        if (!s(t)  ||  (n = i(t)).type  ! ==   e) throw TypeError("Incompatible receiver, " + e + " required");
        return n
    }
}
