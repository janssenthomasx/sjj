/**
 * Module: module_722315
 * Original ID: 722315
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t) {

    var n = "object"   == =  (0, o.default)(e) ? e : {
    },
r = n.offsetHeader,
a = void 0   == =  r ? 0 : r,
u = n.offsetScroll,
c = void 0   == =  u ? 0 : u,
s = n.getContainer,
f = (void 0   == =  s ? function() {

    return l
} : s)()  ||  l;
return i.useMemo((function() {

    var n = !!e;
    return {

        isSticky: n,
        stickyClassName: n ? "".concat(t, "-sticky-header") : "",
        offsetHeader: a,
        offsetScroll: c,
        container: f
    }
}), [c, a, t, f])
};
var o = r(n(336441)),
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
}(n(304883));
var l = (0, r(n(953196)).default)() ? window : null
}
