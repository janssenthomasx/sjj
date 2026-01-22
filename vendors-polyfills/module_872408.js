/**
 * Module: module_872408
 * Original ID: 872408
 */

(e, n) => {

    "use strict";
    var t = {
    }.propertyIsEnumerable,
r = Object.getOwnPropertyDescriptor,
a = r  &&  !t.call({

    1: 2
}, 1);
n.f = a ? function(e) {

    var n = r(this, e);
    return !!n  &&  n.enumerable
} : t
}
