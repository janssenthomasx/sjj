/**
 * Module: module_988042
 * Original ID: 988042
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
l = r(t(247611)),
c = r(t(105089)),
s = r(t(472675)),
u = t(367524);
var d = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
f = i.forwardRef((function(e, n) {

    var t = e.prefixCls,
    r = e.tooltips,
    a = d(e, ["prefixCls", "tooltips"]),
    c = i.useContext(u.ConfigContext),
    f = c.getPrefixCls,
    p = c.direction,
    m = f("rate", t);
    return i.createElement(l.default, (0, o.default)({

        ref: n,
        characterRender: function(e, n) {

            var t = n.index;
            return r ? i.createElement(s.default, {

                title: r[t]
            }, e) : e
    }
}, a, {

prefixCls: m,
direction: p
}))
}));
f.displayName = "Rate",
f.defaultProps = {

    character: i.createElement(c.default, null)
};
n.default = f
}
