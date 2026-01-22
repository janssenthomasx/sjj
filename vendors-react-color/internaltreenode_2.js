/**
 * Module: InternalTreeNode
 * Original ID: 856931
 * Exports: InternalTreeNode
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.InternalTreeNode = void 0;
var o = r(n(564919)),
i = r(n(446170)),
l = r(n(103002)),
u = r(n(1244)),
c = r(n(929216)),
s = r(n(447006)),
f = r(n(43994)),
d = r(n(556071)),
p = r(n(664245)),
v = function(e, t) {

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
h = r(n(166861)),
y = n(918799),
m = n(10619),
g = r(n(302905)),
b = n(984649);
var w = "open",
k = "close",
C = t.InternalTreeNode = function(e) {

    (0, d.default)(n, e);
    var t = (0, p.default)(n);

    function n() {

        var e;
        return (0, c.default)(this, n),
        (e = t.apply(this, arguments)).state = {

            dragNodeHighlight: !1
        },
    e.onSelectorClick = function(t) {

        (0, e.props.context.onNodeClick)(t, (0, b.convertNodePropsToEventData)(e.props)),
        e.isSelectable() ? e.onSelect(t) : e.onCheck(t)
    },
e.onSelectorDoubleClick = function(t) {

    (0, e.props.context.onNodeDoubleClick)(t, (0, b.convertNodePropsToEventData)(e.props))
},
e.onSelect = function(t) {

    if (!e.isDisabled()) {

        var n = e.props.context.onNodeSelect;
        t.preventDefault(),
        n(t, (0, b.convertNodePropsToEventData)(e.props))
    }
},
e.onCheck = function(t) {

    if (!e.isDisabled()) {

        var n = e.props,
        r = n.disableCheckbox,
        a = n.checked,
        o = e.props.context.onNodeCheck;
        if (e.isCheckable()  &&  !r) {

            t.preventDefault();
            var i = !a;
            o(t, (0, b.convertNodePropsToEventData)(e.props), i)
        }
}
},
e.onMouseEnter = function(t) {

    (0, e.props.context.onNodeMouseEnter)(t, (0, b.convertNodePropsToEventData)(e.props))
},
e.onMouseLeave = function(t) {

    (0, e.props.context.onNodeMouseLeave)(t, (0, b.convertNodePropsToEventData)(e.props))
},
e.onContextMenu = function(t) {

    (0, e.props.context.onNodeContextMenu)(t, (0, b.convertNodePropsToEventData)(e.props))
},
e.onDragStart = function(t) {

    var n = e.props.context.onNodeDragStart;
    t.stopPropagation(),
    e.setState({

        dragNodeHighlight: !0
    }),
n(t, (0, f.default)(e));
try {

    t.dataTransfer.setData("text/plain", "")
} catch (e) {
}
},
e.onDragEnter = function(t) {

    var n = e.props.context.onNodeDragEnter;
    t.preventDefault(),
    t.stopPropagation(),
    n(t, (0, f.default)(e))
},
e.onDragOver = function(t) {

    var n = e.props.context.onNodeDragOver;
    t.preventDefault(),
    t.stopPropagation(),
    n(t, (0, f.default)(e))
},
e.onDragLeave = function(t) {

    var n = e.props.context.onNodeDragLeave;
    t.stopPropagation(),
    n(t, (0, f.default)(e))
},
e.onDragEnd = function(t) {

    var n = e.props.context.onNodeDragEnd;
    t.stopPropagation(),
    e.setState({

        dragNodeHighlight: !1
    }),
n(t, (0, f.default)(e))
},
e.onDrop = function(t) {

    var n = e.props.context.onNodeDrop;
    t.preventDefault(),
    t.stopPropagation(),
    e.setState({

        dragNodeHighlight: !1
    }),
n(t, (0, f.default)(e))
},
e.onExpand = function(t) {

    var n = e.props,
    r = n.loading,
    a = n.context.onNodeExpand;
    r  ||  a(t, (0, b.convertNodePropsToEventData)(e.props))
},
e.setSelectHandle = function(t) {

    e.selectHandle = t
},
e.getNodeState = function() {

    var t = e.props.expanded;
    return e.isLeaf() ? null : t ? w : k
},
e.hasChildren = function() {

    var t = e.props.eventKey;
    return !!((e.props.context.keyEntities[t]  ||  {
    }).children  ||  []).length
},
e.isLeaf = function() {

    var t = e.props,
    n = t.isLeaf,
    r = t.loaded,
    a = e.props.context.loadData,
    o = e.hasChildren();
    return !1  ! ==   n  &&  (n  ||  !a  &&  !o  ||  a  &&  r  &&  !o)
},
e.isDisabled = function() {

    var t = e.props.disabled;
    return !(!e.props.context.disabled  &&  !t)
},
e.isCheckable = function() {

    var t = e.props.checkable,
    n = e.props.context.checkable;
    return !(!n  ||  !1   == =  t)  &&  n
},
e.syncLoadData = function(t) {

    var n = t.expanded,
    r = t.loading,
    a = t.loaded,
    o = e.props.context,
    i = o.loadData,
    l = o.onNodeLoad;
    r  ||  i  &&  n  &&  !e.isLeaf()  &&  (e.hasChildren()  ||  a  ||  l((0, b.convertNodePropsToEventData)(e.props)))
},
e.renderSwitcherIconDom = function(t) {

    var n = e.props.switcherIcon,
    r = e.props.context.switcherIcon,
    a = n  ||  r;
    return "function"  ==  typeof a ? a((0, u.default)((0, u.default)({
    }, e.props), {
}, {

isLeaf: t
})) : a
},
e.renderSwitcher = function() {

    var t = e.props.expanded,
    n = e.props.context.prefixCls;
    if (e.isLeaf()) {

        var r = e.renderSwitcherIconDom(!0);
        return !1  ! ==   r ? v.createElement("span", {

            className: (0, h.default)("".concat(n, "-switcher"), "".concat(n, "-switcher-noop"))
        }, r) : null
}
var a = (0, h.default)("".concat(n, "-switcher"), "".concat(n, "-switcher_").concat(t ? w : k)),
o = e.renderSwitcherIconDom(!1);
return !1  ! ==   o ? v.createElement("span", {

    onClick: e.onExpand,
    className: a
}, o) : null
},
e.renderCheckbox = function() {

    var t = e.props,
    n = t.checked,
    r = t.halfChecked,
    a = t.disableCheckbox,
    o = e.props.context.prefixCls,
    i = e.isDisabled(),
    l = e.isCheckable();
    if (!l) return null;
    var u = "boolean"  !=  typeof l ? l : null;
    return v.createElement("span", {

        className: (0, h.default)("".concat(o, "-checkbox"), n  &&  "".concat(o, "-checkbox-checked"), !n  &&  r  &&  "".concat(o, "-checkbox-indeterminate"), (i  ||  a)  &&  "".concat(o, "-checkbox-disabled")),
        onClick: e.onCheck
    }, u)
},
e.renderIcon = function() {

    var t = e.props.loading,
    n = e.props.context.prefixCls;
    return v.createElement("span", {

        className: (0, h.default)("".concat(n, "-iconEle"), "".concat(n, "-icon__").concat(e.getNodeState()  ||  "docu"), t  &&  "".concat(n, "-icon_loading"))
    })
},
e.renderSelector = function() {

    var t,
    n,
    r = e.state.dragNodeHighlight,
    a = e.props,
    o = a.title,
    i = a.selected,
    l = a.icon,
    u = a.loading,
    c = a.data,
    s = e.props.context,
    f = s.prefixCls,
    d = s.showIcon,
    p = s.icon,
    y = s.draggable,
    m = s.loadData,
    g = s.titleRender,
    b = e.isDisabled(),
    w = "function"  ==  typeof y ? y(c) : y,
    k = "".concat(f, "-node-content-wrapper");
    if (d) {

        var C = l  ||  p;
        t = C ? v.createElement("span", {

            className: (0, h.default)("".concat(f, "-iconEle"), "".concat(f, "-icon__customize"))
        }, "function"  ==  typeof C ? C(e.props) : C) : e.renderIcon()
} else m  &&  u  &&  (t = e.renderIcon());
n = "function"  ==  typeof o ? o(c) : g ? g(c) : o;
var E = v.createElement("span", {

    className: "".concat(f, "-title")
}, n);
return v.createElement("span", {

    ref: e.setSelectHandle,
    title: "string"  ==  typeof o ? o : "",
    className: (0, h.default)("".concat(k), "".concat(k, "-").concat(e.getNodeState()  ||  "normal"), !b  &&  (i  ||  r)  &&  "".concat(f, "-node-selected"), !b  &&  w  &&  "draggable"),
    draggable: !b  &&  w  ||  void 0,
    "aria-grabbed": !b  &&  w  ||  void 0,
    onMouseEnter: e.onMouseEnter,
    onMouseLeave: e.onMouseLeave,
    onContextMenu: e.onContextMenu,
    onClick: e.onSelectorClick,
    onDoubleClick: e.onSelectorDoubleClick,
    onDragStart: w ? e.onDragStart : void 0
}, t, E, e.renderDropIndicator())
},
e.renderDropIndicator = function() {

    var t = e.props,
    n = t.disabled,
    r = t.eventKey,
    a = e.props.context,
    o = a.draggable,
    i = a.dropLevelOffset,
    l = a.dropPosition,
    u = a.prefixCls,
    c = a.indent,
    s = a.dropIndicatorRender,
    f = a.dragOverNodeKey,
    d = a.direction;
    return !n  &&  !1  ! ==   o  &&  f   == =  r ? s({

        dropPosition: l,
        dropLevelOffset: i,
        indent: c,
        prefixCls: u,
        direction: d
    }) : null
},
e
}
return (0, s.default)(n, [{

        key: "componentDidMount",
        value: function() {

            this.syncLoadData(this.props)
        }
}, {

key: "componentDidUpdate",
value: function() {

    this.syncLoadData(this.props)
}
}, {

key: "isSelectable",
value: function() {

    var e = this.props.selectable,
    t = this.props.context.selectable;
    return "boolean"  ==  typeof e ? e : t
}
}, {

key: "render",
value: function() {

    var e, t = this.props,
    n = t.eventKey,
    r = t.className,
    a = t.style,
    u = t.dragOver,
    c = t.dragOverGapTop,
    s = t.dragOverGapBottom,
    f = t.isLeaf,
    d = t.isStart,
    p = t.isEnd,
    y = t.expanded,
    w = t.selected,
    k = t.checked,
    C = t.halfChecked,
    E = t.loading,
    x = t.domRef,
    _ = t.active,
    O = t.data,
    P = t.onMouseMove,
    M = (0, l.default)(t, ["eventKey", "className", "style", "dragOver", "dragOverGapTop", "dragOverGapBottom", "isLeaf", "isStart", "isEnd", "expanded", "selected", "checked", "halfChecked", "loading", "domRef", "active", "data", "onMouseMove"]),
    S = this.props.context,
    N = S.prefixCls,
    D = S.filterTreeNode,
    j = S.draggable,
    T = S.keyEntities,
    R = S.dropContainerKey,
    A = S.dropTargetKey,
    I = this.isDisabled(),
    W = (0, m.getDataAndAria)(M),
    K = (T[n]  ||  {
    }).level,
L = p[p.length - 1],
F = "function"  ==  typeof j ? j(O) : j;
return v.createElement("div", (0, o.default)({

    ref: x,
    className: (0, h.default)(r, "".concat(N, "-treenode"), (e = {
    }, (0, i.default)(e, "".concat(N, "-treenode-disabled"), I), (0, i.default)(e, "".concat(N, "-treenode-switcher-").concat(y ? "open" : "close"), !f), (0, i.default)(e, "".concat(N, "-treenode-checkbox-checked"), k), (0, i.default)(e, "".concat(N, "-treenode-checkbox-indeterminate"), C), (0, i.default)(e, "".concat(N, "-treenode-selected"), w), (0, i.default)(e, "".concat(N, "-treenode-loading"), E), (0, i.default)(e, "".concat(N, "-treenode-active"), _), (0, i.default)(e, "".concat(N, "-treenode-leaf-last"), L), (0, i.default)(e, "drop-target", A   == =  n), (0, i.default)(e, "drop-container", R   == =  n), (0, i.default)(e, "drag-over", !I  &&  u), (0, i.default)(e, "drag-over-gap-top", !I  &&  c), (0, i.default)(e, "drag-over-gap-bottom", !I  &&  s), (0, i.default)(e, "filter-node", D  &&  D((0, b.convertNodePropsToEventData)(this.props))), e)),
style: a,
onDragEnter: F ? this.onDragEnter : void 0,
onDragOver: F ? this.onDragOver : void 0,
onDragLeave: F ? this.onDragLeave : void 0,
onDrop: F ? this.onDrop : void 0,
onDragEnd: F ? this.onDragEnd : void 0,
onMouseMove: P
}, W), v.createElement(g.default, {

prefixCls: N,
level: K,
isStart: d,
isEnd: p
}), this.renderSwitcher(), this.renderCheckbox(), this.renderSelector())
}
}]),
n
}(v.Component),
E = function(e) {

    return v.createElement(y.TreeContext.Consumer, null, (function(t) {

        return v.createElement(C, (0, o.default)({
        }, e, {

        context: t
    }))
}))
};
E.displayName = "TreeNode",
E.defaultProps = {

    title: "---"
},
E.isTreeNode = 1;
t.default = E
}
