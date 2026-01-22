/**
 * Module: module_977496
 * Original ID: 977496
 */

(e, n, t) => {

    "use strict";
    var r,
    a = t(194243),
    o = t(899679),
    i = t(199281);
    try {

        r = [].__proto__   == =  Array.prototype
    } catch (e) {

    if (!e  ||  "object"  ! ==   a(e)  ||  !("code" in e)  ||  "ERR_PROTO_ACCESS"  ! ==   e.code) throw e
}
var l = !!r  &&  i  &&  i(Object.prototype, "__proto__"),
c = Object,
s = c.getPrototypeOf;
e.exports = l  &&  "function"  ==  typeof l.get ? o([l.get]) : "function"  ==  typeof s  &&  function(e) {

    return s(null  ==  e ? e : c(e))
}
}
