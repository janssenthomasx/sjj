/**
 * Module: SubPopupMenu
 * Original ID: 392363
 * Exports: SubPopupMenu
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.SubPopupMenu = void 0,
t.getActiveKey = x,
t.saveRef = _;
var o = r(n(564919)),
i = r(n(929216)),
l = r(n(447006)),
u = r(n(43994)),
c = r(n(556071)),
s = r(n(664245)),
f = r(n(446170)),
d = r(n(1244)),
p = function(e, t) {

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
v = n(442689),
h = r(n(730722)),
y = r(n(648764)),
m = r(n(502504)),
g = r(n(345182)),
b = r(n(166861)),
w = n(986984),
k = r(n(911422));

function C(e, t, n) {

    var r = e.getState();
    e.setState({

        activeKey: (0, d.default)((0, d.default)({
        }, r.activeKey), {
    }, (0, f.default)({
}, t, n))
})
}

function E(e) {

    return e.eventKey  ||  "0-menu-"
}

function x(e, t) {

    var n,
    r = t,
    a = e.children,
    o = e.eventKey;
    if (r  &&  ((0, w.loopMenuItem)(a, (function(e, t) {

        e  &&  e.props  &&  !e.props.disabled  &&  r   == =  (0, w.getKeyFromChildrenIndex)(e, o, t)  &&  (n = !0)
    })), n)) return r;
return r = null,
e.defaultActiveFirst ? ((0, w.loopMenuItem)(a, (function(e, t) {

    r  ||  !e  ||  e.props.disabled  ||  (r = (0, w.getKeyFromChildrenIndex)(e, o, t))
})), r) : r
}

function _(e) {

    if (e) {

        var t = this.instanceArray.indexOf(e);
        - 1  ! ==   t ? this.instanceArray[t] = e : this.instanceArray.push(e)
    }
}
var O = t.SubPopupMenu = function(e) {

    (0, c.default)(n, e);
    var t = (0, s.default)(n);

    function n(e) {

        var r;
        return (0, i.default)(this, n),
        (r = t.call(this, e)).onKeyDown = function(e, t) {

            var n,
            a = e.keyCode;
            if (r.getFlatInstanceArray().forEach((function(t) {

                t  &&  t.props.active  &&  t.onKeyDown  &&  (n = t.onKeyDown(e))
            })), n) return 1;
        var o = null;
        return a  ! ==   h.default.UP  &&  a  ! ==   h.default.DOWN  ||  (o = r.step(a   == =  h.default.UP ? -1 : 1)),
        o ? (e.preventDefault(), C(r.props.store, E(r.props), o.props.eventKey), "function"  ==  typeof t  &&  t(o), 1) : void 0
    },
r.onItemHover = function(e) {

    var t = e.key,
    n = e.hover;
    C(r.props.store, E(r.props), n ? t : null)
},
r.onDeselect = function(e) {

    r.props.onDeselect(e)
},
r.onSelect = function(e) {

    r.props.onSelect(e)
},
r.onClick = function(e) {

    r.props.onClick(e)
},
r.onOpenChange = function(e) {

    r.props.onOpenChange(e)
},
r.onDestroy = function(e) {

    r.props.onDestroy(e)
},
r.getFlatInstanceArray = function() {

    return r.instanceArray
},
r.step = function(e) {

    var t = r.getFlatInstanceArray(),
    n = r.props.store.getState().activeKey[E(r.props)],
    a = t.length;
    if (!a) return null;
    e < 0  &&  (t = t.concat().reverse());
    var o = -1;
    if (t.every((function(e, t) {

        return !e  ||  e.props.eventKey  ! ==   n  ||  (o = t, !1)
    })), r.props.defaultActiveFirst  ||  -1   == =  o  ||  (i = t.slice(o, a - 1)).length  &&  !i.every((function(e) {

    return !!e.props.disabled
}))) {

var i,
l = (o + 1) % a,
u = l;
do {

    var c = t[u];
    if (c  &&  !c.props.disabled) return c;
    u = (u + 1) % a
} while (u  ! ==   l);
return null
}
},
r.renderCommonMenuItem = function(e, t, n) {

    var a = r.props.store.getState(),
    o = (0, u.default)(r).props,
    i = (0, w.getKeyFromChildrenIndex)(e, o.eventKey, t),
    l = e.props;
    if (!l  ||  "string"  ==  typeof e.type) return e;
    var c = i   == =  a.activeKey,
    s = (0, d.default)((0, d.default)({

        mode: l.mode  ||  o.mode,
        level: o.level,
        inlineIndent: o.inlineIndent,
        renderMenuItem: r.renderMenuItem,
        rootPrefixCls: o.prefixCls,
        index: t,
        parentMenu: o.parentMenu,
        manualRef: l.disabled ? void 0 : (0, y.default)(e.ref, _.bind((0, u.default)(r))),
        eventKey: i,
        active: !l.disabled  &&  c,
        multiple: o.multiple,
        onClick: function(e) {

            (l.onClick  ||  w.noop)(e), r.onClick(e)
        },
    onItemHover: r.onItemHover,
    motion: o.motion,
    subMenuOpenDelay: o.subMenuOpenDelay,
    subMenuCloseDelay: o.subMenuCloseDelay,
    forceSubMenuRender: o.forceSubMenuRender,
    onOpenChange: r.onOpenChange,
    onDeselect: r.onDeselect,
    onSelect: r.onSelect,
    builtinPlacements: o.builtinPlacements,
    itemIcon: l.itemIcon  ||  r.props.itemIcon,
    expandIcon: l.expandIcon  ||  r.props.expandIcon
}, n), {
}, {

direction: o.direction
});
return ("inline"   == =  o.mode  ||  (0, w.isMobileDevice)())  &&  (s.triggerSubMenuAction = "click"),
p.cloneElement(e, (0, d.default)((0, d.default)({
}, s), {
}, {

key: i  ||  t
}))
},
r.renderMenuItem = function(e, t, n) {

    if (!e) return null;
    var a = r.props.store.getState(),
    o = {

        openKeys: a.openKeys,
        selectedKeys: a.selectedKeys,
        triggerSubMenuAction: r.props.triggerSubMenuAction,
        subMenuKey: n
    };
return r.renderCommonMenuItem(e, t, o)
},
e.store.setState({

    activeKey: (0, d.default)((0, d.default)({
    }, e.store.getState().activeKey), {
}, (0, f.default)({
}, e.eventKey, x(e, e.activeKey)))
}),
r.instanceArray = [],
r
}
return (0, l.default)(n, [{

        key: "componentDidMount",
        value: function() {

            this.props.manualRef  &&  this.props.manualRef(this)
        }
}, {

key: "shouldComponentUpdate",
value: function(e) {

    return this.props.visible  ||  e.visible  ||  this.props.className  ! ==   e.className  ||  !(0, g.default)(this.props.style, e.style)
}
}, {

key: "componentDidUpdate",
value: function(e) {

    var t = this.props,
    n = "activeKey" in t ? t.activeKey : t.store.getState().activeKey[E(t)],
    r = x(t, n);
    if (r  ! ==   n) C(t.store, E(t), r);
    else if ("activeKey" in e) {

        r  ! ==   x(e, e.activeKey)  &&  C(t.store, E(t), r)
    }
}
}, {

key: "render",
value: function() {

    var e = this,
    t = (0, o.default)({
    }, this.props);
this.instanceArray = [];
var n = {

    className: (0, b.default)(t.prefixCls, t.className, "".concat(t.prefixCls, "-").concat(t.mode)),
    role: t.role  ||  "menu"
};
t.id  &&  (n.id = t.id), t.focusable  &&  (n.tabIndex = 0, n.onKeyDown = this.onKeyDown);
var r = t.prefixCls,
a = t.eventKey,
i = t.visible,
l = t.level,
u = t.mode,
c = t.overflowedIndicator,
s = t.theme;
return w.menuAllProps.forEach((function(e) {

    return delete t[e]
})), delete t.onClick, p.createElement(k.default, (0, o.default)({
}, t, {

prefixCls: r,
mode: u,
tag: "ul",
level: l,
theme: s,
visible: i,
overflowedIndicator: c
}, n), (0, m.default)(t.children).map((function(t, n) {

return e.renderMenuItem(t, n, a  ||  "0-menu-")
})))
}
}]),
n
}(p.Component);
O.defaultProps = {

    prefixCls: "rc-menu",
    className: "",
    mode: "vertical",
    level: 1,
    inlineIndent: 24,
    visible: !0,
    focusable: !0,
    style: {
    },
manualRef: w.noop
};
var P = (0, v.connect)()(O);
t.default = P
}
