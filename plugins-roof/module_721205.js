/**
 * Module: module_721205
 * Original ID: 721205
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = a(n(526209)),
c = a(n(897318));

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
var f = React.Component,
g = t.default = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = d(this, t, [e])).state = {

            hover: !1,
            enable: e.enable,
            isPressed: e.isPressed
        },
    n._onMouseEnter = n._onMouseEnter.bind(n),
    n._onMouseLeave = n._onMouseLeave.bind(n),
    n._onClick = n._onClick.bind(n),
    n
}
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "_isEnabled",
        value: function() {

            return this.props.enable
        }
}, {

key: "_onMouseEnter",
value: function() {

    this._isEnabled()  &&  this.setState({

        hover: !0
    })
}
}, {

key: "_onMouseLeave",
value: function() {

    this.state.hover  &&  this.setState({

        hover: !1
    })
}
}, {

key: "_onClick",
value: function(e) {

    e.stopPropagation(), this._isEnabled()  &&  this.props.onclick()
}
}, {

key: "render",
value: function() {

    var e = this.props,
    t = e.visible,
    n = e.enable,
    a = e.label,
    r = (e.icon, e.isPressed),
    o = e.hotkey,
    i = e.showRedDot,
    s = e.countNumber,
    l = e.showNew,
    u = this.state.hover,
    d = ["helpitem"];
    return t  ||  d.push("hidden"), n  ||  d.push("disabled"), u  &&  d.push("hover"), r  &&  d.push("actived"), s  &&  (i = !1, l = !1), React.createElement("li", {

        className: d.join(" "),
        onMouseEnter: this._onMouseEnter,
        onMouseLeave: this._onMouseLeave,
        onClick: this._onClick
    }, React.createElement("div", {

    className: "helptext"
}, React.createElement("span", {

className: "textonly"
}, a), React.createElement("span", {

className: "hotkey"
}, HSApp.Util.Hotkey.getHotkeyDisplayString(o)), i  &&  React.createElement("span", {

className: "help-red-dot"
}), !!s  &&  React.createElement("span", {

className: "count-number"
}, s), !s  &&  l  &&  React.createElement("img", {

className: "help-new",
src: c.default
})))
}
}])
}(f);
g.propTypes = {

    visible: u.default.bool.isRequired,
    enable: u.default.bool.isRequired,
    label: u.default.string.isRequired,
    onclick: u.default.func.isRequired,
    isPressed: u.default.bool,
    hotkey: u.default.oneOfType([u.default.string, u.default.object]),
    showRedDot: u.default.bool
},
g.defaultProps = {

    visible: !0,
    isPressed: !1,
    hotkey: void 0
}
}
