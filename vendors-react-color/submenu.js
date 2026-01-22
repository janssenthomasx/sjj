/**
 * Module: SubMenu
 * Original ID: 421787
 * Exports: SubMenu
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.SubMenu = void 0;
var o = r(n(564919)),
i = r(n(929216)),
l = r(n(447006)),
u = r(n(43994)),
c = r(n(556071)),
s = r(n(664245)),
f = r(n(446170)),
d = r(n(1244)),
p = x(n(304883)),
v = x(n(276033)),
h = r(n(56484)),
y = r(n(967297)),
m = r(n(730722)),
g = r(n(652917)),
b = r(n(166861)),
w = n(442689),
k = r(n(392363)),
C = n(407204),
E = n(986984);

function x(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return (x = function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o, i, l = {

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
})(e, t)
}
var _ = 0,
O = {

    horizontal: "bottomLeft",
    vertical: "rightTop",
    "vertical-left": "rightTop",
    "vertical-right": "leftTop"
},
P = function(e, t, n) {

    var r = (0, E.getMenuIdFromSubMenuEventKey)(t),
    a = e.getState();
    e.setState({

        defaultActiveFirst: (0, d.default)((0, d.default)({
        }, a.defaultActiveFirst), {
    }, (0, f.default)({
}, r, n))
})
},
M = t.SubMenu = function(e) {

    (0, c.default)(n, e);
    var t = (0, s.default)(n);

    function n(e) {

        var r;
        (0, i.default)(this, n),
        (r = t.call(this, e)).onDestroy = function(e) {

            r.props.onDestroy(e)
        },
    r.onKeyDown = function(e) {

        var t = e.keyCode,
        n = r.menuInstance,
        a = r.props.store,
        o = r.getVisible();
        if (t   == =  m.default.ENTER) return r.onTitleClick(e),
        P(a, r.props.eventKey, !0),
        !0;
        if (t   == =  m.default.RIGHT) return o ? n.onKeyDown(e) : (r.triggerOpenChange(!0), P(a, r.props.eventKey, !0)),
        !0;
        if (t   == =  m.default.LEFT) {

            var i;
            if (!o) return;
            return (i = n.onKeyDown(e))  ||  (r.triggerOpenChange(!1), i = !0),
            i
        }
    return !o  ||  t  ! ==   m.default.UP  &&  t  ! ==   m.default.DOWN ? void 0 : n.onKeyDown(e)
},
r.onOpenChange = function(e) {

    r.props.onOpenChange(e)
},
r.onPopupVisibleChange = function(e) {

    r.triggerOpenChange(e, e ? "mouseenter" : "mouseleave")
},
r.onMouseEnter = function(e) {

    var t = r.props,
    n = t.eventKey,
    a = t.onMouseEnter,
    o = t.store;
    P(o, r.props.eventKey, !1),
    a({

        key: n,
        domEvent: e
    })
},
r.onMouseLeave = function(e) {

    var t = r.props,
    n = t.parentMenu,
    a = t.eventKey,
    o = t.onMouseLeave;
    n.subMenuInstance = (0, u.default)(r),
    o({

        key: a,
        domEvent: e
    })
},
r.onTitleMouseEnter = function(e) {

    var t = r.props,
    n = t.eventKey,
    a = t.onItemHover,
    o = t.onTitleMouseEnter;
    a({

        key: n,
        hover: !0
    }),
o({

    key: n,
    domEvent: e
})
},
r.onTitleMouseLeave = function(e) {

    var t = r.props,
    n = t.parentMenu,
    a = t.eventKey,
    o = t.onItemHover,
    i = t.onTitleMouseLeave;
    n.subMenuInstance = (0, u.default)(r),
    o({

        key: a,
        hover: !1
    }),
i({

    key: a,
    domEvent: e
})
},
r.onTitleClick = function(e) {

    var t = (0, u.default)(r).props;
    t.onTitleClick({

        key: t.eventKey,
        domEvent: e
    }),
"hover"  ! ==   t.triggerSubMenuAction  &&  (r.triggerOpenChange(!r.getVisible(), "click"), P(t.store, r.props.eventKey, !1))
},
r.onSubMenuClick = function(e) {

    "function"  ==  typeof r.props.onClick  &&  r.props.onClick(r.addKeyPath(e))
},
r.onSelect = function(e) {

    r.props.onSelect(e)
},
r.onDeselect = function(e) {

    r.props.onDeselect(e)
},
r.getPrefixCls = function() {

    return "".concat(r.props.rootPrefixCls, "-submenu")
},
r.getActiveClassName = function() {

    return "".concat(r.getPrefixCls(), "-active")
},
r.getDisabledClassName = function() {

    return "".concat(r.getPrefixCls(), "-disabled")
},
r.getSelectedClassName = function() {

    return "".concat(r.getPrefixCls(), "-selected")
},
r.getOpenClassName = function() {

    return "".concat(r.props.rootPrefixCls, "-submenu-open")
},
r.getVisible = function() {

    return r.state.isOpen
},
r.getMode = function() {

    return r.state.mode
},
r.saveMenuInstance = function(e) {

    r.menuInstance = e
},
r.addKeyPath = function(e) {

    return (0, d.default)((0, d.default)({
    }, e), {
}, {

keyPath: (e.keyPath  ||  []).concat(r.props.eventKey)
})
},
r.triggerOpenChange = function(e, t) {

    var n = r.props.eventKey,
    a = function() {

        r.onOpenChange({

            key: n,
            item: (0, u.default)(r),
            trigger: t,
            open: e
        })
};
"mouseenter"   == =  t ? r.mouseenterTimeout = setTimeout((function() {

    a()
}), 0) : a()
},
r.isChildrenSelected = function() {

    var e = {

        find: !1
    };
return (0, E.loopMenuItemRecursively)(r.props.children, r.props.selectedKeys, e),
e.find
},
r.isInlineMode = function() {

    return "inline"   == =  r.getMode()
},
r.adjustWidth = function() {

    if (r.subMenuTitle  &&  r.menuInstance) {

        var e = v.findDOMNode(r.menuInstance);
        e.offsetWidth  >=  r.subMenuTitle.offsetWidth  ||  (e.style.minWidth = "".concat(r.subMenuTitle.offsetWidth, "px"))
    }
},
r.saveSubMenuTitle = function(e) {

    r.subMenuTitle = e
},
r.getBaseProps = function() {

    var e = (0, u.default)(r).props,
    t = r.getMode();
    return {

        mode: "horizontal"   == =  t ? "vertical" : t,
        visible: r.getVisible(),
        level: e.level + 1,
        inlineIndent: e.inlineIndent,
        focusable: !1,
        onClick: r.onSubMenuClick,
        onSelect: r.onSelect,
        onDeselect: r.onDeselect,
        onDestroy: r.onDestroy,
        selectedKeys: e.selectedKeys,
        eventKey: "".concat(e.eventKey, "-menu-"),
        openKeys: e.openKeys,
        motion: e.motion,
        onOpenChange: r.onOpenChange,
        subMenuOpenDelay: e.subMenuOpenDelay,
        parentMenu: (0, u.default)(r),
        subMenuCloseDelay: e.subMenuCloseDelay,
        forceSubMenuRender: e.forceSubMenuRender,
        triggerSubMenuAction: e.triggerSubMenuAction,
        builtinPlacements: e.builtinPlacements,
        defaultActiveFirst: e.store.getState().defaultActiveFirst[(0, E.getMenuIdFromSubMenuEventKey)(e.eventKey)],
        multiple: e.multiple,
        prefixCls: e.rootPrefixCls,
        id: r.internalMenuId,
        manualRef: r.saveMenuInstance,
        itemIcon: e.itemIcon,
        expandIcon: e.expandIcon,
        direction: e.direction
    }
},
r.getMotion = function(e, t) {

    var n = (0, u.default)(r).haveRendered,
    a = r.props,
    o = a.motion,
    i = a.rootPrefixCls;
    return (0, d.default)((0, d.default)({
    }, o), {
}, {

leavedClassName: "".concat(i, "-hidden"),
removeOnLeave: !1,
motionAppear: n  ||  !t  ||  "inline"  ! ==   e
})
};
var a = e.store,
o = e.eventKey,
l = a.getState().defaultActiveFirst;
r.isRootMenu = !1;
var c = !1;
return l  &&  (c = l[o]),
P(a, o, c),
r.state = {

    mode: e.mode,
    isOpen: e.isOpen
},
r
}
return (0, l.default)(n, [{

        key: "componentDidMount",
        value: function() {

            this.componentDidUpdate()
        }
}, {

key: "componentDidUpdate",
value: function() {

    var e = this,
    t = this.props,
    n = t.mode,
    r = t.parentMenu,
    a = t.manualRef,
    o = t.isOpen,
    i = function() {

        e.setState({

            mode: n,
            isOpen: o
        })
},
l = o  ! ==   this.state.isOpen,
u = n  ! ==   this.state.mode;
(u  ||  l)  &&  (y.default.cancel(this.updateStateRaf), u ? this.updateStateRaf = (0, y.default)(i) : i()), a  &&  a(this), "horizontal"   == =  n  &&  (null  ==  r ? void 0 : r.isRootMenu)  &&  o  &&  (this.minWidthTimeout = setTimeout((function() {

    return e.adjustWidth()
}), 0))
}
}, {

key: "componentWillUnmount",
value: function() {

    var e = this.props,
    t = e.onDestroy,
    n = e.eventKey;
    t  &&  t(n), this.minWidthTimeout  &&  clearTimeout(this.minWidthTimeout), this.mouseenterTimeout  &&  clearTimeout(this.mouseenterTimeout), y.default.cancel(this.updateStateRaf)
}
}, {

key: "renderPopupMenu",
value: function(e, t) {

    var n = this.getBaseProps();
    return p.createElement(k.default, (0, o.default)({
    }, n, {

    id: this.internalMenuId,
    className: e,
    style: t
}), this.props.children)
}
}, {

key: "renderChildren",
value: function() {

    var e = this,
    t = this.getBaseProps(),
    n = t.mode,
    r = t.visible,
    a = t.forceSubMenuRender,
    i = t.direction,
    l = this.getMotion(n, r);
    if (this.haveRendered = !0, this.haveOpened = this.haveOpened  ||  r  ||  a, !this.haveOpened) return p.createElement("div", null);
    var u = (0, b.default)("".concat(t.prefixCls, "-sub"), (0, f.default)({
    }, "".concat(t.prefixCls, "-rtl"), "rtl"   == =  i));
return this.isInlineMode() ? p.createElement(g.default, (0, o.default)({

    visible: t.visible,
    forceRender: a
}, l), (function(t) {

var n = t.className,
r = t.style,
a = (0, b.default)(u, n);
return e.renderPopupMenu(a, r)
})) : this.renderPopupMenu(u)
}
}, {

key: "render",
value: function() {

    var e, t, n, r = (0, d.default)({
    }, this.props),
a = this.getVisible(),
i = this.getPrefixCls(),
l = this.isInlineMode(),
u = this.getMode(),
c = (0, b.default)(i, "".concat(i, "-").concat(u), (e = {
}, (0, f.default)(e, r.className, !!r.className), (0, f.default)(e, this.getOpenClassName(), a), (0, f.default)(e, this.getActiveClassName(), r.active  ||  a  &&  !l), (0, f.default)(e, this.getDisabledClassName(), r.disabled), (0, f.default)(e, this.getSelectedClassName(), this.isChildrenSelected()), e));
this.internalMenuId  ||  (r.eventKey ? this.internalMenuId = "".concat(r.eventKey, "$Menu") : (_  +=  1, this.internalMenuId = "$__$".concat(_, "$Menu")));
var s = {
},
v = {
},
y = {
};
r.disabled  ||  (s = {

    onMouseLeave: this.onMouseLeave,
    onMouseEnter: this.onMouseEnter
}, v = {

onClick: this.onTitleClick
}, y = {

onMouseEnter: this.onTitleMouseEnter,
onMouseLeave: this.onTitleMouseLeave
});
var m = {
},
g = "rtl"   == =  r.direction;
l  &&  (g ? m.paddingRight = r.inlineIndent * r.level : m.paddingLeft = r.inlineIndent * r.level);
var w = {
};
this.getVisible()  &&  (w = {

    "aria-owns": this.internalMenuId
});
var k = null;
"horizontal"  ! ==   u  &&  (k = this.props.expandIcon, "function"  ==  typeof this.props.expandIcon  &&  (k = p.createElement(this.props.expandIcon, (0, d.default)({
}, this.props))));
var x = p.createElement("div", (0, o.default)({

    ref: this.saveSubMenuTitle,
    style: m,
    className: "".concat(i, "-title"),
    role: "button"
}, y, v, {

"aria-expanded": a
}, w, {

"aria-haspopup": "true",
title: "string"  ==  typeof r.title ? r.title : void 0
}), r.title, k  ||  p.createElement("i", {

className: "".concat(i, "-arrow")
})),
P = this.renderChildren(),
M = (null   == =  (t = r.parentMenu)  ||  void 0   == =  t ? void 0 : t.isRootMenu) ? r.parentMenu.props.getPopupContainer : function(e) {

    return e.parentNode
},
S = O[u],
N = r.popupOffset ? {

    offset: r.popupOffset
} : {
},
D = (0, b.default)((n = {
}, (0, f.default)(n, r.popupClassName, r.popupClassName  &&  !l), (0, f.default)(n, "".concat(i, "-rtl"), g), n)),
j = r.disabled,
T = r.triggerSubMenuAction,
R = r.subMenuOpenDelay,
A = r.forceSubMenuRender,
I = r.subMenuCloseDelay,
W = r.builtinPlacements;
E.menuAllProps.forEach((function(e) {

    return delete r[e]
})), delete r.onClick;
var K = g ? (0, d.default)((0, d.default)({
}, C.placementsRtl), W) : (0, d.default)((0, d.default)({
}, C.placements), W);
delete r.direction;
var L = this.getBaseProps(),
F = l ? null : this.getMotion(L.mode, L.visible);
return p.createElement("li", (0, o.default)({
}, r, s, {

className: c,
role: "menuitem"
}), p.createElement(h.default, {

prefixCls: i,
popupClassName: (0, b.default)("".concat(i, "-popup"), D),
getPopupContainer: M,
builtinPlacements: K,
popupPlacement: S,
popupVisible: !l  &&  a,
popupAlign: N,
popup: l ? null : P,
action: j  ||  l ? [] : [T],
mouseEnterDelay: R,
mouseLeaveDelay: I,
onPopupVisibleChange: this.onPopupVisibleChange,
forceRender: A,
popupMotion: F
}, x), l ? P : null)
}
}]),
n
}(p.Component);
M.defaultProps = {

    onMouseEnter: E.noop,
    onMouseLeave: E.noop,
    onTitleMouseEnter: E.noop,
    onTitleMouseLeave: E.noop,
    onTitleClick: E.noop,
    manualRef: E.noop,
    mode: "vertical",
    title: ""
};
var S = (0, w.connect)((function(e, t) {

    var n = e.openKeys,
    r = e.activeKey,
    a = e.selectedKeys,
    o = t.eventKey,
    i = t.subMenuKey;
    return {

        isOpen: n.indexOf(o) > -1,
        active: r[i]   == =  o,
        selectedKeys: a
    }
}))(M);
S.isSubMenu = !0;
t.default = S
}
