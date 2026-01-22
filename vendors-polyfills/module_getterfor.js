/**
 * Module: module_getterFor
 * Original ID: getterFor
 */

function(e) {

    return function(n) {

        var t;
        if (!c(n)  ||  (t = a(n)).type  ! ==   e) throw h("Incompatible receiver, " + e + " required");
        return t
    }
}
