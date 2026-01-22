/**
 * Module: ICON
 * Original ID: 472927
 * Exports: ICON, TEXT, NORMAL, PRIMARY, FIRST, SECOND, THRID, FORTH, Millimetre, Centimetre, Metre, Kilometre, Feet, Inch, SUCCESS, ERROR, WARNING, LOADING, MULTIPLE, SINGLE, COLOR, TREE, LARGE, MIDDLE, SMALL, LEFT, RIGHT, TOP, BOTTOM, LIGHT, DARK, RED, BLUE, GREEN, BLACK
 */

(t, e, n) => {

    "use strict";
    n.r(e),
    n.d(e, {

        AxialRotation: () => rn,
        Button: () => O,
        CanvasInput: () => pt,
        CheckBox: () => U,
        CheckBoxGroup: () => G,
        CircleSelector: () => on,
        Divider: () => Lt,
        DraggableModal: () => ie,
        HSCascader: () => Ge,
        IconfontView: () => X,
        Icons: () => W,
        ImageButton: () => A,
        Input: () => We,
        Marquee: () => an,
        Menu: () => At,
        MenuItem: () => Rt,
        Message: () => xt,
        Modal: () => Tt,
        MultiSelect: () => tn,
        Notification: () => Qe,
        NumberInput: () => ct,
        Option: () => Ut,
        Popconfirm: () => Ft,
        Popover: () => Bt,
        Radio: () => F,
        RadioGroup: () => V,
        Scroll: () => Yt,
        Select: () => Kt,
        Slider: () => zt,
        SmartText: () => Qt,
        SubMenu: () => Ot,
        Switch: () => Re,
        Tabs: () => Te,
        TabsSelect: () => Oe,
        ThemeContextProvider: () => L,
        Tooltip: () => nt,
        TpTree: () => qt,
        Tree: () => Ke
    });
var o = n(722592),
r = n(304883),
i = n.n(r),
a = n(166861),
s = n.n(a),
l = n(900616),
c = n(276033),
u = n.n(c),
h = n(798639),
p = n(22289),
d = n(285694),
f = n.n(d),
m = n(114003),
g = n(174156),
v = n(873185),
y = n.n(v),
b = n(590149),
x = n.n(b),
w = n(116152),
P = n(495472),
E = n(474175),
S = function(t, e) {

    return S = Object.setPrototypeOf  ||  {

        __proto__: []
    }
instanceof Array  &&  function(t, e) {

    t.__proto__ = e
}  ||  function(t, e) {

for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n])
},
S(t, e)
};

function D(t, e) {

    if ("function"  !=  typeof e  &&  null  ! ==   e) throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");

    function n() {

        this.constructor = t
    }
S(t, e),
t.prototype = null   == =  e ? Object.create(e) : (n.prototype = e.prototype, new n)
}
var k = function() {

    return k = Object.assign  ||  function(t) {

        for (var e, n = 1, o = arguments.length; n < o; n++)
        for (var r in e = arguments[n]) Object.prototype.hasOwnProperty.call(e, r)  &&  (t[r] = e[r]);
        return t
    },
k.apply(this, arguments)
};

function M(t, e) {

    var n = {
    };
for (var o in t) Object.prototype.hasOwnProperty.call(t, o)  &&  e.indexOf(o) < 0  &&  (n[o] = t[o]);
if (null  !=  t  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var r = 0;
    for (o = Object.getOwnPropertySymbols(t); r < o.length; r++) e.indexOf(o[r]) < 0  &&  Object.prototype.propertyIsEnumerable.call(t, o[r])  &&  (n[o[r]] = t[o[r]])
}
return n
}

function _() {

    for (var t = 0, e = 0, n = arguments.length; e < n; e++) t  +=  arguments[e].length;
    var o = Array(t),
    r = 0;
    for (e = 0; e < n; e++)
    for (var i = arguments[e], a = 0, s = i.length; a < s; a++, r++) o[r] = i[a];
    return o
}
"function"  ==  typeof SuppressedError  &&  SuppressedError;
var C,
I,
N,
T,
R = r.createContext({

    theme: "light",
    setTheme: function() {
    }
}),
L = function(t) {

    var e = r.useState("light"),
    n = e[0],
    o = e[1];
    return r.createElement(R.Provider, {

        value: {

            theme: n,
            setTheme: o
        }
}, t.children)
};
(T = C  ||  (C = {
})).SMALL = "small",
T.LARGE = "large",
function(t) {

    t.ICON = "icon",
    t.TEXT = "text",
    t.NORMAL = "normal",
    t.PRIMARY = "primary"
}(I  ||  (I = {
})),
function(t) {

    t.FIRST = "first",
    t.SECOND = "second",
    t.THRID = "thrid",
    t.FORTH = "forth"
}(N  ||  (N = {
}));
var O = function(t) {

    var e = i().useContext(R),
    n = t.className,
    r = t.type,
    a = void 0   == =  r ? "default" : r,
    l = t.size,
    c = t.icon,
    u = t.level,
    h = M(t, ["className", "type", "size", "icon", "level"]),
    p = s()("homestyler-ui-components", e.theme, n),
    d = k({

        size: l,
        type: "default"
    }, h);
return a   == =  I.ICON  &&  c  &&  (d.icon = c, t.children  ||  (p  +=  " ant-btn__icon")),
a   == =  I.TEXT  &&  (d.type = I.TEXT),
a   == =  I.PRIMARY  &&  (d.type = I.PRIMARY),
u   == =  N.FIRST  &&  (p  +=  " ant-btn__first"),
u   == =  N.SECOND  &&  (p  +=  " ant-btn__second"),
u  ! ==   N.THRID  &&  u  ! ==   N.FORTH  ||  (p  +=  " ant-btn__thrid", a   == =  I.ICON  &&  c  &&  (p  +=  " ant-btn__thrid__icon")),
i().createElement(o.default, k({
}, d, {

className: p
}), t.children)
},
A = function(t) {

    var e = t.icon,
    n = t.hoverIcon,
    o = t.label,
    a = t.align,
    s = t.type,
    l = t.verticalSize,
    c = t.onClick,
    u = "horizontal"   == =  a ? " horizontal" : "",
    h = (0, r.useState)(!1),
    p = h[0],
    d = h[1],
    f = p ? " hover" : "",
    m = s ? " " + s : "",
    g = "horizontal"  ! ==   a  &&  l ? " " + l : "",
    v = i().useContext(R);
    return i().createElement("div", {

        className: "homestyler-ui-components image-button-container" + u + f + m + g + " " + v.theme,
        onClick: function() {

            c  &&  c()
        },
    onMouseEnter: function(t) {

        e  &&  n  &&  d(!0)
    },
onMouseLeave: function(t) {

    e  &&  n  &&  d(!1)
}
}, e  &&  i().createElement("img", {

src: e,
className: "icon"
}), e  &&  n  &&  i().createElement("img", {

src: n,
className: "hover-icon"
}), o  &&  i().createElement("span", {

className: "label"
}, o))
},
z = r.createContext(void 0),
B = z.Provider,
F = function(t) {

    var e = !1,
    n = i().useContext(z),
    o = "homestyler-ui-components radio-container " + i().useContext(R).theme;
    return n  &&  (e = void 0  ! ==   n.value  &&  t.value   == =  n.value),
    t.disabled  &&  (o  +=  " radio-container__disabled"),
    i().createElement("div", {

        className: o,
        onClick: function() {

            var e;
            t.disabled  ||  null   == =  (e = null  ==  n ? void 0 : n.onChange)  ||  void 0   == =  e  ||  e.call(n, t.value)
        }
}, i().createElement("span", {

className: "radio" + (e ? " checked" : "")
}), t.children  &&  i().createElement("span", null, t.children))
},
V = function(t) {

    return i().createElement(B, {

        value: t
    }, t.children)
},
j = r.createContext(void 0),
H = j.Provider,
U = function(t) {

    var e,
    n = t.className,
    o = t.checked,
    r = t.disabled,
    a = t.indeterminate,
    s = i().useContext(j);
    s  &&  (o = null   == =  (e = s.value)  ||  void 0   == =  e ? void 0 : e.includes(t.value));
    var l = "homestyler-ui-components check-box-container " + i().useContext(R).theme + " " + n + " ";
    return (r  ||  s  &&  s.disabled)  &&  (l  +=  " check-box-container__disabled"),
    i().createElement("div", {

        className: l,
        onClick: function() {

            var e;
            if (!(r  ||  s  &&  s.disabled)) {

                if (null  ==  s ? void 0 : s.onChange) {

                    var n = s.value  ||  [];
                    o ? s.onChange(n.filter((function(e) {

                        return e  ! ==   t.value
                    }))) : s.onChange(_(n, [t.value]))
            }
        null   == =  (e = t.onChange)  ||  void 0   == =  e  ||  e.call(t, !o)
    }
}
}, i().createElement("span", {

className: "check-box" + (o ? " checked" : "") + " " + (a  &&  "half-checked")
}), t.children  &&  i().createElement("span", null, t.children))
},
G = function(t) {

    return i().createElement(H, {

        value: t
    }, t.children)
},
W = (0, l.createFromIconfontCN)({

    scriptUrl: ["//at.alicdn.com/t/a/font_2367327_aui1gshy3f8.js"]
}),
Y = {

    color: "#1c1c1c",
    fontSize: "18px"
},
J = {

    background: "unset"
},
X = function(t) {

    var e = t.showType,
    n = t.hoverBgColor,
    o = t.hoverType,
    a = t.hoverColor,
    s = t.clickColor,
    l = t.clickBgColor,
    c = t.iconOnclick,
    u = t.onMouseEnter,
    h = t.onMouseLeave,
    p = t.customClass,
    d = void 0   == =  p ? "" : p,
    f = t.customStyle,
    m = void 0   == =  f ? Y : f,
    g = t.customBgStyle,
    v = void 0   == =  g ? J : g,
    y = t.bgExtendSize,
    b = void 0   == =  y ? 7 : y,
    x = (0, r.useState)(e),
    w = x[0],
    P = x[1],
    E = (0, r.useState)(Object.assign({
    }, Y, m)),
S = E[0],
D = E[1],
k = (0, r.useState)(Object.assign({
}, J, v)),
M = k[0],
_ = k[1];
(0, r.useEffect)((function() {

    P(e), !o  &&  D(Object.assign({
    }, Y, m)), !o  &&  _(Object.assign({
}, J, v))
}), [e, m, v]);
var C = S.fontSize.split("px")[0],
I = Number.parseInt(C) + b,
N = n ? {

    width: I + "px",
    height: I + "px",
    borderRadius: I + "px",
    background: M.background
} : {
};
return i().createElement("div", {

    className: "hs-iconfont-view " + d,
    onMouseEnter: function() {

        u  &&  u(), o  &&  P(o), !o  &&  a  &&  D(Object.assign({
        }, Y, m, {

        color: a
    })), !o  &&  n  &&  _(Object.assign({
}, J, v, {

background: n
}))
},
onMouseLeave: function() {

    h  &&  h(), o  &&  P(e), !o  &&  D(Object.assign({
    }, Y, m)), !o  &&  _(Object.assign({
}, J, v))
},
onMouseDown: function(t) {

    return function(t) {

        c  &&  c(t), s  &&  D(Object.assign({
        }, Y, m, {

        color: s
    })), l  &&  _(Object.assign({
}, J, v, {

background: l
}))
}(t)
},
onMouseUp: function(t) {

    return o  &&  P(o), !o  &&  a  &&  D(Object.assign({
    }, Y, m, {

    color: a
})), void(!o  &&  n  &&  _(Object.assign({
}, J, v, {

background: n
})))
}
}, i().createElement("div", {

className: "hover-icon-bg",
style: N
}, i().createElement(W, {

type: w,
style: S
})))
};

function q(t, e) {

    return void 0   == =  e  &&  (e = null),
    !!t  &&  t.contains(e)
}

function Z(t) {

    var e = t.getBoundingClientRect(),
    n = document.body,
    o = t.clientTop  ||  n.clientTop  ||  0,
    r = t.clientLeft  ||  n.clientLeft  ||  0,
    i = window.pageYOffset  ||  t.scrollTop,
    a = window.pageXOffset  ||  t.scrollLeft;
    return {

        top: e.top + i - o,
        left: e.left + a - r
    }
}

