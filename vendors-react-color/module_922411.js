/**
 * Module: module_922411
 * Original ID: 922411
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
Object.defineProperty(t, "_rs", {

    enumerable: !0,
    get: function() {

        return s._rs
    }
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
l = r(n(502504)),
u = (n(948284), r(n(614450))),
c = n(55219),
s = n(21739);

function f(e, t) {

    var n = e.children;
    return ("function"  ==  typeof n ? [n] : (0, l.default)(n)).map((function(n, r) {

        var a = (null  ==  n ? void 0 : n.key)  ||  "".concat("rc-observer-key", "-").concat(r);
        return i.createElement(u.default, (0, o.default)({
        }, e, {

        key: a,
        ref: 0   == =  r ? t : void 0
    }), n)
}))
}
var d = i.forwardRef(f);
d.Collection = c.Collection;
t.default = d
}
