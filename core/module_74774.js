/**
 * Module: module_74774
 * Original ID: 74774
 */

(e, t) => {

    "use strict";
    var o = {
    }.propertyIsEnumerable,
i = Object.getOwnPropertyDescriptor,
n = i  &&  !o.call({

    1: 2
}, 1);
t.f = n ? function (e) {

    var t = i(this, e);
    return !!t  &&  t.enumerable
} : o
}
