/**
 * Module: module_941113
 * Original ID: 941113
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.convertDataToEntities = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
    },
n = t.initWrapper,
r = t.processEntity,
a = t.onProcessFinished,
o = t.externalGetKey,
i = t.childrenPropName,
l = arguments.length > 2 ? arguments[2] : void 0,
u = o  ||  l,
c = {
},
s = {
},
f = {

    posEntities: c,
    keyEntities: s
};
n  &&  (f = n(f)  ||  f);
p(e, (function(e) {

    var t = e.node,
    n = e.index,
    a = e.pos,
    o = e.key,
    i = e.parentPos,
    l = {

        node: t,
        index: n,
        key: o,
        pos: a,
        level: e.level
    },
u = d(o, a);
c[a] = l, s[u] = l, l.parent = c[i], l.parent  &&  (l.parent.children = l.parent.children  ||  [], l.parent.children.push(l)), r  &&  r(l, f)
}), {

externalGetKey: u,
childrenPropName: i
}),
a  &&  a(f);
return f
},
t.convertNodePropsToEventData = function(e) {

    var t = e.data,
    n = e.expanded,
    r = e.selected,
    a = e.checked,
    o = e.loaded,
    l = e.loading,
    u = e.halfChecked,
    s = e.dragOver,
    f = e.dragOverGapTop,
    d = e.dragOverGapBottom,
    p = e.pos,
    v = e.active,
    h = (0, i.default)((0, i.default)({
    }, t), {
}, {

expanded: n,
selected: r,
checked: a,
loaded: o,
loading: l,
halfChecked: u,
dragOver: s,
dragOverGapTop: f,
dragOverGapBottom: d,
pos: p,
active: v
});
"props" in h  ||  Object.defineProperty(h, "props", {

    get: function() {

        return (0, c.default)(!1, "Second param return from event is node data instead of TreeNode instance. Please read value directly instead of reading from `props`."), e
    }
});
return h
},
t.convertTreeToData = function(e) {

    return function e(t) {

        return (0, u.default)(t).map((function(t) {

            if (!(0, s.isTreeNode)(t)) return (0, c.default)(!t, "Tree/TreeNode can only accept TreeNode as children."), null;
            var n = t.key,
            r = t.props,
            a = r.children,
            o = (0, l.default)(r, f),
            u = (0, i.default)({

                key: n
            }, o),
        d = e(a);
        return d.length  &&  (u.children = d), u
    })).filter((function(e) {

    return e
}))
}(e)
},
t.flattenTreeData = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : [],
    t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : [],
    n = new Set(!0   == =  t ? [] : t),
    r = [];
    return function e(a) {

        var l = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null;
        return a.map((function(u, c) {

            var f = (0, s.getPosition)(l ? l.pos : "0", c),
            p = d(u.key, f),
            v = (0, i.default)((0, i.default)({
            }, u), {
        }, {

        parent: l,
        pos: f,
        children: null,
        data: u,
        isStart: [].concat((0, o.default)(l ? l.isStart : []), [0   == =  c]),
        isEnd: [].concat((0, o.default)(l ? l.isEnd : []), [c   == =  a.length - 1])
    });
return r.push(v), !0   == =  t  ||  n.has(p) ? v.children = e(u.children  ||  [], v) : v.children = [], v
}))
}(e),
r
},
t.getKey = d,
t.getTreeNodeProps = function(e, t) {

    var n = t.expandedKeys,
    r = t.selectedKeys,
    a = t.loadedKeys,
    o = t.loadingKeys,
    i = t.checkedKeys,
    l = t.halfCheckedKeys,
    u = t.dragOverNodeKey,
    c = t.dropPosition,
    s = t.keyEntities[e];
    return {

        eventKey: e,
        expanded: -1  ! ==   n.indexOf(e),
        selected: -1  ! ==   r.indexOf(e),
        loaded: -1  ! ==   a.indexOf(e),
        loading: -1  ! ==   o.indexOf(e),
        checked: -1  ! ==   i.indexOf(e),
        halfChecked: -1  ! ==   l.indexOf(e),
        pos: String(s ? s.pos : ""),
        dragOver: u   == =  e  &&  0   == =  c,
        dragOverGapTop: u   == =  e  &&  -1   == =  c,
        dragOverGapBottom: u   == =  e  &&  1   == =  c
    }
},
t.traverseDataNodes = p,
t.warningWithoutKey = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : [],
    t = new Map;
    ! function e(n) {

        var r = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "";
        (n  ||  []).forEach((function(n) {

            var a = n.key,
            o = n.children;
            (0, c.default)(null  !=  a, "Tree node must have a certain key: [".concat(r).concat(a, "]"));
            var i = String(a);
            (0, c.default)(!t.has(i)  ||  null  ==  a, "Same 'key' exist in the Tree: ".concat(i)), t.set(i, !0), e(o, "".concat(r).concat(i, " > "))
        }))
}(e)
};
var a = r(n(336441)),
o = r(n(34197)),
i = r(n(1244)),
l = r(n(103002)),
u = r(n(502504)),
c = r(n(948284)),
s = n(325067),
f = ["children"];

function d(e, t) {

    return null  !=  e ? e : t
}

function p(e, t, n) {

    var r,
    o,
    i = null,
    l = (0, a.default)(n);
    "function"   == =  l  ||  "string"   == =  l ? i = n : n  &&  "object"   == =  l  &&  (r = n.childrenPropName, i = n.externalGetKey),
    r = r  ||  "children",
    i ? "string"  ==  typeof i ? o = function(e) {

        return e[i]
    } : "function"  ==  typeof i  &&  (o = function(e) {

    return i(e)
}) : o = function(e, t) {

return d(e.key, t)
},
function n(a, i, l) {

    var u = a ? a[r] : e,
    c = a ? (0, s.getPosition)(l.pos, i) : "0";
    if (a) {

        var f = o(a, c),
        d = {

            node: a,
            index: i,
            pos: c,
            key: f,
            parentPos: l.node ? l.pos : null,
            level: l.level + 1
        };
    t(d)
}
u  &&  u.forEach((function(e, t) {

    n(e, t, {

        node: a,
        pos: c,
        level: l ? l.level + 1 : -1
    })
}))
}(null)
}
}
