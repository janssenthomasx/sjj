/**
 * Module: module_745716
 * Original ID: 745716
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = o(n(526209)),
u = n(678797),
d = n(500992);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
var m = React.Component,
h = t.default = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t),
        (n = p(this, t, [e])).renderLabel = function(e) {

            var t = n.props,
            o = t.tooltip,
            a = t.label,
            i = t.count,
            r = t.infoIcon,
            l = t.getBenefitAmount,
            s = null  ==  l ? void 0 : l(),
            c = React.createElement("span", {

                className: "textonly"
            }, a, s > 0 ? React.createElement("span", {

            className: "freeTrialItem",
            onClick: n._showMarketModal
        }, s, " ", ResourceManager.getString("plugin_structure_free_trial")) : 0   == =  s ? React.createElement("span", {

        className: "vipIcon",
        onClick: n._showMarketModal
    }, React.createElement("img", {

    src: "https://img.alicdn.com/imgextra/i1/O1CN01WLxnTI1iQSY9ncMiX_!!6000000004407-2-tps-44-36.png"
})) : null, (null  ==  r ? void 0 : r.icon)  &&  e, i  &&  React.createElement("div", {

className: "count-badge"
}));
return o  &&  (c = React.createElement(d.Tooltip, {

    stopPropagation: !n._isEnabled(),
    preventDefault: !n._isEnabled(),
    color: "dark",
    trigger: "move",
    title: o
}, c)),
c
};
var o = !0   == =  HSApp.Config.IS_TOOLBAR_SHOW_TOOLTIP ? "inline" : "none";
return n.state = {

    hover: !1,
    infoIconhover: !1,
    showDisplay: o,
    enable: e.enable,
    isPressed: e.isPressed
},
n._showGuideTip = !window.localStorage.getItem("toolBarRenderUserTip"),
n._onMouseEnter = n._onMouseEnter.bind(n),
n._onMouseLeave = n._onMouseLeave.bind(n),
n._infoIconOnMouseEnter = n._infoIconOnMouseEnter.bind(n),
n._infoIconOnMouseLeave = n._infoIconOnMouseLeave.bind(n),
n._onClick = n._onClick.bind(n),
n._signalHook = new HSCore.Util.SignalHook(n),
n._showMarketModal = n._showMarketModal.bind(n),
e.signalChanged  &&  n._signalHook.listen(e.signalChanged, (function(e) {

    n.props.enable = e.data.enable, n.props.isPressed = e.data.isPressed, n.setState({

        enable: e.data.enable,
        isPressed: e.data.isPressed
    })
})),
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.props.badge  &&  ResourceManager.injectSVGImage(this._refBadgeImage)
        }
}, {

key: "UNSAFE_componentWillReceiveProps",
value: function(e) {

    this.state.hover  &&  this._isPropChanged(e, "enable")  &&  this.setState({

        hover: !1
    })
}
}, {

key: "componentDidUpdate",
value: function(e) {

    this._isPropChanged(e, "badge")  &&  ResourceManager.injectSVGImage(this._refBadgeImage), this._isPropChanged(e, "tooltip")
}
}, {

key: "componentWillUnmount",
value: function() {

    this._signalHook.unlistenAll()
}
}, {

key: "_isPropChanged",
value: function(e, t) {

    return e[t]  ! ==   this.props[t]
}
}, {

key: "_isEnabled",
value: function() {

    return this.props.enable
}
}, {

key: "_onMouseEnter",
value: function(e) {

    this._isEnabled()  &&  (this.props.onButtonMouseEnter(e), this.setState({

        hover: !0
    }))
}
}, {

key: "_onMouseLeave",
value: function(e) {

    this.props.onButtonMouseLeave(e), this.state.hover  &&  this.setState({

        hover: !1
    })
}
}, {

key: "_infoIconOnMouseEnter",
value: function() {

    this.setState({

        infoIconhover: !0
    })
}
}, {

key: "_infoIconOnMouseLeave",
value: function() {

    this.setState({

        infoIconhover: !1
    })
}
}, {

key: "_onClick",
value: function(e) {

    this._isEnabled()  &&  (e.stopPropagation(), this.props.signalToolbarHover  &&  this.props.signalToolbarHover.dispatch({

        isHover: !1
    }), this.props.onclick())
}
}, {

key: "_closeGuideTip",
value: function() {

    this._guideTipRef  &&  this._guideTipRef.close(), window.localStorage.setItem("toolBarRenderUserTip", "true"), this._showGuideTip = !1
}
}, {

key: "_showMarketModal",
value: function(e) {

    var t = this.props.showMarketModal;
    t  &&  (t(), e.stopPropagation())
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.isTopLevel,
    o = t.visible,
    a = t.enable,
    i = t.isShowIcon,
    r = t.label,
    l = t.lineType,
    s = (t.hiddenIcon, t.icon),
    c = (t.iconhover, t.isCatagory, t.width),
    p = t.isPressed,
    g = t.badge,
    m = (t.count, t.path),
    h = t.hotkey,
    f = t.popover,
    v = t.tooltip,
    y = t.hasDot,
    b = t.guidetip,
    _ = t.styleName,
    S = t.showNew,
    w = t.showNewCallBack,
    C = t.infoIcon,
    k = this.state,
    x = k.hover,
    P = (k.infoIconhover, ["toolitem "]);
    _  &&  P.push(_), o  ||  P.push("hidden"), a  ||  P.push("disabled"), x  &&  P.push("hover");
    var E = React.createElement(u.IconfontView, {

        showType: s,
        customStyle: {

            fontSize: "20px"
        },
    customClass: "tool-icon-img-wrapper"
});
p  &&  (P.push("pressed"), E = React.createElement(u.IconfontView, {

    showType: s,
    customStyle: {

        fontSize: "20px",
        color: "#396efe"
    },
customClass: "tool-icon-img-wrapper"
})), l  &&  (P.push("toolitem-lineone"), P.push("buttonitem")), i  &&  P.push("icon-image-btn");
var T = {
};
c  &&  (T.width = "".concat(c, "px"));
var M = React.createElement("div", {

    className: "tool-tip-area"
}, React.createElement("div", {

className: "tool-tip-title-wrapper"
}, React.createElement("span", {

className: "tool-tip-title"
}, ResourceManager.getString("toolBar_render_tip"))), React.createElement(u.IconfontView, {

showType: "hs_xian_guanbi",
iconOnclick: function() {

    return e._closeGuideTip()
},
customStyle: {

    fontSize: "14px",
    color: "rgba(255, 255, 255, 0.3)"
}
})),
A = React.createElement("div", {

    className: "toolicon",
    ref: function(t) {

        e._refIconContainer = t
    },
style: T
}, E, y  &&  React.createElement("div", {

className: "notificationdot"
}));
if (f  &&  f instanceof Object) A = React.createElement(HSApp.UI.Popover.Heavy, {

    placement: f.placement,
    trigger: f.trigger,
    delay: f.delay,
    delayOpen: f.delayOpen,
    delayClose: f.delayClose,
    imageUrl: f.imageUrl,
    videoUrl: f.videoUrl,
    text: f.text,
    showBtn: f.showBtn,
    onBtnClick: f.onBtnClick,
    btnText: f.btnText,
    linkText: f.linkText,
    linkUrl: f.linkUrl
}, React.createElement("div", null, React.createElement("div", {

className: "toolicon",
style: T
}, E, y  &&  React.createElement("div", {

className: "notificationdot"
})), React.createElement("div", {

style: {

    position: "relative",
    top: 10
}
})));
else if (v  &&  "string"  ==  typeof v) A = React.createElement(HSApp.UI.Popover.Tooltip, {

    placement: "bottom",
    trigger: "hover",
    title: v,
    className: "toolbar-tooltip-title"
}, React.createElement("div", null, React.createElement("div", {

className: "toolicon",
style: T
}, E, y  &&  React.createElement("div", {

className: "notificationdot"
})), React.createElement("div", {

style: {

    position: "relative",
    top: 10
}
})));
else if (v  &&  v instanceof Object) A = React.createElement(HSApp.UI.Popover.Tooltip, {

    placement: v.placement,
    trigger: v.trigger,
    title: v.title,
    delay: v.delay,
    delayOpen: v.delayOpen,
    delayClose: v.delayClose
}, React.createElement("div", null, React.createElement("div", {

className: "toolicon",
style: T
}, E, y  &&  React.createElement("div", {

className: "notificationdot"
})), React.createElement("div", {

style: {

    position: "relative",
    top: 10
}
})));
else if (b  &&  "string"  ==  typeof v) A = React.createElement(d.Tooltip, {

    overlayClassName: "tool-bar-guide-tooltip",
    placement: "bottom",
    trigger: this._showGuideTip ? "new" : null,
    title: M,
    ref: function(t) {

        e._guideTipRef = t
    },
getPopupContainer: function(e) {

    return e  &&  e.parentElement  &&  e.parentElement.parentElement
}
}, React.createElement("div", null, React.createElement("div", {

className: "toolicon",
style: T
}, E, y  &&  React.createElement("div", {

className: "notificationdot"
})), React.createElement("div", {

style: {

    position: "relative",
    top: 10
}
})));
else if (C  &&  C.icon  &&  C.tooltip instanceof Object) {

    var R = C.tooltip;
    A = React.createElement(HSApp.UI.Popover.Tooltip, {

        placement: (null  ==  R ? void 0 : R.placement)  ||  "top",
        trigger: (null  ==  R ? void 0 : R.trigger)  ||  "hover",
        className: (null  ==  R ? void 0 : R.className)  ||  "info-tooltip-popover",
        offset: (null  ==  R ? void 0 : R.offset)  ||  {

            x: 0,
            y: 0
        },
    isParentLocation: (null  ==  R ? void 0 : R.isParentLocation)  ||  !1,
    title: React.createElement("div", {

        className: "image",
        style: {

            width: 234
        }
}, React.createElement("img", {

style: {

    width: 234,
    height: 148,
    borderRadius: "4px"
},
src: null  ==  R ? void 0 : R.imgUrl
}), React.createElement("div", {

className: "tool-info-icon-text"
}, ResourceManager.getString(null  ==  R ? void 0 : R.textKey))),
delay: R.delay,
delayOpen: R.delayOpen,
delayClose: R.delayClose
}, React.createElement("div", null, React.createElement(u.IconfontView, {

showType: this.state.infoIconhover ? null  ==  C ? void 0 : C.hoverIcon : null  ==  C ? void 0 : C.icon,
customStyle: {

    fontSize: (null  ==  C ? void 0 : C.fontSize)  ||  "16px"
},
customClass: "tool-info-icon",
onMouseEnter: this._infoIconOnMouseEnter,
onMouseLeave: this._infoIconOnMouseLeave
})))
}
return React.createElement("li", {

    className: P.join(" "),
    onMouseEnter: this._onMouseEnter,
    onMouseLeave: this._onMouseLeave,
    onClick: this._onClick,
    "data-toolbar-path": m
}, n  &&  A, n  &&  React.createElement("div", {

className: p ? "topLevelLabel topLevelLabelActive " : "topLevelLabel ",
style: {

    display: this.state.showDisplay
}
}, React.createElement(d.SmartText, {

className: "topLevelLabel-smart-text"
}, r)), !n  &&  React.createElement("div", {

className: "tooltext"
}, i  &&  s  &&  React.createElement(u.IconfontView, {

showType: s,
customStyle: {

    fontSize: "20px"
},
customClass: "tool-icon-img-wrapper"
}), this.renderLabel(A), React.createElement("span", {

className: "hotkey"
}, HSApp.Util.Hotkey.getHotkeyDisplayString(h))), g  &&  React.createElement("div", {

title: g.tooltip  ||  "",
className: "texticon",
onClick: function() {

    g.onclick  &&  g.onclick()
}
}, React.createElement("img", {

alt: g.tooltip  ||  "",
"data-src": g.icon,
ref: function(t) {

    e._refBadgeImage = t
}
})), (S  ||  (null  ==  w ? void 0 : w()))  &&  React.createElement("div", {

className: "new-badge"
}, "NEW"))
}
}])
}(m);
h.propTypes = {

    isTopLevel: c.default.bool,
    visible: c.default.bool.isRequired,
    enable: c.default.bool.isRequired,
    label: c.default.string.isRequired,
    icon: c.default.string.isRequired,
    tooltip: c.default.string.isRequired,
    onclick: c.default.func.isRequired,
    width: c.default.number,
    isPressed: c.default.bool,
    badge: c.default.object,
    path: c.default.string.isRequired,
    hotkey: c.default.oneOfType([c.default.string, c.default.object]),
    signalChanged: c.default.object,
    onButtonMouseEnter: c.default.func,
    onButtonMouseLeave: c.default.func
},
h.defaultProps = {

    isTopLevel: !1,
    isPressed: !1,
    badge: void 0,
    hotkey: void 0,
    onButtonMouseEnter: function() {

        return null
    },
onButtonMouseLeave: function() {

    return null
}
}
}
