/**
 * Module: module_536269
 * Original ID: 536269
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(33557)),
l = r(n(103002)),
u = function(e, t) {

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
c = u,
s = r(n(166861)),
f = r(n(652917)),
d = r(n(856931)),
p = n(984649),
v = n(918799);
var h = function(e, t) {

    var n = e.className,
    r = e.style,
    a = e.motion,
    h = e.motionNodes,
    y = e.motionType,
    m = e.onMotionStart,
    g = e.onMotionEnd,
    b = e.active,
    w = e.treeNodeRequiredProps,
    k = (0, l.default)(e, ["className", "style", "motion", "motionNodes", "motionType", "onMotionStart", "onMotionEnd", "active", "treeNodeRequiredProps"]),
    C = c.useState(!0),
    E = (0, i.default)(C, 2),
    x = E[0],
    _ = E[1],
    O = c.useContext(v.TreeContext).prefixCls,
    P = c.useRef(!1),
    M = function() {

        P.current  ||  g(),
        P.current = !0
    };
return (0, u.useEffect)((function() {

    h  &&  "hide"   == =  y  &&  x  &&  _(!1)
}), [h]),
(0, u.useEffect)((function() {

    return h  &&  m(),
    function() {

        h  &&  M()
    }
}), []),
h ? c.createElement(f.default, (0, o.default)({

    ref: t,
    visible: x
}, a, {

motionAppear: "show"   == =  y,
onAppearEnd: M,
onLeaveEnd: M
}), (function(e, t) {

var n = e.className,
r = e.style;
return c.createElement("div", {

    ref: t,
    className: (0, s.default)("".concat(O, "-treenode-motion"), n),
    style: r
}, h.map((function(e) {

var t = e.data,
n = t.key,
r = (0, l.default)(t, ["key"]),
a = e.isStart,
i = e.isEnd;
delete r.children;
var u = (0, p.getTreeNodeProps)(n, w);
return c.createElement(d.default, (0, o.default)({
}, r, u, {

active: b,
data: e.data,
key: n,
isStart: a,
isEnd: i
}))
})))
})) : c.createElement(d.default, (0, o.default)({

domRef: t,
className: n,
style: r
}, k, {

active: b
}))
};
h.displayName = "MotionTreeNode";
var y = c.forwardRef(h);
t.default = y
}