function K() {

    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    return t.length ? function(e) {

        for (var n = 0, o = t; n < o.length; n++) {

            var r = o[n];
            "string"  !=  typeof r  &&  ("function"  ==  typeof r ? r(e) : r  &&  (r.current = e))
        }
} : null
}
var Q,
$,
tt = function(t) {

    function e(e) {

        var n = t.call(this, e)  ||  this;
        return n.state = {

            left: 0,
            top: 0,
            display: "none",
            isLeaving: !1
        },
    n
}
return D(e, t),
e.prototype.setStyle = function(t) {

    var e = this;
    return new Promise((function(n) {

        e.setState(t, n)
    }))
},
e.prototype.render = function() {

    var t = "homestyler-popover",
    e = this.props,
    n = e.placement,
    o = e.overlayClassName,
    r = e.overlayStyle,
    a = e.onMouseEnter,
    l = e.onMouseLeave,
    c = e.color,
    u = e.arrow,
    h = e.animation,
    p = e.children,
    d = this.state,
    f = s()("homestyler-ui-components", t + "-item", t + "-" + n, c, o, {

        "homestyler-popover-item-active": "block"   == =  d.display  &&  !d.isLeaving  &&  h,
        "homestyler-popover-item-inactive": d.isLeaving  &&  h
    });
return i().createElement("div", {

    className: f,
    style: k(k({
    }, d), r),
onMouseEnter: function(t) {

    t.stopPropagation(), t.preventDefault(), a  &&  a()
},
onMouseLeave: function(t) {

    t.stopPropagation(), t.preventDefault(), l  &&  l()
}
}, i().createElement("div", {

className: t + "-content"
}, p), u  &&  i().createElement("div", {

className: t + "-caret"
}))
},
e.defaultProps = {

    placement: "bottom",
    color: "light",
    arrow: !0
},
e
}(i().Component),
et = function(t) {

    function e(e) {

        var n = t.call(this, e)  ||  this;
        return n.popoverRoot = document.createElement("div"),
        n.isPopoverActive = !1,
        n
    }
return D(e, t),
Object.defineProperty(e.prototype, "containerNode", {

    get: function() {

        var t = this.props.getPopupContainer;
        return (void 0   == =  t ? function() {

            return document.body
        } : t)(u().findDOMNode(this))  ||  document.body
},
enumerable: !1,
configurable: !0
}),
e.prototype.componentDidMount = function() {

    this.initPopoverRoot()
},
e.prototype.componentUnMount = function() {

    clearTimeout(this.hoverDelay)
},
e.prototype.componentDidUpdate = function(t) {

    this.props.popover  ! ==   t.popover  &&  (this.initPopoverRoot(), this.isPopoverActive  &&  this.open())
},
e.prototype.componentWillUnmount = function() {

    this.popoverRoot.parentNode  &&  this.popoverRoot.parentNode.removeChild(this.popoverRoot)
},
e.prototype.getPopoverItem = function() {

    var t = this,
    e = this.props,
    n = e.popover,
    o = e.placement,
    r = e.animation,
    a = e.arrow,
    s = e.fitWidth;
    return i().createElement(tt, k({

        ref: function(e) {

            return t.popoverNode = e
        }
}, n.props, {

animation: r,
arrow: a,
placement: o,
overlayStyle: {

    minWidth: s ? u().findDOMNode(this).clientWidth : "auto"
},
onMouseEnter: function() {

    n.props.disableHoverPopover ? t.close() : t.isHoverAction()  &&  t.handleDelayedOpen(), n.props.onMouseEnter  &&  n.props.onMouseEnter()
},
onMouseLeave: function() {

    t.isHoverAction()  &&  t.handleDelayedClose(), n.props.onMouseEnter  &&  n.props.onMouseEnter()
}
}))
},
e.prototype.initPopoverRoot = function() {

    var t = this,
    e = this.props.delayClose,
    n = this.getPopoverItem();
    this.popoverRoot.setAttribute("style", "position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    "),
    u().render(n, this.popoverRoot, (function() {

        t.isNewAction()  &&  (t.open(), e  &&  window.setTimeout((function() {

            return t.close()
        }), e))
}))
},
e.prototype.open = function() {

    var t = this.props.onOpen;
    t  &&  t(),
    this.renderPopover(!0)
},
e.prototype.close = function() {

    var t = this.props.onClose;
    t  &&  t(),
    this.renderPopover(!1)
},
e.prototype.toggle = function() {

    this.isPopoverActive ? this.close() : this.open()
},
e.prototype.handleDelayedOpen = function() {

    var t = this;
    if (this.hoverDelay) return clearTimeout(this.hoverDelay),
    void(this.hoverDelay = null);
    var e = null  !=  this.props.delayOpen ? this.props.delayOpen : this.props.delay  ||  this.props.animation ? 200 : 0;
    e ? this.hoverDelay = window.setTimeout((function() {

        t.hoverDelay = null, t.open()
    }), e) : this.open()
},
e.prototype.handleDelayedClose = function(t) {

    var e = this;
    if (this.hoverDelay) return clearTimeout(this.hoverDelay),
    void(this.hoverDelay = null);
    var n = null  !=  this.props.delayClose ? this.props.delayClose : this.props.delay  ||  this.props.animation ? 200 : 0;
    n ? 0   == =  n ? (this.hoverDelay = null, this.close()) : this.hoverDelay = window.setTimeout((function() {

        e.hoverDelay = null, e.close(), window.setTimeout((function() {

            t  &&  t()
        }), 200)
}), n) : this.close()
},
e.prototype.getPosition = function() {

    var t = u().findDOMNode(this),
    e = Z(t),
    n = Z(this.popoverRoot);
    return Object.assign({

        top: e.top - n.top,
        left: e.left - n.left
    }, {

    height: t.clientHeight  ||  t.offsetHeight,
    width: t.clientWidth  ||  t.offsetWidth
})
},
e.prototype.calcPopoverPosition = function() {

    if (this.isMoveAction()) return {

        left: -1e3,
        top: -1e3
    };
var t = this.getPosition(),
e = this.popoverRoot.childNodes[0],
n = e.clientHeight,
o = e.clientWidth,
r = this.props.arrow ? 7 : 2,
i = this.props.arrowPointAtCenter,
a = function(e) {

    return "left"   == =  e ? t.left + t.width / 2 - .2 * o - r / 2 : t.left + t.width / 2 - .8 * o + r / 2
},
s = function(e) {

    return "top"   == =  e ? t.top + t.height / 2 - .2 * n - r / 2 : t.top + t.height / 2 - .8 * n + r / 2
};
switch (this.props.placement) {

    case "right":
    return {

        top: t.top + t.height / 2 - n / 2,
        left: t.left + t.width + r + 2
    };
case "left":
return {

    top: t.top + t.height / 2 - n / 2,
    left: t.left - o - r
};
case "top":
return {

    top: t.top - n - r,
    left: t.left + t.width / 2 - o / 2
};
case "bottom":
return {

    top: t.top + t.height + r,
    left: t.left + t.width / 2 - o / 2
};
case "topLeft":
return {

    top: t.top - n - r,
    left: i ? a("left") : t.left
};
case "topRight":
return {

    top: t.top - n - r,
    left: i ? a("right") : t.left + t.width - o
};
case "bottomLeft":
return {

    top: t.top + t.height + r,
    left: i ? a("left") : t.left
};
case "bottomRight":
return {

    top: t.top + t.height + r,
    left: i ? a("right") : t.left + t.width - o
};
case "leftTop":
return {

    top: i ? s("top") : t.top,
    left: t.left - o - r
};
case "leftBottom":
return {

    top: i ? s("bottom") : t.top + t.height - n,
    left: t.left - o - r
};
case "rightTop":
return {

    top: i ? s("top") : t.top,
    left: t.left + t.width + r
};
case "rightBottom":
return {

    top: i ? s("bottom") : t.top + t.height - n,
    left: t.left + t.width + r
};
default:
throw new Error("calcPopoverPosition(): No such placement of [" + this.props.placement + "] found.")
}
},
e.prototype.updateTipWithMouse = function(t) {

    var e,
    n = t.clientX,
    o = t.clientY,
    r = Z(this.containerNode),
    i = n - r.left,
    a = o - r.top,
    s = this.popoverRoot.childNodes[0],
    l = s.clientHeight,
    c = s.clientWidth,
    u = 14;
    switch (this.props.placement) {

        case "right":
        e = {

            top: a - l / 2,
            left: i + u
        };
    break;
    case "left":
    e = {

        top: a - l / 2,
        left: i - c - u
    };
break;
case "top":
e = {

    top: a - l - u,
    left: i - c / 2
};
break;
case "bottom":
e = {

    top: a + u,
    left: i - c / 2
};
break;
case "topLeft":
case "leftTop":
e = {

    top: a - l - u,
    left: i - c - u
};
break;
case "topRight":
case "rightTop":
e = {

    top: a - l - u,
    left: i + u
};
break;
case "bottomLeft":
case "leftBottom":
e = {

    top: a + u,
    left: i - c - u
};
break;
case "bottomRight":
case "rightBottom":
e = {

    top: a + u,
    left: i + u
};
break;
default:
throw new Error("updateTipWithMouse(): No such placement of [" + this.props.placement + "] found.")
}
this.popoverNode.setStyle(e)
},
e.prototype.renderPopover = function(t) {

    var e = this;
    if (this.popoverNode)
    if (this.isPopoverActive = t, t) {

        this.containerNode.append(this.popoverRoot);
        var n = this.props.position;
        this.popoverNode.setStyle({

            display: "block"
        }).then((function() {

        try {

            if (n  &&  void 0  ! ==   n.x  &&  void 0  ! ==   n.y) e.popoverNode.setStyle({

                left: n.x,
                top: n.y
            });
        else {

            var t = e.calcPopoverPosition(),
            o = t.left,
            r = t.top;
            e.popoverNode.setStyle({

                left: o,
                top: r
            })
    }
} catch (t) {

e.renderPopover(!1)
}
}))
} else this.props.animation ? this.popoverNode.setStyle({

isLeaving: !0
}).then((function() {

window.setTimeout((function() {

    e.popoverNode.setStyle({

        left: -1e3,
        top: -1e3,
        display: "none",
        isLeaving: !1
    })
}), 100)
})) : this.popoverNode.setStyle({

left: -1e3,
top: -1e3,
display: "none"
})
},
e.prototype.isNewAction = function() {

    var t = this.props.trigger;
    return !this.isNullAction()  &&  -1  ! ==   (null  ==  t ? void 0 : t.indexOf("new"))
},
e.prototype.isHoverAction = function() {

    var t = this.props.trigger;
    return !this.isNullAction()  &&  -1  ! ==   (null  ==  t ? void 0 : t.indexOf("hover"))
},
e.prototype.isClickAction = function() {

    var t = this.props.trigger;
    return !this.isNullAction()  &&  -1  ! ==   (null  ==  t ? void 0 : t.indexOf("click"))
},
e.prototype.isMoveAction = function() {

    var t = this.props.trigger;
    return !this.isNullAction()  &&  -1  ! ==   (null  ==  t ? void 0 : t.indexOf("move"))
},
e.prototype.isFocusAction = function() {

    var t = this.props.trigger;
    return !this.isNullAction()  &&  -1  ! ==   (null  ==  t ? void 0 : t.indexOf("focus"))
},
e.prototype.isNullAction = function() {

    return null  ==  this.props.trigger
},
e.prototype.render = function() {

    var t = this,
    e = this.props,
    n = e.children,
    o = e.stopPropagation,
    r = void 0   == =  o  ||  o,
    a = e.preventDefault,
    s = void 0   == =  a  ||  a;
    if (!n) return null;
    var l = i().Children.only(n);
    if (!l) return null;
    var c = {
    };
return this.isNullAction()  ||  (this.isClickAction()  &&  (c.onClick = function(e) {

    t.toggle()
}), (this.isHoverAction()  ||  this.isMoveAction())  &&  (c.onMouseEnter = function(e) {

r  &&  e.stopPropagation(), s  &&  e.preventDefault(), t.handleDelayedOpen(), l.props.onMouseOver  &&  l.props.onMouseOver()
}, this.isMoveAction()  &&  (c.onMouseMove = function(e) {

r  &&  e.stopPropagation(), s  &&  e.preventDefault(), t.updateTipWithMouse(e), l.props.onMouseMove  &&  l.props.onMouseMove()
}), c.onMouseLeave = function(e) {

r  &&  e.stopPropagation(), s  &&  e.preventDefault(), t.handleDelayedClose(), l.props.onMouseLeave  &&  l.props.onMouseLeave()
}), this.isFocusAction()  &&  (c.onFocus = function() {

t.handleDelayedOpen(), l.props.onFocus  &&  l.props.onFocus()
}, c.onBlur = function() {

t.handleDelayedClose(), l.props.onBlur  &&  l.props.onBlur()
})),
i().cloneElement(l, c)
},
e.defaultProps = {

    trigger: "click",
    placement: "bottom",
    animation: !1,
    arrow: !0,
    getPopupContainer: function() {

        return document.body
    }
},
e
}(i().Component),
nt = (0, r.forwardRef)((function(t, e) {

    var n = t.children,
    o = t.placement,
    r = t.trigger,
    a = void 0   == =  r ? "hover" : r,
    s = t.delay,
    l = t.delayOpen,
    c = t.delayClose,
    u = t.onOpen,
    h = t.onClose,
    p = t.animation,
    d = t.overlayClassName,
    f = t.title,
    m = t.color,
    g = t.getPopupContainer,
    v = t.arrowPointAtCenter,
    y = t.disableHoverPopover,
    b = t.stopPropagation,
    x = void 0   == =  b  ||  b,
    w = t.preventDefault,
    P = void 0   == =  w  ||  w,
    E = M(t, ["children", "placement", "trigger", "delay", "delayOpen", "delayClose", "onOpen", "onClose", "animation", "overlayClassName", "title", "color", "getPopupContainer", "arrowPointAtCenter", "disableHoverPopover", "stopPropagation", "preventDefault"]),
    S = i().createElement(tt, {

        overlayClassName: d,
        color: m,
        disableHoverPopover: y
    }, f);
return i().createElement(et, k({

    ref: e,
    placement: o,
    trigger: a,
    arrow: "move"  ! ==   a,
    delay: s,
    delayOpen: l,
    delayClose: c,
    onOpen: u,
    onClose: h,
    stopPropagation: x,
    preventDefault: P,
    animation: p,
    getPopupContainer: g,
    arrowPointAtCenter: v,
    popover: S
}, E), n)
})),
ot = /^\s*([+-])?\s*(?:(\d+(?:\.\d+)?)\s*['`])?\s*(?:(?:(\d+(?:\.\d+)?)|(\d+)\s+(\d+)\/(\d+)|(\d+)\/(\d+))\s*(?:"|''|``))?\s*$/;
! function(t) {

    t.Millimetre = "mm", t.Centimetre = "cm", t.Metre = "m", t.Kilometre = "km", t.Feet = "ft", t.Inch = "in"
}($  ||  ($ = {
}));
var rt = ((Q = {
})[$.Feet] = .3048, Q[$.Inch] = .0254, Q[$.Centimetre] = .01, Q[$.Metre] = 1, Q[$.Kilometre] = 1e3, Q[$.Millimetre] = .001, Q),
it = function(t) {

    var e = ot.exec(t);
    if (e  &&  e[0]) {

        var n = "-"   == =  e[1],
        o = 12 * (e[2] ? e[2] : 0);
        if (e[3]) o  +=  +e[3];
        else if (e[4]) {

            if (o  +=  +e[4], 0   == =  e[6]) return {

                inchValue: void 0,
                isNegative: n
            };
        o  +=  e[5] / e[6]
    } else if (e[7]) {

    if (e[8]) return {

        inchValue: void 0,
        isNegative: n
    };
o  +=  e[7] / e[8]
}
return {

    inchValue: o,
    isNegative: n
}
}
return {

    inchValue: +t  ||  void 0,
    isNegative: !1
}
},
at = {

    getPrecision: function(t) {

        if (!isFinite(t)) return 0;
        for (var e = 1, n = 0; Math.round(t * e) / e  ! ==   t;) e  *=  10, n++;
        return n
    },
getNumberWithPrecision: function(t, e) {

    return void 0   == =  e ? t : e  <=  0 ? Math.round(t) : (Math.round(t * Math.pow(10, e)) / Math.pow(10, e)).toFixed(e)
},
ConvertUnit: function(t, e, n) {

    var o;
    if (e   == =  $.Inch  ||  e   == =  $.Feet) {

        var r = it(t),
        i = r.inchValue,
        a = r.isNegative;
        if (void 0   == =  i) return 0;
        o = a ? -i : i
    } else if (!(o = +t)) return 0;
return e  &&  n  &&  rt[e]  &&  rt[n] ? o * (rt[e] * (1 / rt[n])) : o
},
ConvertToRealNum: function(t, e) {

    return at.ConvertUnit(t, e, e)
},
isNumberValid: function(t, e) {

    return at.isFeet(e)  &&  (void 0  ! ==   it(t).inchValue  ||  !!+t)  ||  "number"  ==  typeof + t
},
ConvertNumberToFractional: function(t) {

    if ("number"  ==  typeof + t) {

        var e = Math.round(+t),
        n = (e  >=  0 ? Math.floor : Math.ceil)(e / 12);
        return (Object.is(n, -0) ? "-" : "") + n + "' " + Math.abs(e) % 12 + "''"
    }
return t
},
isFeet: function(t) {

    return t   == =  $.Feet  ||  t   == =  $.Inch
}
},
st = function(t) {

    var e = (0, r.useRef)();
    return (0, r.useEffect)((function() {

        e.current = t
    })), e.current  ||  t
},
lt = "homestyler-numberinput",
ct = (0, r.forwardRef)((function(t, e) {

    var n, o = t.id,
    a = void 0   == =  o ? (0, h.v4)() : o,
    l = t.value,
    c = t.unit,
    u = t.step,
    p = void 0   == =  u ? 1 : u,
    d = t.onValueChange,
    f = t.onEnter,
    m = t.onTab,
    g = t.readOnly,
    v = t.disabled,
    y = t.min,
    b = t.max,
    x = t.onKeyDown,
    w = t.onBlur,
    P = t.onFocus,
    E = t.className,
    S = t.autoFocus,
    D = t.autoSelect,
    k = t.tooltip,
    M = t.disabledTooltip,
    _ = void 0  ! ==   M  &&  M,
    C = t.arrow,
    I = void 0   == =  C  ||  C,
    N = t.rangePrecision,
    T = t.isFocus,
    L = t.emitWhenDirty,
    O = void 0  ! ==   L  &&  L,
    A = t.errorTip,
    z = t.validator,
    B = void 0   == =  z ? function(t) {

        return !0
    } : z,
F = t.handleValueChange,
V = t.baseUnit,
j = t.includeUnit,
H = t.precision;
c  ||  (j = !1), !V  &&  c  &&  (V = c), p < 1  &&  !H  &&  (H = at.getPrecision(p));
var U = at.ConvertUnit(l, c, c);
void 0  ! ==   y  &&  U < y  &&  (U = y), void 0  ! ==   b  &&  U > b  &&  (U = b);
var G = c  &&  at.isFeet(c) ? at.ConvertNumberToFractional(U) : at.getNumberWithPrecision(+U, H),
Y = (0, r.useState)(!0),
J = Y[0],
X = Y[1],
q = (0, r.useState)(t.status),
Z = q[0],
K = q[1],
Q = (0, r.useState)({

    value: U
}),
$ = Q[0],
tt = Q[1],
et = (0, r.useState)(G),
ot = et[0],
rt = et[1],
it = (0, r.useRef)(!1),
ct = st(c),
ut = st(V),
ht = i().useContext(R);
(0, r.useEffect)((function() {

    S  &&  n.focus()
}), []), (0, r.useEffect)((function() {

K(t.status)
}), [t.status]), (0, r.useEffect)((function() {

pt(at.ConvertUnit(l, c, c))
}), [l]), (0, r.useEffect)((function() {

var t = dt(),
e = !1;
ct  ! ==   c  &&  (it.current = !0, e = !0, t = at.ConvertUnit(dt(), ct, c), pt(t), mt(t)), ut  ! ==   V  &&  (e = !0, it.current = !0, mt(t));
var n = at.isFeet(c) ? at.ConvertNumberToFractional(t) : t;
rt(n), Pt(n, e), X(at.isNumberValid(n, c)  &&  B(n))
}), [$, c, V]), (0, r.useEffect)((function() {

!0   == =  T ? n.focus() : !1   == =  T  &&  n.blur()
}), [T]);
var pt = function(t) {

    tt({

        value: t
    })
},
dt = function() {

    return $.value
},
ft = function(t) {

    n = t, e  &&  "function"  ==  typeof e  &&  e(t)
},
mt = function(t) {

    !it.current  &&  O  ||  (d  &&  d(at.ConvertUnit(t, c, V)), it.current = !1)
},
gt = function(t) {

    var e = t;
    return /(\d+)((\+|\-)\d+)+$/g.test(e)  &&  (e = new Function("return " + t)()), e
},
vt = function(t) {

    it.current = !0;
    var e = gt(n.value);
    F  &&  F(e);
    var o = at.isNumberValid(e, c)  &&  B(e);
    o  ! ==   J  &&  X(o), void 0  ! ==   b  &&  Number(e) > b  &&  X(!1), void 0  ! ==   y  &&  Number(e) < y  &&  X(!1)
},
yt = function() {

    D  &&  n.select(), P  &&  P(a)
},
bt = function(t) {

    var e = gt(t.target.value);
    at.isFeet(c) ? e  ! ==   ot  &&  Et(e) : Number(e)  ! ==   ot  &&  Et(e), t.persist(), w  &&  w(t)
},
xt = function(t) {

    var e = ot;
    J  &&  (e = n.value), e = Number(gt(e.toString())), isNaN(e)  &&  (e = at.ConvertUnit(n.value, c, V));
    var o = at.ConvertUnit(e, c, c);
    "Enter"   == =  t.key ? f ? it.current ? (J ? (pt(o), f(at.ConvertUnit(o, c, V), J, it.current)) : f(dt(), J, it.current), it.current = !1) : f(dt(), J, it.current) : n.blur() : "Tab"   == =  t.key  &&  m  &&  (it.current ? (J ? (pt(o), m(at.ConvertUnit(o, c, V), J, it.current)) : m(dt(), J, it.current), it.current = !1) : m(dt(), J, it.current)), t.persist(), x  &&  x(t)
},
wt = function(t) {

    return function() {

        if (it.current = !0, "plus"   == =  t) {

            var e = dt() + p;
            if (void 0  ! ==   b  &&  e > b) return;
            pt(e), mt(e)
        }
    if ("minus"   == =  t) {

        var n = dt() - p;
        if (void 0  ! ==   y  &&  n < y) return;
        pt(n), mt(n)
    }
}
},
Pt = function(t, e) {

    void 0   == =  e  &&  (e = !1);
    var o = +t ? at.getNumberWithPrecision(+t, H).toString() : t.toString();
    n.value = o, F  &&  F(o), D  &&  S  &&  !e  &&  n.select()
},
Et = function(t) {

    var e = at.ConvertUnit(t, c, c);
    if (!J  ||  void 0  ! ==   y  &&  e < y  ||  void 0  ! ==   b  &&  e > b) {

        Pt(ot), X(!B  ||  B(ot));
        var n = at.ConvertUnit(ot, c, c);
        return pt(n), void mt(n)
    }
pt(e), mt(e)
},
St = s()(lt + "-wrap", "" + ht.theme, {

    readonly: g,
    disabled: v,
    "disable-handler": !I,
    "disable-unit": !j
}),
Dt = s()(lt + "-input", E, {

    invalid: !J  ||  "error"   == =  Z
}),
kt = s()(lt + "-handler-wrap", {

    "show-handler": !j  ||  at.isFeet(c)
});
return i().createElement("div", {

    className: lt + " homestyler-ui-components"
}, i().createElement("span", {

className: St
}, function() {

var t = i().createElement("input", {

    type: "text",
    id: a.toString(),
    className: Dt,
    defaultValue: G,
    onChange: vt,
    onFocus: yt,
    onBlur: bt,
    onKeyDown: xt,
    ref: ft
});
if (!_  &&  (void 0  ! ==   b  ||  void 0  ! ==   y  ||  k)) {

    var e = "",
    n = at.isFeet(c) ? at.ConvertNumberToFractional(y  ||  0) : void 0  ! ==   N  &&  void 0  ! ==   y ? at.getNumberWithPrecision(y, N) : y,
    o = at.isFeet(c) ? at.ConvertNumberToFractional(b  ||  0) : void 0  ! ==   N  &&  void 0  ! ==   b ? at.getNumberWithPrecision(b, N) : b;
    return void 0  ! ==   o  &&  void 0  ! ==   n ? e = n + " ~ " + o : void 0  ! ==   o ? e = "max: " + o : void 0  ! ==   n  &&  (e = "min: " + n), k  &&  (e = k), i().createElement(nt, {

        placement: "top",
        title: e,
        color: "dark",
        disableHoverPopover: !0
    }, t)
}
return A  &&  !J ? i().createElement(nt, {

    placement: "top",
    title: A,
    color: "dark",
    disableHoverPopover: !0
}, t) : t
}(), i().createElement("span", {

className: lt + "-suffix"
}, j  &&  !at.isFeet(c)  &&  i().createElement("span", {

className: lt + "-unit"
}, i().createElement("div", {

className: lt + "-content"
}, c)), I  &&  i().createElement("span", {

className: kt
}, i().createElement("span", {

className: lt + "-handler",
onClick: wt("plus")
}, i().createElement(W, {

type: "hs_xiao_shijiantou_zuo1"
})), i().createElement("span", {

className: lt + "-handler",
onClick: wt("minus")
}, i().createElement(W, {

type: "hs_xiao_shijiantou_xia"
}))))))
}));
ct.defaultProps = {

    id: (0, h.v4)(),
    value: 0,
    step: 1,
    readOnly: !1,
    disabled: !1,
    includeUnit: !0
};
var ut, ht, pt = i().forwardRef((function(t, e) {

    var n = t.onValueChange,
    o = t.onKeyDown,
    a = t.onEnter,
    s = t.onTab,
    l = t.unit,
    c = t.className,
    u = t.errorTip,
    h = (0, r.useState)(48),
    p = h[0],
    d = h[1],
    f = "homestyler-ui-component-canvasInput";
    return c  &&  (f  +=  " " + c), i().createElement("div", {

        style: {

            width: p
        },
    className: "homestyler-numberinput homestyler-canvas-input " + (l  &&  "homestyler-canvas-input-unit")
}, i().createElement(ct, k({

disabledTooltip: !0,
className: f,
ref: e,
errorTip: u,
autoSelect: !0,
emitWhenDirty: !0,
onKeyDown: function(t) {

    "Tab"   == =  t.key  &&  t.preventDefault(), o  &&  o(t)
}
}, t, {

handleValueChange: function(t) {

    var e = t  &&  t.length  ||  1;
    d(e  >=  5 ? 48 : e  <=  1 ? 18 : 8 * e + 8)
},
onEnter: function(t, e, o) {

    a  &&  a(t, e, o), o  &&  n  &&  n(t)
},
onTab: function(t, e, o) {

    s  &&  s(t, e, o), o  &&  n  &&  n(t)
}
})))
})),
dt = function(t) {

    function e(e) {

        var n = t.call(this, e)  ||  this;
        return n.noticeTimer = 0, n.enterTimer = 0, n.state = {

            isLeaving: !1,
            isEntering: !0
        }, n
}
return D(e, t), e.prototype.componentDidMount = function() {

    var t = this,
    e = this.props,
    n = e.duration,
    o = e.always,
    r = e.onOpen;
    this.enterTimer = window.setTimeout((function() {

        r  &&  r(), t.setState({

            isEntering: !1
        })
}), 300), o  ||  (this.noticeTimer = window.setTimeout((function() {

t.close()
}), n))
}, e.prototype.componentWillUnmount = function() {

this.closeTimer(), this.setState({

    isLeaving: !0
})
}, e.prototype.close = function() {

var t = this;
return new Promise((function(e) {

    var n = t.props.onClose;
    t.closeTimer(), t.setState({

        isLeaving: !0
    });
var o = window.setTimeout((function() {

    t.setState({

        isLeaving: !1
    }), n  &&  n(), clearTimeout(o), e()
}), 300)
}))
}, e.prototype.closeTimer = function() {

this.noticeTimer  &&  clearTimeout(this.noticeTimer), this.enterTimer  &&  clearTimeout(this.enterTimer)
}, e.prototype.onClickClose = function() {

var t = this.props.closeHandler;
this.close().then((function() {

    t  &&  t()
}))
}, e.prototype.render = function() {

var t = this,
e = this.state,
n = e.isLeaving,
o = e.isEntering,
r = this.props,
a = r.content,
l = r.closable,
c = r.className,
u = s()("homestyler-ui-components", "homestyler-notice", c, {

    leaving: n,
    entering: o
});
return i().createElement("div", {

    className: u
}, i().createElement("div", {

className: "homestyler-notice-content",
style: {

    paddingRight: l ? 8 : "auto"
}
}, a, l  &&  i().createElement("span", {

className: "homestyler-notice-closebtn",
onClick: function() {

    return t.onClickClose()
}
}, i().createElement(X, {

showType: "hs_xian_guanbi",
customStyle: {

    fontSize: "14px"
},
clickColor: "#396EFE",
hoverBgColor: "#f5f5f5",
bgExtendSize: 10
}))))
}, e.defaultProps = {

duration: 3e3,
always: !1,
mask: !1
}, e
}(i().Component),
ft = function(t) {

    function e(e) {

        var n, o = t.call(this, e)  ||  this;
        return o.uuidGenerator = (n = 0, function() {

            return "notice-" + (new Date).getTime() + "-" + n++
        }), o.noticeRefs = new Map, o.closeActions = [], o.state = {

        notices: [],
        zIndex: void 0
    }, o
}
return D(e, t), e.prototype.getNoticeRef = function(t) {

    if (t) return this.noticeRefs.get(t.toString())
}, e.prototype.add = function(t) {

var e = this,
n = this.state.notices,
o = void 0  ! ==   t.single ? t.single : this.props.single,
r = t.key ? t.key : t.key = this.uuidGenerator();
return t.close = function() {

    var t;
    return (null   == =  (t = e.getNoticeRef(r))  ||  void 0   == =  t ? void 0 : t.close())  ||  Promise.resolve()
}, n.filter((function(t) {

return t.key   == =  r
})).length  ||  (o ? this.clear().then((function() {

e.setState({

    notices: [t]
})
})) : (n.push(t), this.setState({

notices: n
}))), t
}, e.prototype.remove = function(t) {

var e = this;
this.setState((function(e) {

    return {

        notices: e.notices.filter((function(e) {

            return e.key  ! ==   t
        }))
}
}), (function() {

e.noticeRefs.delete(t)
}))
}, e.prototype.clear = function() {

var t = this;
return this.noticeRefs.forEach((function(e) {

    e  &&  t.closeActions.push(e.close())
})), this.noticeRefs.clear(), Promise.all(this.closeActions).finally((function() {

t.closeActions = []
}))
}, e.prototype.changeZIndex = function(t) {

this.setState({

    zIndex: t
})
}, e.prototype.render = function() {

var t = this,
e = this.state,
n = e.notices,
o = e.zIndex,
r = this.props.top,
a = !1,
s = {
},
l = n.map((function(e) {

    return void 0  ! ==   (null  ==  e ? void 0 : e.top)  &&  Object.assign(s, {

        top: null  ==  e ? void 0 : e.top
    }), e.mask  &&  (a = !0), i().createElement(dt, k({

    ref: function(n) {

        return t.noticeRefs.set(e.key, n)
    },
key: e.key
}, e, {

onClose: function() {

    t.remove(e.key), e.onClose  &&  e.onClose()
}
}))
}));
return void 0  ! ==   r  &&  Object.assign(s, {

    top: r
}), void 0  ! ==   o  &&  Object.assign(s, {

zIndex: o
}), i().createElement(i().Fragment, null, a  &&  i().createElement("div", {

className: "homestyler-notification-mask"
}), i().createElement("div", {

className: "homestyler-notification",
style: s
}, l))
}, e.ref = function(t) {

void 0   == =  t  &&  (t = {
});
var n = M(t, []),
o = document.createElement("div");
document.body.appendChild(o);
var r = u().render(i().createElement(e, k({
}, n)), o);
return {

    component: r,
    notice: function(t) {

        return r  &&  r.add(t)
    },
close: function(t) {

    var e;
    return r  &&  (null   == =  (e = r.getNoticeRef(t))  ||  void 0   == =  e ? void 0 : e.close())  ||  Promise.resolve()
},
clear: function() {

    return r  &&  r.clear()
},
destory: function() {

    u().unmountComponentAtNode(o), document.body.removeChild(o)
},
changeZIndex: function(t) {

    return r  &&  r.changeZIndex(t)
}
}
}, e
}(i().Component);
! function(t) {

    t[t.SUCCESS = 0] = "SUCCESS", t[t.ERROR = 1] = "ERROR", t[t.WARNING = 2] = "WARNING", t[t.LOADING = 3] = "LOADING"
}(ht  ||  (ht = {
}));
var mt, gt = function() {

    return ut  ||  (ut = ft.ref()), ut
},
vt = function(t, e) {

    void 0   == =  e  &&  (e = {
    });
var n = gt(),
o = e.key,
r = e.duration,
i = void 0   == =  r ? 3e3 : r,
a = e.always,
s = void 0  ! ==   a  &&  a,
l = e.closable,
c = void 0  ! ==   l  &&  l,
u = e.mask,
h = void 0  ! ==   u  &&  u,
p = e.onClose,
d = void 0   == =  p ? function() {
} : p,
f = e.onOpen,
m = e.className,
g = e.single,
v = e.closeHandler,
y = e.top;
return n.notice({

    key: o,
    content: t,
    duration: i,
    always: s,
    closable: c,
    mask: h,
    className: m,
    single: g,
    closeHandler: v,
    onOpen: f,
    onClose: function() {

        d()
    },
top: y
})
},
yt = function(t) {

    var e = "",
    n = i().createElement(W, {

        type: "hs_zhanshi_jingshi"
    });
switch (t) {

    case ht.SUCCESS:
    e = "success", n = i().createElement(W, {

        type: "hs_zhanshi_chenggong"
    });
break;
case ht.WARNING:
e = "warning", n = i().createElement(W, {

    type: "hs_zhanshi_jingshi"
});
break;
case ht.ERROR:
e = "error", n = i().createElement(W, {

    type: "hs_zhanshi_shibai"
});
break;
case ht.LOADING:
e = "loading", n = i().createElement(W, {

    type: "hs_zhanshi_jiazai"
})
}
return function(t) {

    return i().createElement("div", {

        className: "normal-message-wrapper"
    }, i().createElement("span", {

    className: "normal-message-icon " + e
}, n), i().createElement("span", {

className: "normal-message-content"
}, t))
}
},
bt = {

    success: function(t, e) {

        return void 0   == =  e  &&  (e = {
        }), vt(yt(ht.SUCCESS)(t), e)
},
info: function(t, e) {

    return void 0   == =  e  &&  (e = {
    }), vt(yt()(t), e)
},
warning: function(t, e) {

    return void 0   == =  e  &&  (e = {
    }), vt(yt(ht.WARNING)(t), e)
},
error: function(t, e) {

    return void 0   == =  e  &&  (e = {
    }), vt(yt(ht.ERROR)(t), e)
},
loading: function(t, e) {

    return void 0   == =  e  &&  (e = {
    }), vt(yt(ht.LOADING)(t), e)
}
},
xt = k(k({

    notice: vt
}, bt), {

interactive: function(t, e) {

    var n = e.btnName,
    o = e.callback,
    r = M(e, ["btnName", "callback"]);
    r.closable = !0, r.always = !e.duration  &&  (void 0   == =  e.always  ||  e.always);
    var a = i().createElement("div", {

        className: "interactive-message-wrapper"
    }, t, i().createElement("span", {

    className: "interactive-message-handler",
    onClick: function() {

        o  &&  o()
    }
}, n));
vt(a, r)
},
close: function(t) {

    return gt().close(t)
},
clear: function() {

    return gt().clear()
},
config: function(t) {

    gt().destory(), ut = ft.ref(t)
},
changeZIndex: function(t) {

    return gt().changeZIndex(t)
}
}),
wt = function(t) {

    function e(e) {

        var n = t.call(this, e)  ||  this;
        return n.contentTimer = 0, n.state = {

            isLeaving: !1,
            isEntering: !0
        }, n
}
return D(e, t), e.prototype.componentDidMount = function() {

    var t = this;
    window.setTimeout((function() {

        t.setState({

            isEntering: !1
        })
}), 300);
var e = this.props,
n = e.duration;
e.always  ||  (this.contentTimer = window.setTimeout((function() {

    t.close()
}), n))
}, e.prototype.componentWillUnmount = function() {

this.closeTimer(), this.setState({

    isLeaving: !0
})
}, e.prototype.close = function() {

var t = this;
return new Promise((function(e) {

    var n = t.props.onClose;
    t.closeTimer(), t.setState({

        isLeaving: !0
    });
var o = window.setTimeout((function() {

    n  &&  n(), window.clearTimeout(o), e()
}), 300)
}))
}, e.prototype.closeTimer = function() {

this.contentTimer  &&  window.clearTimeout(this.contentTimer)
}, e.prototype.render = function() {

var t = this.state,
e = t.isLeaving,
n = t.isEntering,
o = this.props.content;
return i().createElement("div", {

    className: "homestyler-ui-components homestyler-modal-content-wrapper " + (e ? "leaving" : "") + " " + (n ? "entering" : "")
}, i().createElement("div", {

className: "homestyler-modal-content-wrapper-content"
}, o))
}, e.defaultProps = {

duration: 3e3,
always: !1,
mask: !1
}, e
}(i().Component),
Pt = function(t) {

    function e(e) {

        var n, o = t.call(this, e)  ||  this;
        return o.uuidGenerator = (n = 0, function() {

            return "notice-" + (new Date).getTime() + "-" + n++
        }), o.state = {

        contents: []
    }, o.handleMaskClick = o.handleMaskClick.bind(o), o
}
return D(e, t), e.prototype.getContentRef = function(t) {

    if (t) return this.refs[t.toString()]
}, e.prototype.add = function(t) {

var e = this.state.contents,
n = t.key ? t.key : t.key = this.uuidGenerator(),
o = e.find((function(t) {

    return t.key   == =  n
}));
o ? (Object.assign(o, t), this.setState({

    contents: e
})) : (e.push(t), this.setState({

contents: e
}))
}, e.prototype.remove = function(t) {

this.setState((function(e) {

    return {

        contents: e.contents.filter((function(e) {

            return e.key  ! ==   t
        }))
}
}))
}, e.prototype.handleMaskClick = function() {

var t = this;
this.state.contents.forEach((function(e) {

    e.maskClosable  &&  t.remove(e.key)
}))
}, e.prototype.render = function() {

var t = this,
e = this.state.contents,
n = !1,
o = "",
r = e.map((function(e) {

    return e.mask  &&  (n = !0), e.className  &&  (o = e.className), i().createElement(wt, k({

        ref: "" + e.key,
        key: e.key
    }, e, {

    onClose: function() {

        t.remove(e.key), e.onClose  &&  e.onClose()
    }
}))
}));
return i().createElement(i().Fragment, null, n  &&  i().createElement("div", {

    className: "homestyler-modal-mask",
    onClick: this.handleMaskClick
}), i().createElement("div", {

className: o + " homestyler-modal"
}, r))
}, e.ref = function(t) {

void 0   == =  t  &&  (t = {
});
var n = t.containerClassName,
o = M(t, ["containerClassName"]),
r = document.createElement("div");
r.className = "homestyler-ui-components homestyler-modal-container " + n, document.body.appendChild(r);
var a = u().render(i().createElement(e, k({
}, o)), r);
return {

    component: a,
    content: function(t) {

        a  &&  a.add(t)
    },
close: function(t) {

    var e;
    return (null   == =  (e = a.getContentRef(t))  ||  void 0   == =  e ? void 0 : e.close())  ||  Promise.resolve()
},
destory: function() {

    u().unmountComponentAtNode(r), document.body.removeChild(r)
}
}
}, e
}(i().Component),
Et = "homestyler-modal",
St = function(t) {

    return mt  &&  mt.component  ||  (mt = Pt.ref(t)), mt
},
Dt = function(t, e) {

    void 0   == =  e  &&  (e = {
    });
var n = e.key,
o = e.duration,
r = void 0   == =  o ? 3e3 : o,
i = e.always,
a = void 0  ! ==   i  &&  i,
s = e.closable,
l = void 0  ! ==   s  &&  s,
c = e.mask,
u = void 0  ! ==   c  &&  c,
h = e.maskClosable,
p = void 0  ! ==   h  &&  h,
d = e.onClose,
f = void 0   == =  d ? function() {
} : d,
m = e.className,
g = void 0   == =  m ? "" : m,
v = e.containerClassName;
St({

    containerClassName: v
}).content({

key: n,
content: t,
duration: r,
always: a,
closable: l,
mask: u,
maskClosable: p,
className: g,
containerClassName: v,
onClose: function() {

    f()
}
})
},
kt = function(t) {

    return St({
    }).close(t)
},
Mt = function(t) {

    void 0   == =  t  &&  (t = "light");
    var e = "light"   == =  t ? "#E1E1E6" : "rgba(255, 255, 255, 0.1)";
    return i().createElement(X, {

        showType: "hs_xian_guanbi",
        customStyle: {

            fontSize: "20px"
        },
    hoverBgColor: e,
    hoverColor: "#1C1C1C",
    clickColor: "#396EFE",
    bgExtendSize: 10
})
},
_t = function(t) {

    var e = t.config,
    n = (0, r.useState)(e.checkbox  &&  !!e.checkbox.checkState  &&  e.checkbox.checkState),
    o = n[0],
    a = n[1],
    s = function() {

        return kt(e.key  ||  "basic")
    },
l = (0, r.useMemo)((function() {

    return i().isValidElement(e.title) ? e.title : "" + e.title
}), [e.title]);
return i().createElement("div", {

    className: Et + "-outer" + (e.contentsSelectable ? "" : " unselectable")
}, i().createElement("div", {

className: Et + "-top-element-container"
}, i().createElement("div", null, e.customIcon  &&  e.customIcon, " ", e.title  &&  i().createElement("div", {

className: Et + "-title"
}, l)), (void 0   == =  e.closable  ||  e.closable)  &&  i().createElement("span", {

className: Et + "-clost-btn",
onClick: function() {

    return s(), void(e.onClose  &&  e.onClose())
}
}, Mt(e.theme))), e.content  &&  i().createElement("div", {

className: "homestyler-modal-content"
}, e.content), (void 0   == =  e.enableCheckbox  ||  e.enableCheckbox)  &&  i().createElement("div", {

className: "homestyler-modal-checkbox-container"
}, i().createElement(U, {

value: "选项",
checked: o,
onChange: function(t) {

    e.checkbox  &&  e.checkbox.callback  &&  e.checkbox.callback(t), a(t)
}
}, "" + (e.checkbox  &&  e.checkbox.checkboxText ? e.checkbox.checkboxText : "选项"))), i().createElement("div", {

className: Et + "-bottom-container"
}, !e.hideCancelButton  &&  i().createElement("div", {

className: Et + "-right-btn"
}, i().createElement(O, {

disabled: !!e.disableCancelButton  &&  e.disableCancelButton,
onClick: function() {

    return e.onCancel  &&  e.onCancel(), void((void 0   == =  e.closeByCancelButton  ||  e.closeByCancelButton)  &&  s())
}
}, "" + (e.cancelButtonContent ? e.cancelButtonContent : "Cancel"))), !e.hideOkButton  &&  i().createElement(O, {

disabled: !!e.disableOkButton  &&  e.disableOkButton,
onClick: function() {

    return e.onOk  &&  e.onOk(), void((void 0   == =  e.closeByOkButton  ||  e.closeByOkButton)  &&  s())
},
type: "primary"
}, "" + (e.okButtonContent ? e.okButtonContent : "OK"))))
},
Ct = function(t) {

    var e = t.config,
    n = (0, r.useState)(!(!e.checkbox  ||  !e.checkbox.checkState)  &&  e.checkbox.checkState),
    o = n[0],
    a = n[1],
    s = function() {

        return kt(e.key  ||  "simple")
    },
l = (0, r.useMemo)((function() {

    return i().isValidElement(e.title) ? e.title : "" + e.title
}), [e.title]);
return i().createElement("div", {

    className: Et + "-outer" + (e.contentsSelectable ? "" : " unselectable")
}, (void 0   == =  e.showHeader  ||  e.showHeader)  &&  i().createElement("div", {

className: Et + "-top-element-container"
}, i().createElement("div", null, e.customIcon  &&  e.customIcon, " ", e.title  &&  i().createElement("div", {

className: Et + "-title"
}, l)), (void 0   == =  e.closable  ||  e.closable)  &&  i().createElement("span", {

className: Et + "-clost-btn",
onClick: function() {

    return s(), void(e.onClose  &&  e.onClose())
}
}, Mt())), e.content  &&  i().createElement("div", {

className: "homestyler-modal-content"
}, e.content), (void 0   == =  e.enableCheckbox  ||  e.enableCheckbox)  &&  i().createElement("div", {

className: "homestyler-modal-checkbox-container"
}, i().createElement(U, {

value: "选项",
checked: o,
onChange: function(t) {

    e.checkbox  &&  e.checkbox.callback  &&  e.checkbox.callback(t), a(t)
}
}, "" + (e.checkbox  &&  e.checkbox.checkboxText ? e.checkbox.checkboxText : "选项"))), (void 0   == =  e.showFooter  ||  e.showFooter)  &&  i().createElement("div", {

className: Et + "-bottom-container"
}, !e.hideCancelButton  &&  i().createElement("div", {

className: Et + "-right-btn"
}, i().createElement(O, {

disabled: !!e.disableCancelButton  &&  e.disableCancelButton,
onClick: function() {

    return e.onCancel  &&  e.onCancel(), void((void 0   == =  e.closeByCancelButton  ||  e.closeByCancelButton)  &&  s())
}
}, "" + (e.cancelButtonContent ? e.cancelButtonContent : "Cancel"))), !e.hideOkButton  &&  i().createElement(O, {

disabled: !!e.disableOkButton  &&  e.disableOkButton,
onClick: function() {

    return e.onOk  &&  e.onOk(), void((void 0   == =  e.closeByOkButton  ||  e.closeByOkButton)  &&  s())
},
type: "primary"
}, "" + (e.okButtonContent ? e.okButtonContent : "OK"))))
},
It = function(t) {

    var e = t.config,
    n = (0, r.useState)(!(!e.checkbox  ||  !e.checkbox.checkState)  &&  e.checkbox.checkState),
    o = n[0],
    a = n[1],
    s = function() {

        return kt(e.key  ||  "confirm")
    },
l = (0, r.useMemo)((function() {

    return i().isValidElement(e.title) ? e.title : "" + e.title
}), [e.title]);
return i().createElement("div", {

    className: Et + "-outer" + (e.contentsSelectable ? "" : " unselectable")
}, i().createElement("div", {

className: Et + "-top-element-container"
}, i().createElement("div", null, e.customIcon  &&  e.customIcon, " ", e.title  &&  i().createElement("div", {

className: Et + "-title"
}, l)), (void 0   == =  e.closable  ||  e.closable)  &&  i().createElement("span", {

className: Et + "-clost-btn",
onClick: function() {

    return s(), void(e.onClose  &&  e.onClose())
}
}, Mt())), e.content  &&  i().createElement("div", {

className: "homestyler-modal-content"
}, "" + e.content), (void 0   == =  e.enableCheckbox  ||  e.enableCheckbox)  &&  i().createElement("div", {

className: "homestyler-modal-checkbox-container"
}, i().createElement(U, {

value: "选项",
checked: o,
onChange: function(t) {

    e.checkbox  &&  e.checkbox.callback  &&  e.checkbox.callback(t), a(t)
}
}, "" + (e.checkbox  &&  e.checkbox.checkboxText ? e.checkbox.checkboxText : "选项"))), i().createElement("div", {

className: Et + "-bottom-container"
}, !e.hideCancelButton  &&  i().createElement("div", {

className: Et + "-right-btn"
}, i().createElement(O, {

disabled: !!e.disableCancelButton  &&  e.disableCancelButton,
onClick: function() {

    return e.onCancel  &&  e.onCancel(), void((void 0   == =  e.closeByCancelButton  ||  e.closeByCancelButton)  &&  s())
}
}, "" + (e.cancelButtonContent ? e.cancelButtonContent : "Cancel"))), !e.hideOkButton  &&  i().createElement(O, {

disabled: !!e.disableOkButton  &&  e.disableOkButton,
onClick: function() {

    return e.onOk  &&  e.onOk(), void((void 0   == =  e.closeByOkButton  ||  e.closeByOkButton)  &&  s())
},
type: "primary"
}, "" + (e.okButtonContent ? e.okButtonContent : "OK"))))
},
Nt = function(t) {

    var e = t.config,
    n = (0, r.useState)(!(!e.checkbox  ||  !e.checkbox.checkState)  &&  e.checkbox.checkState),
    o = n[0],
    a = n[1],
    s = function() {

        return kt(e.key  ||  "error")
    },
l = (0, r.useMemo)((function() {

    return i().isValidElement(e.title) ? e.title : "" + (e.title  ||  "警告")
}), [e.title]);
return i().createElement("div", {

    className: Et + "-outer" + (e.contentsSelectable ? "" : " unselectable")
}, i().createElement("div", {

className: Et + "-top-element-container"
}, i().createElement("div", null, e.customIcon ? e.customIcon : i().createElement(W, {

className: Et + "-warn-btn",
type: "hs_zhanshi_jingshi"
}), " ", i().createElement("div", {

className: Et + "-title"
}, l)), e.closable  &&  i().createElement("span", {

className: Et + "-clost-btn",
onClick: function() {

    return s(), void(e.onClose  &&  e.onClose())
}
}, Mt())), e.content  &&  i().createElement("div", {

className: "homestyler-modal-content"
}, e.content), (void 0   == =  e.enableCheckbox  ||  e.enableCheckbox)  &&  i().createElement("div", {

className: "homestyler-modal-checkbox-container"
}, i().createElement(U, {

value: "选项",
checked: o,
onChange: function(t) {

    e.checkbox  &&  e.checkbox.callback  &&  e.checkbox.callback(t), a(t)
}
}, "" + (e.checkbox  &&  e.checkbox.checkboxText ? e.checkbox.checkboxText : "不再提醒"))), i().createElement("div", {

className: Et + "-bottom-container"
}, !e.hideCancelButton  &&  i().createElement("div", {

className: Et + "-right-btn"
}, i().createElement(O, {

disabled: !!e.disableCancelButton  &&  e.disableCancelButton,
onClick: function() {

    return e.onCancel  &&  e.onCancel(), void((void 0   == =  e.closeByCancelButton  ||  e.closeByCancelButton)  &&  s())
}
}, "" + (e.cancelButtonContent ? e.cancelButtonContent : "Cancel"))), !e.hideOkButton  &&  i().createElement(O, {

disabled: !!e.disableOkButton  &&  e.disableOkButton,
onClick: function() {

    return e.onOk  &&  e.onOk(), void((void 0   == =  e.closeByOkButton  ||  e.closeByOkButton)  &&  s())
},
type: "primary"
}, "" + (e.okButtonContent ? e.okButtonContent : "OK"))))
},
Tt = {

    close: kt,
    basic: function(t) {

        return Dt(i().createElement(_t, {

            config: t
        }), {

        key: t.key  ||  "basic",
        closable: !1,
        always: !0,
        mask: void 0   == =  t.mask  ||  t.mask,
        maskClosable: t.maskClosable,
        className: t.className  ||  "",
        containerClassName: t.containerClassName  ||  ""
    })
},
simple: function(t) {

    return Dt(i().createElement(Ct, {

        config: t
    }), {

    key: t.key  ||  "simple",
    closable: !1,
    always: !0,
    mask: void 0   == =  t.mask  ||  t.mask,
    maskClosable: t.maskClosable,
    className: t.className  ||  "",
    containerClassName: t.containerClassName  ||  ""
})
},
confirm: function(t) {

    return Dt(i().createElement(It, {

        config: t
    }), {

    key: t.key  ||  "confirm",
    closable: !1,
    always: !0,
    mask: void 0   == =  t.mask  ||  t.mask,
    maskClosable: t.maskClosable,
    className: t.className  ||  "",
    containerClassName: t.containerClassName  ||  ""
})
},
error: function(t) {

    return Dt(i().createElement(Nt, {

        config: t
    }), {

    key: t.key  ||  "error",
    closable: !1,
    always: !0,
    mask: void 0   == =  t.mask  ||  t.mask,
    maskClosable: t.maskClosable,
    className: t.className  ||  "",
    containerClassName: t.containerClassName  ||  ""
})
}
},
Rt = function(t) {

    var e = t.disabled,
    n = t.children,
    o = t.className,
    r = t.style,
    a = t.key,
    s = "homestyler-ui-components menu-item";
    return o  &&  (s  +=  " " + o), e  &&  (s  +=  " menu-item-disable"), i().createElement("li", {

        className: s,
        onClick: function(n) {

            return function(n) {

                if (e) n.stopPropagation();
                else {

                    var o = t.onClick,
                    r = t.onItemSelect;
                    r  &&  r(), o  &&  o()
                }
        }(n)
},
style: r,
key: a
}, n)
},
Lt = function(t) {

    var e = t.className,
    n = t.style,
    o = "homestyler-ui-components menu-item-divider";
    return e  &&  (o  +=  " " + e), i().createElement("li", {

        className: o,
        style: n
    })
};
Lt.defaultProps = {

    className: "",
    style: {
    }
};
var Ot = function(t) {

    function e(e) {

        var n = t.call(this, e)  ||  this,
        o = n.props,
        r = o.trigger,
        i = o.disabled,
        a = o.subMenuPlacement;
        return n.state = {

            isActive: !1,
            disabled: i,
            subMenuPlacement: a  ||  "right"
        }, n._subMenuMainRef = null, n._subMenuUlRef = null, n._isHoverTrigger = !1, "hover"   == =  r  &&  (n._isHoverTrigger = !0), n
}
return D(e, t), e.prototype.componentDidMount = function() {

    this._subMenuUlRef  &&  this.handlePopPosition()
}, e.prototype.componentWillReceiveProps = function(t) {

var e = t.disabled,
n = t.subMenuPlacement;
this.setState({

    disabled: e,
    isActive: !1,
    subMenuPlacement: n  ||  "right"
})
}, e.prototype.componentDidUpdate = function() {

this._subMenuUlRef  &&  this.handlePopPosition()
}, e.prototype.onMouseEnter = function() {

this.setState({

    isActive: !0
})
}, e.prototype.onMouseLeave = function() {

this.setState({

    isActive: !1
})
}, e.prototype.onToggle = function(t) {

t.stopPropagation(), this._isHoverTrigger  ||  this.setState({

    isActive: !this.state.isActive
})
}, e.prototype.handlePopPosition = function() {

try {

    var t = this._subMenuMainRef,
    e = this._subMenuUlRef;
    if ("left"   == =  this.state.subMenuPlacement) {

        var n = -e.offsetWidth;
        e.style.setProperty("left", n + "px")
    } else e.style.setProperty("left", t.offsetWidth + "px")
} catch (t) {
}
}, e.prototype.renderSubItems = function(t) {

var n = this,
o = "sub-menu-ul";
this.state.isActive  ||  (o  +=  " sub-menu-ul-hide");
var r = this.state.subMenuPlacement;
return i().createElement("ul", {

    className: o,
    ref: function(t) {

        return n._subMenuUlRef = t
    }
}, t.map((function(t) {

return t.type   == =  Lt ? t : t.type   == =  e ? i().cloneElement(t, {

    onItemSelect: function() {

        return n.props.onItemSelect  &&  n.props.onItemSelect()
    },
subMenuPlacement: r
}) : i().cloneElement(t, {

onItemSelect: function() {

    return n.props.onItemSelect  &&  n.props.onItemSelect()
}
})
})))
}, e.prototype.render = function() {

var t = this,
e = this,
n = e.state,
o = e.props,
r = e._isHoverTrigger,
a = n.isActive,
s = n.disabled,
l = o.subItems,
c = o.children,
u = o.style,
h = o.className,
p = o.key,
d = null,
f = "homestyler-ui-components sub-menu-container",
m = "sub-menu-main";
return s  ||  (d = this.renderSubItems(l), a  &&  (f  +=  " sub-menu-container-active", m  +=  " sub-menu-main-active")), h  &&  (f  +=  " " + h), s  &&  (f  +=  " sub-menu-container-disable"), i().createElement("li", {

    className: f,
    onClick: function(e) {

        return t.onToggle(e)
    },
onMouseEnter: function() {

    !s  &&  r  &&  t.onMouseEnter()
},
onMouseLeave: function() {

    !s  &&  r  &&  t.onMouseLeave()
},
style: u,
key: p
}, i().createElement("div", {

className: m,
ref: function(e) {

    return t._subMenuMainRef = e
}
}, c, i().createElement(W, {

type: "hs_xiao_danjiantou_you",
className: "danjiantouyou"
})), d)
}, e
}(i().Component),
At = function(t) {

    function e(e) {

        var n = t.call(this, e)  ||  this,
        o = e.trigger,
        r = e.disabled;
        return n.state = {

            popVisible: !1,
            disabled: r
        }, n._isHoverTrigger = !1, "hover"   == =  o  &&  (n._isHoverTrigger = !0), n._popContainerRef = null, n._popRoot = n.getContainer(), n.hidePop = n.hidePop.bind(n), n.onDocumentClick = n.onDocumentClick.bind(n), n
}
return D(e, t), e.prototype.componentWillReceiveProps = function() {

    this.setState({

        popVisible: !1
    })
}, e.prototype.componentDidUpdate = function() {

var t = this.state,
e = this.props.trigger;
this._popContainerRef  &&  this.handlePopPosition(this._popContainerRef), "click"   == =  e  &&  t.popVisible  &&  document.addEventListener("mousedown", this.onDocumentClick)
}, e.prototype.componentWillUnmount = function() {

document.removeEventListener("mousedown", this.onDocumentClick);
var t = this._popRoot;
this._popContainerRef = null, window.setTimeout((function() {

    u().unmountComponentAtNode(t), t.remove()
}), 1e3)
}, e.prototype.handlePopPosition = function(t) {

try {

    var e = u().findDOMNode(this),
    n = t.style,
    o = e,
    r = this._popRoot.firstElementChild,
    i = this.props.placement ? this.props.placement : "bottomCenter",
    a = this.props.popupOffset,
    s = void 0  ! ==   (null  ==  a ? void 0 : a.left) ? a.left : 0,
    l = void 0  ! ==   (null  ==  a ? void 0 : a.top) ? a.top : 0,
    c = 0;
    i.includes("bottom") ? c = 4 : i.includes("top")  &&  (c = -4);
    var h = function(t, e, n) {

        var o, r = (o = t, Object.assign(Z(o), {

            height: o.offsetHeight,
            width: o.offsetWidth
        })),
    i = e,
    a = i.offsetHeight,
    s = i.offsetWidth;
    switch (n) {

        case "topCenter":
        return {

            top: r.top - a,
            left: r.left + r.width / 2 - s / 2
        };
    case "bottomCenter":
    return {

        top: r.top + r.height,
        left: r.left + r.width / 2 - s / 2
    };
case "topLeft":
return {

    top: r.top - a,
    left: r.left
};
case "topRight":
return {

    top: r.top - a,
    left: r.left + r.width - s
};
case "bottomLeft":
return {

    top: r.top + r.height,
    left: r.left
};
default:
return {

    top: r.top + r.height,
    left: r.left + r.width - s
}
}
}(o, r, i);
n.setProperty("left", h.left + s + "px"), n.setProperty("top", h.top + l + c + "px")
} catch (t) {
}
}, e.prototype.onDocumentClick = function(t) {

try {

    var e = t.target;
    q(u().findDOMNode(this).firstElementChild, e)  ||  q(this._popRoot, e)  ||  this.handlePop(!1)
} catch (t) {

this.handlePop(!1)
}
}, e.prototype.onMouseEnter = function() {

this.handlePop(!0)
}, e.prototype.onMouseLeave = function() {

this.handlePop(!1)
}, e.prototype.onToggle = function(t) {

t.preventDefault(), t.stopPropagation(), this.handlePop(!this.state.popVisible)
}, e.prototype.handlePop = function(t) {

void 0   == =  t  &&  (t = !1), "click"  ! ==   this.props.trigger  ||  t  ||  document.removeEventListener("mousedown", this.onDocumentClick), this.setState({

    popVisible: t
})
}, e.prototype.hidePop = function() {

this.setState({

    popVisible: !1
})
}, e.prototype.getContainer = function() {

var t = document.createElement("div");
return t.style.position = "absolute", t.style.top = "0", t.style.left = "0", t.style.width = "100%",
function(t) {

    document.body.appendChild(t)
}(t), t
}, e.prototype.createPop = function() {

var t = this,
e = this.state.popVisible,
n = this.props,
o = n.popupClassName,
r = n.subItems,
a = "homestyler-ui-components pop-container";
e  ||  (a  +=  " pop-container-hide"), o  &&  (a  +=  " " + o);
var s = this.handleSubItems(r),
l = i().createElement("div", {

    className: a,
    ref: function(e) {

        return t._popContainerRef = e
    }
}, i().createElement("ul", {

className: "pop-container-ul"
}, s));
return u().createPortal(l, this._popRoot)
}, e.prototype.handleSubItems = function(t) {

var e = this;
return t.map((function(t) {

    return t.type   == =  Rt  ||  t.type   == =  Ot ? i().cloneElement(t, {

        onItemSelect: function() {

            return e.hidePop()
        }
}) : t
}))
}, e.prototype.render = function() {

var t = this,
e = this,
n = e._isHoverTrigger,
o = e.props,
r = e.state,
a = o.className,
s = o.children,
l = o.id,
c = o.style,
u = r.disabled,
h = r.popVisible,
p = "homestyler-ui-components menu-container";
!u  &&  h  &&  (p  +=  " menu-container-active"), a  &&  (p  +=  " " + a);
var d = null;
u ? p  +=  " menu-container-disable" : d = this.createPop();
var f = {

    style: c,
    id: l
};
return i().createElement("div", k({

    className: p,
    onMouseEnter: function() {

        !u  &&  n  &&  t.onMouseEnter()
    },
onMouseLeave: function() {

    !u  &&  n  &&  t.onMouseLeave()
},
onClick: function(e) {

    return !u  &&  !n  &&  t.onToggle(e)
}
}, f), s, d)
}, e
}(i().Component),
zt = function(t) {

    var e = i().useContext(R),
    n = t.twoWays,
    o = t.temperature,
    a = t.sliderHandleMaskColor,
    l = void 0   == =  a ? "#ffffff" : a,
    c = t.className,
    u = t.style,
    h = t.value,
    d = {

        "--maskColor": l
    };
if (u  &&  Object.assign(d, u), n) {

    var f = t,
    m = f.min,
    g = void 0   == =  m ? 0 : m,
    v = f.max,
    y = void 0   == =  v ? 100 : v,
    b = f.startValue,
    x = void 0   == =  b ? Math.floor((g + y) / 2) : b,
    w = f.onChange,
    P = f.onAfterChange,
    E = M(f, ["min", "max", "startValue", "onChange", "onAfterChange"]),
    S = [x, x],
    D = (0, r.useState)(S),
    _ = D[0],
    C = D[1];
    (0, r.useEffect)((function() {

        C(void 0  ! ==   h ? h  <=  x ? [h, x] : [x, h] : [x, x])
    }), [h]);
var I = s()("homestyler-ui-components", "two-ways", c, e.theme, {

    left: n  &&  _[0] < x,
    right: n  &&  _[1] > x
});
return i().createElement(p.default, k({
}, E, {

min: g,
max: y,
defaultValue: S,
value: _,
range: !0,
onChange: function(t) {

    var e, n, o = t[0] - _[0],
    r = t[1] - _[1];
    _[1] > x  &&  0  ! ==   o ? (e = o > 0 ? [x, t[0]] : [t[0], x], n = t[0]) : _[0] < x  &&  0  ! ==   r ? (e = r > 0 ? [x, t[1]] : [t[1], x], n = t[1]) : (e = t, 0  ! ==   o  &&  (n = t[0]), 0  ! ==   r  &&  (n = t[1])), C(e), w  &&  w(n  ||  t[0])
},
onAfterChange: function(t) {

    var e;
    t[0] < x  &&  (e = t[0]), t[1] > x  &&  (e = t[1]), P  &&  P(e  ||  t[0])
},
className: I
}))
}
var N = s()("homestyler-ui-components", c, e.theme, {

    temperature: !n  &&  o
});
return i().createElement(p.default, k({
}, t, {

className: N
}))
};
zt.defaultProps = {

    tooltipVisible: !1
};
var Bt = {

    Trigger: et,
    Item: tt
},
Ft = (0, r.forwardRef)((function(t, e) {

    var n = t.children,
    o = t.overlayClassName,
    a = t.title,
    s = t.color,
    l = t.cancelText,
    c = t.cancelBtnType,
    u = t.icon,
    h = t.okText,
    p = t.okBtnType,
    d = t.onCancel,
    f = t.onOk,
    m = M(t, ["children", "overlayClassName", "title", "color", "cancelText", "cancelBtnType", "icon", "okText", "okBtnType", "onCancel", "onOk"]),
    g = (0, r.useRef)(null),
    v = "homestyler-popover-confirm",
    y = i().createElement(tt, {

        overlayClassName: o,
        color: s
    }, i().createElement("div", {

    className: v + "-wrapper"
}, i().createElement("div", {

className: v + "-title"
}, i().createElement("span", {

className: v + "-icon"
}, u  ||  i().createElement(W, {

type: "hs_shuxingmianban_jieshihover"
})), i().createElement("span", {

className: v + "-text"
}, a)), i().createElement("div", {

className: v + "-btn-group"
}, i().createElement(O, {

size: "small",
type: c,
onClick: function() {

    var t;
    null   == =  (t = g.current)  ||  void 0   == =  t  ||  t.close(), d  &&  d()
}
}, l), i().createElement(O, {

size: "small",
type: p,
onClick: function() {

    var t;
    null   == =  (t = g.current)  ||  void 0   == =  t  ||  t.close(), f  &&  f()
}
}, h))));
return i().createElement(et, k({

    ref: K(g, e)
}, m, {

popover: y
}), n)
}));
Ft.defaultProps = {

    cancelText: "取消",
    cancelBtnType: "default",
    okText: "确定",
    okBtnType: "primary"
};
var Vt, jt, Ht, Ut = function(t) {

    var e = t.className,
    n = t.onClick;
    return i().createElement("li", {

        className: e,
        onMouseDown: n
    }, t.children)
},
Gt = function(t) {

    var e = t.className,
    n = t.scrollYTip,
    o = void 0  ! ==   n  &&  n,
    a = t.children,
    s = t.showScroll,
    l = (0, r.useState)(o),
    c = l[0],
    u = l[1],
    h = (0, r.createRef)(),
    p = (0, r.createRef)(),
    d = (0, r.useState)(!s),
    f = d[0],
    m = d[1],
    g = e,
    v = 0;
    return f  &&  (g  +=  " hidden-scroll"), (0, r.useEffect)((function() {

        var t, e;
        if (c  &&  h  &&  p) {

            var n = !1;
            (null   == =  (t = h.current)  ||  void 0   == =  t ? void 0 : t.clientHeight) < (null   == =  (e = p.current)  ||  void 0   == =  e ? void 0 : e.clientHeight)  &&  (n = !0), u(n)
        }
}), [h, p]), i().createElement("div", {

onScroll: function() {

    c  ! ==   !1  &&  u(false)
},
ref: h,
className: g,
onMouseEnter: function() {

    f  &&  !s  &&  (v = (new Date).getTime(), setTimeout((function() {

        v  <=  300  ||  m(!1)
    }), 300))
},
onMouseLeave: function() {

    s  ||  (v = (new Date).getTime() - v, m(!0))
}
}, i().createElement("div", {

ref: p,
className: "smart-scroll-content"
}, a), i().createElement("div", {

className: "smart-scroll-dom " + (!f  &&  "smart-scroll-dom-hidden")
}), c  &&  i().createElement("div", {

onClick: function() {

    var t;
    (t = h.current)  &&  t.scrollTo({

        top: t.scrollHeight,
        left: 0,
        behavior: "smooth"
    })
},
className: "smart-scroll-arrow"
}, i().createElement(W, {

style: {

    color: "#33353b",
    fontSize: "12px"
},
className: "smart-scroll-arrow_icon",
type: "hs_xiao_shuangjiantou_xia"
})))
},
Wt = "homestyler-scroll",
Yt = function(t) {

    function e(e) {

        var n = t.call(this, e)  ||  this;
        return n.state = {

            showYTip: !1
        }, n.scrollToEnd = n.scrollToEnd.bind(n), n.handleScrollY = n.handleScrollY.bind(n), n
}
return D(e, t), e.prototype.componentDidMount = function() {

    this.updateTip()
}, e.prototype.componentDidUpdate = function(t) {

var e = this;
this.props.children  ! ==   t.children  &&  this.props.scrollYTip  &&  this.setState({

    showYTip: !1
}, (function() {

e.updateTip()
}))
}, e.prototype.updateTip = function() {

var t = this.props,
e = t.buffer,
n = void 0   == =  e ? 0 : e,
o = t.scrollYTip,
r = this.scrollContainerRef;
r  &&  (r.scrollHeight - r.scrollTop > r.clientHeight + n  &&  o ? this.setState({

    showYTip: !0
}) : this.setState({

showYTip: !1
}))
}, e.prototype.scrollToEnd = function() {

var t = this.scrollContainerRef;
t  &&  (t.scrollTop = t.scrollHeight - t.clientHeight)
}, e.prototype.handleScrollY = function(t) {

var e = this.props,
n = e.scrollYTip,
o = e.onScrollY,
r = this.state.showYTip;
n  &&  r  &&  this.setState({

    showYTip: !1
}), o  &&  o(t)
}, e.prototype.render = function() {

var t, e, n = this,
o = this.props,
r = o.children,
a = o.scrollYTip,
l = o.scrollYTipStyle,
c = o.className;
o.buffer, o.onScrollY;
var u = o.type,
h = void 0   == =  u ? "heavy" : u,
p = o.showScroll,
d = void 0   == =  p  ||  p,
m = M(o, ["children", "scrollYTip", "scrollYTipStyle", "className", "buffer", "onScrollY", "type", "showScroll"]),
g = this.state.showYTip,
v = s()("homestyler-ui-components", Wt, c);
"simple"   == =  h  &&  (v = s()("homestyler-ui-components", "homestyler-smart-scroll", c));
var y = s()(Wt + "-y-tip", ((t = {
})[Wt + "-tip-hidden"] = !g, t)),
b = {

    bottom: g ? 0 - ((null   == =  (e = this.scrollContainerRef)  ||  void 0   == =  e ? void 0 : e.scrollTop)  ||  0) : 0,
    top: "auto"
};
return l  &&  Object.assign(b, l), "simple"   == =  h ? i().createElement(Gt, {

    className: v,
    scrollYTip: a,
    showScroll: d
}, r) : i().createElement(f(), k({

className: v,
onScrollY: this.handleScrollY,
containerRef: function(t) {

    return n.scrollContainerRef = t
}
}, m), r, i().createElement("div", {

className: y,
style: b,
onClick: this.scrollToEnd
}, i().createElement(W, {

className: Wt + "-y-tip-icon",
type: "hs_xiao_shuangjiantou_xia"
})))
}, e
}(i().Component);
! function(t) {

    t.MULTIPLE = "multiple", t.SINGLE = "single", t.COLOR = "color", t.TREE = "tree"
}(Vt  ||  (Vt = {
})),
function(t) {

    t.LARGE = "large", t.MIDDLE = "middle", t.SMALL = "small"
}(jt  ||  (jt = {
})),
function(t) {

    t.LEFT = "left", t.RIGHT = "right", t.TOP = "top", t.BOTTOM = "bottom"
}(Ht  ||  (Ht = {
}));
var Jt = i().createContext({

    onChange: function() {
    },
onSelect: function() {
},
onSelected: function() {
},
onEmit: function() {
},
onTreeChange: function() {
},
selectedMaps: new Map,
mode: Vt.SINGLE,
defaultValue: "",
value: ""
});
Jt.Provider;
var Xt = function(t) {

    var e = t.compact,
    n = t.children,
    o = t.hideCurrent,
    r = i().useContext(R),
    a = i().useContext(Jt),
    l = a.onSelect,
    c = a.selectedMaps,
    u = a.mode,
    h = "tp-select-list-container",
    p = e ? h + "-compact-li" : h + "-li",
    d = s()("homestyler-ui-components", e ? h + "-compact" : h, r.theme),
    f = s()("homestyler-ui-components", p, r.theme);
    return i().createElement(Yt, {

        className: d,
        type: "simple"
    }, Array.isArray(n)  &&  n.map((function(t) {

    if (!t) return null;
    var n = "";
    u   == =  Vt.SINGLE  &&  (n  +=  " single", c  &&  c.has(t.key)  &&  (n  +=  " __selected"));
    var r = f;
    t.props.className  &&  (n  +=  " " + t.props.className), t.props.disabled ? (r  +=  " __disabled", n  +=  " __disabled") : c  &&  c.has(t.key)  &&  (r  +=  " __selected");
    var a = t.props,
    s = a.value,
    h = a.title,
    p = a.disabled;
    return u   == =  Vt.MULTIPLE ? i().createElement("div", {

        key: t.key,
        className: r,
        onMouseDown: function(t) {

            t.stopPropagation();
            var e = new Map;
            e.set(s, {

                value: s,
                title: h,
                disabled: p
            }), l  &&  l(e)
    },
onClick: function(t) {

    t.stopPropagation()
}
}, e ? i().createElement("span", null, i().cloneElement(i().createElement(Ut, k({
}, t.props, {

className: n
})))) : i().createElement(U, {

checked: null  ==  c ? void 0 : c.has(s),
disabled: t.props.disabled
}, i().cloneElement(i().createElement(Ut, k({
}, t.props, {

className: n
}))))) : o  &&  c  &&  c.has(s) ? null : i().cloneElement(i().createElement(Ut, k({

key: t.key
}, t.props, {

className: n
})), {

onClick: function(t) {

    var e = new Map;
    e.set(s, {

        value: s,
        title: h,
        disabled: p
    }), l  &&  l(e)
}
})
})))
},
qt = function(t) {

    var e = t.onCheck,
    n = t.checkable,
    o = t.checkedKeys,
    a = t.defaultExpandedKeys,
    s = t.defaultSelectedKeys,
    l = t.defaultCheckedKeys,
    c = t.onSelect,
    u = t.treeData,
    h = M(t, ["onCheck", "checkable", "checkedKeys", "defaultExpandedKeys", "defaultSelectedKeys", "defaultCheckedKeys", "onSelect", "treeData"]);
    (0, r.useEffect)((function() {

        l  &&  p  &&  p(_(d(u, l)))
    }), [l]), (0, r.useEffect)((function() {

    o  &&  p  &&  p(_(d(u, o)))
}), [o]);
var p = i().useContext(Jt).onTreeChange,
d = function(t, e) {

    var n = [];
    return t  &&  t.length ? (t.forEach((function(t) {

        var o = t.key,
        r = t.title,
        i = t.children;
        e.includes(o)  &&  n.push(r), i  &&  i.length  &&  n.push.apply(n, d(i, e))
    })), n) : []
};
return i().createElement("div", {

    onClick: function(t) {

        t.stopPropagation()
    }
}, i().createElement(g.default, k({

onCheck: function(t, n) {

    var o = n.checkedNodes.map((function(e) {

        if (Array.isArray(t)  &&  t.includes(e.key)) return e.title
    })).filter((function(t) {

    return t
}));
p(o), e  &&  e(t, n)
},
onSelect: function() {

    for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
    return c  &&  c.apply(void 0, t)
},
defaultCheckedKeys: l,
checkable: n,
defaultSelectedKeys: s,
defaultExpandedKeys: a,
checkedKeys: o,
treeData: u
}, h)))
},
Zt = function(t) {

    return t.content  ||  i().createElement("div", null, "无")
},
Kt = function(t) {

    var e = t.mode,
    n = void 0   == =  e ? Vt.SINGLE : e,
    o = t.size,
    a = t.popWidth,
    l = t.onChange,
    c = t.onBlur,
    h = t.onFocus,
    p = t.onClose,
    d = t.value,
    f = t.children,
    g = t.position,
    v = void 0   == =  g ? Ht.LEFT : g,
    b = t.className,
    x = t.compact,
    w = t.disabled,
    P = t.placeholder,
    E = t.defaultValue,
    S = t.hideCurrent,
    D = t.notFoundContent,
    M = t.dropdownClassName,
    C = t.bindSelf,
    I = t.editable,
    N = t.noBorder,
    T = t.tooltip,
    L = t.suffix,
    O = t.validOptions,
    A = t.presetColors,
    z = void 0   == =  A ? void 0 : A,
    B = (0, r.useState)(I ? E : 0),
    F = B[0],
    V = B[1],
    j = (0, r.useState)(d),
    H = j[0],
    U = j[1],
    G = (0, r.useState)([]),
    W = G[0],
    Y = G[1],
    J = (0, r.useState)({

        left: "-1000px",
        top: "-1000px"
    }),
q = J[0],
Z = J[1],
K = (0, r.useState)(!0),
Q = K[0],
$ = K[1],
tt = (0, r.useState)(new Map),
et = tt[0],
ot = tt[1],
rt = (0, r.useState)(E),
it = rt[0],
at = rt[1],
st = (0, r.useState)(!1),
lt = st[0],
ct = st[1],
ut = (0, r.useState)(null),
ht = ut[0],
pt = ut[1],
dt = (0, r.createRef)(),
ft = (0, r.createRef)(),
mt = (0, r.createRef)(),
gt = (0, r.useContext)(R),
vt = s()("homestyler-ui-components", gt.theme, "tp-select", b);
Q  ||  (vt  +=  " tp-select-invalid"), (0, r.useEffect)((function() {

    at(E)
}), []), (0, r.useEffect)((function() {

Tt()
}), [lt]), (0, r.useEffect)((function() {

yt(E), mt  &&  mt.current  &&  E  &&  (mt.current.value = E)
}), [E]), (0, r.useEffect)((function() {

if (n   == =  Vt.COLOR) {

    if (!d) return;
    U(d)
} else yt(d)
}), [d]), vt  +=  o ? " tp-select-" + o : " tp-select-large", N  &&  (vt  +=  " tp-select-noborder"), w  &&  (vt  +=  " tp-select-disabled"), n  &&  n   == =  Vt.MULTIPLE  &&  (vt  +=  " tp-select-" + Vt.MULTIPLE);
var yt = function(t) {

    if (t)
    if (O  &&  $(Dt(t)), n   == =  Vt.MULTIPLE) {

        if (!Array.isArray(t)) return;
        var e = new Map;
        null  ==  f  ||  f.forEach((function(n) {

            var o = n.props; - 1  ! ==   t.indexOf(o.value)  &&  e.set(o.value, {

                title: o.title,
                value: o.value
            })
    })), ot(e)
} else {

if (Array.isArray(t)) return;
null  ==  f  ||  f.forEach((function(e) {

    var n = e.props;
    t   == =  n.value  &&  (I  &&  mt  &&  (mt.current.value = n.title, O  &&  (V(n.title), $(Dt(n.title))), wt(t)), ot(new Map([
        [t, {

                title: n.title,
                value: n.value
            }]
])))
}))
}
},
bt = function(t) {

    t.stopPropagation()
},
xt = function(t) {

    null  ==  t  ||  t.target.select()
},
wt = function(t) {

    null  ==  f  ||  f.forEach((function(e) {

        var n = e.props;
        t   == =  n.value  &&  ot(new Map([
            [t, {

                    title: n.title,
                    value: n.value
                }]
    ]))
}))
},
Pt = function(t) {

    if (t.target.value  ! ==   F) {

        if (t.stopPropagation(), ot(new Map), V(d), O) {

            var e = Dt(t.target.value);
            if ($(e), !e) return
        }
    l  &&  l(t.target.value)
}
},
Et = function(t) {

    var e;
    if (O) {

        var n = null   == =  (e = null  ==  mt ? void 0 : mt.current)  ||  void 0   == =  e ? void 0 : e.value;
        $(Dt(n))
    }
},
St = function(t) {

    var e;
    if (t.stopPropagation(), 13   == =  t.keyCode) {

        var n = null   == =  (e = null  ==  mt ? void 0 : mt.current)  ||  void 0   == =  e ? void 0 : e.value;
        if (n   == =  F) return;
        var o = Dt(n);
        $(o), o  ||  (n = F, mt  &&  mt.current  &&  ($(!0), mt.current.value = n)), ot(new Map), wt(n), V(n), l  &&  l(n)
    }
},
Dt = function(t) {

    if (O) {

        var e = O.valid,
        n = O.checkValid,
        o = !!e;
        return "function"  ==  typeof n  &&  (o = n(t)), o
    }
return !0
},
kt = function(t) {

    var e = Array.from(t.keys());
    if (n   == =  Vt.MULTIPLE) {

        if (!l) return;
        l(e  ||  [])
    } else {

    if (!l) return;
    l(e[0])
}
},
Mt = function(t) {

    if (t) {

        var e = t.hex;
        e  &&  (U(e), l  &&  l(e))
    }
},
_t = function(t) {

    t.stopPropagation(), ot((function(t) {

        return t.clear(), kt(t), new Map(t)
    }))
},
Ct = function(t) {

    Y(_(t))
},
It = function(t) {

    var e, o, r, i, a = Array.from(t.values())  ||  [],
    s = Array.from(t.keys())  ||  [];
    a   == =  []  ||  s   == =  []  ||  (null   == =  (e = a[0])  ||  void 0   == =  e ? void 0 : e.disabled)  ||  (dt.current.focus(), n  ! ==   Vt.MULTIPLE ? (ot(t), kt(t), n   == =  Vt.SINGLE  &&  I  &&  mt  &&  mt.current  &&  (mt.current.value = null   == =  (o = a[0])  ||  void 0   == =  o ? void 0 : o.title, O  &&  (V(null   == =  (r = a[0])  ||  void 0   == =  r ? void 0 : r.title), $(Dt(null   == =  (i = a[0])  ||  void 0   == =  i ? void 0 : i.title))))) : ot((function(e) {

        var n = new Map(e);
        return et.has(s[0]) ? n.delete(s[0]) : t  &&  n.set(s[0], a[0]), kt(n), new Map(n)
    })))
},
Nt = function() {

    var t = "tp-select-popdom";
    return t  +=  " tp-select-popdom-" + n, v  &&  (t  +=  " tp-select-popdom__" + v), M  &&  (t  +=  " " + M), t  +=  lt ? " tp-select-popdom-show" : " tp-select-popdom-hide", n   == =  Vt.COLOR  &&  (t  +=  " tp-select-popdom-color", z  &&  (t  +=  " tp-select-popdom-color__presetcolorsonly")), t
},
Tt = function() {

    if (lt) {

        var t = dt.current.getBoundingClientRect().top,
        e = dt.current.getBoundingClientRect().left,
        o = dt.current.getBoundingClientRect().right,
        r = ft.current.getBoundingClientRect().height,
        i = o - e,
        s = void 0,
        l = {
        };
    a  &&  (s = a), s  ||  (s = i), n  ! ==   Vt.COLOR  &&  n  ! ==   Vt.TREE  ||  (s = 230), x  &&  (s = 230);
    var c = window.innerHeight - t - 30;
    v   == =  Ht.RIGHT  &&  (e = e + i - s), v   == =  Ht.TOP ? Object.assign(l, {

        top: t + "px",
        left: e + "px",
        width: s + "px",
        transform: "translateY(-100%)"
    }) : v   == =  Ht.BOTTOM ? Object.assign(l, {

    top: t + 30 + "px",
    width: s + "px",
    left: e + "px"
}) : r  >=  c ? Object.assign(l, {

top: t + "px",
left: e + "px",
width: s + "px",
transform: "translateY(-100%)"
}) : Object.assign(l, {

top: t + 30 + "px",
width: s + "px",
left: e + "px"
}), C  &&  (r  >=  c ? Object.assign(l, {

top: "0px",
left: "0px"
}) : Object.assign(l, {

top: "30px",
left: "0px"
})), Z(k({
}, l))
}
},
Rt = (0, r.useMemo)((function() {

    var t = Array.from(et.values()),
    e = "tp-select-container-value";
    switch (n) {

        case Vt.MULTIPLE:
        return e  +=  "-" + Vt.MULTIPLE, et.size ? i().createElement("div", {

            className: e
        }, i().createElement(nt, {

        overlayClassName: "tp-select-multiple-values-tooltip",
        placement: "bottomRight",
        title: t  &&  t.map((function(t) {

            return t  &&  t.title
        })).join("、")
}, i().createElement("div", {

className: e + "-values"
}, t  &&  t.map((function(t) {

return i().createElement("span", {

    key: t.value
}, t  &&  t.title)
})))), i().createElement("div", {

onClick: _t,
hidden: !et.size,
className: e + "-del"
}, w ? null : i().createElement(X, {

showType: "hs_mian_shanchu"
}))) : P;
case Vt.COLOR:
return i().createElement("div", {

    style: {

        background: H
    },
className: "tp-select-container-value tp-select-container-value__color"
});
case Vt.TREE:
return e  +=  "-" + Vt.TREE, i().createElement("div", {

    className: e
}, i().createElement(nt, {

overlayClassName: "tp-select-multiple-values-tooltip",
placement: "bottomRight",
title: W  &&  W.map((function(t) {

    return t  &&  t.toString()
})).join("、")
}, i().createElement("div", {

className: e + "-values"
}, W  &&  W.map((function(t) {

return t  &&  t.toString()
})).join("、"))));
default:
var o = t  &&  t[0],
r = i().createElement("div", {

    className: "tp-select-container-value"
}, !I  &&  (o  &&  o.title  ||  P  ||  ""), I  &&  i().createElement("input", {

ref: mt,
defaultValue: E,
onKeyDown: St,
onChange: Et,
onFocus: xt,
onClick: bt,
onBlur: Pt
}));
return O  &&  O.errorTip  &&  (r = i().createElement(nt, {

    placement: "top",
    color: "dark",
    title: O.errorTip
}, r)), r
}
}), [et, H, W, mt, E]),
Lt = (0, r.useMemo)((function() {

    switch (n) {

        case Vt.COLOR:
        return i().createElement("div", {

            onClick: function(t) {

                return t.stopPropagation()
            }
    }, i().createElement(m.Xq, {

    presetColors: z  ||  [],
    width: "210px",
    disableAlpha: !0,
    color: H,
    onChange: y().debounce(Mt, 200)
}));
case Vt.TREE:
var t = f;
return i().cloneElement(i().createElement(qt, k({
}, t.props)));
default:
return f  &&  f.length ? i().createElement(Xt, {

    compact: x,
    hideCurrent: S
}, f) : i().createElement("div", {

className: "tp-select-popdom-nodata"
}, D  ||  i().createElement(Zt, null))
}
}), [et, f]),
Ot = (0, r.useMemo)((function() {

    return i().createElement("div", {

        className: vt
    }, i().createElement("div", {

    className: "tp-select-container"
}, Rt), L  &&  i().createElement("div", {

className: "tp-select-suffix"
}, L), lt ? i().createElement(X, {

showType: "hs_xiao_danjiantou_shang",
customClass: "tp-select-downicon " + ((T  ||  L)  &&  "tp-select-downicon-hasicon")
}) : i().createElement(X, {

showType: "hs_xiao_danjiantou_xia",
customClass: "tp-select-downicon " + ((T  ||  L)  &&  "tp-select-downicon-hasicon")
}))
}), [et, w, f]),
At = i().createElement("div", {

    ref: dt,
    tabIndex: 1,
    onBlur: function(t) {

        c  &&  c();
        var e = t.nativeEvent.relatedTarget;
        clearTimeout(ht);
        var o = setTimeout((function() {

            var t;
            if (n  ! ==   Vt.MULTIPLE  &&  n  ! ==   Vt.COLOR  &&  n  ! ==   Vt.TREE  ||  "body"   == =  (null   == =  (t = document.activeElement)  ||  void 0   == =  t ? void 0 : t.localName)  ||  ! function(t) {

                if (!t) return !1;
                if (t.className.match("tp-select-popdom")) return !0;
                var e = document.querySelectorAll(".tp-select-popdom input")  ||  [];
                return Array.from(e).includes(t)
            }(e)) {

            if (n   == =  Vt.MULTIPLE) {

                var o = Array.from(et.keys());
                null  ==  p  ||  p(o  ||  [])
            }
        ct(!1)
    }
}), 250);
pt(o)
},
onFocus: function() {

    h  &&  h()
},
onClick: function() {

    lt ? dt.current.blur() : dt.current.focus(), ct((function(t) {

        return !t
    }))
},
className: vt + " " + Math.random()
}, i().createElement("div", {

className: "tp-select-container " + ((T  ||  L)  &&  "tp-select-container_hasicon")
}, Rt), T  &&  i().createElement(nt, {

overlayClassName: "tp-select-tooltip-pop",
placement: "top",
color: "dark",
stopPropagation: !1,
title: T.text
}, i().createElement("div", {

className: "tp-select-tooltip-icon"
}, i().createElement(X, {

customStyle: {

    fontSize: "16px"
},
hoverType: T.hoverIcon  ||  T.icon,
showType: T.icon
}))), L  &&  i().createElement("div", {

className: "tp-select-suffix"
}, L), lt ? i().createElement(X, {

showType: "hs_xiao_danjiantou_shang",
customClass: "tp-select-downicon " + ((T  ||  L)  &&  "tp-select-downicon-hasicon")
}) : i().createElement(X, {

showType: "hs_xiao_danjiantou_xia",
customClass: "tp-select-downicon " + ((T  ||  L)  &&  "tp-select-downicon-hasicon")
}), i().createElement(Jt.Provider, {

value: {

    onChange: kt,
    onSelect: It,
    onSelected: kt,
    onTreeChange: Ct,
    selectedMaps: et,
    mode: n,
    defaultValue: it,
    value: d
}
}, C ? i().createElement("div", {

hidden: !lt,
ref: ft,
tabIndex: 1,
style: k({
}, q),
className: Nt()
}, Lt) : u().createPortal(i().createElement("div", {

hidden: !lt,
ref: ft,
tabIndex: 1,
style: k({
}, q),
className: Nt()
}, Lt), document.querySelector("body"))));
return w  &&  (At = Ot), i().createElement(Jt.Provider, {

    value: {

        onChange: kt,
        onSelect: It,
        onSelected: kt,
        onTreeChange: Ct,
        selectedMaps: et,
        mode: n,
        defaultValue: it,
        value: d
    }
}, At)
},
Qt = function(t) {

    function e(e) {

        var n = t.call(this, e)  ||  this;
        return n._popoverRoot = void 0, n._enablePopover = !1, n
    }
return D(e, t), e.prototype.componentWillUnmount = function() {

    this.handleMouseLeave()
}, e.prototype.getPosition = function() {

var t = u().findDOMNode(this),
e = Z(t);
return Object.assign({

    top: e.top,
    left: e.left
}, {

height: t.clientHeight  ||  t.offsetHeight,
width: t.clientWidth  ||  t.offsetWidth
})
}, e.prototype.handleMouseEnter = function(t) {

var e = t.target,
n = this.props.ellipseLine,
o = this.props.ellipseLineIgnoreHeight,
r = void 0   == =  o ? 0 : o;
if (e.clientWidth  ! ==   e.scrollWidth  ||  n  &&  n > 1  &&  e.scrollHeight - e.clientHeight > r) {

    var a = document.querySelector(".homestyler-smart-text-popover-container");
    a  ||  ((a = document.createElement("div")).className = "homestyler-smart-text-popover-container", document.body.append(a), this._popoverRoot = a), this._popoverRoot  ||  (this._popoverRoot = a);
    var s = this.props,
    l = s.children,
    c = s.popoverStyle,
    h = void 0   == =  c ? {
    } : c,
p = s.placement,
d = void 0   == =  p ? "left" : p;
this._enablePopover = !0;
var f = this.getPosition();
u().render(i().createElement($t, {

    text: l,
    enablePopover: this._enablePopover,
    placement: d,
    contextOffset: f,
    style: h
}), this._popoverRoot)
}
}, e.prototype.handleMouseLeave = function() {

this._enablePopover  &&  this._popoverRoot  &&  (this._enablePopover = !1, u().unmountComponentAtNode(this._popoverRoot))
}, e.prototype.render = function() {

var t = this,
e = this.props,
n = e.className,
o = e.children,
r = e.ellipseLine,
a = s()("homestyler-ui-components", n, 2   == =  (void 0   == =  r ? 1 : r) ? "two-lines" : "");
return i().createElement("div", {

    className: "homestyler-smart-text " + a,
    onMouseEnter: function(e) {

        t.handleMouseEnter(e)
    },
onMouseLeave: function() {

    t.handleMouseLeave()
}
}, o)
}, e
}(i().Component),
$t = function(t) {

    function e(e) {

        var n = t.call(this, e)  ||  this;
        return n.state = {

            position: {
            },
        isTop: !1
    }, n
}
return D(e, t), e.prototype.componentDidMount = function() {

    this.calcPopoverPosition()
}, e.prototype.calcPopoverPosition = function() {

var t = this.props,
e = t.placement,
n = t.contextOffset,
o = u().findDOMNode(this),
r = document.documentElement.clientHeight,
i = document.documentElement.clientWidth,
a = o.clientHeight  ||  o.offsetHeight,
s = n.top + n.height,
l = !1;
s + a + 7 > r  &&  (s = s - n.height - a - 7, l = !0);
var c = {

    top: s
};
"right"   == =  e ? c.right = i - n.left - n.width : c.left = n.left, this.setState({

    position: c,
    isTop: l
})
}, e.prototype.render = function() {

var t = this.props,
e = t.text,
n = t.enablePopover,
o = t.style,
r = this.state,
a = r.position,
s = r.isTop,
l = Object.assign({
}, a, o);
return i().createElement("div", {

    className: "homestyler-smart-text-popover" + (n ? "" : " hidden") + (s ? " is-top" : ""),
    style: l
}, e)
}, e
}(i().Component),
te = function() {

    function t() {
    }
return t.mousedownHandle = function(t, e, n) {

    document.body.classList.add("user-select-none"), t.setState({

        isDragging: 1,
        direction: n,
        coordinate: {

            x: e.clientX,
            y: e.clientY
        },
    position: {

        x: t.props.positionX  ||  0,
        y: t.props.positionY  ||  0
    },
reverseX: n.indexOf("left") > -1,
reverseY: n.indexOf("top") > -1
}, (function() {

var e = t.props.zoomable  &&  t.props.zoomable.onZoomStart;
e  &&  "function"  ==  typeof e  &&  e({

    direction: n,
    position: {

        x: t.props.positionX,
        y: t.props.positionY
    },
width: t.state.width,
height: t.state.height
})
}))
}, t.mouseupHandle = function(t) {

document.body.classList.remove("user-select-none"), t.setState({

    isDragging: 0,
    width: this.calculation(t, "width"),
    height: this.calculation(t, "height"),
    change: {

        x: 0,
        y: 0
    }
}, (function() {

var e = t.props.zoomable  &&  t.props.zoomable.onZoomEnd;
e  &&  "function"  ==  typeof e  &&  e({

    direction: t.state.direction,
    position: {

        x: t.props.positionX,
        y: t.props.positionY
    },
width: t.state.width,
height: t.state.height
})
}))
}, t.onZooming = function(t, e) {

void 0   == =  e  &&  (e = {

    x: 0,
    y: 0
});
var n = t.props,
o = t.state,
r = n.zoomable  &&  n.zoomable.onZooming;
r  &&  "function"  ==  typeof r  &&  r({

    direction: o.direction,
    position: {

        x: e.x  ||  n.positionX,
        y: e.y  ||  n.positionY
    },
width: this.calculation(t, "width"),
height: this.calculation(t, "height")
})
}, t.topMove = function(t, e) {

var n = this,
o = t.state,
r = o.coordinate,
i = o.change,
a = o.position,
s = t.props,
l = s.changePosition,
c = s.style,
u = void 0   == =  c ? {
} : c,
h = e.clientY - r.y;
(!t.props.isZoomBeyondBounds(t.props.bounds, "top")  ||  h > 0)  &&  t.setState({

    change: {

        x: i.x,
        y: h
    }
}, (function() {

var e = n.offset(t, a.y, h, "height"),
o = u  &&  u.top ? u.top : 0;
document.documentElement.clientHeight - o - e > 50  &&  (l  &&  l(null, e), n.onZooming(t, {

    y: e
}))
}))
}, t.rightMove = function(t, e, n) {

var o = this,
r = t.props.style;
if ("number"  !=  typeof(void 0   == =  r ? {
} : r).right  ||  n) {

var i = t.state,
a = i.coordinate,
s = i.change,
l = e.clientX - a.x;
t.setState({

    change: {

        x: l,
        y: s.y
    }
}, (function() {

o.onZooming(t)
}))
} else this.leftMove(t, e, !0)
}, t.bottomMove = function(t, e) {

var n = this,
o = t.state,
r = o.coordinate,
i = o.change,
a = e.clientY - r.y;
(!t.props.isZoomBeyondBounds(t.props.bounds, "bottom")  ||  a < 0)  &&  t.setState({

    change: {

        x: i.x,
        y: a
    }
}, (function() {

n.onZooming(t)
}))
}, t.leftMove = function(t, e, n) {

var o = this,
r = t.props,
i = r.changePosition,
a = r.style;
if ("number"  !=  typeof(void 0   == =  a ? {
} : a).right  ||  n) {

var s = t.state,
l = s.coordinate,
c = s.change,
u = s.position,
h = e.clientX - l.x;
t.setState({

    change: {

        x: h,
        y: c.y
    }
}, (function() {

var e = o.offset(t, u.x, h, "width");
i  &&  i(e), o.onZooming(t, {

    x: e
})
}))
} else this.rightMove(t, e, !0)
}, t.width = function(t) {

var e = t.props.zoomable,
n = void 0   == =  e ? {
} : e,
o = (n.width  &&  n.width()  ||  {
}).min  ||  100,
r = (n.width  &&  n.width()  ||  {
}).max  ||  document.documentElement.clientWidth,
i = t.state,
a = i.width,
s = i.change,
l = i.reverseX,
c = 0;
return "string"  !=  typeof a  &&  (c = l ? a - s.x : a + s.x), {

    res: c,
    min: o,
    max: r
}
}, t.height = function(t) {

var e = t.props.zoomable,
n = void 0   == =  e ? {
} : e,
o = (n.height  &&  n.height()  ||  {
}).min  ||  40,
r = (n.height  &&  n.height()  ||  {
}).max  ||  document.documentElement.clientHeight,
i = t.state,
a = i.height,
s = i.change,
l = i.reverseY,
c = 0;
return "string"  !=  typeof a  &&  (c = l ? a - s.y : a + s.y), {

    res: c,
    min: o,
    max: r
}
}, t.calculation = function(t, e) {

var n = {

    res: 0,
    min: 0,
    max: 0
};
return "width"   == =  e ? n = this.width(t) : "height"   == =  e  &&  (n = this.height(t)), n.res < n.min ? n.min : n.res > n.max ? n.max : n.res
}, t.offset = function(t, e, n, o) {

var r = {

    min: 0,
    max: 0
},
i = 0;
if ("width"   == =  o) {

    r = this.width(t);
    var a = t.state[o];
    "string"  !=  typeof a  &&  (i = a)
} else if ("height"   == =  o) {

r = this.height(t);
var s = t.state[o];
"string"  !=  typeof s  &&  (i = s)
}
var l = e + n;
return n > i - r.min ? l = e + i - r.min : n < i - r.max  &&  (l = e + i - r.max), l
}, t.getElementBoundingBox = function(t) {

var e = t.getBoundingClientRect(),
n = {

    top: e.top,
    left: e.left,
    bottom: e.bottom,
    right: e.right
};
return this.getBoundingBox(n)
}, t.getBoundingBox = function(t) {

var e = t.top,
n = t.left,
o = t.bottom,
r = t.right;
return {

    left: [{

            x: n,
            y: e
        }, {

        x: n,
        y: o
    }],
bottom: [{

        x: n,
        y: o
    }, {

    x: r,
    y: o
}],
right: [{

        x: r,
        y: o
    }, {

    x: r,
    y: e
}],
top: [{

        x: r,
        y: e
    }, {

    x: n,
    y: e
}]
}
}, t
}(),
ee = {

    used: !1,
    direction: "",
    borderWidth: 10
},
ne = function(t) {

    function e(e) {

        var n = t.call(this, e)  ||  this;
        return n.inputRef = null, n.handleChange = function(t) {

            var e, o, r, i, a = (null   == =  (e = n.props.titleSetting)  ||  void 0   == =  e ? void 0 : e.maxLength)  ||  1 / 0;
            n.inputRef  &&  (null   == =  (o = n.inputRef)  ||  void 0   == =  o ? void 0 : o.value.length)  >=  a  &&  (n.inputRef.value = null   == =  (i = null   == =  (r = n.inputRef)  ||  void 0   == =  r ? void 0 : r.value)  ||  void 0   == =  i ? void 0 : i.slice(0, a))
        }, n.onInputBlur = function(t) {

        n.setState({

            editing: !1
        })
}, n.onMouseDown = function(t) {

t.stopPropagation()
}, n.state = {

isDragging: 0,
direction: "",
width: 0,
height: 0,
position: {

    x: e.positionX  ||  0,
    y: e.positionY  ||  0
},
coordinate: {

    x: 0,
    y: 0
},
change: {

    x: 0,
    y: 0
},
reverseX: !1,
reverseY: !1,
used: !1,
isShowExtension: !0,
animation: !1,
editing: !1,
displayName: n.props.titleSetting ? n.props.titleSetting.title : "",
prevPropTitle: ""
}, n.editTitle = n.editTitle.bind(n), n.changeTitle = n.changeTitle.bind(n), n.handleInputEnter = n.handleInputEnter.bind(n), n
}
return D(e, t), e.getDerivedStateFromProps = function(t, e) {

    if (!t.titleSetting) return null;
    if (t.titleSetting.title  ! ==   e.prevPropTitle) {

        var n = t.titleSetting.title  ||  "";
        return {

            displayName: n,
            prevPropTitle: n
        }
}
return null
}, e.prototype.componentDidMount = function() {

var t = this;
document.addEventListener("mousemove", (function(e) {

    var n = t.state,
    o = n.isDragging,
    r = n.direction;
    o  &&  r  &&  r.split("-").forEach((function(n) {

        switch (n) {

            case "top":
            te.topMove(t, e);
            break;
            case "right":
            te.rightMove(t, e);
            break;
            case "bottom":
            te.bottomMove(t, e);
            break;
            case "left":
            te.leftMove(t, e)
        }
}))
})), document.addEventListener("mouseup", (function() {

t.state.isDragging  &&  te.mouseupHandle(t)
})), this.setModalSize(this.props.initialWidth, this.props.initialHeight)
}, e.prototype.setModalSize = function(t, e) {

"number"  ==  typeof t  &&  this.setState({

    width: t
}), "number"  ==  typeof e  &&  this.setState({

height: e
})
}, e.prototype.getModalSize = function() {

return {

    width: this.state.width,
    height: this.state.height
}
}, e.prototype.showExtensionBtn = function(t) {

this.setState({

    isShowExtension: t
})
}, e.prototype.extendModalContent = function() {

var t = this.props,
e = t.onExtensionClick,
n = t.isExtension;
this.setState({

    animation: !0
}), this.props.changeModalPosition  &&  this.props.changeModalPosition(), e  &&  e(n)
}, e.prototype.cancelAnimation = function() {

var t = this;
this.setState({

    animation: !1
}, (function() {

t.props.cancelAnimation  &&  t.props.cancelAnimation()
}))
}, e.prototype.editTitle = function() {

var t = this;
this.setState({

    editing: !0
}, (function() {

t.inputRef  &&  (t.inputRef.focus(), t.inputRef.value = t.state.displayName  ||  "")
}))
}, e.prototype.changeTitle = function() {

var t, e = null   == =  (t = this.inputRef)  ||  void 0   == =  t ? void 0 : t.value;
this.setState({

    displayName: e,
    editing: !1
}), this.inputRef  &&  (this.inputRef.value = "");
var n = this.props.titleSetting;
n  &&  n.onTitleChange  &&  n.onTitleChange(e  ||  "")
}, e.prototype.handleInputEnter = function(t) {

13   == =  t.keyCode  &&  this.changeTitle()
}, e.prototype.render = function() {

var t = this,
e = this.props,
n = e.children,
o = e.zoomable,
r = e.titleSetting,
a = e.isNotSnapping,
l = e.isExtension,
c = e.enableXScroll,
u = void 0   == =  c  ||  c,
h = e.enableYScroll,
p = void 0   == =  h  ||  h,
d = e.scrollYTip,
f = e.barPosition,
m = void 0   == =  f ? "top" : f,
g = e.scrollType,
v = void 0   == =  g ? "heavy" : g,
y = e.contentAutoSize,
b = void 0  ! ==   y  &&  y,
x = this.state,
w = x.editing,
P = x.displayName,
E = x.isShowExtension,
S = x.animation,
D = Object.assign({
}, ee, o),
k = b ? {
} : {

width: te.calculation(this, "width"),
height: te.calculation(this, "height")
};
S  &&  Object.assign(k, {

    transition: "all .3s"
});
var M = s()("zoom-title-content-edit-area", {

    editing: w
});
return i().createElement("div", {

    className: "zoom-box"
}, i().createElement("div", {

className: "zoom-content zoom-content-" + ("left"   == =  m  &&  "vertical"),
style: k,
onTransitionEnd: function() {

    return t.cancelAnimation()
}
}, i().createElement("div", {

className: "zoom-title"
}, i().createElement("div", {

className: "zoom-icon"
}, this.props  &&  this.props.draggable  &&  !1  ! ==   this.props.draggable.used  &&  (this.props.draggable.icon  ||  i().createElement(X, {

showType: "hs_motaihua_tuozhuai",
customStyle: {

    color: "#D8D8D8",
    fontSize: "10px"
},
bgExtendSize: 0
}))), i().createElement("div", {

className: "zoom-title-content",
hidden: "left"   == =  m
}, i().createElement("div", {

className: "zoom-title-content-text"
}, P  &&  !w  &&  i().createElement("div", {

className: "title " + (null  ==  r ? void 0 : r.className)
}, i().createElement(Qt, null, P)), r  &&  !w  &&  r.customizedTitleContent, i().createElement("div", {

className: M
}, i().createElement("input", {

className: "zoom-title-content-input",
onBlur: this.onInputBlur,
onMouseDown: this.onMouseDown,
ref: function(e) {

    return t.inputRef = e
},
onChange: this.handleChange,
onKeyDown: this.handleInputEnter
}), i().createElement("span", {

className: "zoom-title-content-edit-finish",
onMouseDown: this.changeTitle
}, i().createElement(X, {

showType: "hs_zhanshi_chenggong",
customStyle: {

    fontSize: "16px"
},
hoverColor: "#1C1C1C",
clickColor: "#396EFE"
})))), i().createElement("div", {

className: "zoom-title-content-actions"
}, r  &&  r.editable  &&  !this.state.editing  &&  i().createElement("div", {

className: "zoom-edit",
onClick: this.editTitle
}, i().createElement(X, {

showType: "hs_mian_bianji",
customStyle: {

    fontSize: "20px"
},
hoverBgColor: "#f5f5f5",
hoverColor: "#1C1C1C",
clickColor: "#396EFE",
bgExtendSize: 10
})), r  &&  r.extensionOptions  &&  E  &&  i().createElement("div", {

className: "zoom-resize",
onClick: this.extendModalContent.bind(this)
}, i().createElement(X, {

showType: l ? "hs_xian_zhankai" : "hs_xian_suoxiao",
customStyle: {

    fontSize: "20px"
},
hoverBgColor: "#f5f5f5",
hoverColor: "#1C1C1C",
clickColor: "#396EFE",
bgExtendSize: 10
})), r  &&  r.enableCloseBtn  &&  i().createElement("div", {

className: "zoom-close",
onClick: function() {

    t.props.closeDraggableModal  &&  t.props.closeDraggableModal()
}
}, i().createElement(X, {

showType: "hs_xian_guanbi",
customStyle: {

    fontSize: "20px"
},
hoverBgColor: "#E1E1E6",
hoverColor: "#1C1C1C",
clickColor: "#396EFE"
}))))), i().createElement(Yt, {

className: "zoom-body",
scrollYTip: d,
options: {

    suppressScrollX: !u,
    suppressScrollY: !p
},
type: v
}, n)), (D.used  ||  a)  &&  D.direction  &&  D.direction.map((function(e) {

if (e) {

    var n = D.borderWidth;
    return e.indexOf("-") > -1  &&  ++n, i().createElement("div", {

        key: e,
        className: "zoom-bar " + e + "-bar",
        style: {

            width: n + "px",
            height: n + "px"
        },
    onMouseDown: function(n) {

        return te.mousedownHandle(t, n, e)
    }
}, "bottom"   == =  e  &&  i().createElement(X, {

showType: "hs_motaihua_lashen",
customStyle: {

    color: "#D8D8D8",
    fontSize: "20px"
},
bgExtendSize: 0
}), "left-bottom"   == =  e  &&  i().createElement(X, {

showType: "hs_motaihua_fangda",
customStyle: {

    color: "#D8D8D8",
    fontSize: "12px"
},
bgExtendSize: 0
}))
}
})))
}, e
}(i().Component),
oe = function(t) {

    function e(e) {

        return t.call(this, e)  ||  this
    }
return D(e, t), e.prototype.render = function() {

    var t = this,
    e = this.props,
    n = e.show,
    o = e.showIcon,
    r = e.placement,
    a = "canneldiv__" + (n ? "show" : "hide");
    return a  +=  "right"   == =  (void 0   == =  r ? "left" : r) ? " canneldiv_right" : " canneldiv", i().createElement("div", {

        className: a,
        onClick: function() {

            return t.props.toggleModalShow  &&  t.props.toggleModalShow(void 0, !0)
        }
}, !o  &&  i().createElement(W, {

type: "hs_xiao_shijiantou_zuo",
className: "cannelleft"
}), o  &&  i().createElement(W, {

type: "hs_xiao_shijiantou_you",
className: "cannelright"
}))
}, e
}(i().Component),
re = "zoom-title",
ie = function(t) {

    function e(e) {

        var n = t.call(this, e)  ||  this;
        return n.draggableModelDOM = i().createRef(), n.contentDOM = i().createRef(), n.dirty = !1, n.windowSize = {

            clientHeight: document.documentElement.clientHeight,
            clientWidth: document.documentElement.clientWidth
        }, n.state = {

        zIndex: 0,
        isExtension: !0,
        isNotSnapping: !1  ! ==   e.initialIsModal,
        toggleModelShow: !0,
        isShowSnappingBar: !1,
        enabletoggleModelBtn: !1,
        positionX: e.defaultPositionX  ||  0,
        positionY: e.defaultPositionY  ||  0,
        animation: !1
    }, n.clickDocCloseDraggableModal = n.clickDocCloseDraggableModal.bind(n), n.toggleModalShow = n.toggleModalShow.bind(n), n
}
return D(e, t), e.prototype.componentDidMount = function() {

    var t = this.props.draggable  ||  {
    };
if (!1  ! ==   t.used) {

    var e = t.handleCursor  ||  "move",
    n = t.handle  ||  re,
    o = document.getElementsByClassName(n);
    if (o  &&  o.length > 0)
    for (var r = 0; r < o.length; r++) o[r] instanceof HTMLElement  &&  (o[r].style.cursor = e)
}
document.addEventListener("click", this.clickDocCloseDraggableModal, !1), window.addEventListener("resize", this.windowSizeHandler)
}, e.prototype.componentWillUnmount = function() {

document.removeEventListener("click", this.clickDocCloseDraggableModal, !1), window.removeEventListener("resize", this.windowSizeHandler)
}, e.prototype.clickDocCloseDraggableModal = function(t) {

this.props.onEnableClickCloseModal  &&  this.props.onEnableClickCloseModal(t)  &&  this.closeDraggableModal()
}, e.prototype.windowSizeHandler = function() {

this.windowSize = {

    clientHeight: document.documentElement.clientHeight,
    clientWidth: document.documentElement.clientWidth
}
}, e.prototype.handleClick = function(t) {

this.props.onEnableClickCloseModal  &&  this.props.onEnableClickCloseModal()  &&  this.stopPropagation(t), this.props.setClickModalZIndex  &&  this.props.setClickModalZIndex(this.state.isNotSnapping)
}, e.prototype.stopPropagation = function(t) {

t.nativeEvent.stopImmediatePropagation()
}, e.prototype.toggleExtendModel = function(t) {

var e = void 0   == =  t ? this.state.isExtension : t;
this.setState({

    isExtension: !e,
    animation: !0
})
}, e.prototype.getToggleModelExtendsion = function() {

return this.state.isExtension
}, e.prototype.changePosition = function(t, e) {

var n = this.props.axis,
o = void 0   == =  n ? "both" : n;
"x"  ! ==   o  &&  "both"  ! ==   o  ||  "number"  ==  typeof t  &&  this.setState({

    positionX: t
}), "y"  ! ==   o  &&  "both"  ! ==   o  ||  "number"  ==  typeof e  &&  this.setState({

positionY: e
})
}, e.prototype.setModalSize = function(t, e) {

var n = this.contentDOM.current;
n  &&  n.setModalSize  &&  (n.setModalSize(t, e), this.props.modalSizechange  &&  this.props.modalSizechange({

    width: t,
    height: e
}))
}, e.prototype.getModalSize = function() {

var t = this.contentDOM  &&  this.contentDOM.current;
if (t  &&  t.getModalSize) return t.getModalSize()
}, e.prototype.showExtensionBtn = function(t) {

var e = this.contentDOM.current;
e  &&  e.showExtensionBtn  &&  e.showExtensionBtn(t)
}, e.prototype.updateZIndex = function(t) {

this.setState({

    zIndex: t
})
}, e.prototype.setZoomBar = function(t) {

this.setState({

    isNotSnapping: t
})
}, e.prototype.getSnappingStatus = function() {

return this.state.isNotSnapping
}, e.prototype.toggleModalShow = function(t, e) {

var n = this.props.snapSetting,
o = void 0   == =  t ? this.state.toggleModelShow : t,
r = this.state.positionX,
i = this.getModalSize(),
a = this.props.onToggle,
s = this.props.defaultPositionX  ||  0;
if (o) {

    var l = r + i.width - s;
    "left"   == =  (null  ==  n ? void 0 : n.direction)  &&  (l = -1 * i.width), this.changePosition(l)
} else l = r - i.width + s, "left"   == =  (null  ==  n ? void 0 : n.direction)  &&  (l = s), this.changePosition(l);
a  &&  a(!o, e), this.setState({

    toggleModelShow: !o,
    animation: !0
})
}, e.prototype.getToggleModalShowStatus = function() {

return this.state.toggleModelShow
}, e.prototype.toggleModalbar = function(t) {

this.props.snapSetting  &&  this.setState({

    isShowSnappingBar: t
})
}, e.prototype.showToggleModalBtn = function(t) {

this.setState({

    enabletoggleModelBtn: t
})
}, e.prototype.onMouseEnter = function() {

var t = this.state.toggleModelShow;
this.props.enableToggleModal  &&  t  &&  this.showToggleModalBtn(!0)
}, e.prototype.onMouseLeave = function() {

var t = this.state.toggleModelShow;
this.props.enableToggleModal  &&  t  &&  this.showToggleModalBtn(!1)
}, e.prototype.closeDraggableModal = function() {

var t = this.draggableModelDOM.current;
if (t) {

    var e = t.findDOMNode();
    if (e.parentNode  &&  (u().unmountComponentAtNode(e.parentNode), this.props.onCloseModal)) {

        var n = {

            x: this.state.positionX,
            y: this.state.positionY
        };
    this.props.onCloseModal(n)
}
}
}, e.prototype.getDragableBounds = function(t, e) {

if (!1   == =  (this.props.draggable  ||  {
}).used) return {
};
this.windowSize.clientHeight  <=  0  &&  this.windowSizeHandler();
var n = this.windowSize,
o = n.clientHeight,
r = n.clientWidth,
i = this.getModalSize();
if (!i) {

    if (!this.props.initialWidth  ||  !this.props.initialHeight) return {
    };
i = {

    width: this.props.initialWidth,
    height: this.props.initialHeight
}
}
var a = i.height,
s = i.width,
l = 0,
c = 0;
void 0  ! ==   t.left ? l = t.left : void 0  ! ==   t.right  &&  (l = r - t.right - s), void 0  ! ==   t.top ? c = t.top : void 0  ! ==   t.bottom  &&  (c = o - t.bottom - a), e  ||  (e = {

    top: 50,
    left: 0,
    bottom: o,
    right: r
});
var u = {
};
return "number"  ==  typeof e.top  &&  (u.top = e.top - c), "number"  ==  typeof e.right  &&  (u.right = e.right - l - 50), "number"  ==  typeof e.bottom  &&  (u.bottom = e.bottom - c - 50), "number"  ==  typeof e.left  &&  (u.left = e.left - l - s + 50), u
}, e.prototype.isZoomBeyondBounds = function(t, e) {

if (!1  ! ==   (this.props.draggable  ||  {
}).used) {

var n = document.documentElement.getBoundingClientRect(),
o = {

    top: n.top + 50,
    right: n.right,
    bottom: n.bottom,
    left: n.left
};
t  &&  (o = t);
var r = this.draggableModelDOM.current;
if (r) {

    var i = r.findDOMNode().getBoundingClientRect();
    return !!e  &&  !!(["top", "left"].includes(e)  &&  i[e] - o[e] < 0  ||  ["right", "bottom"].includes(e)  &&  o[e] - i[e] < 0)
}
return !1
}
return !1
}, e.prototype.doSnappingEdge = function(t) {

var e = this,
n = te.getElementBoundingBox(document.documentElement),
o = this.draggableModelDOM.current;
if (o) {

    var r = o.findDOMNode(),
    i = this.props.snapSetting;
    if (r  &&  i) {

        var a = te.getElementBoundingBox(r),
        s = i.snapoffset  ||  10,
        l = i.direction  ||  "right",
        c = (i.bounds ? te.getBoundingBox(i.bounds()) : n)[l],
        u = a[l],
        h = function(n, o) {

            var r = c[0][n]  ||  0;
            i.bounds  ||  (["left", "top"].includes(l) ? r  +=  Math.abs(o) : r  -=  Math.abs(o));
            var a = u[0][n]  ||  0,
            h = Math.abs(a - r);
            if (h  <=  s)
            if (e.toggleModalbar(!0), e.setZoomBar(!1), t  &&  0 < h) {

                var p = i.setPosition  &&  i.setPosition()  ||  {

                    x: 0,
                    y: 0
                },
            d = i.setSize  &&  i.setSize();
            e.changePosition(p.x, p.y), d  &&  e.setModalSize(d.width, d.height), e.toggleModalbar(!1)
        } else 0   == =  h  &&  e.toggleModalbar(!1);
    else e.toggleModalbar(!1), e.setZoomBar(!0)
};
["left", "right"].includes(l) ? h("x", this.props.defaultPositionX ? this.props.defaultPositionX : 0) : h("y", this.props.defaultPositionY ? this.props.defaultPositionY : 0)
}
}
}, e.prototype.changeModalPosition = function() {

var t = this,
e = this.props.titleSetting,
n = this.state.isNotSnapping,
o = function(e) {

    var o = e.size,
    r = e.position;
    if (r) {

        var i = r.default,
        a = i.x,
        s = i.y;
        n  ||  (a = r.setPositionX ? r.setPositionX() : a, s = r.setPositionY ? r.setPositionY() : s), t.changePosition(a, s)
    }
if (o) {

    var l = o.default,
    c = l.setWidth  &&  l.setWidth(),
    u = l.setHeight  &&  l.setHeight();
    n  ||  (c = o.setWidth ? o.setWidth() : c, u = o.setHeight ? o.setHeight() : u), t.setModalSize(c, u)
}
};
if (e  &&  e.extensionOptions) {

    var r = e.extensionOptions.minimize,
    i = e.extensionOptions.maximize;
    this.state.isExtension  &&  i ? o(i) : r  &&  o(r)
}
this.toggleExtendModel()
}, e.prototype.cancelAnimation = function() {

this.setState({

    animation: !1
})
}, e.prototype.render = function() {

var t = this,
e = this.state,
n = e.positionX,
o = e.positionY,
r = e.isNotSnapping,
a = e.zIndex,
s = e.isExtension,
l = e.enabletoggleModelBtn,
c = e.isShowSnappingBar,
u = e.animation,
h = this.props,
p = h.draggable,
d = void 0   == =  p ? {
} : p,
f = h.className,
m = void 0   == =  f ? "" : f,
g = h.style,
v = void 0   == =  g ? {
} : g,
y = h.enableToggleModal,
b = h.bounds,
w = h.snapSetting,
P = h.axis,
E = void 0   == =  P ? "both" : P,
S = d.handle  ||  re,
D = d.cancel,
M = this.getDragableBounds(v, b),
_ = Object.assign({

    handle: "." + S,
    cancel: D ? "." + D : void 0
}, d.options, {

axis: E
}, {

position: {

    x: n  ||  0,
    y: o  ||  0
},
bounds: M,
onStart: function(t, e) {

    d.onStart  &&  d.onStart(e)
},
onDrag: function(e, n) {

    d.onDrag  &&  d.onDrag(n), w  &&  t.doSnappingEdge(), t.dirty  ||  (t.dirty = !0)
},
onStop: function(e, n) {

    t.changePosition(n.x, n.y), w  &&  t.doSnappingEdge(!0), d.onStop  &&  d.onStop(n, r, t.dirty), t.dirty  &&  (t.dirty = !1)
}
});
a  &&  (v = Object.assign({
}, v, {

zIndex: a
})), u  &&  (v = Object.assign({
}, v, {

transition: "all .3s"
}));
var C = null;
if (w  &&  c) {

    var I = w.snapoffset  ||  0,
    N = this.getModalSize(),
    T = {

        width: I + "px",
        height: (N  &&  N.height  ||  0) + "px",
        right: -I + "px",
        top: "0px"
    };
"left"   == =  w.direction  &&  (T.left = -I + "px"), C = i().createElement("div", {

    className: "snapping-bar",
    style: k({
    }, T)
})
}
var R = i().createElement("div", {

    onMouseEnter: function() {

        return t.onMouseEnter()
    },
onMouseLeave: function() {

    return t.onMouseLeave()
},
onClick: function(e) {

    return t.handleClick(e)
},
style: k({
}, v),
onTransitionEnd: function() {

    return t.cancelAnimation()
},
className: "homestyler-ui-components draggable-modal-container " + m
}, w  &&  "right"   == =  w.direction ? i().createElement(i().Fragment, null, i().createElement(oe, {

show: y  &&  !r  &&  l,
showIcon: this.state.toggleModelShow,
toggleModalShow: this.toggleModalShow
}), i().createElement(ne, k({

ref: this.contentDOM
}, this.props, {

isNotSnapping: r,
isExtension: s,
changePosition: this.changePosition.bind(this),
closeDraggableModal: this.closeDraggableModal.bind(this),
changeModalPosition: this.changeModalPosition.bind(this),
cancelAnimation: this.cancelAnimation.bind(this),
isZoomBeyondBounds: this.isZoomBeyondBounds.bind(this),
positionX: n,
positionY: o
})), C) : i().createElement(i().Fragment, null, C, i().createElement(ne, k({

ref: this.contentDOM
}, this.props, {

isNotSnapping: r,
isExtension: s,
changePosition: this.changePosition.bind(this),
closeDraggableModal: this.closeDraggableModal.bind(this),
changeModalPosition: this.changeModalPosition.bind(this),
cancelAnimation: this.cancelAnimation.bind(this),
isZoomBeyondBounds: this.isZoomBeyondBounds.bind(this),
positionX: n,
positionY: o
})), i().createElement(oe, {

placement: "right",
show: y  &&  !r  &&  l,
showIcon: this.state.toggleModelShow,
toggleModalShow: this.toggleModalShow
}))),
L = i().createElement(x(), k({

    ref: this.draggableModelDOM
}, _, {

enableUserSelectHack: !1
}), R);
return !1   == =  d.used  &&  (L = R), L
}, e
}(i().Component),
ae = "homestyler-tabs-tab",
se = function(t) {

    var e = t.color,
    n = t.label,
    o = t.index,
    r = t.active,
    a = t.width,
    l = t.onChange,
    c = s()("homestyler-ui-components", ae, {

        "homestyler-tabs-tab-active": r
    });
return e  &&  "light"   == =  e  &&  (c  +=  " homestyler-tabs-tab-light"), i().createElement("div", {

    className: c,
    style: {

        width: a
    },
onClick: function() {

    return function(t) {

        l  &&  l(t)
    }(o)
}
}, i().createElement(Qt, {

className: ae + "-label"
}, n))
},
le = "homestyler-tabs-web",
ce = "homestyler-tabs";

function ue(t) {

    var e;
    null  !=  t.value ? e = t.value : void 0  ! ==   t.defaultValue  &&  (e = t.defaultValue);
    var n = (t.tabs  ||  []).findIndex((function(t) {

        return t.value   == =  e
    }));
return -1  ! ==   n ? n : 0
}
var he = function(t) {

    var e, n, o = t.tabs,
    a = void 0   == =  o ? [] : o,
    l = t.color,
    c = t.size,
    u = void 0   == =  c ? "large" : c,
    h = t.pageSize,
    p = t.defaultValue,
    d = t.value,
    f = t.triggerOnMount,
    m = void 0   == =  f  ||  f,
    g = t.onChange,
    v = t.className,
    y = (0, r.useState)((function() {

        return ue(t)  ||  0
    })),
b = y[0],
x = y[1],
w = (0, r.useState)(0),
P = w[0],
E = w[1];
(0, r.useEffect)((function() {

    var e = ue(t)  ||  0;
    x(e), m  &&  g  &&  g(e, a[e].value), h  &&  e ? (P > e  ||  P + h < e)  &&  (e + h > a.length ? E(a.length - h) : E(e)) : E(0)
}), [a, p, d]);
var S = function(e) {

    ! function(e) {

        void 0   == =  t.value  &&  x(e), g  &&  g(e, a[e].value)
    }(e)
},
D = function(t) {

    if (h) {

        var e = a.length - h,
        n = P;
        "next"   == =  t ? (n  +=  h) > e  &&  (n = e) : "prev"   == =  t  &&  (n  -=  h) < 0  &&  (n = 0), E(n)
    }
},
M = s()("homestyler-ui-components", "homestyler-tabs", le, v);
u  &&  ("small"   == =  u ? M  +=  " homestyler-tabs-web-small" : "middle"   == =  u ? M  +=  " homestyler-tabs-web-middle" : "large"   == =  u  &&  (M  +=  " homestyler-tabs-web-large")), l  &&  "light"   == =  l  &&  (M  +=  " homestyler-tabs-web-light");
var _ = s()(ce + "-prev " + le + "-prev", ((e = {
})[le + "-icon-show"] = h  &&  P > 0, e)),
C = s()(ce + "-next " + le + "-next", ((n = {
})[le + "-icon-show"] = h  &&  P < a.length - h, n)),
I = 1 / (h  ||  a.length) * 100 + "%";
return i().createElement("div", {

    className: M
}, i().createElement("div", {

className: ce + "-list " + le + "-list",
style: {

    transform: "translate(calc(-" + I + " * " + P + "), 0)"
}
}, i().createElement("div", {

className: ce + "-list-mask " + le + "-list-mask",
style: {

    width: "calc(" + I + " * " + a.length + ")"
}
}), a.map((function(t, e) {

var n = {

    color: l,
    key: t.value,
    value: t.value,
    label: t.label,
    index: e,
    active: e   == =  b,
    width: I
};
return i().createElement(se, k({
}, n, {

onChange: S
}))
})), i().createElement("div", {

className: ce + "-bar " + le + "-bar",
style: {

    left: "calc(" + I + " * " + b + ")",
    width: I
}
}, i().createElement("div", {

className: ce + "-bar-inner " + le + "-bar-inner"
}))), i().createElement("span", {

className: _,
onClick: D.bind(null, "prev")
}, i().createElement(W, {

type: "hs_xiao_shuangjiantou_zuo"
})), i().createElement("span", {

className: C,
onClick: D.bind(null, "next")
}, i().createElement(W, {

type: "hs_xiao_shuangjiantou_you"
})))
};

function pe(t, e, n) {

    return t(n = {

        path: e,
        exports: {
        },
    require: function(t, e) {

        return function() {

            throw new Error("Dynamic requires are not currently supported by @rollup/plugin-commonjs")
        }(null  ==  e  &&  n.path)
}
}, n.exports), n.exports
}
"undefined"  !=  typeof globalThis ? globalThis : "undefined"  !=  typeof window ? window : void 0  ! ==   n.g ? n.g : "undefined"  !=  typeof self  &&  self;
var de, fe, me = pe((function(t) {

    t.exports = function(t) {

        return t  &&  t.__esModule ? t : {

            default: t
        }
}, t.exports.__esModule = !0, t.exports.default = t.exports
})),
ge = pe((function(t) {

    t.exports = function(t) {

        if (Array.isArray(t)) return t
    }, t.exports.__esModule = !0, t.exports.default = t.exports
})),
ve = pe((function(t) {

    t.exports = function(t, e) {

        var n = null  ==  t ? null : "undefined"  !=  typeof Symbol  &&  t[Symbol.iterator]  ||  t["@@iterator"];
        if (null  !=  n) {

            var o, r, i, a, s = [],
            l = !0,
            c = !1;
            try {

                if (i = (n = n.call(t)).next, 0   == =  e) {

                    if (Object(n)  ! ==   n) return;
                    l = !1
                } else
            for (; !(l = (o = i.call(n)).done)  &&  (s.push(o.value), s.length  ! ==   e); l = !0);
        } catch (t) {

        c = !0, r = t
    } finally {

    try {

        if (!l  &&  null  !=  n.return  &&  (a = n.return(), Object(a)  ! ==   a)) return
    } finally {

    if (c) throw r
}
}
return s
}
}, t.exports.__esModule = !0, t.exports.default = t.exports
})),
ye = pe((function(t) {

    t.exports = function(t, e) {

        (null  ==  e  ||  e > t.length)  &&  (e = t.length);
        for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
        return o
    }, t.exports.__esModule = !0, t.exports.default = t.exports
})),
be = pe((function(t) {

    t.exports = function(t, e) {

        if (t) {

            if ("string"  ==  typeof t) return ye(t, e);
            var n = {
            }.toString.call(t).slice(8, -1);
        return "Object"   == =  n  &&  t.constructor  &&  (n = t.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(t) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ye(t, e) : void 0
    }
}, t.exports.__esModule = !0, t.exports.default = t.exports
})),
xe = pe((function(t) {

    t.exports = function() {

        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }, t.exports.__esModule = !0, t.exports.default = t.exports
})),
we = pe((function(t) {

    t.exports = function(t, e) {

        return ge(t)  ||  ve(t, e)  ||  be(t, e)  ||  xe()
    }, t.exports.__esModule = !0, t.exports.default = t.exports
})),
Pe = pe((function(t) {

    function e(n) {

        return t.exports = e = "function"  ==  typeof Symbol  &&  "symbol"  ==  typeof Symbol.iterator ? function(t) {

            return typeof t
        } : function(t) {

        return t  &&  "function"  ==  typeof Symbol  &&  t.constructor   == =  Symbol  &&  t  ! ==   Symbol.prototype ? "symbol" : typeof t
    }, t.exports.__esModule = !0, t.exports.default = t.exports, e(n)
}
t.exports = e, t.exports.__esModule = !0, t.exports.default = t.exports
})),
Ee = pe((function(t) {

    var e = Pe.default;

    function n(o, r) {

        if ("function"  ==  typeof WeakMap) var i = new WeakMap,
        a = new WeakMap;
        return (t.exports = n = function(t, n) {

            if (!n  &&  t  &&  t.__esModule) return t;
            var o, r, s = {

                __proto__: null,
                default: t
            };
        if (null   == =  t  ||  "object"  !=  e(t)  &&  "function"  !=  typeof t) return s;
        if (o = n ? a : i) {

            if (o.has(t)) return o.get(t);
            o.set(t, s)
        }
    for (var l in t) "default"  ! ==   l  &&  {
    }.hasOwnProperty.call(t, l)  &&  ((r = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(t, l))  &&  (r.get  ||  r.set) ? o(s, l, r) : s[l] = t[l]);
return s
}, t.exports.__esModule = !0, t.exports.default = t.exports)(o, r)
}
t.exports = n, t.exports.__esModule = !0, t.exports.default = t.exports
})),
Se = pe((function(t, e) {

    var n = Ee.default;
    Object.defineProperty(e, "__esModule", {

        value: !0
    }), e.default = function(t) {

    var e = o.useRef();
    e.current = t;
    var n = o.useCallback((function() {

        for (var t, n = arguments.length, o = new Array(n), r = 0; r < n; r++) o[r] = arguments[r];
        return null   == =  (t = e.current)  ||  void 0   == =  t ? void 0 : t.call.apply(t, [e].concat(o))
    }), []);
return n
};
var o = n(i())
})),
De = pe((function(t, e) {

    Object.defineProperty(e, "__esModule", {

        value: !0
    }), e.default = function() {

    return !("undefined"  ==  typeof window  ||  !window.document  ||  !window.document.createElement)
}
})),
ke = pe((function(t, e) {

    var n = me.default,
    o = Ee.default;
    Object.defineProperty(e, "__esModule", {

        value: !0
    }), e.useLayoutUpdateEffect = e.default = void 0;
var r = o(i()),
a = (0, n(De).default)() ? r.useLayoutEffect : r.useEffect,
s = function(t, e) {

    var n = r.useRef(!0);
    a((function() {

        return t(n.current)
    }), e), a((function() {

    return n.current = !1,
    function() {

        n.current = !0
    }
}), [])
};
e.useLayoutUpdateEffect = function(t, e) {

    s((function(e) {

        if (!e) return t()
    }), e)
}, e.default = s
})),
Me = pe((function(t, e) {

    var n = Ee.default,
    o = me.default;
    Object.defineProperty(e, "__esModule", {

        value: !0
    }), e.default = function(t) {

    var e = a.useRef(!1),
    n = a.useState(t),
    o = (0, r.default)(n, 2),
    i = o[0],
    s = o[1];
    return a.useEffect((function() {

        return e.current = !1,
        function() {

            e.current = !0
        }
}), []), [i, function(t, n) {

    n  &&  e.current  ||  s(t)
}]
};
var r = o(we),
a = n(i())
})),
_e = pe((function(t, e) {

    var n = me.default;
    Object.defineProperty(e, "__esModule", {

        value: !0
    }), e.default = function(t, e) {

    var n = e  ||  {
    },
s = n.defaultValue,
l = n.value,
c = n.onChange,
u = n.postState,
h = (0, i.default)((function() {

    return a(l) ? l : a(s) ? "function"  ==  typeof s ? s() : s : "function"  ==  typeof t ? t() : t
})),
p = (0, o.default)(h, 2),
d = p[0],
f = p[1],
m = void 0  ! ==   l ? l : d,
g = u ? u(m) : m,
v = (0, r.default)(c),
y = (0, i.default)([m]),
b = (0, o.default)(y, 2),
x = b[0],
w = b[1];
(0, ke.useLayoutUpdateEffect)((function() {

    var t = x[0];
    d  ! ==   t  &&  v(d, t)
}), [x]), (0, ke.useLayoutUpdateEffect)((function() {

a(l)  ||  f(l)
}), [l]);
var P = (0, r.default)((function(t, e) {

    f(t, e), w([m], e)
}));
return [g, P]
};
var o = n(we),
r = n(Se),
i = n(Me);

function a(t) {

    return void 0  ! ==   t
}
})),
Ce = function(t) {

    return t  &&  t.__esModule  &&  Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t
}(_e),
Ie = "homestyler-tabs homestyler-tabs-mobile",
Ne = function(t) {

    var e = t.tabs,
    n = void 0   == =  e ? [] : e,
    o = t.color,
    a = t.size,
    l = void 0   == =  a ? "large" : a,
    c = t.pageSize,
    u = t.defaultValue,
    h = t.value,
    p = t.triggerOnMount,
    d = void 0   == =  p  ||  p,
    f = t.onChange,
    m = t.className,
    g = (0, r.useState)(0),
    y = g[0],
    b = g[1],
    x = (0, r.useState)(""),
    w = x[0],
    P = x[1],
    E = (0, r.useState)(""),
    S = E[0],
    D = E[1],
    M = (0, r.useState)({
    }),
_ = M[0],
C = M[1],
I = Ce((function() {

    return n[0].value
}), {

value: h,
defaultValue: u
}),
N = I[0],
T = I[1],
R = (0, r.useState)((function() {

    return n.findIndex((function(t) {

        return t.value   == =  N
    }))
})),
L = R[0],
O = R[1],
A = (0, r.createRef)(),
z = 1 / (c  ||  n.length) * 100 + "%";
(0, r.useEffect)((function() {

    var t = n.findIndex((function(t) {

        return t.value   == =  N
    }));
t < 0  &&  (t = 0), O(t), T(n[t].value), B(t), d  &&  f  &&  f(t, n[t].value)
}), [n, N, L]), (0, r.useEffect)((function() {

var t = !!w.match("icon-show");
C((function(e) {

    return e["tabs-no-left-radius"] = t, k({
    }, e)
}))
}), [w]), (0, r.useEffect)((function() {

var t = !!S.match("icon-show");
C((function(e) {

    return e["tabs-no-right-radius"] = t, k({
    }, e)
}))
}), [S]), (0, r.useEffect)((function() {

var t, e, n, o, r, i, a = ((t = {
})[Ie + "-icon-show"] = !1, t),
l = ((e = {
})[Ie + "-icon-show"] = !0, e);
if (null  ==  A ? void 0 : A.current) {

    var c, u;
    c = !((null   == =  (r = null  ==  A ? void 0 : A.current)  ||  void 0   == =  r ? void 0 : r.clientWidth) + y + 1  >=  (null   == =  (i = null  ==  A ? void 0 : A.current)  ||  void 0   == =  i ? void 0 : i.scrollWidth)), u = 0  ! ==   y, Object.assign(a, ((n = {
    })[Ie + "-icon-show"] = u, n)), Object.assign(l, ((o = {
})[Ie + "-icon-show"] = c, o))
}
P(s()(Ie + "-prev", a)), D(s()(Ie + "-next", l))
}), [y]);
var B = function(t, e) {

    var o, r;
    void 0   == =  e  &&  (e = "smooth"), O(t);
    var i = null  ==  A ? void 0 : A.current;
    if (i) {

        var a = 0;
        a  +=  ((null   == =  (r = null   == =  (o = i.children)  ||  void 0   == =  o ? void 0 : o[1])  ||  void 0   == =  r ? void 0 : r.clientWidth)  ||  99) * (t - 1), i.scrollTo({

            top: 0,
            left: a,
            behavior: e
        }), b(a  >=  0 ? a : 0)
}
f  &&  f(t, n[t].value)
},
F = function(t) {

    T(n[t].value), N  ! ==   n[t].value  &&  B(t)
},
V = s()("homestyler-ui-components", "homestyler-tabs", Ie, m);
l  &&  ("small"   == =  l ? V  +=  " homestyler-tabs-mobile-small" : "middle"   == =  l ? V  +=  " homestyler-tabs-mobile-middle" : "large"   == =  l  &&  (V  +=  " homestyler-tabs-mobile-large")), o  &&  "light"   == =  o  &&  (V  +=  " homestyler-tabs-mobile-light");
return i().createElement("div", {

    className: V
}, i().createElement("div", {

className: Ie + "-list",
ref: A,
onScroll: (0, v.debounce)((function(t) {

    ! function() {

        var t = null  ==  A ? void 0 : A.current;
        if (t) {

            var e = t.scrollLeft;
            t.scrollTo({

                top: 0,
                left: e,
                behavior: "smooth"
            }), b(e  ||  0)
    }
}()
}), 36)
}, i().createElement("div", {

className: Ie + "-list-mask " + s()(_)
}), n.map((function(t, e) {

var n = {

    color: o,
    key: t.value,
    value: t.value,
    label: t.label,
    index: e,
    active: t.value   == =  N,
    width: z
};
return i().createElement(se, k({
}, n, {

onChange: F
}))
}))), i().createElement("span", {

className: w
}, i().createElement(W, {

type: "hs_xiao_shuangjiantou_zuo"
})), i().createElement("span", {

className: S
}, i().createElement(W, {

type: "hs_xiao_shuangjiantou_you"
})))
},
Te = function(t) {

    var e = t.type,
    n = void 0   == =  e ? "web" : e,
    o = M(t, ["type"]);
    return "web"   == =  n ? i().createElement(he, k({
    }, o)) : i().createElement(Ne, k({
}, o))
},
Re = function(t) {

    var e = i().useContext(R),
    n = t.className,
    o = M(t, ["className"]),
    r = s()("homestyler-ui-components", e.theme, n);
    return i().createElement(w.default, k({
    }, o, {

    className: r
}))
},
Le = "homestyler-tabs-select",
Oe = function(t) {

    var e = i().useContext(R),
    n = (0, r.useState)(0),
    o = n[0],
    a = n[1],
    l = t.className,
    c = t.tabs,
    u = void 0   == =  c ? [] : c,
    h = t.defaultIndex,
    p = t.defaultValue,
    d = t.activeIndex,
    f = t.activeValue,
    m = t.onChange,
    g = t.hasLockIcon,
    v = void 0  ! ==   g  &&  g,
    y = t.size,
    b = void 0   == =  y ? "large" : y,
    x = t.isEqualDivision,
    w = void 0  ! ==   x  &&  x,
    P = s()("homestyler-ui-components", Le, e.theme, l);
    (0, r.useEffect)((function() {

        var t = h;
        p  &&  (t = u.findIndex((function(t) {

            return t   == =  p
        })));
    var e = t  ||  0;
    e < 0  &&  (e = 0), a(e)
}), []), (0, r.useEffect)((function() {

if (void 0  ! ==   d) a(d);
else {

    var t = h;
    f  &&  (t = u.findIndex((function(t) {

        return t   == =  f
    })));
var e = t  ||  0;
e < 0  &&  (e = 0), a(e)
}
}), [d, f]);
return i().createElement("div", {

    className: P,
    style: w ? {

        width: "100%"
    } : {
}
}, u.map((function(t, e) {

return function(t, e) {

    var n = e   == =  o,
    r = 100 / u.length + "%";
    return i().createElement("div", {

        key: e,
        style: w ? {

            width: r
        } : {
    },
className: Le + "-tab" + (n ? " active-tab" : "") + ("small"   == =  b ? " small-size-tab" : ""),
onClick: function() {

    ! function(t, e) {

        t  ! ==   o  &&  (a(t), m  &&  m(t, e))
    }(e, t)
}
}, v  &&  n  &&  i().createElement(W, {

type: "hs_mian_suo"
}), t)
}(t, e)
})), t.children)
},
Ae = pe((function(t, e) {

    t.exports = function(t, e, n) {

        (n = n  ||  {
        }).childrenKeyName = n.childrenKeyName  ||  "children";
    var o = t  ||  [],
    r = [],
    i = 0;
    do {

        var a = o.filter((function(t) {

            return e(t, i)
        }))[0];
    if (!a) break;
    r.push(a), o = a[n.childrenKeyName]  ||  [], i  +=  1
} while (o.length > 0);
return r
}
})),
ze = function(t) {

    function e() {

        var e = null  ! ==   t  &&  t.apply(this, arguments)  ||  this;
        return e.menuItems = {
        }, e.saveMenuItem = function(t) {

        return function(n) {

            e.menuItems[t] = n
        }
}, e
}
return D(e, t), e.prototype.componentDidMount = function() {

    this.scrollActiveItemToView()
}, e.prototype.componentDidUpdate = function(t) {

!t.visible  &&  this.props.visible  &&  this.scrollActiveItemToView()
}, e.prototype.getFieldName = function(t) {

var e = this.props,
n = e.fieldNames,
o = void 0   == =  n ? {
} : n,
r = e.defaultFieldNames,
i = void 0   == =  r ? {
} : r;
return o[t]  ||  i[t]
}, e.prototype.getOption = function(t, e) {

var n = this.props,
o = n.prefixCls,
i = n.expandTrigger,
a = n.expandIcon;
n.loadingIcon;
var s = n.onSelect,
l = n.menuWidth,
c = s  &&  s.bind(this, t, e),
u = {

    onClick: c
},
h = o + "-menu-item",
p = null,
d = t[this.getFieldName("children")]  &&  t[this.getFieldName("children")].length > 0;
d  &&  (h  +=  " " + o + "-menu-item-expand", p = r.createElement("span", {

    className: o + "-menu-item-expand-icon"
}, a)), "hover"   == =  i  &&  d  &&  (u = {

onMouseEnter: this.delayOnSelect.bind(this, c),
onMouseLeave: this.delayOnSelect.bind(this),
onClick: function(t) {

    return c  &&  c(t.type)
}
}), this.isActiveOption(t, e)  &&  (h  +=  " " + o + "-menu-item-active", u.ref = this.saveMenuItem(e)), t.disable  &&  (h  +=  " " + o + "-menu-item-disabled");
var f = {

    width: "120px"
};
return l  &&  (f.width = l - 24 - 12 + "px"), r.createElement("li", k({

    key: t[this.getFieldName("value")],
    className: h,
    role: "menuitem",
    onMouseDown: function(t) {

        return t.preventDefault()
    }
}, u), r.createElement("p", {

className: o + "-menu-item-label",
style: f
}, r.createElement(Qt, null, t[this.getFieldName("label")])), p)
}, e.prototype.getActiveOptions = function(t) {

var e = this,
n = this.props.options,
o = void 0   == =  n ? [] : n,
r = t  ||  this.props.activeValue  ||  [];
return Ae(o, (function(t, n) {

    return t[e.getFieldName("value")]   == =  r[n]
}), {

childrenKeyName: this.getFieldName("children")
})
}, e.prototype.getShowOptions = function() {

var t = this,
e = this.props.options,
n = this.getActiveOptions().map((function(e) {

    return e[t.getFieldName("children")]
})).filter((function(t) {

return !!t
}));
return n.unshift(e), n
}, e.prototype.delayOnSelect = function(t) {

for (var e = this, n = [], o = 1; o < arguments.length; o++) n[o - 1] = arguments[o];
if (this.delayTimer  &&  (clearTimeout(this.delayTimer), this.delayTimer = null), "function"  ==  typeof t) {

    var r = n[0]  &&  n[0].type;
    this.delayTimer = window.setTimeout((function() {

        t(r), e.delayTimer = null
    }), 150)
}
}, e.prototype.scrollActiveItemToView = function() {

for (var t = this.getShowOptions().length, e = 0; e < t; e++) {

    var n = this.menuItems[e];
    n  &&  n.parentElement  &&  (n.parentElement.scrollTop = n.offsetTop)
}
}, e.prototype.isActiveOption = function(t, e) {

var n = this.props.activeValue;
return (void 0   == =  n ? [] : n)[e]   == =  t[this.getFieldName("value")]
}, e.prototype.render = function() {

var t = this,
e = this.props,
n = e.prefixCls,
o = e.dropdownMenuColumnStyle,
i = this.getShowOptions(),
a = this.props.cacheOptionsLength;
return a  &&  a(i.length), r.createElement("div", {

    className: n + "-menu-group-container"
}, i.map((function(e, i) {

return r.createElement(Yt, {

    className: "cascader-scroll-area",
    key: i
}, r.createElement("ul", {

className: n + "-menu-group",
key: i,
style: o
}, e.map((function(e) {

return t.getOption(e, i)
}))))
})))
}, e.defaultProps = {

options: [],
value: [],
activeValue: [],
onSelect: function() {
},
prefixCls: "homestyler-list",
visible: !1,
expandTrigger: "click"
}, e
}(r.Component),
Be = function(t) {

    function e(e) {

        return t.call(this, e)  ||  this
    }
return D(e, t), e.prototype.componentDidMount = function() {
}, e.prototype.componentWillUnmount = function() {
}, e.prototype.render = function() {

return u().createPortal(this.props.children, this.props.modalRoot)
}, e
}(i().Component),
Fe = "homestyler-cascader-trigger",
Ve = function(t) {

    function e(e) {

        var n = t.call(this, e)  ||  this;
        return n.popoverNode = null, n.isPopoverActive = !1, n.popoverRoot = document.createElement("div"), n.alignLeft = 0, n.showOptionsLength = 0, n.preOptionsLength = 0, n.checkNeedClosePopover = n.checkNeedClosePopover.bind(n), n.doAlign = n.doAlign.bind(n), n.cacheOptionsLength = n.cacheOptionsLength.bind(n), n.alignLeft = 0, n
    }
return D(e, t), e.prototype.componentDidMount = function() {

    this.containerNode(), document.addEventListener("mousedown", this.checkNeedClosePopover)
}, e.prototype.checkNeedClosePopover = function(t) {

var e;
if (this.isPopoverActive) {

    var n = t.path  ||  (null   == =  (e = null  ==  t ? void 0 : t.composedPath)  ||  void 0   == =  e ? void 0 : e.call(t)),
    o = this.props.getPopupClose,
    r = document.querySelector("." + Fe + "-container");
    n.includes(r)  ||  (this.isPopoverActive ? this.close() : this.open(), this.isPopoverActive = !this.isPopoverActive, o(!this.isPopoverActive))
}
}, e.prototype.componentWillUnmount = function() {

document.removeEventListener("mousedown", this.checkNeedClosePopover)
}, e.prototype.containerNode = function() {

var t = this.props.getPopupContainer,
e = (void 0   == =  t ? function() {

    return document.body
} : t)(document.body);
return this.popoverRoot.setAttribute("style", "position: absolute;
top: 0;
left: 0;
width: 100%;
"), null  ==  e  ||  e.append(this.popoverRoot), e
}, e.prototype.componentDidUpdate = function(t) {

!0   == =  this.props.popupVisible ? this.open() : !1   == =  this.props.popupVisible  &&  this.close(), this.preOptionsLength > this.showOptionsLength  &&  this.doAlign(this.showOptionsLength)
}, e.prototype.getPopoverItem = function() {

var t = this,
e = this.props,
n = e.popover,
o = e.isInPopver,
r = {

    cacheOptionsLength: this.cacheOptionsLength
},
a = i().cloneElement(n, r);
return i().createElement("div", {

    ref: function(e) {

        return t.popoverNode = e
    },
className: Fe + "-container",
onMouseEnter: function() {

    o(), n.props.onMouseEnter  &&  n.props.onMouseEnter()
},
onMouseLeave: function() {

    n.props.onMouseEnter  &&  n.props.onMouseEnter()
}
}, a)
}, e.prototype.cacheOptionsLength = function(t) {

this.showOptionsLength = t, this.preOptionsLength < t  &&  this.doAlign(t)
}, e.prototype.doAlign = function(t, e) {

if (void 0   == =  e  &&  (e = !1), this.popoverNode) {

    var n = this.popoverNode.getBoundingClientRect().left,
    o = this.popoverNode.parentNode.getBoundingClientRect().left,
    r = document.body.clientWidth,
    i = this.props.menuWidth * t,
    a = r - n - i,
    s = r - o;
    e ? a < -6  &&  (this.popoverNode.style.left = n - o - Math.abs(a) + "px") : (a < -6 ? this.popoverNode.style.left = n - o - 2 * this.props.menuWidth + "px" : 0  ! ==   o  &&  s  >=  i - 6 ? this.popoverNode.style.left = this.alignLeft + "px" : a + 6 > this.props.menuWidth  &&  (this.popoverNode.style.left = n - o + this.props.menuWidth / 2 + "px"), this.preOptionsLength = t)
}
}, e.prototype.open = function() {

var t = this.props.onOpen;
t  &&  t(), this.renderPopover(!0)
}, e.prototype.close = function() {

var t = this.props.onClose;
t  &&  t(), this.renderPopover(!1)
}, e.prototype.toggle = function() {

this.isPopoverActive ? this.close() : this.open()
}, e.prototype.handleDelayedOpen = function() {

var t = this;
if (this.hoverDelay) return clearTimeout(this.hoverDelay), void(this.hoverDelay = null);
var e = null  !=  this.props.delayOpen ? this.props.delayOpen : this.props.delay  ||  this.props.animation ? 200 : 0;
e ? this.hoverDelay = window.setTimeout((function() {

    t.hoverDelay = null, t.open()
}), e) : this.open()
}, e.prototype.handleDelayedClose = function(t) {

var e = this;
if (this.hoverDelay) return clearTimeout(this.hoverDelay), void(this.hoverDelay = null);
var n = null  !=  this.props.delayClose ? this.props.delayClose : this.props.delay  ||  this.props.animation ? 200 : 0;
n ? 0   == =  n ? (this.hoverDelay = null, this.close()) : this.hoverDelay = window.setTimeout((function() {

    e.hoverDelay = null, e.close(), window.setTimeout((function() {

        t  &&  t()
    }), 200)
}), n) : this.close()
}, e.prototype.getPosition = function() {

var t = u().findDOMNode(this),
e = Z(t),
n = Z(this.popoverRoot);
return Object.assign({

    top: e.top - n.top,
    left: e.left - n.left
}, {

height: t.clientHeight  ||  t.offsetHeight,
width: t.clientWidth  ||  t.offsetWidth
})
}, e.prototype.calcPopoverPosition = function() {

var t = this.getPosition(),
e = this.popoverRoot.childNodes[0],
n = e.clientHeight,
o = e.clientWidth,
r = this.props.arrow ? 7 : 2,
i = this.props.arrowPointAtCenter,
a = function(e) {

    return "left"   == =  e ? t.left + t.width / 2 - .2 * o - r / 2 : t.left + t.width / 2 - .8 * o + r / 2
},
s = function(e) {

    return "top"   == =  e ? t.top + t.height / 2 - .2 * n - r / 2 : t.top + t.height / 2 - .8 * n + r / 2
};
switch (this.props.placement) {

    case "right":
    return {

        top: t.top + t.height / 2 - n / 2,
        left: t.left + t.width + r + 2
    };
case "left":
return {

    top: t.top + t.height / 2 - n / 2,
    left: t.left - o - r
};
case "top":
return {

    top: t.top - n - r,
    left: t.left + t.width / 2 - o / 2
};
case "bottom":
return {

    top: t.top + t.height + r,
    left: t.left + t.width / 2 - o / 2
};
case "topLeft":
return {

    top: t.top - n - r,
    left: i ? a("left") : t.left
};
case "topRight":
return {

    top: t.top - n - r,
    left: i ? a("right") : t.left + t.width - o
};
case "bottomLeft":
return {

    top: t.top + t.height + r,
    left: i ? a("left") : t.left
};
case "bottomRight":
return {

    top: t.top + t.height + r,
    left: i ? a("right") : t.left + t.width - o
};
case "leftTop":
return {

    top: i ? s("top") : t.top,
    left: t.left - o - r
};
case "leftBottom":
return {

    top: i ? s("bottom") : t.top + t.height - n,
    left: t.left - o - r
};
case "rightTop":
return {

    top: i ? s("top") : t.top,
    left: t.left + t.width + r
};
case "rightBottom":
return {

    top: i ? s("bottom") : t.top + t.height - n,
    left: t.left + t.width + r
};
default:
throw new Error("calcPopoverPosition(): No such placement of [" + this.props.placement + "] found.")
}
}, e.prototype.renderPopover = function(t) {

var e = this;
if (this.isPopoverActive = t, t) try {

    var n = this.calcPopoverPosition(),
    o = n.left,
    r = n.top;
    this.alignLeft = o, this.popoverNode.setAttribute("style", "display: block;
    left: " + o + "px;
    top: " + r + "px"), this.doAlign(this.showOptionsLength, !0)
} catch (t) {

this.renderPopover(!1)
} else this.props.animation ? window.setTimeout((function() {

e.popoverNode  &&  e.popoverNode.setAttribute("style", " display: none;
left: -1000px;
top: -1000px")
}), 100) : this.popoverNode.setAttribute("style", " display: none;
left: -1000px;
top: -1000px")
}, e.prototype.render = function() {

var t = this,
e = this.props.onClick,
n = i().Children.only(this.props.children);
if (!n) return null;
var o = {

    onClick: function() {

        t.toggle(), n.props.onClick  &&  n.props.onClick(), e(t.isPopoverActive)
    }
};
return i().createElement(i().Fragment, null, i().cloneElement(n, o), i().createElement(Be, {

    modalRoot: this.popoverRoot
}, this.getPopoverItem()))
}, e.defaultProps = {

trigger: "click",
placement: "bottom",
animation: !1,
arrow: !0,
popupVisible: !0,
getPopupContainer: function() {

    return document.body
},
menuWidth: 156
}, e
}(i().Component),
je = "homestyler-cascader",
He = function(t) {

    return t.fieldNames
},
Ue = function(t) {

    return t.join(" / ")
},
Ge = function(t) {

    function e(e) {

        var n = t.call(this, e)  ||  this;
        n.triggerRef = null, n.getTriggerRef = function(t) {

            n.triggerRef = t
        }, n.handlePopupVisibleChange = function(t) {

        var e = n.state,
        o = e.value;
        e.popupVisible  ! ==   t  &&  n.setState({

            activeValue: o,
            popupVisible: t
        });
    var r = n.props.onPopupVisibleChange;
    null  ==  r  ||  r(t), de  &&  clearTimeout(de)
}, n.setValue = function(t, e) {

void 0   == =  e  &&  (e = []);
var o = n.props.value,
r = void 0   == =  o ? [] : o;
n.setState({

    value: r.length > 0 ? r : t,
    changeValue: !1
});
var i = n.props.onChange;
null  ==  i  ||  i(r, e)
}, n.clearSelection = function(t) {

t.preventDefault(), t.stopPropagation(), n.handlePopupVisibleChange(!1);
var e = n;
setTimeout((function() {

    e.setValue([])
}), 200)
}, n.getLabel = function() {

var t = n.props,
e = t.options,
o = t.displayRender,
r = void 0   == =  o ? Ue : o,
i = t.defaultValue,
a = function(t) {

    var e = He(t)  ||  {
    };
return {

    children: e.children  ||  "children",
    label: e.label  ||  "label",
    value: e.value  ||  "value"
}
}(n.props),
s = n.state.value,
l = Array.isArray(s[0]) ? s[0] : s,
c = Ae(e, (function(t, e) {

    return t[a.value]   == =  l[e]
}), {

childrenKeyName: a.children
}),
u = c.length ? c.map((function(t) {

    return t[a.label]
})) : s;
return r(u = u.length > 0 ? u : i, c)
}, n.getFieldName = function(t) {

var e = n.props.fieldNames;
return (void 0   == =  e ? {
} : e)[t]  ||  n.defaultFieldNames[t]
}, n.handleChange = function(t, e, o) {

e.visible;
var r = n.state.popupVisible;
"keydown"  ! ==   o  &&  (n.props.onChange  &&  n.props.onChange(t.map((function(t) {

    return t[n.getFieldName("value")]
})), t), n.handlePopupVisibleChange(!r))
}, n.handleMenuSelect = function(t, e, o) {

var r = n.props,
i = r.changeOnSelect,
a = r.expandTrigger,
s = void 0   == =  a ? "click" : a;
if (t) {

    var l = n.state.activeValue,
    c = void 0   == =  l ? [] : l;
    (c = c.slice(0, e + 1))[e] = t[n.getFieldName("value")];
    var u = n.getActiveOptions(c),
    h = {
    };
t[n.getFieldName("children")]  &&  t[n.getFieldName("children")].length ? i  &&  o  &&  ("click"   == =  o  ||  "keydown"   == =  o)  &&  ("hover"   == =  s ? n.handleChange(u, {

    visible: !1
}, o) : n.handleChange(u, {

visible: !0
}, o), h.value = c) : (n.handleChange(u, {

visible: !1
}, o), h.value = c), h.activeValue = c, h.changeValue = !0, n.setState(h)
}
}, n.renderCascader = function() {

var t = n,
e = t.props,
o = t.state,
r = e.children,
a = e.style,
s = e.allowClear,
l = void 0   == =  s  ||  s;
e.defaultValue;
var c = o.changeValue,
u = l  &&  void 0  ! ==   c  &&  c ? i().createElement("span", {

    className: je + "-picker-clear",
    onClick: n.clearSelection
}, i().createElement(X, {

showType: "hs_zhanshi_shibai",
customStyle: {

    fontSize: "16px"
}
})) : null;
return r  ||  i().createElement("span", {

    className: je + "-picker-default-view",
    style: a
}, i().createElement("span", {

className: je + "-picker-label"
}, n.getLabel()), u)
}, n.renderPopView = function() {

var t = n.props;
t.prefixCls;
var e = t.options,
o = void 0   == =  e ? [] : e,
r = t.menuWidth,
a = i().createElement("div", null);
return o  &&  o.length > 0  &&  (a = i().createElement(ze, k({
}, n.props, {

fieldNames: He(n.props),
defaultFieldNames: n.defaultFieldNames,
activeValue: n.state.activeValue,
onSelect: n.handleMenuSelect,
visible: n.state.popupVisible,
menuWidth: r,
dropdownMenuColumnStyle: r ? {

    width: r + "px"
} : {
}
}))), a
}, n.onSelectedClick = function(t) {

n.handlePopupVisibleChange(t)
}, n.closePopup = function() {

n.handlePopupVisibleChange(!1)
}, n.getPopupClose = function(t) {

de = window.setTimeout(n.closePopup, 300)
}, n.hidePopover = function() {

n.handlePopupVisibleChange(!1)
}, n.onMouseEnter = function() {

var t = n.props.expandTrigger;
"hover"   == =  (void 0   == =  t ? "click" : t)  &&  n.handlePopupVisibleChange(!0)
}, n.onMouseLeave = function() {

var t = n.props.expandTrigger,
e = void 0   == =  t ? "click" : t,
o = n.state.isInPopover;
"hover"  ! ==   e  ||  void 0  ! ==   o  &&  o  ||  (de = window.setTimeout(n.hidePopover, 500))
}, n.setInPopover = function() {

n.setState({

    isInPopover: !0
})
};
var o = [];
return "value" in e ? o = e.value  ||  [] : "defaultValue" in e  &&  (o = e.defaultValue  ||  []), n.state = {

    value: o,
    activeValue: o,
    popupVisible: e.popupVisible  ||  !1,
    prevProps: e,
    changeValue: !1,
    isInPopover: !1
}, n.defaultFieldNames = {

label: "label",
value: "value",
children: "children"
}, n
}
return D(e, t), e.getDerivedStateFromProps = function(t, e) {

    e.prevProps;
    var n = {

        prevProps: t
    };
return "value" in t  &&  (n.value = t.value  ||  []), n
}, e.prototype.getActiveOptions = function(t) {

var e = this;
return Ae(this.props.options  ||  [], (function(n, o) {

    return n[e.getFieldName("value")]   == =  t[o]
}), {

childrenKeyName: this.getFieldName("children")
})
}, e.prototype.render = function() {

var t = this.props,
e = t.expandTrigger,
n = void 0   == =  e ? "click" : e,
o = t.getPopupContainer,
r = t.menuWidth,
a = this.state.popupVisible,
s = void 0  ! ==   a  &&  a,
l = this.renderPopView();
return i().createElement("div", null, i().createElement(Ve, {

    trigger: n,
    placement: "bottomLeft",
    popupVisible: s,
    popover: l,
    getPopupContainer: o,
    getPopupClose: this.getPopupClose,
    onClick: this.onSelectedClick,
    arrow: !1,
    delayClose: 200,
    menuWidth: r  ||  156,
    isInPopver: this.setInPopover,
    animation: !0
}, i().createElement("div", {

className: "homestyler-ui-components " + je + "-selected-area",
tabIndex: -1,
onMouseEnter: this.onMouseEnter,
onMouseLeave: this.onMouseLeave
}, this.renderCascader())))
}, e
}(i().Component);
! function(t) {

    t.SMALL = "small", t.MIDDLE = "middle", t.LARGE = "large"
}(fe  ||  (fe = {
}));
var We = (0, r.forwardRef)((function(t, e) {

    var n = i().useContext(R),
    o = t.className,
    r = t.size,
    a = void 0   == =  r ? fe.LARGE : r,
    l = M(t, ["className", "size"]),
    c = s()("homestyler-ui-components", n.theme, o, "tp-input", "tp-input__" + a);
    return i().createElement(P.default, k({

        ref: e
    }, l, {

    className: c
}))
}));
We.TextArea = function(t) {

    var e = i().useContext(R),
    n = t.className,
    o = t.size,
    r = void 0   == =  o ? fe.LARGE : o;
    t.autoSize;
    var a = M(t, ["className", "size", "autoSize"]),
    l = s()("homestyler-ui-components", e.theme, n, "tp-textarea", "tp-textarea__" + r);
    return i().createElement(P.default.TextArea, k({
    }, a, {

    showCount: !0,
    className: l
}))
};
var Ye, Je, Xe = function(t, e) {

    t.forEach((function(t) {

        e(t), t.children  &&  t.children.length  &&  Xe(t.children, e)
    }))
},
qe = "homestyler-tree",
Ze = function(t) {

    var e = t.nodeData,
    n = t.titleEditable,
    o = t.onTitleChange,
    a = t.onEditTitle,
    s = e.actions,
    l = e.title,
    c = e.key,
    u = e.disabled,
    h = e.titlePlaceholder,
    p = e.maxLength,
    d = (0, r.useState)(!1),
    f = d[0],
    m = d[1],
    g = (0, r.useState)(h  ||  ""),
    v = g[0],
    y = g[1],
    b = (0, r.useRef)(null);
    (0, r.useEffect)((function() {

        y(h  ||  "")
    }), [h]);
var x = function() {

    m(!1), o  &&  o(c, e, v), y(h  ||  "")
};
return i().createElement("span", {

    className: qe + "-customize-title"
}, (!f  ||  u)  &&  i().createElement(i().Fragment, null, i().createElement("span", {

className: qe + "-customize-title-text",
onDoubleClick: function(t) {

    a  &&  a(t, e), n  &&  (m(!0), setTimeout((function() {

        var t;
        null   == =  (t = null  ==  b ? void 0 : b.current)  ||  void 0   == =  t  ||  t.select()
    })))
}
}, l), s  &&  i().createElement("span", {

className: qe + "-customize-title-actions"
}, s)), f  &&  !u  &&  i().createElement(i().Fragment, null, i().createElement("input", {

className: qe + "-customize-title-input",
ref: b,
value: v,
max: p,
type: "text",
autoFocus: !0,
onBlur: function() {

    x()
},
onKeyDown: function(t) {

    "Enter"   == =  t.key  &&  x()
},
onChange: function(t) {

    var e = t.target.value;
    void 0  ! ==   p  &&  e.length > p  ||  y(e)
}
})))
},
Ke = (0, r.forwardRef)((function(t, e) {

    var n = t.treeData,
    o = void 0   == =  n ? [] : n,
    a = t.titleEditable,
    l = void 0  ! ==   a  &&  a,
    c = t.sortable,
    u = void 0   == =  c  ||  c,
    h = t.onTitleChange,
    p = t.onEditTitle,
    d = t.className,
    f = t.onDragStart,
    m = t.onDrop,
    v = t.onDragEnd,
    y = t.expandedKeys,
    b = t.onExpand,
    x = M(t, ["treeData", "titleEditable", "sortable", "onTitleChange", "onEditTitle", "className", "onDragStart", "onDrop", "onDragEnd", "expandedKeys", "onExpand"]),
    w = (0, r.useState)(o),
    P = w[0],
    E = w[1],
    S = (0, r.useState)(y),
    D = S[0],
    C = S[1],
    I = (0, r.useState)(),
    N = I[0],
    T = I[1];
    (0, r.useEffect)((function() {

        ! function(t) {

            var e = "homestyler-tree";
            t.forEach((function(t) {

                t.className = t.className ? t.className.includes(e + "-root-container") ? t.className : t.className + " " + e + "-root-container" : e + "-root-container"
            })), Xe(t, (function(t) {

            t.children  ||  (t.className = t.className ? t.className + " " + e + "-leaf" : e + "-leaf")
        }))
}(o), E(o)
}), [o]), (0, r.useEffect)((function() {

C(y)
}), [y]);
var R = s()("homestyler-ui-components", qe, d, {

    "homestyler-tree-unsortable": !u
});
return i().createElement(g.default, k({

    ref: e,
    treeData: P,
    expandedKeys: D,
    titleRender: function(t) {

        return i().createElement(Ze, {

            nodeData: t,
            titleEditable: l,
            onTitleChange: h,
            onEditTitle: p
        })
},
className: R,
onExpand: function(t, e) {

    C(t), b  &&  b(t, e)
},
onDragStart: function(t) {

    (null  ==  D ? void 0 : D.includes(t.node.key))  &&  (C(null  ==  D ? void 0 : D.filter((function(e) {

        return e  ! ==   t.node.key
    }))), T(t.node.key)), f  &&  f(t)
},
onDrop: function(t) {

    // Class: e
var e = function(t, e, n) {

        void 0   == =  n  &&  (n = !0);
        var o, r, i, a = e.node.key,
        s = e.dragNode.key,
        l = e.node.pos.split("-"),
        c = e.dropPosition - Number(l[l.length - 1]),
        u = function(t, e, n) {

            void 0   == =  t  &&  (t = []);
            for (var o = 0; o < t.length; o++) {

                if (t[o].key   == =  e) return n(t[o], o, t);
                t[o].children  &&  u(t[o].children, e, n)
            }
    },
h = _(t);
e.dropToGap ? n  &&  (u(h, s, (function(t, e, n) {

    n.splice(e, 1), o = t
})), u(h, a, (function(t, e, n) {

r = n, i = e
})), -1   == =  c ? r.splice(i, 0, o) : r.splice(i + 1, 0, o)) : (u(h, s, (function(t, e, n) {

n.splice(e, 1), o = t
})), u(h, a, (function(t) {

t.children  &&  t.children.unshift(o)
})));
return h
}(P, t, u);
E(e), D  &&  N  &&  C(_(D, [N])), m  &&  m(t)
},
onDragEnd: function(t) {

    T(void 0), v  &&  v(t)
}
}, x))
})),
Qe = {

    open: function(t) {

        var e = "homestyler-notification-cls homestyler-ui-components" + (t.className ? " " + t.className : ""),
        n = Object.assign({
        }, t, {

        className: e
    });
E.default.open(n)
},
close: function(t) {

    E.default.close(t)
},
destroy: function() {

    E.default.destroy()
}
},
$e = function(t) {

    var e = t.onItemClick,
    n = t.onSelect,
    o = t.onChange,
    r = t.onMouseLeave,
    a = t.onMouseEnter,
    s = t.className,
    l = t.label,
    c = t.isHide,
    u = t.theme,
    h = t.id;
    return c ? null : i().createElement("div", {

        className: "tp-dropdown-popup-item tp-dropdown-popup-item-" + u + " " + s,
        onClick: function(t) {

            e  &&  e(t)
        },
    onSelect: function(t) {

        n  &&  n(t)
    },
onChange: function(t) {

    o  &&  o(t)
},
onMouseLeave: function(t) {

    r  &&  r(t)
},
onMouseEnter: function(t) {

    a  &&  a(t)
},
key: h
}, i().createElement(Qt, null, l))
},
tn = function(t) {

    var e, n = t.onBlur,
    o = t.onMouseEnter,
    a = t.onMouseLeave,
    l = t.theme,
    c = t.className,
    h = t.placement,
    p = void 0   == =  h ? "bottom" : h,
    d = t.popupClassname,
    f = t.parentRef,
    m = t.list,
    g = (0, r.useContext)(R),
    v = (0, r.createRef)(),
    y = (0, r.createRef)(),
    b = (0, r.createRef)(),
    x = (0, r.useState)({

        left: 0,
        top: 5
    }),
w = x[0],
P = x[1],
E = function() {

    if (m.length > 0) return m[0]
},
S = function(t, e) {

    return t.order - e.order
},
D = function(t, e) {

    var n = t.sort(S);
    return n.forEach((function(t) {

        var n;
        t.level = e  ||  1, (null   == =  (n = null  ==  t ? void 0 : t.subArray)  ||  void 0   == =  n ? void 0 : n.length) > 0  &&  D(t.subArray, 2)
    })), n
},
M = function(t, e) {

    return t.forEach((function(t) {

        t.isHide = e  &&  t.id   == =  e.id
    })), t
},
_ = (0, r.useState)(!1),
C = _[0],
I = _[1],
N = (0, r.useState)(E),
T = N[0],
L = N[1],
O = (0, r.useState)((function() {

    var t = D(m, 1),
    e = E();
    return M(t, e)
})),
A = O[0],
z = O[1],
B = s()("homestyler-ui-components dropdownBtn", "dropdownBtn-" + (l  ||  "normal"), g.theme, "tp-dropdown-container", c),
F = s()("tp-dropdown-popup-outter"),
V = s()("homestyler-ui-components", g.theme, "tp-dropdown-popup-container", d),
j = function(t) {

    var e = void 0   == =  t ? !C : t;
    e  &&  function() {

        var t, e, n = v;
        f  &&  (n = f);
        var o = null   == =  (t = null  ==  n ? void 0 : n.current)  ||  void 0   == =  t ? void 0 : t.getBoundingClientRect(),
        r = null   == =  (e = null  ==  b ? void 0 : b.current)  ||  void 0   == =  e ? void 0 : e.getBoundingClientRect(),
        i = null  ==  y ? void 0 : y.current.getBoundingClientRect(),
        a = window.innerHeight,
        s = (null  ==  o ? void 0 : o.top) + ((null  ==  r ? void 0 : r.height)  ||  0);
        "top"   == =  p  &&  P({

            bottom: 5,
            left: 0
        }), "bottom"   == =  p  &&  P({

        top: i.height + 5,
        left: 0
    }), a < s  &&  P({

    bottom: 5,
    left: 0
})
}(), I(e)
},
H = function() {

    e  &&  clearTimeout(e)
},
U = function() {

    e  &&  clearTimeout(e), j(!1)
},
G = (0, r.useMemo)((function() {

    var t = i().createElement("div", {

        ref: b,
        className: V,
        onMouseEnter: H,
        onMouseLeave: U,
        style: k({
        }, w)
}, null  ==  A ? void 0 : A.map((function(t, e) {

return i().createElement($e, k({

    key: e,
    onItemClick: function() {

        return function(t) {

            I(!1), A.forEach((function(e) {

                e.isHide   == =  t  &&  (e.id, t.id)
            })), z(A), 1   == =  (null  ==  t ? void 0 : t.level)  &&  L(t), t  &&  (null  ==  t ? void 0 : t.onClick)  &&  (null  ==  t  ||  t.onClick(t))
    }(t)
},
theme: l  ||  "light"
}, t))
})));
return f  &&  (t = u().createPortal(t, f)), t
}), [w]),
W = 2   == =  (null  ==  T ? void 0 : T.level)  &&  C ? "dropdownBtnLeft-selected" : "",
Y = 1   == =  (null  ==  T ? void 0 : T.level)  &&  C ? "dropdownBtnRight-selected" : "";
return i().createElement("div", {

    ref: y,
    onBlur: function(t) {

        n  &&  n(t)
    },
className: "tp-dropdown-outter",
onMouseEnter: function(t) {

    e  &&  clearTimeout(e), o  &&  o(t)
},
onMouseLeave: function(t) {

    clearTimeout(e), e = setTimeout((function() {

        j(!1)
    }), 700), a  &&  a(t)
}
}, i().createElement("div", {

className: B
}, i().createElement("div", {

className: "dropdownBtnLeft " + W,
onClick: function(t) {

    return function(t, e) {

        var n;
        null  ==  t  ||  t.stopPropagation(), !C  &&  1   == =  (null  ==  e ? void 0 : e.level)  &&  (null   == =  (n = null  ==  e ? void 0 : e.subArray)  ||  void 0   == =  n ? void 0 : n.length) > 0  &&  (z(null  ==  e ? void 0 : e.subArray), j(!C)), C  &&  j(!1), (null  ==  T ? void 0 : T.onClick)  &&  (null  ==  T  ||  T.onClick(e))
    }(t, T)
}
}, null  ==  T ? void 0 : T.label), i().createElement("div", {

className: "dropdownBtnRight " + Y,
onClick: function(t) {

    return function(t) {

        null  ==  t  ||  t.stopPropagation();
        var e = M(m, T);
        z(e), j(!C)
    }(t)
}
}, i().createElement("div", {

className: "dropdownBtn-dot"
}), i().createElement("div", {

className: "dropdownBtn-dot"
}), i().createElement("div", {

className: "dropdownBtn-dot"
}))), C  &&  i().createElement("div", {

ref: v,
className: F
}, G))
};
tn.prototype.Item = $e,
function(t) {

    t.LIGHT = "light", t.DARK = "dark"
}(Ye  ||  (Ye = {
})),
function(t) {

    t.RED = "red", t.BLUE = "blue", t.GREEN = "green", t.BLACK = "black"
}(Je  ||  (Je = {
}));
var en, nn, on = function(t) {

    var e = t.degree,
    n = void 0   == =  e ? 0 : e,
    o = t.width,
    a = void 0   == =  o ? 68 : o,
    l = t.onChangeDegree,
    c = t.numberInputStep,
    u = void 0   == =  c ? 1 : c,
    h = t.className,
    p = t.color,
    d = void 0   == =  p ? Je.BLACK : p,
    f = t.theme,
    m = void 0   == =  f ? Ye.LIGHT : f,
    g = t.onStart,
    v = t.onEnd;
    t.range;
    var y = (0, r.useState)(!1),
    b = y[0],
    x = y[1],
    w = (0, r.useState)(n),
    P = w[0],
    E = w[1],
    S = (0, r.useState)(!1),
    D = S[0],
    k = S[1],
    M = (0, r.useState)({

        x: 0,
        y: 0
    }),
_ = M[0],
C = M[1];
(0, r.useEffect)((function() {

    return window.addEventListener("mousemove", N), window.addEventListener("mouseup", I),
    function() {

        window.removeEventListener("mousemove", N), window.removeEventListener("mouseup", I)
    }
})), (0, r.useEffect)((function() {

E(n)
}), [n]);
var I = function(t) {

    b  &&  (x(!1), -1   == =  ([].slice.call(t.target.classList)  ||  []).indexOf("selector-circle-active")  &&  k(!1), v  &&  v(d, P))
},
N = function(t) {

    if (t.preventDefault(), b) {

        var e = T(t);
        E(e), l  &&  l(d, e)
    }
return !1
},
T = function(t) {

    var e = t.clientX,
    n = t.clientY,
    o = Math.atan2(n - _.y, e - _.x) * (180 / Math.PI);
    return Math.round(o)
},
R = s()("homestyler-ui-components selector-circle-container", "selector-circle-container-" + m, "selector-circle-container-" + d, h),
L = D  ||  b ? "selector-circle-active" : "selector-circle";
L = s()(L, L + "-" + d);
var O = s()("selector-circle-number-input", "selector-circle-number-input-" + d, "selector-circle-number-input-" + m);
return i().createElement("div", {

    className: R,
    style: {

        width: a
    }
}, i().createElement("div", {

className: L,
style: {

    transform: "rotate(" + P + "deg)"
},
onMouseDown: function(t) {

    if (!b) {

        var e = t.target,
        n = e.getBoundingClientRect(),
        o = n.left + e.offsetWidth / 2,
        r = n.top + e.offsetHeight / 2;
        x(!0), C({

            x: o,
            y: r
        }), g  &&  g(d)
}
},
onMouseLeave: function(t) {

    !1   == =  b  &&  k(!1)
},
onMouseEnter: function(t) {

    k(!0)
}
}), i().createElement(ct, {

className: O,
onValueChange: function(t) {

    var e = t < -180 ? t + 360 : t > 180 ? t - 360 : t;
    E(e), g  &&  g(d), l  &&  l(d, e), v  &&  v(d, e)
},
step: u,
value: P,
autoSelect: !0,
unit: "°"
}))
};
! function(t) {

    t.RED = "red", t.BLUE = "blue", t.GREEN = "green"
}(en  ||  (en = {
})),
function(t) {

    t.LIGHT = "light", t.DARK = "dark"
}(nn  ||  (nn = {
}));
var rn = function(t) {

    var e = t.className,
    n = t.theme,
    o = void 0   == =  n ? nn.LIGHT : n,
    a = t.width,
    l = void 0   == =  a ? 68 : a,
    c = t.onStart,
    u = t.onEnd,
    h = t.onChange,
    p = t.range,
    d = t.label,
    f = void 0   == =  d ? [] : d,
    m = t.numberInputStep,
    g = void 0   == =  m ? [] : m,
    v = t.data,
    y = void 0   == =  v ? [] : v,
    b = (0, r.useState)(y),
    x = b[0],
    w = b[1];
    (0, r.useEffect)((function() {

        w(y)
    }), [y]);
var P = function(t) {

    var e = -1;
    switch (t) {

        case en.RED:
        e = 0;
        break;
        case en.BLUE:
        e = 1;
        break;
        case en.GREEN:
        e = 2;
        break;
        default:
        e = -1
    }
return e
},
E = function(t, e) {

    var n = P(t);
    x[n] = e, w(x), h  &&  h(t, x)
},
S = function(t, e) {

    c  &&  c(t, x)
},
D = function(t, e) {

    var n = P(t);
    x[n] = e, w(x), u  &&  u(t, x)
},
k = s()("homestyler-ui-component homestyler-axial-rotation", e),
M = s()("axial-label-wrap", "axial-label-wrap-" + o);
return i().createElement("div", {

    className: k
}, i().createElement("div", {

className: "axial-circle-selector-wrap"
}, [en.RED, en.BLUE, en.GREEN].map((function(t, e) {

return i().createElement(on, {

    key: t,
    color: t,
    theme: o,
    degree: x[e]  ||  0,
    onChangeDegree: E,
    numberInputStep: g[e]  ||  1,
    onStart: S,
    onEnd: D,
    range: p,
    width: l
})
}))), i().createElement("div", {

className: M
}, i().createElement("div", {

className: "axial-label",
style: {

    width: l
}
}, f[0]  ||  ""), i().createElement("div", {

className: "axial-label",
style: {

    width: l
}
}, f[1]  ||  ""), i().createElement("div", {

className: "axial-label",
style: {

    width: l
}
}, f[2]  ||  "")))
},
an = (0, r.forwardRef)((function(t, e) {

    var n = t.style,
    o = void 0   == =  n ? {
    } : n,
a = t.className,
l = void 0   == =  a ? "" : a,
c = t.autoFill,
u = void 0  ! ==   c  &&  c,
h = t.play,
p = void 0   == =  h  ||  h,
d = t.pauseOnHover,
f = void 0  ! ==   d  &&  d,
m = t.pauseOnClick,
g = void 0  ! ==   m  &&  m,
v = t.direction,
y = void 0   == =  v ? "left" : v,
b = t.speed,
x = void 0   == =  b ? 50 : b,
w = t.delay,
P = void 0   == =  w ? 0 : w,
E = t.loop,
S = void 0   == =  E ? 0 : E,
D = t.gradient,
M = void 0  ! ==   D  &&  D,
C = t.gradientColor,
I = void 0   == =  C ? [255, 255, 255] : C,
N = t.gradientWidth,
T = void 0   == =  N ? 200 : N,
L = t.intervalPixels,
O = void 0   == =  L ? 0 : L,
A = t.onFinish,
z = t.onCycleComplete,
B = t.onMount,
F = t.children,
V = (0, r.useState)(0),
j = V[0],
H = V[1],
U = (0, r.useState)(0),
G = U[0],
W = U[1],
Y = (0, r.useState)(1),
J = Y[0],
X = Y[1],
q = (0, r.useState)(!1),
Z = q[0],
K = q[1],
Q = (0, r.useRef)(null),
$ = e  ||  Q,
tt = (0, r.useRef)(null),
et = (0, r.useCallback)((function() {

    if (tt.current  &&  $.current) {

        var t = $.current.getBoundingClientRect(),
        e = tt.current.getBoundingClientRect(),
        n = t.width,
        o = e.width;
        "up"  ! ==   y  &&  "down"  ! ==   y  ||  (n = t.height, o = e.height), X(u  &&  n  &&  o  &&  o < n ? Math.ceil(n / o) : 1), H(n), W(o)
    }
}), [u, $, y]);
(0, r.useEffect)((function() {

    Z  &&  et()
}), [et, $, Z]), (0, r.useEffect)((function() {

et()
}), [et, F]), (0, r.useEffect)((function() {

K(!0)
}), []), (0, r.useEffect)((function() {

"function"  ==  typeof B  &&  B()
}), []);
var nt = (0, r.useMemo)((function() {

    return u ? G * J / x : G < j ? j / x : G / x
}), [u, j, G, J, x]),
ot = "rgba(" + I[0] + ", " + I[1] + ", " + I[2],
rt = (0, r.useMemo)((function() {

    var t;
    return k(k({
    }, o), ((t = {
})["--pause-on-hover"] = !p  ||  f ? "paused" : "running", t["--pause-on-click"] = !p  ||  f  &&  !g  ||  g ? "paused" : "running", t["--width"] = "up"   == =  y  ||  "down"   == =  y ? "100vh" : "100%", t["--transform"] = "up"   == =  y ? "rotate(-90deg)" : "down"   == =  y ? "rotate(90deg)" : "none", t))
}), [o, p, f, g, y]),
it = (0, r.useMemo)((function() {

    var t;
    return (t = {
    })["--gradient-color"] = ot + ", 1), " + ot + ", 0)", t["--gradient-width"] = "number"  ==  typeof T ? T + "px" : T, t
}), [ot, T]),
at = (0, r.useMemo)((function() {

    var t;
    return (t = {
    })["--play"] = p ? "running" : "paused", t["--direction"] = "left"   == =  y ? "normal" : "reverse", t["--duration"] = nt + "s", t["--delay"] = P + "s", t["--iteration-count"] = S ? "" + S : "infinite", t["--min-width"] = u ? "auto" : O ? G + O + "px" : "100%", t
}), [p, y, nt, P, S, u]),
st = (0, r.useMemo)((function() {

    var t;
    return (t = {
    })["--transform"] = "up"   == =  y ? "rotate(90deg)" : "down"   == =  y ? "rotate(-90deg)" : "none", t
}), [y]),
lt = (0, r.useCallback)((function(t) {

    return _(Array(Number.isFinite(t)  &&  t  >=  0 ? t : 0)).map((function(t, e) {

        return i().createElement(r.Fragment, {

            key: e
        }, r.Children.map(F, (function(t) {

        return i().createElement("div", {

            style: st,
            className: "child"
        }, t)
})))
}))
}), [st, F]),
ct = G  >=  j,
ut = (0, r.useContext)(R),
ht = s()("homestyler-ui-components", ut.theme, "tp-Marquee-container");
return Z ? i().createElement("div", {

    ref: $,
    style: rt,
    className: ht + l
}, M  &&  i().createElement("div", {

style: it,
className: "overlay"
}), ct ? i().createElement(i().Fragment, null, i().createElement("div", {

className: "marquee",
style: at,
onAnimationIteration: z,
onAnimationEnd: A
}, i().createElement("div", {

className: "initial-child-container",
ref: tt
}, r.Children.map(F, (function(t) {

return i().createElement("div", {

    style: st,
    className: "child"
}, t)
}))), lt(J - 1)), i().createElement("div", {

className: "marquee",
style: at
}, lt(J))) : i().createElement(i().Fragment, null, r.Children.map(F, (function(t) {

return i().createElement("div", {

    style: st,
    className: "child"
}, t)
})))) : null
}))
}
