/**
 * Module: RadioComponent
 * Original ID: 833089
 * Exports: RadioComponent
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RadioComponent = void 0;
var o = i(n(416996)),
a = n(500992),
r = n(304883);
t.RadioComponent = function(e) {

    var t = (0, r.useState)(e.value),
    n = (0, o.default)(t, 2),
    i = n[0],
    s = n[1];
    return React.createElement(a.RadioGroup, {

        value: i,
        onChange: function(t) {

            e.onChange(t), s(t)
        }
}, e.options.map((function(e) {

return React.createElement("div", {

    className: "radio-item"
}, React.createElement(a.Radio, {

value: e.value
}, e.label))
})))
}
}
