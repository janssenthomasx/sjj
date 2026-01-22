/**
 * Module: module_610323
 * Original ID: 610323
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.dontSetMe = function(e, t, n) {

    if (e[t]) return new Error("Invalid prop ".concat(t, " passed to ").concat(n, " - do not set this, set it on the child."))
},
t.findInArray = function(e, t) {

    for (var n = 0, r = e.length; n < r; n++)
    if (t.apply(t, [e[n], n, e])) return e[n]
},
t.int = function(e) {

    return parseInt(e, 10)
},
t.isFunction = function(e) {

    return "function"  ==  typeof e  ||  "[object Function]"   == =  Object.prototype.toString.call(e)
},
t.isNum = function(e) {

    return "number"  ==  typeof e  &&  !isNaN(e)
}
}
