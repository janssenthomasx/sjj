/**
 * Module: module_562111
 * Original ID: 562111
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(1244)),
l = r(n(929216)),
u = r(n(447006)),
c = r(n(43994)),
s = r(n(556071)),
f = r(n(664245)),
d = g(n(304883)),
p = n(442689),
v = r(n(606595)),
h = g(n(392363)),
y = n(986984),
m = n(677405);

function g(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return (g = function(e, t) {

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
var b = function(e) {

    (0, s.default)(n, e);
    var t = (0, f.default)(n);

    function n(e) {

        var r;
        (0, l.default)(this, n),
        (r = t.call(this, e)).onSelect = function(e) {

            var t = (0, c.default)(r).props;
            if (t.selectable) {

                var n = r.store.getState().selectedKeys,
                a = e.key;
                n = t.multiple ? n.concat([a]) : [a],
                "selectedKeys" in t  ||  r.store.setState({

                    selectedKeys: n
                }),
            t.onSelect((0, i.default)((0, i.default)({
            }, e), {
        }, {

        selectedKeys: n
    }))
}
},
r.onClick = function(e) {

    var t = r.getRealMenuMode(),
    n = (0, c.default)(r),
    a = n.store,
    o = n.props.onOpenChange;
    "inline"   == =  t  ||  "openKeys" in r.props  ||  (a.setState({

        openKeys: []
    }), o([])),
r.props.onClick(e)
},
r.onKeyDown = function(e, t) {

    r.innerMenu.getWrappedInstance().onKeyDown(e, t)
},
r.onOpenChange = function(e) {

    var t = (0, c.default)(r).props,
    n = r.store.getState().openKeys.concat(),
    a = !1,
    o = function(e) {

        var t = !1;
        if (e.open)(t = -1   == =  n.indexOf(e.key))  &&  n.push(e.key);
        else {

            var r = n.indexOf(e.key);
            (t = -1  ! ==   r)  &&  n.splice(r, 1)
        }
    a = a  ||  t
};
Array.isArray(e) ? e.forEach(o) : o(e),
a  &&  ("openKeys" in r.props  ||  r.store.setState({

    openKeys: n
}), t.onOpenChange(n))
},
r.onDeselect = function(e) {

    var t = (0, c.default)(r).props;
    if (t.selectable) {

        var n = r.store.getState().selectedKeys.concat(),
        a = e.key,
        o = n.indexOf(a);
        - 1  ! ==   o  &&  n.splice(o, 1),
        "selectedKeys" in t  ||  r.store.setState({

            selectedKeys: n
        }),
    t.onDeselect((0, i.default)((0, i.default)({
    }, e), {
}, {

selectedKeys: n
}))
}
},
r.onMouseEnter = function(e) {

    r.restoreModeVerticalFromInline();
    var t = r.props.onMouseEnter;
    t  &&  t(e)
},
r.onTransitionEnd = function(e) {

    var t = "width"   == =  e.propertyName  &&  e.target   == =  e.currentTarget,
    n = e.target.className,
    a = "[object SVGAnimatedString]"   == =  Object.prototype.toString.call(n) ? n.animVal : n,
    o = "font-size"   == =  e.propertyName  &&  a.indexOf("anticon")  >=  0;
    (t  ||  o)  &&  r.restoreModeVerticalFromInline()
},
r.setInnerMenu = function(e) {

    r.innerMenu = e
},
r.isRootMenu = !0;
var a = e.defaultSelectedKeys,
o = e.defaultOpenKeys;
return "selectedKeys" in e  &&  (a = e.selectedKeys  ||  []),
"openKeys" in e  &&  (o = e.openKeys  ||  []),
r.store = (0, p.create)({

    selectedKeys: a,
    openKeys: o,
    activeKey: {

        "0-menu-": (0, h.getActiveKey)(e, e.activeKey)
    }
}),
r.state = {

    switchingModeFromInline: !1,
    prevProps: e,
    inlineOpenKeys: [],
    store: r.store
},
r
}
return (0, u.default)(n, [{

        key: "componentDidMount",
        value: function() {

            this.updateMiniStore(), this.updateMenuDisplay()
        }
}, {

key: "componentDidUpdate",
value: function(e) {

    var t = this.props,
    n = t.siderCollapsed,
    r = t.inlineCollapsed,
    a = t.onOpenChange;
    (!e.inlineCollapsed  &&  r  ||  !e.siderCollapsed  &&  n)  &&  a([]), this.updateMiniStore(), this.updateMenuDisplay()
}
}, {

key: "updateMenuDisplay",
value: function() {

    var e = this.props.collapsedWidth,
    t = this.store,
    n = this.prevOpenKeys;
    this.getInlineCollapsed()  &&  (0   == =  e  ||  "0"   == =  e  ||  "0px"   == =  e) ? (this.prevOpenKeys = t.getState().openKeys.concat(), this.store.setState({

        openKeys: []
    })) : n  &&  (this.store.setState({

    openKeys: n
}), this.prevOpenKeys = null)
}
}, {

key: "getRealMenuMode",
value: function() {

    var e = this.props.mode,
    t = this.state.switchingModeFromInline,
    n = this.getInlineCollapsed();
    return t  &&  n ? "inline" : n ? "vertical" : e
}
}, {

key: "getInlineCollapsed",
value: function() {

    var e = this.props,
    t = e.inlineCollapsed,
    n = e.siderCollapsed;
    return void 0  ! ==   n ? n : t
}
}, {

key: "restoreModeVerticalFromInline",
value: function() {

    this.state.switchingModeFromInline  &&  this.setState({

        switchingModeFromInline: !1
    })
}
}, {

key: "updateMiniStore",
value: function() {

    "selectedKeys" in this.props  &&  this.store.setState({

        selectedKeys: this.props.selectedKeys  ||  []
    }), "openKeys" in this.props  &&  this.store.setState({

    openKeys: this.props.openKeys  ||  []
})
}
}, {

key: "render",
value: function() {

    var e = (0, i.default)({
    }, (0, v.default)(this.props, ["collapsedWidth", "siderCollapsed", "defaultMotions"])),
t = this.getRealMenuMode();
return e.className  +=  " ".concat(e.prefixCls, "-root"), "rtl"   == =  e.direction  &&  (e.className  +=  " ".concat(e.prefixCls, "-rtl")), delete(e = (0, i.default)((0, i.default)({
}, e), {
}, {

mode: t,
onClick: this.onClick,
onOpenChange: this.onOpenChange,
onDeselect: this.onDeselect,
onSelect: this.onSelect,
onMouseEnter: this.onMouseEnter,
onTransitionEnd: this.onTransitionEnd,
parentMenu: this,
motion: (0, m.getMotion)(this.props, this.state, t)
})).openAnimation, delete e.openTransitionName, d.createElement(p.Provider, {

store: this.store
}, d.createElement(h.default, (0, o.default)({
}, e, {

ref: this.setInnerMenu
}), this.props.children))
}
}], [{

key: "getDerivedStateFromProps",
value: function(e, t) {

    var n = t.prevProps,
    r = t.store,
    a = r.getState(),
    o = {
    },
i = {

    prevProps: e
};
return "inline"   == =  n.mode  &&  "inline"  ! ==   e.mode  &&  (i.switchingModeFromInline = !0), "openKeys" in e ? o.openKeys = e.openKeys  ||  [] : ((e.inlineCollapsed  &&  !n.inlineCollapsed  ||  e.siderCollapsed  &&  !n.siderCollapsed)  &&  (i.switchingModeFromInline = !0, i.inlineOpenKeys = a.openKeys, o.openKeys = []), (!e.inlineCollapsed  &&  n.inlineCollapsed  ||  !e.siderCollapsed  &&  n.siderCollapsed)  &&  (o.openKeys = t.inlineOpenKeys, i.inlineOpenKeys = [])), Object.keys(o).length  &&  r.setState(o), i
}
}]),
n
}(d.Component);
b.defaultProps = {

    selectable: !0,
    onClick: y.noop,
    onSelect: y.noop,
    onOpenChange: y.noop,
    onDeselect: y.noop,
    defaultSelectedKeys: [],
    defaultOpenKeys: [],
    subMenuOpenDelay: .1,
    subMenuCloseDelay: .1,
    triggerSubMenuAction: "hover",
    prefixCls: "rc-menu",
    className: "",
    mode: "vertical",
    style: {
    },
builtinPlacements: {
},
overflowedIndicator: d.createElement("span", null, "···")
};
t.default = b
}
