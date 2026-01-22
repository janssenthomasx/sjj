/**
 * Module: module_855529
 * Original ID: 855529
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
u = n(500992);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
var g = React.Component;
(t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t), (n = d(this, t, [e])).state = {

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

    var t = this.props.onclick;
    e.stopPropagation(), this._isEnabled()  &&  t()
}
}, {

key: "componentWillUnmount",
value: function() {

    this._signalHook.unlistenAll()
}
}, {

key: "render",
value: function() {

    var e = this.props,
    t = e.visible,
    n = e.enable,
    o = e.path,
    a = e.isChecked,
    i = e.label,
    r = e.hotkey,
    l = e.checkHalfStatus,
    s = e.changeDataOnly,
    c = this.state.hover,
    d = ["toolitem"];
    t  ||  d.push("hidden"), n  ||  d.push("disabled"), c  &&  d.push("hover");
    var p = ["checkbox_input"],
    g = a;
    if (l  &&  s) {

        var m = l();
        "all"   == =  m ? (s({

            isChecked: !0
        }), g = !0) : "none"   == =  m ? (s({

        isChecked: !1
    }), g = !1) : "half"   == =  m  &&  (s({

    isChecked: !1
}), g = !1, p.push("checkbox_input_isChecked_half"))
}
return g  &&  p.push("checkbox_input_isChecked"), React.createElement("li", {

    className: d.join(" "),
    onMouseEnter: this._onMouseEnter,
    onMouseLeave: this._onMouseLeave,
    onClick: this._onClick,
    "data-toolbar-path": o
}, React.createElement("div", {

className: "checkbox"
}, React.createElement("div", null, React.createElement("span", {

className: p.join(" ")
}, React.createElement("span", {

className: "checkbox_input_inner"
})), React.createElement("input", {

type: "checkbox",
checked: g,
readOnly: !0,
className: "hiddenCheckboxIcon"
}), React.createElement("span", null, React.createElement(u.SmartText, null, i)), React.createElement("span", {

className: "hotkey"
}, HSApp.Util.Hotkey.getHotkeyDisplayString(r)))))
}
}])
}(g)).propTypes = {

visible: c.default.bool.isRequired,
enable: c.default.bool.isRequired,
label: c.default.string.isRequired,
isChecked: c.default.bool.isRequired,
tooltip: c.default.string.isRequired,
onclick: c.default.func.isRequired,
path: c.default.string.isRequired,
signalChanged: c.default.object
}
}
