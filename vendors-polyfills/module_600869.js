/**
 * Module: module_600869
 * Original ID: 600869
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function(e) {

    var n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
    },
t = n.getContainer,
r = void 0   == =  t ? function() {

    return window
} : t,
a = n.callback,
c = n.duration,
s = void 0   == =  c ? 450 : c,
u = r(),
d = (0, i.default)(u, !0),
f = Date.now();
(0, o.default)((function n() {

    var t = Date.now() - f,
    r = (0, l.easeInOutCubic)(t > s ? s : t, d, e, s);
    (0, i.isWindow)(u) ? u.scrollTo(window.pageXOffset, r): u instanceof HTMLDocument  ||  "HTMLDocument"   == =  u.constructor.name ? u.documentElement.scrollTop = r : u.scrollTop = r, t < s ? (0, o.default)(n) : "function"  ==  typeof a  &&  a()
}))
};
var o = r(t(967297)),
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
}(t(345072)),
l = t(640131)
}
