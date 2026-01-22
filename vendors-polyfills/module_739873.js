/**
 * Module: module_739873
 * Original ID: 739873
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
i = r(t(564919)),
l = r(t(929216)),
c = r(t(447006)),
s = r(t(43994)),
u = r(t(556071)),
d = r(t(664245)),
f = function(e, n) {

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
p = r(t(963899)),
m = r(t(460849)),
h = r(t(827035)),
b = r(t(166861)),
g = r(t(606595)),
v = t(367524),
y = t(784745);
var w = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
x = f.createContext(null),
k = ((0, y.tuple)("top", "right", "bottom", "left"), {

    distance: 180
}),
O = function(e) {

    (0, u.default)(t, e);
    var n = (0, d.default)(t);

    function t() {

        var e;
        return (0, l.default)(this, t),
        (e = n.apply(this, arguments)).state = {

            push: !1
        },
    e.push = function() {

        e.props.push  &&  e.setState({

            push: !0
        })
},
e.pull = function() {

    e.props.push  &&  e.setState({

        push: !1
    })
},
e.onDestroyTransitionEnd = function() {

    e.getDestroyOnClose()  &&  (e.props.visible  ||  (e.destroyClose = !0, e.forceUpdate()))
},
e.getDestroyOnClose = function() {

    return e.props.destroyOnClose  &&  !e.props.visible
},
e.getPushDistance = function() {

    var n,
    t = e.props.push;
    return n = "boolean"  ==  typeof t ? t ? k.distance : 0 : t.distance,
    parseFloat(String(n  ||  0))
},
e.getPushTransform = function(n) {

    var t = e.getPushDistance();
    return "left"   == =  n  ||  "right"   == =  n ? "translateX(".concat("left"   == =  n ? t : -t, "px)") : "top"   == =  n  ||  "bottom"   == =  n ? "translateY(".concat("top"   == =  n ? t : -t, "px)") : void 0
},
e.getRcDrawerStyle = function() {

    var n = e.props,
    t = n.zIndex,
    r = n.placement,
    a = n.mask,
    o = n.style,
    l = e.state.push,
    c = a ? {
    } : e.getOffsetStyle();
return (0, i.default)((0, i.default)({

    zIndex: t,
    transform: l ? e.getPushTransform(r) : void 0
}, c), o)
},
e.renderBody = function() {

    var n = e.props,
    t = n.bodyStyle,
    r = n.drawerStyle,
    a = n.prefixCls,
    o = n.visible;
    if (e.destroyClose  &&  !o) return null;
    e.destroyClose = !1;
    var l = {
    };
return e.getDestroyOnClose()  &&  (l.opacity = 0, l.transition = "opacity .3s"),
f.createElement("div", {

    className: "".concat(a, "-wrapper-body"),
    style: (0, i.default)((0, i.default)({
    }, l), r),
onTransitionEnd: e.onDestroyTransitionEnd
}, e.renderHeader(), f.createElement("div", {

className: "".concat(a, "-body"),
style: t
}, e.props.children), e.renderFooter())
},
e.renderProvider = function(n) {

    e.parentDrawer = n;
    var t = e.props,
    r = t.prefixCls,
    a = t.placement,
    l = t.className,
    c = t.mask,
    u = t.direction,
    d = t.visible,
    m = w(t, ["prefixCls", "placement", "className", "mask", "direction", "visible"]),
    h = (0, b.default)((0, o.default)({

        "no-mask": !c
    }, "".concat(r, "-rtl"), "rtl"   == =  u), l),
v = c ? e.getOffsetStyle() : {
};
return f.createElement(x.Provider, {

    value: (0, s.default)(e)
}, f.createElement(p.default, (0, i.default)({

handler: !1
}, (0, g.default)(m, ["zIndex", "closable", "closeIcon", "destroyOnClose", "drawerStyle", "headerStyle", "bodyStyle", "footerStyle", "footer", "title", "push", "width", "height"]), v, {

prefixCls: r,
open: d,
showMask: c,
placement: a,
style: e.getRcDrawerStyle(),
className: h
}), e.renderBody()))
},
e
}
return (0, c.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.props.visible  &&  this.parentDrawer  &&  this.parentDrawer.push()
        }
}, {

key: "componentDidUpdate",
value: function(e) {

    var n = this.props.visible;
    e.visible  ! ==   n  &&  this.parentDrawer  &&  (n ? this.parentDrawer.push() : this.parentDrawer.pull())
}
}, {

key: "componentWillUnmount",
value: function() {

    this.parentDrawer  &&  (this.parentDrawer.pull(), this.parentDrawer = null)
}
}, {

key: "getOffsetStyle",
value: function() {

    var e = this.props,
    n = e.placement,
    t = e.width,
    r = e.height,
    a = e.visible,
    o = e.mask;
    if (!a  &&  !o) return {
    };
var i = {
};
return "left"   == =  n  ||  "right"   == =  n ? i.width = t : i.height = r, i
}
}, {

key: "renderHeader",
value: function() {

    var e = this.props,
    n = e.title,
    t = e.prefixCls,
    r = e.closable,
    a = e.headerStyle;
    if (!n  &&  !r) return null;
    var o = "".concat(t, n ? "-header" : "-header-no-title");
    return f.createElement("div", {

        className: o,
        style: a
    }, n  &&  f.createElement("div", {

    className: "".concat(t, "-title")
}, n), r  &&  this.renderCloseIcon())
}
}, {

key: "renderFooter",
value: function() {

    var e = this.props,
    n = e.footer,
    t = e.footerStyle,
    r = e.prefixCls;
    if (!n) return null;
    var a = "".concat(r, "-footer");
    return f.createElement("div", {

        className: a,
        style: t
    }, n)
}
}, {

key: "renderCloseIcon",
value: function() {

    var e = this.props,
    n = e.closable,
    t = e.closeIcon,
    r = void 0   == =  t ? f.createElement(h.default, null) : t,
    a = e.prefixCls,
    o = e.onClose;
    return n  &&  f.createElement("button", {

        type: "button",
        onClick: o,
        "aria-label": "Close",
        className: "".concat(a, "-close"),
        style: {

            "--scroll-bar": "".concat((0, m.default)(), "px")
        }
}, r)
}
}, {

key: "render",
value: function() {

    return f.createElement(x.Consumer, null, this.renderProvider)
}
}]),
t
}(f.Component);
O.defaultProps = {

    width: 256,
    height: 256,
    closable: !0,
    placement: "right",
    maskClosable: !0,
    mask: !0,
    level: null,
    keyboard: !0,
    push: k
};
var E = function(e) {

    var n = e.prefixCls,
    t = e.getContainer,
    r = f.useContext(v.ConfigContext),
    a = r.getPopupContainer,
    o = r.getPrefixCls,
    l = r.direction,
    c = o("drawer", n),
    s = void 0   == =  t  &&  a ? function() {

        return a(document.body)
    } : t;
return f.createElement(O, (0, i.default)({
}, e, {

prefixCls: c,
getContainer: s,
direction: l
}))
};
E.displayName = "DrawerWrapper";
n.default = E
}
