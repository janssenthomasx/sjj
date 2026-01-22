/**
 * Module: module_269657
 * Original ID: 269657
 */

(A, t, e) => {

    "use strict";
    e.r(t),
    e.d(t, {

        default: () => y
    });
const r = "object"  ==  typeof global  &&  global  &&  global.Object   == =  Object  &&  global;
var n = "object"  ==  typeof self  &&  self  &&  self.Object   == =  Object  &&  self;
const i = (r  ||  n  ||  Function("return this")()).Symbol;
var o = Object.prototype,
a = o.hasOwnProperty,
g = o.toString,
I = i ? i.toStringTag : void 0;
const s = function(A) {

    var t = a.call(A, I),
    e = A[I];
    try {

        A[I] = void 0;
        var r = !0
    } catch (A) {
}
var n = g.call(A);
return r  &&  (t ? A[I] = e : delete A[I]),
n
};
var u = Object.prototype.toString;
const C = function(A) {

    return u.call(A)
};
var f = i ? i.toStringTag : void 0;
const c = function(A) {

    return null  ==  A ? void 0   == =  A ? "[object Undefined]" : "[object Null]" : f  &&  f in Object(A) ? s(A) : C(A)
};
const l = function(A, t) {

    return function(e) {

        return A(t(e))
    }
}(Object.getPrototypeOf, Object);
const B = function(A) {

    return null  !=  A  &&  "object"  ==  typeof A
};
var Q = Function.prototype,
E = Object.prototype,
h = Q.toString,
p = E.hasOwnProperty,
d = h.call(Object);
const y = function(A) {

    if (!B(A)  ||  "[object Object]"  !=  c(A)) return !1;
    var t = l(A);
    if (null   == =  t) return !0;
    var e = p.call(t, "constructor")  &&  t.constructor;
    return "function"  ==  typeof e  &&  e instanceof e  &&  h.call(e)  ==  d
}
}
