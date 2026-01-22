/**
 * Module: module_56484
 * Original ID: 56484
 */

(e, t, n) => {

    var r = n(836596),
    a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0,
t.generateTrigger = M;
var o = a(n(254694)),
i = a(n(332541)),
l = a(n(684190)),
u = a(n(999944)),
c = a(n(429592)),
s = a(n(690294)),
f = a(n(181255)),
d = r(n(304883)),
p = a(n(276033)),
v = a(n(916326)),
h = a(n(918567)),
y = a(n(705757)),
m = n(357154),
g = a(n(347123)),
b = a(n(844581)),
w = a(n(166861)),
k = n(313167),
C = a(n(374849)),
E = a(n(12103));

function x() {
}

function _() {

    return ""
}

function O(e) {

    return e ? e.ownerDocument : window.document
}
var P = ["onClick",
    "onMouseDown",
    "onTouchStart",
    "onMouseEnter",
    "onMouseLeave",
    "onFocus",
    "onBlur",
    "onContextMenu"];

function M(e) {

    var t = function(t) {

        (0, s.default)(r, t);
        var n = (0, f.default)(r);

        function r(e) {

            var t,
            a;
            return (0, l.default)(this, r),
            (t = n.call(this, e)).popupRef = d.createRef(),
            t.triggerRef = d.createRef(),
            t.portalContainer = void 0,
            t.attachId = void 0,
            t.clickOutsideHandler = void 0,
            t.touchOutsideHandler = void 0,
            t.contextMenuOutsideHandler1 = void 0,
            t.contextMenuOutsideHandler2 = void 0,
            t.mouseDownTimeout = void 0,
            t.focusTime = void 0,
            t.preClickTime = void 0,
            t.preTouchTime = void 0,
            t.delayTimer = void 0,
            t.hasPopupMouseDown = void 0,
            t.onMouseEnter = function(e) {

                var n = t.props.mouseEnterDelay;
                t.fireEvents("onMouseEnter", e),
                t.delaySetPopupVisible(!0, n, n ? null : e)
            },
        t.onMouseMove = function(e) {

            t.fireEvents("onMouseMove", e),
            t.setPoint(e)
        },
    t.onMouseLeave = function(e) {

        t.fireEvents("onMouseLeave", e),
        t.delaySetPopupVisible(!1, t.props.mouseLeaveDelay)
    },
t.onPopupMouseEnter = function() {

    t.clearDelayTimer()
},
t.onPopupMouseLeave = function(e) {

    var n;
    e.relatedTarget  &&  !e.relatedTarget.setTimeout  &&  (0, h.default)(null   == =  (n = t.popupRef.current)  ||  void 0   == =  n ? void 0 : n.getElement(), e.relatedTarget)  ||  t.delaySetPopupVisible(!1, t.props.mouseLeaveDelay)
},
t.onFocus = function(e) {

    t.fireEvents("onFocus", e),
    t.clearDelayTimer(),
    t.isFocusToShow()  &&  (t.focusTime = Date.now(), t.delaySetPopupVisible(!0, t.props.focusDelay))
},
t.onMouseDown = function(e) {

    t.fireEvents("onMouseDown", e),
    t.preClickTime = Date.now()
},
t.onTouchStart = function(e) {

    t.fireEvents("onTouchStart", e),
    t.preTouchTime = Date.now()
},
t.onBlur = function(e) {

    t.fireEvents("onBlur", e),
    t.clearDelayTimer(),
    t.isBlurToHide()  &&  t.delaySetPopupVisible(!1, t.props.blurDelay)
},
t.onContextMenu = function(e) {

    e.preventDefault(),
    t.fireEvents("onContextMenu", e),
    t.setPopupVisible(!0, e)
},
t.onContextMenuClose = function() {

    t.isContextMenuToShow()  &&  t.close()
},
t.onClick = function(e) {

    if (t.fireEvents("onClick", e), t.focusTime) {

        var n;
        if (t.preClickTime  &&  t.preTouchTime ? n = Math.min(t.preClickTime, t.preTouchTime) : t.preClickTime ? n = t.preClickTime : t.preTouchTime  &&  (n = t.preTouchTime), Math.abs(n - t.focusTime) < 20) return;
        t.focusTime = 0
    }
t.preClickTime = 0,
t.preTouchTime = 0,
t.isClickToShow()  &&  (t.isClickToHide()  ||  t.isBlurToHide())  &&  e  &&  e.preventDefault  &&  e.preventDefault();
var r = !t.state.popupVisible;
(t.isClickToHide()  &&  !r  ||  r  &&  t.isClickToShow())  &&  t.setPopupVisible(!t.state.popupVisible, e)
},
t.onPopupMouseDown = function() {

    var e;
    (t.hasPopupMouseDown = !0, clearTimeout(t.mouseDownTimeout), t.mouseDownTimeout = window.setTimeout((function() {

        t.hasPopupMouseDown = !1
    }), 0), t.context)  &&  (e = t.context).onPopupMouseDown.apply(e, arguments)
},
t.onDocumentClick = function(e) {

    if (!t.props.mask  ||  t.props.maskClosable) {

        var n = e.target,
        r = t.getRootDomNode(),
        a = t.getPopupDomNode();
        (0, h.default)(r, n)  &&  !t.isContextMenuOnly()  ||  (0, h.default)(a, n)  ||  t.hasPopupMouseDown  ||  t.close()
    }
},
t.getRootDomNode = function() {

    var e = t.props.getTriggerDOMNode;
    if (e) return e(t.triggerRef.current);
    try {

        var n = (0, y.default)(t.triggerRef.current);
        if (n) return n
    } catch (e) {
}
return p.default.findDOMNode((0, c.default)(t))
},
t.getPopupClassNameFromAlign = function(e) {

    var n = [],
    r = t.props,
    a = r.popupPlacement,
    o = r.builtinPlacements,
    i = r.prefixCls,
    l = r.alignPoint,
    u = r.getPopupClassNameFromAlign;
    return a  &&  o  &&  n.push((0, k.getAlignPopupClassName)(o, i, e, l)),
    u  &&  n.push(u(e)),
    n.join(" ")
},
t.getComponent = function() {

    var e = t.props,
    n = e.prefixCls,
    r = e.destroyPopupOnHide,
    a = e.popupClassName,
    o = e.onPopupAlign,
    l = e.popupMotion,
    u = e.popupAnimation,
    c = e.popupTransitionName,
    s = e.popupStyle,
    f = e.mask,
    p = e.maskAnimation,
    v = e.maskTransitionName,
    h = e.maskMotion,
    y = e.zIndex,
    m = e.popup,
    g = e.stretch,
    b = e.alignPoint,
    w = e.mobile,
    k = e.forceRender,
    E = t.state,
    x = E.popupVisible,
    _ = E.point,
    O = t.getPopupAlign(),
    P = {
    };
return t.isMouseEnterToShow()  &&  (P.onMouseEnter = t.onPopupMouseEnter),
t.isMouseLeaveToHide()  &&  (P.onMouseLeave = t.onPopupMouseLeave),
P.onMouseDown = t.onPopupMouseDown,
P.onTouchStart = t.onPopupMouseDown,
d.createElement(C.default, (0, i.default)({

    prefixCls: n,
    destroyPopupOnHide: r,
    visible: x,
    point: b  &&  _,
    className: a,
    align: O,
    onAlign: o,
    animation: u,
    getClassNameFromAlign: t.getPopupClassNameFromAlign
}, P, {

stretch: g,
getRootDomNode: t.getRootDomNode,
style: s,
mask: f,
zIndex: y,
transitionName: c,
maskAnimation: p,
maskTransitionName: v,
maskMotion: h,
ref: t.popupRef,
motion: l,
mobile: w,
forceRender: k
}), "function"  ==  typeof m ? m() : m)
},
t.attachParent = function(e) {

    v.default.cancel(t.attachId);
    var n,
    r = t.props,
    a = r.getPopupContainer,
    o = r.getDocument,
    i = t.getRootDomNode();
    a ? (i  ||  0   == =  a.length)  &&  (n = a(i)) : n = o(t.getRootDomNode()).body,
    n ? n.appendChild(e) : t.attachId = (0, v.default)((function() {

        t.attachParent(e)
    }))
},
t.getContainer = function() {

    if (!t.portalContainer) {

        var e = (0, t.props.getDocument)(t.getRootDomNode()).createElement("div");
        e.style.position = "absolute",
        e.style.top = "0",
        e.style.left = "0",
        e.style.width = "100%",
        t.portalContainer = e
    }
return t.attachParent(t.portalContainer),
t.portalContainer
},
t.setPoint = function(e) {

    t.props.alignPoint  &&  e  &&  t.setState({

        point: {

            pageX: e.pageX,
            pageY: e.pageY
        }
})
},
t.handlePortalUpdate = function() {

    t.state.prevPopupVisible  ! ==   t.state.popupVisible  &&  t.props.afterPopupVisibleChange(t.state.popupVisible)
},
t.triggerContextValue = {

    onPopupMouseDown: t.onPopupMouseDown
},
a = "popupVisible" in e ? !!e.popupVisible : !!e.defaultPopupVisible,
t.state = {

    prevPopupVisible: a,
    popupVisible: a
},
P.forEach((function(e) {

    t["fire".concat(e)] = function(n) {

        t.fireEvents(e, n)
    }
})),
t
}
return (0, u.default)(r, [{

        key: "componentDidMount",
        value: function() {

            this.componentDidUpdate()
        }
}, {

key: "componentDidUpdate",
value: function() {

    var e, t = this.props;
    if (this.state.popupVisible) return this.clickOutsideHandler  ||  !this.isClickToHide()  &&  !this.isContextMenuToShow()  ||  (e = t.getDocument(this.getRootDomNode()), this.clickOutsideHandler = (0, g.default)(e, "mousedown", this.onDocumentClick)), this.touchOutsideHandler  ||  (e = e  ||  t.getDocument(this.getRootDomNode()), this.touchOutsideHandler = (0, g.default)(e, "touchstart", this.onDocumentClick)), !this.contextMenuOutsideHandler1  &&  this.isContextMenuToShow()  &&  (e = e  ||  t.getDocument(this.getRootDomNode()), this.contextMenuOutsideHandler1 = (0, g.default)(e, "scroll", this.onContextMenuClose)), void(!this.contextMenuOutsideHandler2  &&  this.isContextMenuToShow()  &&  (this.contextMenuOutsideHandler2 = (0, g.default)(window, "blur", this.onContextMenuClose)));
    this.clearOutsideHandler()
}
}, {

key: "componentWillUnmount",
value: function() {

    this.clearDelayTimer(), this.clearOutsideHandler(), clearTimeout(this.mouseDownTimeout), v.default.cancel(this.attachId)
}
}, {

key: "getPopupDomNode",
value: function() {

    var e;
    return (null   == =  (e = this.popupRef.current)  ||  void 0   == =  e ? void 0 : e.getElement())  ||  null
}
}, {

key: "getPopupAlign",
value: function() {

    var e = this.props,
    t = e.popupPlacement,
    n = e.popupAlign,
    r = e.builtinPlacements;
    return t  &&  r ? (0, k.getAlignFromPlacement)(r, t, n) : n
}
}, {

key: "setPopupVisible",
value: function(e, t) {

    var n = this.props.alignPoint,
    r = this.state.popupVisible;
    this.clearDelayTimer(), r  ! ==   e  &&  ("popupVisible" in this.props  ||  this.setState({

        popupVisible: e,
        prevPopupVisible: r
    }), this.props.onPopupVisibleChange(e)), n  &&  t  &&  e  &&  this.setPoint(t)
}
}, {

key: "delaySetPopupVisible",
value: function(e, t, n) {

    var r = this,
    a = 1e3 * t;
    if (this.clearDelayTimer(), a) {

        var o = n ? {

            pageX: n.pageX,
            pageY: n.pageY
        } : null;
    this.delayTimer = window.setTimeout((function() {

        r.setPopupVisible(e, o), r.clearDelayTimer()
    }), a)
} else this.setPopupVisible(e, n)
}
}, {

key: "clearDelayTimer",
value: function() {

    this.delayTimer  &&  (clearTimeout(this.delayTimer), this.delayTimer = null)
}
}, {

key: "clearOutsideHandler",
value: function() {

    this.clickOutsideHandler  &&  (this.clickOutsideHandler.remove(), this.clickOutsideHandler = null), this.contextMenuOutsideHandler1  &&  (this.contextMenuOutsideHandler1.remove(), this.contextMenuOutsideHandler1 = null), this.contextMenuOutsideHandler2  &&  (this.contextMenuOutsideHandler2.remove(), this.contextMenuOutsideHandler2 = null), this.touchOutsideHandler  &&  (this.touchOutsideHandler.remove(), this.touchOutsideHandler = null)
}
}, {

key: "createTwoChains",
value: function(e) {

    var t = this.props.children.props,
    n = this.props;
    return t[e]  &&  n[e] ? this["fire".concat(e)] : t[e]  ||  n[e]
}
}, {

key: "isClickToShow",
value: function() {

    var e = this.props,
    t = e.action,
    n = e.showAction;
    return -1  ! ==   t.indexOf("click")  ||  -1  ! ==   n.indexOf("click")
}
}, {

key: "isContextMenuOnly",
value: function() {

    var e = this.props.action;
    return "contextMenu"   == =  e  ||  1   == =  e.length  &&  "contextMenu"   == =  e[0]
}
}, {

key: "isContextMenuToShow",
value: function() {

    var e = this.props,
    t = e.action,
    n = e.showAction;
    return -1  ! ==   t.indexOf("contextMenu")  ||  -1  ! ==   n.indexOf("contextMenu")
}
}, {

key: "isClickToHide",
value: function() {

    var e = this.props,
    t = e.action,
    n = e.hideAction;
    return -1  ! ==   t.indexOf("click")  ||  -1  ! ==   n.indexOf("click")
}
}, {

key: "isMouseEnterToShow",
value: function() {

    var e = this.props,
    t = e.action,
    n = e.showAction;
    return -1  ! ==   t.indexOf("hover")  ||  -1  ! ==   n.indexOf("mouseEnter")
}
}, {

key: "isMouseLeaveToHide",
value: function() {

    var e = this.props,
    t = e.action,
    n = e.hideAction;
    return -1  ! ==   t.indexOf("hover")  ||  -1  ! ==   n.indexOf("mouseLeave")
}
}, {

key: "isFocusToShow",
value: function() {

    var e = this.props,
    t = e.action,
    n = e.showAction;
    return -1  ! ==   t.indexOf("focus")  ||  -1  ! ==   n.indexOf("focus")
}
}, {

key: "isBlurToHide",
value: function() {

    var e = this.props,
    t = e.action,
    n = e.hideAction;
    return -1  ! ==   t.indexOf("focus")  ||  -1  ! ==   n.indexOf("blur")
}
}, {

key: "forcePopupAlign",
value: function() {

    var e;
    this.state.popupVisible  &&  (null   == =  (e = this.popupRef.current)  ||  void 0   == =  e  ||  e.forceAlign())
}
}, {

key: "fireEvents",
value: function(e, t) {

    var n = this.props.children.props[e];
    n  &&  n(t);
    var r = this.props[e];
    r  &&  r(t)
}
}, {

key: "close",
value: function() {

    this.setPopupVisible(!1)
}
}, {

key: "render",
value: function() {

    var t = this.state.popupVisible,
    n = this.props,
    r = n.children,
    a = n.forceRender,
    i = n.alignPoint,
    l = n.className,
    u = n.autoDestroy,
    c = d.Children.only(r),
    s = {

        key: "trigger"
    };
this.isContextMenuToShow() ? s.onContextMenu = this.onContextMenu : s.onContextMenu = this.createTwoChains("onContextMenu"), this.isClickToHide()  ||  this.isClickToShow() ? (s.onClick = this.onClick, s.onMouseDown = this.onMouseDown, s.onTouchStart = this.onTouchStart) : (s.onClick = this.createTwoChains("onClick"), s.onMouseDown = this.createTwoChains("onMouseDown"), s.onTouchStart = this.createTwoChains("onTouchStart")), this.isMouseEnterToShow() ? (s.onMouseEnter = this.onMouseEnter, i  &&  (s.onMouseMove = this.onMouseMove)) : s.onMouseEnter = this.createTwoChains("onMouseEnter"), this.isMouseLeaveToHide() ? s.onMouseLeave = this.onMouseLeave : s.onMouseLeave = this.createTwoChains("onMouseLeave"), this.isFocusToShow()  ||  this.isBlurToHide() ? (s.onFocus = this.onFocus, s.onBlur = this.onBlur) : (s.onFocus = this.createTwoChains("onFocus"), s.onBlur = this.createTwoChains("onBlur"));
var f = (0, w.default)(c  &&  c.props  &&  c.props.className, l);
f  &&  (s.className = f);
var p = (0, o.default)({
}, s);
(0, m.supportRef)(c)  &&  (p.ref = (0, m.composeRef)(this.triggerRef, c.ref));
var v, h = d.cloneElement(c, p);
return (t  ||  this.popupRef.current  ||  a)  &&  (v = d.createElement(e, {

    key: "portal",
    getContainer: this.getContainer,
    didUpdate: this.handlePortalUpdate
}, this.getComponent())), !t  &&  u  &&  (v = null), d.createElement(E.default.Provider, {

value: this.triggerContextValue
}, h, v)
}
}], [{

key: "getDerivedStateFromProps",
value: function(e, t) {

    var n = e.popupVisible,
    r = {
    };
return void 0  ! ==   n  &&  t.popupVisible  ! ==   n  &&  (r.popupVisible = n, r.prevPopupVisible = t.popupVisible), r
}
}]),
r
}(d.Component);
return t.contextType = E.default,
t.defaultProps = {

    prefixCls: "rc-trigger-popup",
    getPopupClassNameFromAlign: _,
    getDocument: O,
    onPopupVisibleChange: x,
    afterPopupVisibleChange: x,
    onPopupAlign: x,
    popupClassName: "",
    mouseEnterDelay: 0,
    mouseLeaveDelay: .1,
    focusDelay: 0,
    blurDelay: .15,
    popupStyle: {
    },
destroyPopupOnHide: !1,
popupAlign: {
},
defaultPopupVisible: !1,
mask: !1,
maskClosable: !0,
action: [],
showAction: [],
hideAction: [],
autoDestroy: !1
},
t
}
var S = M(b.default);
t.default = S
}
