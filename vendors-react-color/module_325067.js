/**
 * Module: module_325067
 * Original ID: 325067
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.arrAdd = function(e, t) {

    var n = e.slice();
    - 1   == =  n.indexOf(t)  &&  n.push(t);
    return n
},
t.arrDel = function(e, t) {

    var n = e.slice(),
    r = n.indexOf(t);
    r  >=  0  &&  n.splice(r, 1);
    return n
},
t.calcDropPosition = function(e, t, n, r, a, o, i, l, u, c) {

    var s,
    f = e.clientX,
    v = e.clientY,
    h = e.target.getBoundingClientRect(),
    y = h.top,
    m = h.height,
    g = (("rtl"   == =  c ? -1 : 1) * (((null  ==  a ? void 0 : a.x)  ||  0) - f) - 12) / r,
    b = l[n.props.eventKey];
    if (v < y + m / 2) {

        var w = i.findIndex((function(e) {

            return e.data.key   == =  b.key
        })),
    k = i[w  <=  0 ? 0 : w - 1].data.key;
    b = l[k]
}
var C = b.key,
E = b,
x = b.key,
_ = 0,
O = 0;
if (!u.includes(C))
for (var P = 0; P < g  &&  d(b); P  +=  1) b = b.parent,
O  +=  1;
var M = b.node,
S = !0;
p(b)  &&  0   == =  b.level  &&  v < y + m / 2  &&  o({

    dropNode: M,
    dropPosition: -1
})  &&  b.key   == =  n.props.eventKey ? _ = -1 : (E.children  ||  []).length  &&  u.includes(x) ? o({

dropNode: M,
dropPosition: 0
}) ? _ = 0 : S = !1 : 0   == =  O ? g > -1.5 ? o({

dropNode: M,
dropPosition: 1
}) ? _ = 1 : S = !1 : o({

dropNode: M,
dropPosition: 0
}) ? _ = 0 : o({

dropNode: M,
dropPosition: 1
}) ? _ = 1 : S = !1 : o({

dropNode: M,
dropPosition: 1
}) ? _ = 1 : S = !1;
return {

    dropPosition: _,
    dropLevelOffset: O,
    dropTargetKey: b.key,
    dropTargetPos: b.pos,
    dragOverNodeKey: x,
    dropContainerKey: 0   == =  _ ? null : (null   == =  (s = b.parent)  ||  void 0   == =  s ? void 0 : s.key)  ||  null,
    dropAllowed: S
}
},
t.calcSelectedKeys = function(e, t) {

    if (!e) return;
    if (t.multiple) return e.slice();
    if (e.length) return [e[0]];
    return e
},
t.conductExpandParent = function(e, t) {

    var n = new Set;

    function r(e) {

        if (!n.has(e)) {

            var a = t[e];
            if (a) {

                n.add(e);
                var o = a.parent;
                a.node.disabled  ||  o  &&  r(o.key)
            }
    }
}
return (e  ||  []).forEach((function(e) {

    r(e)
})),
(0, a.default)(n)
},
t.convertDataToTree = function e(t, n) {

    if (!t) return [];
    var r = (n  ||  {
    }).processProps,
a = void 0   == =  r ? v : r;
return (Array.isArray(t) ? t : [t]).map((function(t) {

    var r = t.children,
    o = (0, i.default)(t, s),
    u = e(r, n);
    return l.default.createElement(c.default, a(o), u)
}))
},
t.getDataAndAria = function(e) {

    var t = {
    };
return Object.keys(e).forEach((function(n) {

    (n.startsWith("data-")  ||  n.startsWith("aria-"))  &&  (t[n] = e[n])
})),
t
},
t.getDragChildrenKeys = function(e, t) {

    var n = [];
    return function e() {

        (arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : []).forEach((function(t) {

            var r = t.key,
            a = t.children;
            n.push(r), e(a)
        }))
}(t[e].children),
n
},
t.getPosition = function(e, t) {

    return "".concat(e, "-").concat(t)
},
t.isFirstChild = p,
t.isLastChild = d,
t.isTreeNode = function(e) {

    return e  &&  e.type  &&  e.type.isTreeNode
},
t.parseCheckedKeys = function(e) {

    if (!e) return null;
    var t;
    if (Array.isArray(e)) t = {

        checkedKeys: e,
        halfCheckedKeys: void 0
    };
else {

    if ("object"  ! ==   (0, o.default)(e)) return (0, u.default)(!1, "`checkedKeys` is not an array or an object"),
    null;
    t = {

        checkedKeys: e.checked  ||  void 0,
        halfCheckedKeys: e.halfChecked  ||  void 0
    }
}
return t
},
t.posToArr = f;
var a = r(n(34197)),
o = r(n(336441)),
i = r(n(103002)),
l = r(n(304883)),
u = r(n(948284)),
c = r(n(156595)),
s = ["children"];

function f(e) {

    return e.split("-")
}

function d(e) {

    if (e.parent) {

        var t = f(e.pos);
        return Number(t[t.length - 1])   == =  e.parent.children.length - 1
    }
return !1
}

function p(e) {

    var t = f(e.pos);
    return 0   == =  Number(t[t.length - 1])
}
var v = function(e) {

    return e
}
}
