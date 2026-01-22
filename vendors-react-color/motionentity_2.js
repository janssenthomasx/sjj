/**
 * Module: MotionEntity
 * Original ID: 249931
 * Exports: MotionEntity, MOTION_KEY
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.MotionEntity = t.MOTION_KEY = void 0,
t.getMinimumRangeTransitionRange = w;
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
s = r(n(874813)),
f = n(300994),
d = n(941113);
var p = ["prefixCls",
    "data",
    "selectable",
    "checkable",
    "expandedKeys",
    "selectedKeys",
    "checkedKeys",
    "loadedKeys",
    "loadingKeys",
    "halfCheckedKeys",
    "keyEntities",
    "disabled",
    "dragging",
    "dragOverNodeKey",
    "dropPosition",
    "motion",
    "height",
    "itemHeight",
    "virtual",
    "focusable",
    "activeItem",
    "focused",
    "tabIndex",
    "onKeyDown",
    "onFocus",
    "onBlur",
    "onActiveChange",
    "onListChangeStart",
    "onListChangeEnd"],
v = ["key"],
h = {

    width: 0,
    height: 0,
    display: "flex",
    overflow: "hidden",
    opacity: 0,
    border: 0,
    padding: 0,
    margin: 0
},
y = function() {
},
m = t.MOTION_KEY = "RC_TREE_MOTION_".concat(Math.random()),
g = {

    key: m
},
b = {

    parent: null,
    children: [],
    pos: (t.MotionEntity = {

        key: m,
        level: 0,
        index: 0,
        pos: "0",
        node: g
    }).pos,
data: g,
isStart: [],
isEnd: []
};

function w(e, t, n, r) {

    return !1  ! ==   t  &&  n ? e.slice(0, Math.ceil(n / r) + 1) : e
}

function k(e) {

    var t = e.data.key,
    n = e.pos;
    return (0, d.getKey)(t, n)
}
var C = function(e, t) {

    var n = e.prefixCls,
    r = e.data,
    a = (e.selectable, e.checkable, e.expandedKeys),
    g = e.selectedKeys,
    C = e.checkedKeys,
    E = e.loadedKeys,
    x = e.loadingKeys,
    _ = e.halfCheckedKeys,
    O = e.keyEntities,
    P = e.disabled,
    M = e.dragging,
    S = e.dragOverNodeKey,
    N = e.dropPosition,
    D = e.motion,
    j = e.height,
    T = e.itemHeight,
    R = e.virtual,
    A = e.focusable,
    I = e.activeItem,
    W = e.focused,
    K = e.tabIndex,
    L = e.onKeyDown,
    F = e.onFocus,
    V = e.onBlur,
    H = e.onActiveChange,
    B = e.onListChangeStart,
    U = e.onListChangeEnd,
    z = (0, l.default)(e, p),
    Y = u.useRef(null),
    G = u.useRef(null);
    u.useImperativeHandle(t, (function() {

        return {

            scrollTo: function(e) {

                Y.current.scrollTo(e)
            },
        getIndentWidth: function() {

            return G.current.offsetWidth
        }
}
}));
var X = u.useState(a),
$ = (0, i.default)(X, 2),
q = $[0],
Q = $[1],
Z = u.useState(r),
J = (0, i.default)(Z, 2),
ee = J[0],
te = J[1],
ne = u.useState(r),
re = (0, i.default)(ne, 2),
ae = re[0],
oe = re[1],
ie = u.useState([]),
le = (0, i.default)(ie, 2),
ue = le[0],
ce = le[1],
se = u.useState(null),
fe = (0, i.default)(se, 2),
de = fe[0],
pe = fe[1];

function ve() {

    te(r),
    oe(r),
    ce([]),
    pe(null),
    U()
}
u.useEffect((function() {

    Q(a);
    var e = (0, f.findExpandedKeys)(q, a);
    if (null  ! ==   e.key)
    if (e.add) {

        var t = ee.findIndex((function(t) {

            return t.data.key   == =  e.key
        })),
    n = w((0, f.getExpandRange)(ee, r, e.key), R, j, T),
    o = ee.slice();
    o.splice(t + 1, 0, b), oe(o), ce(n), pe("show")
} else {

var i = r.findIndex((function(t) {

    return t.data.key   == =  e.key
})),
l = w((0, f.getExpandRange)(r, ee, e.key), R, j, T),
u = r.slice();
u.splice(i + 1, 0, b), oe(u), ce(l), pe("hide")
}
else ee  ! ==   r  &&  (te(r), oe(r))
}), [a, r]),
u.useEffect((function() {

    M  ||  ve()
}), [M]);
var he = D ? ae : r,
ye = {

    expandedKeys: a,
    selectedKeys: g,
    loadedKeys: E,
    loadingKeys: x,
    checkedKeys: C,
    halfCheckedKeys: _,
    dragOverNodeKey: S,
    dropPosition: N,
    keyEntities: O
};
return u.createElement(u.Fragment, null, W  &&  I  &&  u.createElement("span", {

    style: h,
    "aria-live": "assertive"
}, function(e) {

for (var t = String(e.data.key), n = e; n.parent;) n = n.parent, t = "".concat(n.data.key, " > ").concat(t);
return t
}(I)), u.createElement("div", {

role: "tree"
}, u.createElement("input", {

style: h,
disabled: !1   == =  A  ||  P,
tabIndex: !1  ! ==   A ? K : null,
onKeyDown: L,
onFocus: F,
onBlur: V,
value: "",
onChange: y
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

ref: G,
className: "".concat(n, "-indent-unit")
}))), u.createElement(c.default, (0, o.default)({
}, z, {

data: he,
itemKey: k,
height: j,
fullHeight: !1,
virtual: R,
itemHeight: T,
prefixCls: "".concat(n, "-list"),
ref: Y
}), (function(e) {

var t = e.pos,
n = e.data,
r = n.key,
a = (0, l.default)(n, v),
i = e.isStart,
c = e.isEnd,
f = (0, d.getKey)(r, t);
delete a.children;
var p = (0, d.getTreeNodeProps)(f, ye);
return u.createElement(s.default, (0, o.default)({
}, a, p, {

active: !!I  &&  r   == =  I.data.key,
pos: t,
data: e.data,
isStart: i,
isEnd: c,
motion: D,
motionNodes: r   == =  m ? ue : null,
motionType: de,
onMotionStart: B,
onMotionEnd: ve,
treeNodeRequiredProps: ye,
onMouseMove: function() {

    H(null)
}
}))
})))
},
E = u.forwardRef(C);
E.displayName = "NodeList";
t.default = E
}
