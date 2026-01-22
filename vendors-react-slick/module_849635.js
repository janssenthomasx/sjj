/**
 * Module: module_849635
 * Original ID: 849635
 */

(e, t, r) => {

    "use strict";
    var a = r(283673),
    n = r(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(r(1244)),
u = function(e, t) {

    if ("function"  ==  typeof WeakMap) var r = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        u,
        i = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  n(e)  &&  "function"  !=  typeof e) return i;
    if (o = t ? a : r) {

        if (o.has(e)) return o.get(e);
        o.set(e, i)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((u = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (u.get  ||  u.set) ? o(i, l, u) : i[l] = e[l]);
return i
}(e, t)
}(r(304883)),
i = a(r(490380)),
l = a(r(445959));
var c = function(e, t) {

    return u.createElement(l.default, (0, o.default)((0, o.default)({
    }, e), {
}, {

ref: t,
icon: i.default
}))
},
f = u.forwardRef(c);
t.default = f
}
