/**
 * Module: module_874813
 * Original ID: 874813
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
d = r(n(156595)),
p = n(941113),
v = n(837631);
var h = ["className",
    "style",
    "motion",
    "motionNodes",
    "motionType",
    "onMotionStart",
    "onMotionEnd",
    "active",
    "treeNodeRequiredProps"],
y = ["key"],
m = function(e, t) {

    var n = e.className,
    r = e.style,
    a = e.motion,
    m = e.motionNodes,
    g = e.motionType,
    b = e.onMotionStart,
    w = e.onMotionEnd,
    k = e.active,
    C = e.treeNodeRequiredProps,
    E = (0, l.default)(e, h),
    x = c.useState(!0),
    _ = (0, i.default)(x, 2),
    O = _[0],
    P = _[1],
    M = c.useContext(v.TreeContext).prefixCls,
    S = c.useRef(!1),
    N = function() {

        S.current  ||  w(),
        S.current = !0
    };
return (0, u.useEffect)((function() {

    m  &&  "hide"   == =  g  &&  O  &&  P(!1)
}), [m]),
(0, u.useEffect)((function() {

    return m  &&  b(),
    function() {

        m  &&  N()
    }
}), []),
m ? c.createElement(f.default, (0, o.default)({

    ref: t,
    visible: O
}, a, {

motionAppear: "show"   == =  g,
onAppearEnd: N,
onLeaveEnd: N
}), (function(e, t) {

var n = e.className,
r = e.style;
return c.createElement("div", {

    ref: t,
    className: (0, s.default)("".concat(M, "-treenode-motion"), n),
    style: r
}, m.map((function(e) {

var t = e.data,
n = t.key,
r = (0, l.default)(t, y),
a = e.isStart,
i = e.isEnd;
delete r.children;
var u = (0, p.getTreeNodeProps)(n, C);
return c.createElement(d.default, (0, o.default)({
}, r, u, {

active: k,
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
}, E, {

active: k
}))
};
m.displayName = "MotionTreeNode";
var g = c.forwardRef(m);
t.default = g
}
