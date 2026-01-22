/**
 * Module: module_565065
 * Original ID: 565065
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function(e, n, t) {

    var r = o.useRef({

        errors: e,
        visible: !!e.length
    }),
a = (0, i.default)(),
l = function() {

    var t = r.current.visible,
    o = !!e.length,
    i = r.current.errors;
    r.current.errors = e,
    r.current.visible = o,
    t  ! ==   o ? n(o) : (i.length  ! ==   e.length  ||  i.some((function(n, t) {

        return n  ! ==   e[t]
    })))  &&  a()
};
o.useEffect((function() {

    if (!t) {

        var e = setTimeout(l, 10);
        return function() {

            return clearTimeout(e)
        }
}
}), [e]),
t  &&  l();
return [r.current.visible,
    r.current.errors]
};
var o = function(e, n) {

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
i = r(t(952791))
}
