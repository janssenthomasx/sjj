/**
 * Module: module_500737
 * Original ID: 500737
 */

(e, t, r) => {

    "use strict";
    var a = r(283673),
    n = r(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
    },
t = e.scriptUrl,
r = e.extraCommonProps,
a = void 0   == =  r ? {
} : r;
t  &&  "undefined"  !=  typeof document  &&  "undefined"  !=  typeof window  &&  "function"  ==  typeof document.createElement  &&  (Array.isArray(t) ? d(t.reverse()) : d([t]));
var n = i.forwardRef((function(e, t) {

    var r = e.type,
    n = e.children,
    f = (0, u.default)(e, c),
    d = null;
    return e.type  &&  (d = i.createElement("use", {

        xlinkHref: "#".concat(r)
    })), n  &&  (d = n), i.createElement(l.default, (0, o.default)((0, o.default)((0, o.default)({
}, a), f), {
}, {

ref: t
}), d)
}));
return n.displayName = "Iconfont",
n
};
var o = a(r(1244)),
u = a(r(103002)),
i = function(e, t) {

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
l = a(r(62028));
var c = ["type",
    "children"],
f = new Set;

function d(e) {

    var t,
    r = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 0,
    a = e[r];
    if (t = a, Boolean("string"  ==  typeof t  &&  t.length  &&  !f.has(t))) {

        var n = document.createElement("script");
        n.setAttribute("src", a),
        n.setAttribute("data-namespace", a),
        e.length > r + 1  &&  (n.onload = function() {

            d(e, r + 1)
        }, n.onerror = function() {

        d(e, r + 1)
    }),
f.add(a),
document.body.appendChild(n)
}
}
}
