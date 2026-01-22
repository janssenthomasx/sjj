/**
 * Module: module_877451
 * Original ID: 877451
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(446170)),
i = r(t(34197)),
l = r(t(564919)),
c = r(t(33557)),
s = function(e, n) {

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
u = r(t(166861)),
d = r(t(388160)),
f = t(10619),
p = t(984649),
m = r(t(273077)),
h = r(t(145519)),
b = r(t(55215)),
g = t(367524),
v = r(t(503298)),
y = t(447648);
var w = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
};

function x(e) {

    var n = e.isLeaf,
    t = e.expanded;
    return n ? s.createElement(m.default, null) : t ? s.createElement(h.default, null) : s.createElement(b.default, null)
}

function k(e) {

    var n = e.treeData,
    t = e.children;
    return n  ||  (0, p.convertTreeToData)(t)
}
var O = function(e, n) {

    var t = e.defaultExpandAll,
    r = e.defaultExpandParent,
    a = e.defaultExpandedKeys,
    m = w(e, ["defaultExpandAll", "defaultExpandParent", "defaultExpandedKeys"]),
    h = s.useRef(),
    b = s.useRef(),
    O = s.createRef();
    s.useImperativeHandle(n, (function() {

        return O.current
    }));
var E,
C = s.useState(m.selectedKeys  ||  m.defaultSelectedKeys  ||  []),
P = (0, c.default)(C, 2),
_ = P[0],
M = P[1],
j = s.useState((E = (0, p.convertDataToEntities)(k(m)).keyEntities, t ? Object.keys(E) : r ? (0, f.conductExpandParent)(m.expandedKeys  ||  a, E) : m.expandedKeys  ||  a)),
S = (0, c.default)(j, 2),
N = S[0],
I = S[1];
s.useEffect((function() {

    "selectedKeys" in m  &&  M(m.selectedKeys)
}), [m.selectedKeys]),
s.useEffect((function() {

    "expandedKeys" in m  &&  I(m.expandedKeys)
}), [m.expandedKeys]);
var T = (0, d.default)((function(e, n) {

    n.isLeaf  ||  e.shiftKey  ||  e.metaKey  ||  e.ctrlKey  ||  O.current.onNodeExpand(e, n)
}), 200, {

leading: !0
}),
D = s.useContext(g.ConfigContext),
R = D.getPrefixCls,
z = D.direction,
A = m.prefixCls,
W = m.className,
L = w(m, ["prefixCls", "className"]),
F = R("tree", A),
B = (0, u.default)("".concat(F, "-directory"), (0, o.default)({
}, "".concat(F, "-directory-rtl"), "rtl"   == =  z), W);
return s.createElement(v.default, (0, l.default)({

    icon: x,
    ref: O,
    blockNode: !0
}, L, {

prefixCls: F,
className: B,
expandedKeys: N,
selectedKeys: _,
onSelect: function(e, n) {

    var t, r = m.multiple,
    a = n.node,
    o = n.nativeEvent,
    c = a.key,
    s = void 0   == =  c ? "" : c,
    u = k(m),
    d = (0, l.default)((0, l.default)({
    }, n), {

    selected: !0
}),
f = o.ctrlKey  ||  o.metaKey,
p = o.shiftKey;
r  &&  f ? (t = e, h.current = s, b.current = t, d.selectedNodes = (0, y.convertDirectoryKeysToNodes)(u, t)) : r  &&  p ? (t = Array.from(new Set([].concat((0, i.default)(b.current  ||  []), (0, i.default)((0, y.calcRangeKeys)({

    treeData: u,
    expandedKeys: N,
    startKey: s,
    endKey: h.current
}))))), d.selectedNodes = (0, y.convertDirectoryKeysToNodes)(u, t)) : (t = [s], h.current = s, b.current = t, d.selectedNodes = (0, y.convertDirectoryKeysToNodes)(u, t)), m.onSelect  &&  m.onSelect(t, d), "selectedKeys" in m  ||  M(t)
},
onClick: function(e, n) {

    "click"   == =  m.expandAction  &&  T(e, n), m.onClick  &&  m.onClick(e, n)
},
onDoubleClick: function(e, n) {

    "doubleClick"   == =  m.expandAction  &&  T(e, n), m.onDoubleClick  &&  m.onDoubleClick(e, n)
},
onExpand: function(e, n) {

    if ("expandedKeys" in m  ||  I(e), m.onExpand) return m.onExpand(e, n)
}
}))
},
E = s.forwardRef(O);
E.displayName = "DirectoryTree",
E.defaultProps = {

    showIcon: !0,
    expandAction: "click"
};
n.default = E
}
