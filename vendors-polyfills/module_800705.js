/**
 * Module: module_800705
 * Original ID: 800705
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(564919)),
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
l = i,
c = t(703701),
s = r(t(967297)),
u = r(t(472675));
var d = l.forwardRef((function(e, n) {

    var t = e.visible,
    r = (0, i.useRef)(null),
    a = (0, i.useRef)(null);

    function d() {

        s.default.cancel(a.current), a.current = null
    }

function f() {

    a.current = (0, s.default)((function() {

        var e;
        null   == =  (e = r.current)  ||  void 0   == =  e  ||  e.forcePopupAlign(), a.current = null, f()
    }))
}
return l.useEffect((function() {

    return t ? f() : d(), d
}), [t]), l.createElement(u.default, (0, o.default)({

ref: (0, c.composeRef)(r, n)
}, e))
}));
n.default = d
}
