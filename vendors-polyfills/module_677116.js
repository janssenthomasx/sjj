/**
 * Module: module_677116
 * Original ID: 677116
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function() {

    var e = i.useContext(c.FormContext).itemRef,
    n = i.useRef({
    });
return function(t, r) {

    var a = r  &&  "object"   == =  (0, o.default)(r)  &&  r.ref,
    i = t.join("_");
    return n.current.name   == =  i  &&  n.current.originRef   == =  a  ||  (n.current.name = i, n.current.originRef = a, n.current.ref = (0, l.composeRef)(e(t), a)),
    n.current.ref
}
};
var o = r(t(336441)),
i = function(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = n ? r : t) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, n)
}(t(304883)),
l = t(703701),
c = t(650081)
}
