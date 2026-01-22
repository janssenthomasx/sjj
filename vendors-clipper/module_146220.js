/**
 * Module: module_146220
 * Original ID: 146220
 */

(A, t, e) => {

    "use strict";
    var r = e(639432),
    n = {

        childContextTypes: !0,
        contextType: !0,
        contextTypes: !0,
        defaultProps: !0,
        displayName: !0,
        getDefaultProps: !0,
        getDerivedStateFromError: !0,
        getDerivedStateFromProps: !0,
        mixins: !0,
        propTypes: !0,
        type: !0
    },
i = {

    name: !0,
    length: !0,
    prototype: !0,
    caller: !0,
    callee: !0,
    arguments: !0,
    arity: !0
},
o = {

    $$typeof: !0,
    compare: !0,
    defaultProps: !0,
    displayName: !0,
    propTypes: !0,
    type: !0
},
a = {
};

function g(A) {

    return r.isMemo(A) ? o : a[A.$$typeof]  ||  n
}
a[r.ForwardRef] = {

    $$typeof: !0,
    render: !0,
    defaultProps: !0,
    displayName: !0,
    propTypes: !0
},
a[r.Memo] = o;
var I = Object.defineProperty,
s = Object.getOwnPropertyNames,
u = Object.getOwnPropertySymbols,
C = Object.getOwnPropertyDescriptor,
f = Object.getPrototypeOf,
c = Object.prototype;
A.exports = function A(t, e, r) {

    if ("string"  !=  typeof e) {

        if (c) {

            var n = f(e);
            n  &&  n  ! ==   c  &&  A(t, n, r)
        }
    var o = s(e);
    u  &&  (o = o.concat(u(e)));
    for (var a = g(t), l = g(e), B = 0; B < o.length; ++B) {

        var Q = o[B];
        if (!(i[Q]  ||  r  &&  r[Q]  ||  l  &&  l[Q]  ||  a  &&  a[Q])) {

            var E = C(e, Q);
            try {

                I(t, Q, E)
            } catch (A) {
        }
}
}
}
return t
}
}
