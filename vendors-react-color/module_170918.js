/**
 * Module: module_170918
 * Original ID: 170918
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(446170)),
l = r(n(103002)),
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
v = r(n(166861)),
h = r(n(460849)),
y = r(n(730722)),
m = r(n(606595)),
g = n(468262);
var b = {
},
w = function(e) {

    (0, f.default)(n, e);
    var t = (0, d.default)(n);

    function n(e) {

        var r;
        return (0, u.default)(this, n),
        (r = t.call(this, e)).domFocus = function() {

            r.dom  &&  r.dom.focus()
        },
    r.removeStartHandler = function(e) {

        e.touches.length > 1  ||  (r.startPos = {

            x: e.touches[0].clientX,
            y: e.touches[0].clientY
        })
},
r.removeMoveHandler = function(e) {

    if (!(e.changedTouches.length > 1)) {

        var t = e.currentTarget,
        n = e.changedTouches[0].clientX - r.startPos.x,
        a = e.changedTouches[0].clientY - r.startPos.y;
        (t   == =  r.maskDom  ||  t   == =  r.handlerDom  ||  t   == =  r.contentDom  &&  (0, g.getTouchParentScroll)(t, e.target, n, a))  &&  e.cancelable  &&  e.preventDefault()
    }
},
r.transitionEnd = function(e) {

    var t = e.target;
    (0, g.removeEventListener)(t, g.transitionEnd, r.transitionEnd),
    t.style.transition = ""
},
r.onKeyDown = function(e) {

    if (e.keyCode   == =  y.default.ESC) {

        var t = r.props.onClose;
        e.stopPropagation(),
        t  &&  t(e)
    }
},
r.onWrapperTransitionEnd = function(e) {

    var t = r.props,
    n = t.open,
    a = t.afterVisibleChange;
    e.target   == =  r.contentWrapper  &&  e.propertyName.match(/transform$/)  &&  (r.dom.style.transition = "", !n  &&  r.getCurrentDrawerSome()  &&  (document.body.style.overflowX = "", r.maskDom  &&  (r.maskDom.style.left = "", r.maskDom.style.width = "")), a  &&  a(!!n))
},
r.openLevelTransition = function() {

    var e = r.props,
    t = e.open,
    n = e.width,
    a = e.height,
    o = r.getHorizontalBoolAndPlacementName(),
    i = o.isHorizontal,
    l = o.placementName,
    u = r.contentDom ? r.contentDom.getBoundingClientRect()[i ? "width" : "height"] : 0,
    c = (i ? n : a)  ||  u;
    r.setLevelAndScrolling(t, l, c)
},
r.setLevelTransform = function(e, t, n, a) {

    var o = r.props,
    i = o.placement,
    l = o.levelMove,
    u = o.duration,
    c = o.ease,
    s = o.showMask;
    r.levelDom.forEach((function(o) {

        o.style.transition = "transform ".concat(u, " ").concat(c), (0, g.addEventListener)(o, g.transitionEnd, r.transitionEnd);
        var f = e ? n : 0;
        if (l) {

            var d = (0, g.transformArguments)(l, {

                target: o,
                open: e
            });
        f = e ? d[0] : d[1]  ||  0
    }
var p = "number"  ==  typeof f ? "".concat(f, "px") : f,
v = "left"   == =  i  ||  "top"   == =  i ? p : "-".concat(p);
v = s  &&  "right"   == =  i  &&  a ? "calc(".concat(v, " + ").concat(a, "px)") : v, o.style.transform = f ? "".concat(t, "(").concat(v, ")") : ""
}))
},
r.setLevelAndScrolling = function(e, t, n) {

    var a = r.props.onChange;
    if (!g.windowIsUndefined) {

        var o = document.body.scrollHeight > (window.innerHeight  ||  document.documentElement.clientHeight)  &&  window.innerWidth > document.body.offsetWidth ? (0, h.default)(!0) : 0;
        r.setLevelTransform(e, t, n, o),
        r.toggleScrollingToDrawerAndBody(o)
    }
a  &&  a(e)
},
r.toggleScrollingToDrawerAndBody = function(e) {

    var t = r.props,
    n = t.getContainer,
    a = t.showMask,
    o = t.open,
    i = n  &&  n();
    if (i  &&  i.parentNode   == =  document.body  &&  a) {

        var l = ["touchstart"],
        u = [document.body,
            r.maskDom,
            r.handlerDom,
            r.contentDom];
        o  &&  "hidden"  ! ==   document.body.style.overflow ? (e  &&  r.addScrollingEffect(e), document.body.style.touchAction = "none", u.forEach((function(e, t) {

            e  &&  (0, g.addEventListener)(e, l[t]  ||  "touchmove", t ? r.removeMoveHandler : r.removeStartHandler, r.passive)
        }))) : r.getCurrentDrawerSome()  &&  (document.body.style.touchAction = "", e  &&  r.remScrollingEffect(e), u.forEach((function(e, t) {

        e  &&  (0, g.removeEventListener)(e, l[t]  ||  "touchmove", t ? r.removeMoveHandler : r.removeStartHandler, r.passive)
    })))
}
},
r.addScrollingEffect = function(e) {

    var t = r.props,
    n = t.placement,
    a = t.duration,
    o = t.ease,
    i = "width ".concat(a, " ").concat(o),
    l = "transform ".concat(a, " ").concat(o);
    switch (r.dom.style.transition = "none", n) {

        case "right":
        r.dom.style.transform = "translateX(-".concat(e, "px)");
        break;
        case "top":
        case "bottom":
        r.dom.style.width = "calc(100% - ".concat(e, "px)"),
        r.dom.style.transform = "translateZ(0)"
    }
clearTimeout(r.timeout),
r.timeout = setTimeout((function() {

    r.dom  &&  (r.dom.style.transition = "".concat(l, ", ").concat(i), r.dom.style.width = "", r.dom.style.transform = "")
}))
},
r.remScrollingEffect = function(e) {

    var t,
    n = r.props,
    a = n.placement,
    o = n.duration,
    i = n.ease;
    g.transitionStr  &&  (document.body.style.overflowX = "hidden"),
    r.dom.style.transition = "none";
    var l = "width ".concat(o, " ").concat(i),
    u = "transform ".concat(o, " ").concat(i);
    switch (a) {

        case "left":
        r.dom.style.width = "100%",
        l = "width 0s ".concat(i, " ").concat(o);
        break;
        case "right":
        r.dom.style.transform = "translateX(".concat(e, "px)"),
        r.dom.style.width = "100%",
        l = "width 0s ".concat(i, " ").concat(o),
        r.maskDom  &&  (r.maskDom.style.left = "-".concat(e, "px"), r.maskDom.style.width = "calc(100% + ".concat(e, "px)"));
        break;
        case "top":
        case "bottom":
        r.dom.style.width = "calc(100% + ".concat(e, "px)"),
        r.dom.style.height = "100%",
        r.dom.style.transform = "translateZ(0)",
        t = "height 0s ".concat(i, " ").concat(o)
    }
clearTimeout(r.timeout),
r.timeout = setTimeout((function() {

    r.dom  &&  (r.dom.style.transition = "".concat(u, ", ").concat(t ? "".concat(t, ", ") : "").concat(l), r.dom.style.transform = "", r.dom.style.width = "", r.dom.style.height = "")
}))
},
r.getCurrentDrawerSome = function() {

    return !Object.keys(b).some((function(e) {

        return b[e]
    }))
},
r.getLevelDom = function(e) {

    var t = e.level,
    n = e.getContainer;
    if (!g.windowIsUndefined) {

        var a = n  &&  n(),
        o = a ? a.parentNode : null;
        if (r.levelDom = [], "all"   == =  t)(o ? Array.prototype.slice.call(o.children) : []).forEach((function(e) {

            "SCRIPT"  ! ==   e.nodeName  &&  "STYLE"  ! ==   e.nodeName  &&  "LINK"  ! ==   e.nodeName  &&  e  ! ==   a  &&  r.levelDom.push(e)
        }));
    else t  &&  (0, g.dataToArray)(t).forEach((function(e) {

        document.querySelectorAll(e).forEach((function(e) {

            r.levelDom.push(e)
        }))
}))
}
},
r.getHorizontalBoolAndPlacementName = function() {

    var e = r.props.placement,
    t = "left"   == =  e  ||  "right"   == =  e;
    return {

        isHorizontal: t,
        placementName: "translate".concat(t ? "X" : "Y")
    }
},
r.state = {

    _self: (0, s.default)(r)
},
r
}
return (0, c.default)(n, [{

        key: "componentDidMount",
        value: function() {

            var e = this;
            if (!g.windowIsUndefined) {

                var t = !1;
                try {

                    window.addEventListener("test", null, Object.defineProperty({
                    }, "passive", {

                    get: function() {

                        return t = !0, null
                    }
            }))
    } catch (e) {
}
this.passive = !!t  &&  {

    passive: !1
}
}
var n, r = this.props,
a = r.open,
o = r.getContainer,
i = o  &&  o();
(this.drawerId = "drawer_id_".concat(Number((Date.now() + Math.random()).toString().replace(".", Math.round(9 * Math.random()).toString())).toString(16)), this.getLevelDom(this.props), a)  &&  (i  &&  i.parentNode   == =  document.body  &&  (b[this.drawerId] = a), this.openLevelTransition(), this.forceUpdate((function() {

    e.domFocus()
})), null   == =  (n = this.props.scrollLocker)  ||  void 0   == =  n  ||  n.lock())
}
}, {

key: "componentDidUpdate",
value: function(e) {

    var t = this.props,
    n = t.open,
    r = t.getContainer,
    a = t.scrollLocker,
    o = r  &&  r();
    n  ! ==   e.open  &&  (o  &&  o.parentNode   == =  document.body  &&  (b[this.drawerId] = !!n), this.openLevelTransition(), n ? (this.domFocus(), null  ==  a  ||  a.lock()) : null  ==  a  ||  a.unLock())
}
}, {

key: "componentWillUnmount",
value: function() {

    var e = this.props,
    t = e.open,
    n = e.scrollLocker;
    delete b[this.drawerId], t  &&  (this.setLevelTransform(!1), document.body.style.touchAction = ""), null  ==  n  ||  n.unLock()
}
}, {

key: "render",
value: function() {

    var e, t = this,
    n = this.props,
    r = n.className,
    a = n.children,
    u = n.style,
    c = n.width,
    s = n.height,
    f = (n.defaultOpen, n.open),
    d = n.prefixCls,
    h = n.placement,
    y = (n.level, n.levelMove, n.ease, n.duration, n.getContainer, n.handler),
    b = (n.onChange, n.afterVisibleChange, n.showMask),
    w = n.maskClosable,
    k = n.maskStyle,
    C = n.onClose,
    E = n.onHandleClick,
    x = n.keyboard,
    _ = (n.getOpenCount, n.scrollLocker, (0, l.default)(n, ["className", "children", "style", "width", "height", "defaultOpen", "open", "prefixCls", "placement", "level", "levelMove", "ease", "duration", "getContainer", "handler", "onChange", "afterVisibleChange", "showMask", "maskClosable", "maskStyle", "onClose", "onHandleClick", "keyboard", "getOpenCount", "scrollLocker"])),
    O = !!this.dom  &&  f,
    P = (0, v.default)(d, (e = {
    }, (0, i.default)(e, "".concat(d, "-").concat(h), !0), (0, i.default)(e, "".concat(d, "-open"), O), (0, i.default)(e, r  ||  "", !!r), (0, i.default)(e, "no-mask", !b), e)),
M = this.getHorizontalBoolAndPlacementName().placementName,
S = "left"   == =  h  ||  "top"   == =  h ? "-100%" : "100%",
N = O ? "" : "".concat(M, "(").concat(S, ")"),
D = y  &&  p.cloneElement(y, {

    onClick: function(e) {

        y.props.onClick  &&  y.props.onClick(), E  &&  E(e)
    },
ref: function(e) {

    t.handlerDom = e
}
});
return p.createElement("div", (0, o.default)({
}, (0, m.default)(_, ["switchScrollingEffect"]), {

tabIndex: -1,
className: P,
style: u,
ref: function(e) {

    t.dom = e
},
onKeyDown: O  &&  x ? this.onKeyDown : void 0,
onTransitionEnd: this.onWrapperTransitionEnd
}), b  &&  p.createElement("div", {

className: "".concat(d, "-mask"),
onClick: w ? C : void 0,
style: k,
ref: function(e) {

    t.maskDom = e
}
}), p.createElement("div", {

className: "".concat(d, "-content-wrapper"),
style: {

    transform: N,
    msTransform: N,
    width: (0, g.isNumeric)(c) ? "".concat(c, "px") : c,
    height: (0, g.isNumeric)(s) ? "".concat(s, "px") : s
},
ref: function(e) {

    t.contentWrapper = e
}
}, p.createElement("div", {

className: "".concat(d, "-content"),
ref: function(e) {

    t.contentDom = e
},
onTouchStart: O  &&  b ? this.removeStartHandler : void 0,
onTouchMove: O  &&  b ? this.removeMoveHandler : void 0
}, a), D))
}
}], [{

key: "getDerivedStateFromProps",
value: function(e, t) {

    var n = t.prevProps,
    r = t._self,
    a = {

        prevProps: e
    };
if (void 0  ! ==   n) {

    var o = e.placement,
    i = e.level;
    o  ! ==   n.placement  &&  (r.contentDom = null), i  ! ==   n.level  &&  r.getLevelDom(e)
}
return a
}
}]),
n
}(p.Component);
t.default = w
}
