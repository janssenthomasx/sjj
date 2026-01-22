/**
 * Module: CheckboxComponent
 * Original ID: 562683
 * Exports: CheckboxComponent
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CheckboxComponent = void 0;
var o = i(n(416996)),
a = n(538639),
r = n(304883);
t.CheckboxComponent = function(e) {

    var t = (0, r.useState)([e.value]),
    n = (0, o.default)(t, 2),
    i = n[0],
    s = n[1];
    return React.createElement(a.Checkbox.Group, {

        value: i,
        onChange: function(t) {

            e.onChange(t), s(t)
        }
}, e.options.map((function(e) {

return React.createElement("div", {

    className: "checkbox-item"
}, React.createElement(a.Checkbox, {

value: e.value
}, e.label))
})))
}
}
