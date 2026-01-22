/**
 * Module: module_719033
 * Original ID: 719033
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(446170)),
l = r(n(33557)),
u = r(n(336441)),
c = r(n(103002)),
s = r(n(1244)),
f = function(e, t) {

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
d = f,
p = r(n(166861)),
v = r(n(502504)),
h = r(n(926108)),
y = r(n(915795)),
m = r(n(945894)),
g = r(n(651869)),
b = r(n(439680)),
w = r(n(954151));
var k = 0;

function C(e, t) {

    var n,
    r,
    a = e.id,
    b = e.prefixCls,
    C = void 0   == =  b ? "rc-tabs" : b,
    E = e.className,
    x = e.children,
    _ = e.direction,
    O = e.activeKey,
    P = e.defaultActiveKey,
    M = e.editable,
    S = e.animated,
    N = void 0   == =  S ? {

        inkBar: !0,
        tabPane: !1
    } : S,
D = e.tabPosition,
j = void 0   == =  D ? "top" : D,
T = e.tabBarGutter,
R = e.tabBarStyle,
A = e.tabBarExtraContent,
I = e.locale,
W = e.moreIcon,
K = e.moreTransitionName,
L = e.destroyInactiveTabPane,
F = e.renderTabBar,
V = e.onChange,
H = e.onTabClick,
B = e.onTabScroll,
U = (0, c.default)(e, ["id", "prefixCls", "className", "children", "direction", "activeKey", "defaultActiveKey", "editable", "animated", "tabPosition", "tabBarGutter", "tabBarStyle", "tabBarExtraContent", "locale", "moreIcon", "moreTransitionName", "destroyInactiveTabPane", "renderTabBar", "onChange", "onTabClick", "onTabScroll"]),
z = function(e) {

    return (0, v.default)(e).map((function(e) {

        if (d.isValidElement(e)) {

            var t = void 0  ! ==   e.key ? String(e.key) : void 0;
            return (0, s.default)((0, s.default)({

                key: t
            }, e.props), {
        }, {

        node: e
    })
}
return null
})).filter((function(e) {

return e
}))
}(x),
Y = "rtl"   == =  _;
r = !1   == =  N ? {

    inkBar: !1,
    tabPane: !1
} : !0   == =  N ? {

inkBar: !0,
tabPane: !0
} : (0, s.default)({

inkBar: !0,
tabPane: !1
}, "object"   == =  (0, u.default)(N) ? N : {
});
var G = (0, f.useState)(!1),
X = (0, l.default)(G, 2),
$ = X[0],
q = X[1];
(0, f.useEffect)((function() {

    q((0, h.default)())
}), []);
var Q = (0, y.default)((function() {

    var e;
    return null   == =  (e = z[0])  ||  void 0   == =  e ? void 0 : e.key
}), {

value: O,
defaultValue: P
}),
Z = (0, l.default)(Q, 2),
J = Z[0],
ee = Z[1],
te = (0, f.useState)((function() {

    return z.findIndex((function(e) {

        return e.key   == =  J
    }))
})),
ne = (0, l.default)(te, 2),
re = ne[0],
ae = ne[1];
(0, f.useEffect)((function() {

    var e, t = z.findIndex((function(e) {

        return e.key   == =  J
    }));
- 1   == =  t  &&  (t = Math.max(0, Math.min(re, z.length - 1)), ee(null   == =  (e = z[t])  ||  void 0   == =  e ? void 0 : e.key));
ae(t)
}), [z.map((function(e) {

    return e.key
})).join("_"), J, re]);
var oe = (0, y.default)(null, {

    value: a
}),
ie = (0, l.default)(oe, 2),
le = ie[0],
ue = ie[1],
ce = j;
$  &&  !["left",
    "right"].includes(j)  &&  (ce = "top"),
(0, f.useEffect)((function() {

    a  ||  (ue("rc-tabs-".concat(k)), k  +=  1)
}), []);
var se,
fe = {

    id: le,
    activeKey: J,
    animated: r,
    tabPosition: ce,
    rtl: Y,
    mobile: $
},
de = (0, s.default)((0, s.default)({
}, fe), {
}, {

editable: M,
locale: I,
moreIcon: W,
moreTransitionName: K,
tabBarGutter: T,
onTabClick: function(e, t) {

    null  ==  H  ||  H(e, t), ee(e), null  ==  V  ||  V(e)
},
onTabScroll: B,
extra: A,
style: R,
panes: x
});
return se = F ? F(de, m.default) : d.createElement(m.default, de),
d.createElement(w.default.Provider, {

    value: {

        tabs: z,
        prefixCls: C
    }
}, d.createElement("div", (0, o.default)({

ref: t,
id: a,
className: (0, p.default)(C, "".concat(C, "-").concat(ce), (n = {
}, (0, i.default)(n, "".concat(C, "-mobile"), $), (0, i.default)(n, "".concat(C, "-editable"), M), (0, i.default)(n, "".concat(C, "-rtl"), Y), n), E)
}, U), se, d.createElement(g.default, (0, o.default)({

destroyInactiveTabPane: L
}, fe, {

animated: r
}))))
}
var E = d.forwardRef(C);
E.TabPane = b.default;
t.default = E
}
