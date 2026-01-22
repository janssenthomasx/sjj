/**
 * Module: MenuItem
 * Original ID: 919364
 * Exports: MenuItem
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.MenuItem = void 0;
var o = r(n(564919)),
i = r(n(446170)),
l = r(n(1244)),
u = r(n(929216)),
c = r(n(447006)),
s = r(n(43994)),
f = r(n(556071)),
d = r(n(664245)),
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
v = r(n(730722)),
h = r(n(166861)),
y = r(n(606595)),
m = n(442689),
g = n(986984);
var b = t.MenuItem = function(e) {

    (0, f.default)(n, e);
    var t = (0, d.default)(n);

    function n() {

        var e;
        return (0, u.default)(this, n),
        (e = t.apply(this, arguments)).onKeyDown = function(t) {

            if (t.keyCode   == =  v.default.ENTER) return e.onClick(t),
            !0
        },
    e.onMouseLeave = function(t) {

        var n = e.props,
        r = n.eventKey,
        a = n.onItemHover,
        o = n.onMouseLeave;
        a({

            key: r,
            hover: !1
        }),
    o({

        key: r,
        domEvent: t
    })
},
e.onMouseEnter = function(t) {

    var n = e.props,
    r = n.eventKey,
    a = n.onItemHover,
    o = n.onMouseEnter;
    a({

        key: r,
        hover: !0
    }),
o({

    key: r,
    domEvent: t
})
},
e.onClick = function(t) {

    var n = e.props,
    r = n.eventKey,
    a = n.multiple,
    o = n.onClick,
    i = n.onSelect,
    l = n.onDeselect,
    u = n.isSelected,
    c = {

        key: r,
        keyPath: [r],
        item: (0, s.default)(e),
        domEvent: t
    };
o(c),
a ? u ? l(c) : i(c) : u  ||  i(c)
},
e.saveNode = function(t) {

    e.node = t
},
e
}
return (0, c.default)(n, [{

        key: "componentDidMount",
        value: function() {

            this.callRef()
        }
}, {

key: "componentDidUpdate",
value: function() {

    this.callRef()
}
}, {

key: "componentWillUnmount",
value: function() {

    var e = this.props;
    e.onDestroy  &&  e.onDestroy(e.eventKey)
}
}, {

key: "getPrefixCls",
value: function() {

    return "".concat(this.props.rootPrefixCls, "-item")
}
}, {

key: "getActiveClassName",
value: function() {

    return "".concat(this.getPrefixCls(), "-active")
}
}, {

key: "getSelectedClassName",
value: function() {

    return "".concat(this.getPrefixCls(), "-selected")
}
}, {

key: "getDisabledClassName",
value: function() {

    return "".concat(this.getPrefixCls(), "-disabled")
}
}, {

key: "callRef",
value: function() {

    this.props.manualRef  &&  this.props.manualRef(this)
}
}, {

key: "render",
value: function() {

    var e, t = (0, l.default)({
    }, this.props),
n = (0, h.default)(this.getPrefixCls(), t.className, (e = {
}, (0, i.default)(e, this.getActiveClassName(), !t.disabled  &&  t.active), (0, i.default)(e, this.getSelectedClassName(), t.isSelected), (0, i.default)(e, this.getDisabledClassName(), t.disabled), e)),
r = (0, l.default)((0, l.default)({
}, t.attribute), {
}, {

title: "string"  ==  typeof t.title ? t.title : void 0,
className: n,
role: t.role  ||  "menuitem",
"aria-disabled": t.disabled
});
"option"   == =  t.role ? r = (0, l.default)((0, l.default)({
}, r), {
}, {

role: "option",
"aria-selected": t.isSelected
}) : null  ! ==   t.role  &&  "none"  ! ==   t.role  ||  (r.role = "none");
var a = {

    onClick: t.disabled ? null : this.onClick,
    onMouseLeave: t.disabled ? null : this.onMouseLeave,
    onMouseEnter: t.disabled ? null : this.onMouseEnter
},
u = (0, l.default)({
}, t.style);
"inline"   == =  t.mode  &&  ("rtl"   == =  t.direction ? u.paddingRight = t.inlineIndent * t.level : u.paddingLeft = t.inlineIndent * t.level), g.menuAllProps.forEach((function(e) {

    return delete t[e]
})), delete t.direction;
var c = this.props.itemIcon;
return "function"  ==  typeof this.props.itemIcon  &&  (c = p.createElement(this.props.itemIcon, this.props)), p.createElement("li", (0, o.default)({
}, (0, y.default)(t, ["onClick", "onMouseEnter", "onMouseLeave", "onSelect"]), r, a, {

style: u,
ref: this.saveNode
}), t.children, c)
}
}]),
n
}(p.Component);
b.isMenuItem = !0,
b.defaultProps = {

    onSelect: g.noop,
    onMouseEnter: g.noop,
    onMouseLeave: g.noop,
    manualRef: g.noop
};
var w = (0, m.connect)((function(e, t) {

    var n = e.activeKey,
    r = e.selectedKeys,
    a = t.eventKey;
    return {

        active: n[t.subMenuKey]   == =  a,
        isSelected: Array.isArray(r) ? -1  ! ==   r.indexOf(a) : r   == =  a
    }
}))(b);
t.default = w
}
