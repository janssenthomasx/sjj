/**
 * Module: module_184380
 * Original ID: 184380
 */

e => {

    "use strict";
    var n = Object.prototype.toString,
    t = Math.max,
    r = function(e, n) {

        for (var t = [], r = 0; r < e.length; r  +=  1) t[r] = e[r];
        for (var a = 0; a < n.length; a  +=  1) t[a + e.length] = n[a];
        return t
    };
e.exports = function(e) {

    var a = this;
    if ("function"  !=  typeof a  ||  "[object Function]"  ! ==   n.apply(a)) throw new TypeError("Function.prototype.bind called on incompatible " + a);
    for (var o, i = function(e, n) {

        for (var t = [], r = n  ||  0, a = 0; r < e.length; r  +=  1, a  +=  1) t[a] = e[r];
        return t
    }(arguments, 1), l = t(0, a.length - i.length), c = [], s = 0; s < l; s++) c[s] = "$" + s;
if (o = Function("binder", "return function (" + function(e, n) {

    for (var t = "", r = 0; r < e.length; r  +=  1) t  +=  e[r], r + 1 < e.length  &&  (t  +=  n);
    return t
}(c, ", ") + "){

return binder.apply(this, arguments);

}")((function() {

if (this instanceof o) {

    var n = a.apply(this, r(i, arguments));
    return Object(n)   == =  n ? n : this
}
return a.apply(e, r(i, arguments))
})), a.prototype) {

var u = function() {
};
u.prototype = a.prototype,
o.prototype = new u,
u.prototype = null
}
return o
}
}
