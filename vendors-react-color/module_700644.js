/**
 * Module: module_700644
 * Original ID: 700644
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883)),
l = r(n(14624)),
u = n(703701),
c = r(n(967297));
var s = i.forwardRef((function(e, t) {

    var n = e.visible,
    r = e.overlay,
    a = i.useRef(null),
    s = (0, u.composeRef)(t, a),
    f = i.useRef(null);

    function d() {

        c.default.cancel(f.current)
    }
return i.useEffect((function() {

    return n ? f.current = (0, c.default)((function() {

        var e;
        null   == =  (e = a.current)  ||  void 0   == =  e  ||  e.forcePopupAlign()
    })) : d(), d
}), [n, r]), i.createElement(l.default, (0, o.default)({

ref: s
}, e))
}));
t.default = s
}
