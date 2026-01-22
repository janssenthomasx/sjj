/**
 * Module: module_144491
 * Original ID: 144491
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
c = o(n(526209));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
var p = React.Component;
(t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t), (n = u(this, t, [e])).state = {

            hover: !1,
            enable: e.enable,
            isPressed: e.isPressed
        }, n.triggerInst = null, n._onMouseEnter = n._onMouseEnter.bind(n), n._onMouseLeave = n._onMouseLeave.bind(n), n._onPopverOpen = n._onPopverOpen.bind(n), n._onPopoverClose = n._onPopoverClose.bind(n), n._onClick = n._onClick.bind(n), n._signalHook = new HSCore.Util.SignalHook(n), e.signalChanged  &&  n._signalHook.listen(e.signalChanged, (function(e) {

        n.props.enable = e.data.enable, n.props.isPressed = e.data.isPressed, n.setState({

            enable: e.data.enable,
            isPressed: e.data.isPressed
        })
})), n
}
return (0, s.default)(t, e), (0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e = this.props,
            t = e.icon,
            n = e.iconhover,
            o = e.badge;
            t  &&  ResourceManager.injectSVGImage(this._refIconImage), n  &&  ResourceManager.injectSVGImage(this._refIconHoverImage), o  &&  ResourceManager.injectSVGImage(this._refBadgeImage)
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

    this._isPropChanged(e, "badge")  &&  ResourceManager.injectSVGImage(this._refBadgeImage)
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
value: function() {

    this._isEnabled()  &&  (this.setState({

        hover: !0
    }), this.triggerInst  ||  this.props.onMouseEnter())
}
}, {

key: "_onMouseLeave",
value: function() {

    this._isEnabled()  &&  (this.setState({

        hover: !1
    }), this.triggerInst  ||  this.props.onMouseLeave())
}
}, {

key: "_onPopverOpen",
value: function() {

    this.props.onMouseEnter()
}
}, {

key: "_onPopoverClose",
value: function() {

    this.props.onMouseLeave()
}
}, {

key: "_onClick",
value: function(e) {

    this._isEnabled() ? this.props.onclick() : e.stopPropagation()
}
}, {

key: "_getHotkeyDisplay",
value: function(e) {

    var t = HSApp.Util.Hotkey.getHotkeyDisplayString(e),
    n = "";
    return t.length  &&  (n = "(".concat(t, ")")), n
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.visible,
    o = t.enable,
    a = t.path,
    i = t.label,
    r = t.icon,
    l = t.iconhover,
    s = t.tooltip,
    c = t.isPressed,
    u = t.badge,
    d = t.hotkey,
    p = t.popover,
    g = this.state.hover,
    m = ["toolitem"];
    n  ||  m.push("hidden"), o  ||  m.push("disabled"), (g  ||  c)  &&  m.push("hover");
    var h = "hover-image",
    f = React.createElement("div", {

        className: "toolbar_popover"
    }, React.createElement("div", {

    className: "toolicon",
    "data-content": s,
    "data-toggle": "popover"
}, React.createElement("div", {

className: "tool-icon-img-wrapper " + (g  ||  c ? h : "")
}, React.createElement("img", {

className: "tool-icon-img",
src: r
})), React.createElement("div", {

className: "tool-icon-img-wrapper " + (g  ||  c ? "" : h)
}, React.createElement("img", {

className: "tool-icon-img",
src: l  ||  r
}))), React.createElement("div", {

className: "tooltext"
}, React.createElement("span", {

className: "toolname"
}, i), React.createElement("span", {

className: "hotkey"
}, this._getHotkeyDisplay(d)))),
v = f,
y = null,
b = this.props.index % 2  ==  0 ? "leftT" : "rightT";
return p  &&  p instanceof Object ? y = React.createElement(HSApp.UI.Popover.Heavy, {

    ref: function(t) {

        e.triggerInst = t
    },
placement: b,
trigger: p.trigger,
delay: p.delay,
delayOpen: p.delayOpen,
delayClose: p.delayClose,
imageUrl: p.imageUrl,
videoUrl: p.videoUrl,
text: p.text,
showBtn: p.showBtn,
onBtnClick: p.onBtnClick,
btnText: p.btnText,
linkText: p.linkText,
linkUrl: p.linkUrl,
onOpen: this._onPopverOpen,
onClose: this._onPopoverClose
}, f) : s  &&  "string"  ==  typeof s ? y = React.createElement(HSApp.UI.Popover.Tooltip, {

ref: function(t) {

    e.triggerInst = t
},
placement: b,
trigger: "hover",
title: s,
onOpen: this._onPopverOpen,
onClose: this._onPopoverClose
}, f) : s  &&  s instanceof Object  &&  (y = React.createElement(HSApp.UI.Popover.Tooltip, {

ref: function(t) {

    e.triggerInst = t
},
placement: b,
trigger: s.trigger,
title: s.title,
delay: s.delay,
delayOpen: s.delayOpen,
delayClose: s.delayClose,
onOpen: this._onPopverOpen,
onClose: this._onPopoverClose
}, f)), y  &&  (v = y), React.createElement("li", {

className: m.join(" "),
onMouseEnter: this._onMouseEnter,
onMouseLeave: this._onMouseLeave,
onClick: this._onClick,
"data-toolbar-path": a
}, v, u  &&  React.createElement("div", {

title: u.tooltip  ||  "",
className: "texticon",
onClick: function() {

    u.onclick  &&  u.onclick()
}
}, React.createElement("img", {

alt: u.tooltip  ||  "",
"data-src": u.icon,
ref: function(t) {

    e._refBadgeImage = t
}
})))
}
}])
}(p)).propTypes = {

visible: c.default.bool.isRequired,
enable: c.default.bool.isRequired,
label: c.default.string,
icon: c.default.string.isRequired,
tooltip: c.default.string,
onclick: c.default.func.isRequired,
onMouseEnter: c.default.func.isRequired,
onMouseLeave: c.default.func.isRequired,
path: c.default.string.isRequired,
signalChanged: c.default.object,
isPressed: c.default.bool,
badge: c.default.object,
hotkey: c.default.oneOfType([c.default.string, c.default.object]),
index: c.default.number.isRequired
}
}
