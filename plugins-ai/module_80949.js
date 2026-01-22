/**
 * Module: module_80949
 * Original ID: 80949
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294));
n(539283);
var c = a(n(526209)),
u = n(500992);

function p(e, t, n) {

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
}(t.default = function(e) {

function t(e) {

    var n;
    return (0, o.default)(this, t), (n = p(this, t, [e])).state = {

        checked: !1
    }, n.changeChecked = n.changeChecked.bind(n), n.changeTextReason = n.changeTextReason.bind(n), n
}
return (0, s.default)(t, e), (0, i.default)(t, [{

        key: "changeChecked",
        value: function(e) {

            this.setState({

                checked: e
            }), this.props.onChangeChecked(e, this.props.index)
    }
}, {

key: "changeTextReason",
value: function(e) {

    this.props.onChangeTextReason(e.target.value)
}
}, {

key: "render",
value: function() {

    var e = React.createElement("div", {

        className: "text_area"
    }, React.createElement("textarea", {

    ref: "otherReasonText",
    className: "otherReasonText",
    maxLength: 800,
    disabled: this.state.checked ? "" : "disabled",
    placeholder: ResourceManager.getString("report_panel_reasonitem_placeholder"),
    onChange: this.changeTextReason
}));
return React.createElement("li", {

    className: "reason_item"
}, React.createElement(u.CheckBox, {

onChange: this.changeChecked,
checked: this.state.checked
}), React.createElement("label", {

onClick: this.changeChecked,
for: "reason".concat(this.props.index)
}, this.props.text), this.props.isLastFlag ? e : "")
}
}])
}(React.Component)).propTypes = {

text: c.default.string,
onChangeChecked: c.default.func,
checked: c.default.bool,
index: c.default.number,
isLastFlag: c.default.bool,
onChangeTextReason: c.default.number
}
}
