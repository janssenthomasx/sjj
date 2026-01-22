/**
 * Module: AxialRotation
 * Original ID: 717577
 * Exports: AxialRotation
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AxialRotation = void 0;
var r = a(n(332541)),
o = a(n(592136)),
i = a(n(304883)),
s = n(500992);
n(32756);
var l = ["label",
    "valueData",
    "labelData",
    "className",
    "disabled",
    "onValueChangeStart",
    "onValueChanged",
    "onValueChangeEnd"];
t.AxialRotation = function(e) {

    var t = e.data,
    n = e.id,
    a = t.label,
    u = t.valueData,
    c = t.labelData,
    d = t.className,
    p = t.disabled,
    f = void 0  ! ==   p  &&  p,
    g = t.onValueChangeStart,
    h = t.onValueChanged,
    v = t.onValueChangeEnd,
    m = (0, o.default)(t, l);
    return i.default.createElement("div", {

        id: n,
        className: "property-bar-axialrotation ".concat(d).concat(f ? " disabled" : "")
    }, a  &&  i.default.createElement(s.SmartText, {

    className: "property-bar-label axial-rotation-label"
}, a), i.default.createElement(s.AxialRotation, (0, r.default)({

data: u,
label: c,
className: d,
onStart: g,
onChange: h,
onEnd: v
}, m)))
}
}
