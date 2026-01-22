/**
 * Module: module_690400
 * Original ID: 690400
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
i = r(t(446170)),
l = r(t(34197)),
c = function(e, n) {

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
s = r(t(166861)),
u = r(t(502504)),
d = r(t(691307)),
f = r(t(646817)),
p = r(t(697159)),
m = t(367524),
h = r(t(420020)),
b = t(608650);
var g = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
};

function v(e, n, t, r) {

    var a = t.indexOf(e)   == =  t.length - 1,
    o = function(e, n) {

        if (!e.breadcrumbName) return null;
        var t = Object.keys(n).join("|");
        return e.breadcrumbName.replace(new RegExp(":(".concat(t, ")"), "g"), (function(e, t) {

            return n[t]  ||  e
        }))
}(e, n);
return a ? c.createElement("span", null, o) : c.createElement("a", {

    href: "#/".concat(r.join("/"))
}, o)
}
var y = function(e, n) {

    return e = (e  ||  "").replace(/^\//, ""),
    Object.keys(n).forEach((function(t) {

        e = e.replace(":".concat(t), n[t])
    })),
e
},
w = function(e) {

    var n,
    t = e.prefixCls,
    r = e.separator,
    a = void 0   == =  r ? "/" : r,
    f = e.style,
    w = e.className,
    x = e.routes,
    k = e.children,
    O = e.itemRender,
    E = void 0   == =  O ? v : O,
    C = e.params,
    P = void 0   == =  C ? {
    } : C,
_ = g(e, ["prefixCls", "separator", "style", "className", "routes", "children", "itemRender", "params"]),
M = c.useContext(m.ConfigContext),
j = M.getPrefixCls,
S = M.direction,
N = j("breadcrumb", t);
if (x  &&  x.length > 0) {

    var I = [];
    n = x.map((function(e) {

        var n, t = y(e.path, P);
        return t  &&  I.push(t), e.children  &&  e.children.length  &&  (n = c.createElement(p.default, null, e.children.map((function(e) {

            return c.createElement(p.default.Item, {

                key: e.path  ||  e.breadcrumbName
            }, E(e, P, x, function(e) {

            var n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "",
            t = arguments.length > 2 ? arguments[2] : void 0,
            r = (0, l.default)(e),
            a = y(n, t);
            return a  &&  r.push(a), r
        }(I, e.path, P)))
})))), c.createElement(d.default, {

overlay: n,
separator: a,
key: t  ||  e.breadcrumbName
}, E(e, P, x, I))
}))
} else k  &&  (n = (0, u.default)(k).map((function(e, n) {

return e ? ((0, h.default)(e.type  &&  (!0   == =  e.type.__ANT_BREADCRUMB_ITEM  ||  !0   == =  e.type.__ANT_BREADCRUMB_SEPARATOR), "Breadcrumb", "Only accepts Breadcrumb.Item and Breadcrumb.Separator as it's children"), (0, b.cloneElement)(e, {

    separator: a,
    key: n
})) : e
})));
var T = (0, s.default)(N, (0, i.default)({
}, "".concat(N, "-rtl"), "rtl"   == =  S), w);
return c.createElement("div", (0, o.default)({

    className: T,
    style: f
}, _), n)
};
w.Item = d.default,
w.Separator = f.default;
n.default = w
}
