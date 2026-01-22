/**
 * Module: module_433613
 * Original ID: 433613
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
a(n(747480));
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(304883));
n(304321);
var u = a(n(189947)),
p = n(635589),
d = n(500992);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = g(this, t, [e])).signalHook = void 0,
        n.mouseMove = void 0,
        n.mouseUp = void 0,
        n.onMouseDown = function(e) {

            n.props.onMouseDown  &&  n.props.onMouseDown();
            var t = n.props,
            a = t.draggable,
            o = t.onDragStart,
            i = t.onDrag,
            r = t.onDragEnd;
            if (a) {

                var l = !1;
                o(e),
                n.mouseMove = function(e) {

                    l = !0,
                    i(e)
                },
            n.mouseUp = function(e) {

                document.removeEventListener("mousemove", n.mouseMove),
                document.removeEventListener("mouseup", n.mouseUp),
                e.isMouseMove = l,
                r(e)
            }.bind(n),
        document.addEventListener("mousemove", n.mouseMove),
        document.addEventListener("mouseup", n.mouseUp)
    }
},
n.state = {

    hover: !1,
    active: !1
},
n.onMouseEnter = n.onMouseEnter.bind(n),
n.onMouseLeave = n.onMouseLeave.bind(n),
n.signalHook = new p.HSCore.Util.SignalHook(n),
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            if (this.registerHotkey(), this.props.commandValidate) {

                var e = HSApp.App.getApp().cmdManager;
                this.signalHook.listen(e.signalCommandStarted, this.onCommandStart).listen(e.signalCommandTerminated, this.onCommandEnd)
            }
    }
}, {

key: "componentWillUnmount",
value: function() {

    this.signalHook.dispose(), this.signalHook = void 0, document.removeEventListener("mousemove", this.mouseMove), document.removeEventListener("mouseup", this.mouseUp)
}
}, {

key: "onCommandEnd",
value: function(e) {

    if (this.props.commandValidate) {

        var t = e.data.cmd;
        this.props.commandValidate(t)  &&  this.setState({

            active: !1
        })
}
}
}, {

key: "onCommandStart",
value: function(e) {

    if (this.props.commandValidate) {

        var t = e.data.cmd;
        this.props.commandValidate(t)  &&  this.setState({

            active: !0
        })
}
}
}, {

key: "onMouseEnter",
value: function(e) {

    this.setState({

        hover: !0
    });
var t = this.props.onMouseEnter;
t  &&  t(e)
}
}, {

key: "onMouseLeave",
value: function(e) {

    this.state.hover  &&  this.setState({

        hover: !1
    });
var t = this.props.onMouseLeave;
t  &&  t(e)
}
}, {

key: "registerHotkey",
value: function() {

    this.props.hotkey  &&  !1  ! ==   this.props.registerHotkey  &&  HSApp.App.getApp().hotkey.registerHotkey(this.props.hotkey, this.props.onClick)
}
}, {

key: "render",
value: function() {

    var e = this.props,
    t = e.label,
    a = e.icon,
    o = e.iconHover,
    i = e.hotkey,
    r = e.remarks,
    l = e.onClick,
    s = e.type,
    p = e.iconfontStyle,
    g = e.hoverColor,
    f = e.disable,
    m = e.disableTooltip,
    h = e.isBeta,
    y = e.showNewCallBack,
    v = this.state,
    C = v.hover,
    _ = v.active,
    S = ["catalog-image-button"];
    s  &&  S.push(s), C  &&  S.push("hover"), _  &&  S.push("active"), f  &&  S.push("catalog-image-button-disable"), a = !_  &&  !C  ||  f ? a : o;
    var b = _  ||  C ? Object.assign({
    }, p, {

    color: g  ||  null
}) : p;
return f  &&  m ? c.default.createElement(d.Tooltip, {

    title: m,
    placement: "top",
    color: "dark"
}, c.default.createElement("div", {

className: S.join(" "),
onMouseEnter: this.onMouseEnter,
onMouseLeave: this.onMouseLeave,
onClick: l,
onMouseDown: this.onMouseDown
}, c.default.createElement(c.default.Fragment, null, c.default.createElement("div", {

className: "iconfont-area"
}, c.default.createElement(u.default.IconfontView, {

showType: a,
customStyle: b
}), h  &&  c.default.createElement(u.default.IconfontView, {

customClass: "catalog-image-button-beta-icon",
showType: "hs_biaoqian_beta"
})), t ? c.default.createElement("span", {

className: "text-description"
}, t) : "", r  &&  c.default.createElement("span", {

className: "text-description-shortcut"
}, " ", r), i  &&  c.default.createElement("span", {

className: "text-description-shortcut"
}, " ", HSApp.Util.Hotkey.getHotkeyDisplayString(i))))) : c.default.createElement("div", {

className: S.join(" "),
onMouseEnter: this.onMouseEnter,
onMouseLeave: this.onMouseLeave,
onClick: l,
onMouseDown: this.onMouseDown
}, c.default.createElement("div", {

className: "iconfont-area"
}, c.default.createElement(u.default.IconfontView, {

showType: a,
customStyle: b
}), h  &&  c.default.createElement(u.default.IconfontView, {

customClass: "catalog-image-button-beta-icon",
customStyle: {

    fontSize: "25px"
},
showType: "hs_biaoqian_beta"
}), !h  &&  y  &&  y()  &&  c.default.createElement("div", {

className: "catalog-image-new-icon"
}, c.default.createElement("img", {

src: n(321352)
}))), t ? c.default.createElement("span", {

className: "text-description"
}, t) : "", r  &&  c.default.createElement("span", {

className: "text-description-shortcut"
}, " ", r), i  &&  c.default.createElement("span", {

className: "text-description-shortcut"
}, " ", HSApp.Util.Hotkey.getHotkeyDisplayString(i)))
}
}])
}(c.default.Component)
}
