/**
 * Module: module_106288
 * Original ID: 106288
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
l = h(t(304883)),
c = h(t(743633)),
s = r(t(166861)),
u = r(t(458984)),
d = r(t(906899)),
f = r(t(827035)),
p = r(t(420020)),
m = t(367524);

function h(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return (h = function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o, i, l = {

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
})(e, n)
}
var b = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
};

function g(e) {

    var n,
    t,
    r = e.type,
    a = e.className,
    h = e.size,
    g = e.onEdit,
    v = e.hideAdd,
    y = e.centered,
    w = e.addIcon,
    x = b(e, ["type", "className", "size", "onEdit", "hideAdd", "centered", "addIcon"]),
    k = x.prefixCls,
    O = l.useContext(m.ConfigContext),
    E = O.getPrefixCls,
    C = O.direction,
    P = E("tabs", k);
    return "editable-card"   == =  r  &&  (t = {

        onEdit: function(e, n) {

            var t = n.key,
            r = n.event;
            null  ==  g  ||  g("add"   == =  e ? r : t, e)
        },
    removeIcon: l.createElement(f.default, null),
    addIcon: w  ||  l.createElement(d.default, null),
    showAdd: !0  ! ==   v
}),
(0, p.default)(!("onPrevClick" in x)  &&  !("onNextClick" in x), "Tabs", "`onPrevClick` and `onNextClick` has been removed. Please use `onTabScroll` instead."),
l.createElement(c.default, (0, o.default)({

    direction: C
}, x, {

moreTransitionName: "slide-up",
className: (0, s.default)((n = {
}, (0, i.default)(n, "".concat(P, "-").concat(h), h), (0, i.default)(n, "".concat(P, "-card"), ["card", "editable-card"].includes(r)), (0, i.default)(n, "".concat(P, "-editable-card"), "editable-card"   == =  r), (0, i.default)(n, "".concat(P, "-centered"), y), n), a),
editable: t,
moreIcon: l.createElement(u.default, null),
prefixCls: P
}))
}
g.TabPane = c.TabPane;
n.default = g
}
