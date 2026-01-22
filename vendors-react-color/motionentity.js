/**
 * Module: MotionEntity
 * Original ID: 879483
 * Exports: MotionEntity, MOTION_KEY
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.MotionEntity = t.MOTION_KEY = void 0,
t.getMinimumRangeTransitionRange = g;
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
c = r(n(9430)),
s = r(n(536269)),
f = n(312018),
d = n(984649);
var p = {

    width: 0,
    height: 0,
    display: "flex",
    overflow: "hidden",
    opacity: 0,
    border: 0,
    padding: 0,
    margin: 0
},
v = function() {
},
h = t.MOTION_KEY = "RC_TREE_MOTION_".concat(Math.random()),
y = {

    key: h
},
m = {

    parent: null,
    children: [],
    pos: (t.MotionEntity = {

        key: h,
        level: 0,
        index: 0,
        pos: "0",
        node: y
    }).pos,
data: y,
isStart: [],
isEnd: []
};

function g(e, t, n, r) {

    return !1  ! ==   t  &&  n ? e.slice(0, Math.ceil(n / r) + 1) : e
}

function b(e) {

    var t = e.data.key,
    n = e.pos;
    return (0, d.getKey)(t, n)
}
var w = function(e, t) {

    var n = e.prefixCls,
    r = e.data,
    a = (e.selectable, e.checkable, e.expandedKeys),
    y = e.selectedKeys,
    w = e.checkedKeys,
    k = e.loadedKeys,
    C = e.loadingKeys,
    E = e.halfCheckedKeys,
    x = e.keyEntities,
    _ = e.disabled,
    O = e.dragging,
    P = e.dragOverNodeKey,
    M = e.dropPosition,
    S = e.motion,
    N = e.height,
    D = e.itemHeight,
    j = e.virtual,
    T = e.focusable,
    R = e.activeItem,
    A = e.focused,
    I = e.tabIndex,
    W = e.onKeyDown,
    K = e.onFocus,
    L = e.onBlur,
    F = e.onActiveChange,
    V = e.onListChangeStart,
    H = e.onListChangeEnd,
    B = (0, l.default)(e, ["prefixCls", "data", "selectable", "checkable", "expandedKeys", "selectedKeys", "checkedKeys", "loadedKeys", "loadingKeys", "halfCheckedKeys", "keyEntities", "disabled", "dragging", "dragOverNodeKey", "dropPosition", "motion", "height", "itemHeight", "virtual", "focusable", "activeItem", "focused", "tabIndex", "onKeyDown", "onFocus", "onBlur", "onActiveChange", "onListChangeStart", "onListChangeEnd"]),
    U = u.useRef(null),
    z = u.useRef(null);
    u.useImperativeHandle(t, (function() {

        return {

            scrollTo: function(e) {

                U.current.scrollTo(e)
            },
        getIndentWidth: function() {

            return z.current.offsetWidth
        }
}
}));
var Y = u.useState(a),
G = (0, i.default)(Y, 2),
X = G[0],
$ = G[1],
q = u.useState(r),
Q = (0, i.default)(q, 2),
Z = Q[0],
J = Q[1],
ee = u.useState(r),
te = (0, i.default)(ee, 2),
ne = te[0],
re = te[1],
ae = u.useState([]),
oe = (0, i.default)(ae, 2),
ie = oe[0],
le = oe[1],
ue = u.useState(null),
ce = (0, i.default)(ue, 2),
se = ce[0],
fe = ce[1];

function de() {

    J(r),
    re(r),
    le([]),
    fe(null),
    H()
}
u.useEffect((function() {

    $(a);
    var e = (0, f.findExpandedKeys)(X, a);
    if (null  ! ==   e.key)
    if (e.add) {

        var t = Z.findIndex((function(t) {

            return t.data.key   == =  e.key
        })),
    n = g((0, f.getExpandRange)(Z, r, e.key), j, N, D),
    o = Z.slice();
    o.splice(t + 1, 0, m), re(o), le(n), fe("show")
} else {

var i = r.findIndex((function(t) {

    return t.data.key   == =  e.key
})),
l = g((0, f.getExpandRange)(r, Z, e.key), j, N, D),
u = r.slice();
u.splice(i + 1, 0, m), re(u), le(l), fe("hide")
}
else Z  ! ==   r  &&  (J(r), re(r))
}), [a, r]),
u.useEffect((function() {

    O  ||  de()
}), [O]);
var pe = S ? ne : r,
ve = {

    expandedKeys: a,
    selectedKeys: y,
    loadedKeys: k,
    loadingKeys: C,
    checkedKeys: w,
    halfCheckedKeys: E,
    dragOverNodeKey: P,
    dropPosition: M,
    keyEntities: x
};
return u.createElement(u.Fragment, null, A  &&  R  &&  u.createElement("span", {

    style: p,
    "aria-live": "assertive"
}, function(e) {

for (var t = String(e.data.key), n = e; n.parent;) n = n.parent, t = "".concat(n.data.key, " > ").concat(t);
return t
}(R)), u.createElement("div", {

role: "tree"
}, u.createElement("input", {

style: p,
disabled: !1   == =  T  ||  _,
tabIndex: !1  ! ==   T ? I : null,
onKeyDown: W,
onFocus: K,
onBlur: L,
value: "",
onChange: v
})), u.createElement("div", {

className: "".concat(n, "-treenode"),
"aria-hidden": !0,
style: {

    position: "absolute",
    pointerEvents: "none",
    visibility: "hidden",
    height: 0,
    overflow: "hidden"
}
}, u.createElement("div", {

className: "".concat(n, "-indent")
}, u.createElement("div", {

ref: z,
className: "".concat(n, "-indent-unit")
}))), u.createElement(c.default, (0, o.default)({
}, B, {

data: pe,
itemKey: b,
height: N,
fullHeight: !1,
virtual: j,
itemHeight: D,
prefixCls: "".concat(n, "-list"),
ref: U
}), (function(e) {

var t = e.pos,
n = e.data,
r = n.key,
a = (0, l.default)(n, ["key"]),
i = e.isStart,
c = e.isEnd,
f = (0, d.getKey)(r, t);
delete a.children;
var p = (0, d.getTreeNodeProps)(f, ve);
return u.createElement(s.default, (0, o.default)({
}, a, p, {

active: !!R  &&  r   == =  R.data.key,
pos: t,
data: e.data,
isStart: i,
isEnd: c,
motion: S,
motionNodes: r   == =  h ? ie : null,
motionType: se,
onMotionStart: V,
onMotionEnd: de,
treeNodeRequiredProps: ve,
onMouseMove: function() {

    F(null)
}
}))
})))
},
k = u.forwardRef(w);
k.displayName = "NodeList";
t.default = k
}
