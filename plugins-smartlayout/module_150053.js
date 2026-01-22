/**
 * Module: module_150053
 * Original ID: 150053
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
            isChecked: e.isChecked
        }, n._onMouseEnter = n._onMouseEnter.bind(n), n._onMouseLeave = n._onMouseLeave.bind(n), n._onClick = n._onClick.bind(n), n._signalHook = new HSCore.Util.SignalHook(n), e.signalChanged  &&  n._signalHook.listen(e.signalChanged, (function(e) {

        n.props.isChecked = e.data.isChecked, n.setState({

            isChecked: e.data.isChecked
        })
})), n
}
return (0, s.default)(t, e), (0, i.default)(t, [{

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

    this._isEnabled()  &&  this.setState({

        hover: !1
    })
}
}, {

key: "_onClick",
value: function(e) {

    e.stopPropagation(), this._isEnabled()  &&  this.props.onclick()
}
}, {

key: "componentDidMount",
value: function() {

    this.props.icon  &&  ResourceManager.injectSVGImage(this._refIconImage)
}
}, {

key: "componentWillUnmount",
value: function() {

    this._signalHook.unlistenAll()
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
    r = t.isChecked,
    l = t.groupId,
    s = t.hotkey,
    c = t.icon,
    u = this.state.hover,
    d = ["toolitem"];
    n  ||  d.push("hidden"), o  ||  d.push("disabled"), u  &&  d.push("hover");
    var p = ["radio_input"];
    r  &&  p.push("radio_input_isChecked");
    var g = [];
    return c  &&  (p.push("radio_input_left"), g.push("div_icon_right")), React.createElement("li", {

        className: d.join(" "),
        onMouseEnter: this._onMouseEnter,
        onMouseLeave: this._onMouseLeave,
        onClick: this._onClick,
        "data-toolbar-path": a
    }, React.createElement("div", {

    className: "radio"
}, React.createElement("div", {

className: g
}, React.createElement("span", {

className: p.join(" ")
}, React.createElement("span", {

className: "radio_input_inner"
})), React.createElement("input", {

type: "checkbox",
checked: r,
name: l,
readOnly: !0,
className: "hiddenCheckboxIcon"
}), c  &&  React.createElement("div", {

className: "tooltext"
}, React.createElement("img", {

alt: "",
"data-src": c,
ref: function(t) {

    e._refIconImage = t
}
})), React.createElement("span", {

className: c ? "textonly" : ""
}, i), React.createElement("span", {

className: "hotkey"
}, HSApp.Util.Hotkey.getHotkeyDisplayString(s)))))
}
}])
}(p)).propTypes = {

visible: c.default.bool.isRequired,
enable: c.default.bool.isRequired,
label: c.default.string.isRequired,
icon: c.default.string.isRequired,
isChecked: c.default.bool.isRequired,
tooltip: c.default.string.isRequired,
groupId: c.default.string.isRequired,
onclick: c.default.func.isRequired,
path: c.default.string.isRequired,
signalChanged: c.default.object,
hotkey: c.default.oneOfType([c.default.string, c.default.object])
}
}
