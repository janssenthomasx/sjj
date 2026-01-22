/**
 * Module: module_71188
 * Original ID: 71188
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.assembleProps = k,
t.decimalAdjust = P,
t.default = void 0;
var r = a(n(332541)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(690294)),
c = a(n(797560)),
d = a(n(592136)),
p = a(n(304883)),
f = n(500992),
g = a(n(372032)),
h = n(678797);
n(340755);
var v = n(932203),
m = ["label",
    "className",
    "disableChange",
    "options",
    "checkboxOptions",
    "scaleStep",
    "lengthStep"];

function y(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, S() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function S() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (S = function() {

    return !!e
})()
}

function b(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}
var _ = n(407692).mix,
C = function(e) {

    return e[e.VALUE_Default = 10] = "VALUE_Default",
    e[e.VALUE_FootInch = 2] = "VALUE_FootInch",
    e[e.VALUE_LengthUnit = 1] = "VALUE_LengthUnit",
    e
}(C  ||  {
});

function k(e) {

    e.label,
    e.className,
    e.disableChange;
    var t = e.options,
    n = void 0   == =  t ? {
    } : t,
a = (e.checkboxOptions, e.scaleStep),
r = e.lengthStep,
o = void 0   == =  r ? 1 : r,
i = (0, d.default)(e, m),
s = HSApp.App.getApp().floorplan,
l = function(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? b(Object(n), !0).forEach((function(t) {

        (0, c.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : b(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}({
}, i);
if (n) {

    var u,
    p = n.unitType,
    f = n.displayDigits,
    g = n.includeUnit,
    h = n.readOnly,
    v = n.disabled,
    y = n.rules,
    S = n.disabledTooltip,
    _ = n.step,
    k = p  ||  s.displayLengthUnit,
    P = void 0  ! ==   f ? f : s.displayLengthPrecisionDigits,
    w = [HSCore.Util.Unit.LengthUnitTypeEnum.foot,
        HSCore.Util.Unit.LengthUnitTypeEnum.inch,
        HSCore.Util.Unit.LengthUnitTypeEnum.meter,
        HSCore.Util.Unit.LengthUnitTypeEnum.centimeter,
        HSCore.Util.Unit.LengthUnitTypeEnum.millimeter,
        HSCore.Util.Unit.LengthUnitTypeEnum.kilometer].includes(k);
    if (Object.assign(l, {

        unit: k,
        includeUnit: g,
        readOnly: h,
        disabled: v  ||  h,
        precision: P,
        isLenghtUnit: w,
        disabledTooltip: S
    }), _  &&  _ > 0) u = _;
else {

    var M = C.VALUE_Default;
    k  ! ==   HSCore.Util.Unit.LengthUnitTypeEnum.foot  &&  k  ! ==   HSCore.Util.Unit.LengthUnitTypeEnum.inch  ||  (M = C.VALUE_FootInch),
    w  ||  (M = C.VALUE_LengthUnit),
    u = a  ||  o * Math.pow(M, -P)
}
if (Object.assign(l, {

    step: u
}), y) {

var x = y.range,
H = y.positiveOnly,
R = {
};
if (x) {

    var E = {
    };
if ("number"  ==  typeof x.min) {

    var T = w ? HSCore.Util.Unit.ConvertMeterToCustom(k, x.min) : x.min;
    E.min = Number(T.toFixed(6))
}
if ("number"  ==  typeof x.max) {

    var A = w ? HSCore.Util.Unit.ConvertMeterToCustom(k, x.max) : x.max;
    E.max = Number(A.toFixed(6))
}
Object.assign(R, E)
}
H  &&  x  &&  x.min  &&  x.min < 0  &&  Object.assign(R, {

    min: 0
}),
Object.assign(l, R)
}
}
return l
}

function P(e, t, n) {

    return void 0   == =  t ? t : void 0   == =  n  ||  0  ==  +n ? Math[e](t) : (t = +t, n = +n, isNaN(t)  ||  "number"  !=  typeof n  ||  n % 1  !=  0 ? NaN : (t = t.toString().split("e"), +((t = (t = Math[e](+(t[0] + "e" + (t[1] ? +t[1] - n : -n)))).toString().split("e"))[0] + "e" + (t[1] ? +t[1] + n : n))))
}
var w = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = y(this, t, [e])).onFocus = function() {

            var e = n.props.data.onFocus;
            e  &&  e()
        },
    n.onBlur = function() {

        var e = n.props.data.onBlur;
        e  &&  e()
    },
n.onMouseOverInput = function(e) {

    var t = e.currentTarget,
    a = n.props.data;
    null  !=  a  &&  a.card  &&  n.setState({

        hoverEle: t,
        hoverInput: !0
    })
},
n.onMouseLeaveInput = function() {

    var e = n.props.data;
    null  !=  e  &&  e.card  &&  n.setState({

        hoverInput: !1
    })
},
n.numberInputProps = k(n.props.data),
n.state = {

    checked: void 0   == =  n.props.data.checkboxOptions  ||  n.props.data.checkboxOptions.checked,
    value: n.numberInputProps.value  ||  0,
    hoverInput: !1,
    hoverEle: null
},
n.handleCheckboxChange = n.handleCheckboxChange.bind(n),
n.handleValueChange = n.handleValueChange.bind(n),
n
}
return (0, u.default)(t, e),
(0, i.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            this.numberInputProps = k(e.data);
            var t = void 0   == =  e.data.checkboxOptions  ||  e.data.checkboxOptions.checked;
            this.setState({

                value: this.numberInputProps.value,
                checked: t
            }), this.updateController(e)
    }
}, {

key: "handleValueChange",
value: function(e) {

    var t = {

        detail: {

            value: e
        }
};
this.changeStart(t), this.changed(t), this.changeEnd(t)
}
}, {

key: "handleCheckboxChange",
value: function(e) {

    var t = this.props.data.checkboxOptions;
    t  &&  this.setState({

        checked: e
    }, (function() {

    t.onChange  &&  t.onChange(e)
}))
}
}, {

key: "renderIcon",
value: function(e) {

    var t = e.iconColor,
    n = void 0   == =  t ? "#F00" : t,
    a = e.tooltip,
    r = e.type,
    o = void 0   == =  r ? "hs_shuxingmianban_xiangqing" : r,
    i = e.iconPosition,
    s = void 0   == =  i ? "right" : i,
    l = {

        color: n
    },
u = p.default.createElement(h.Icons, {

    className: "property-bar-length-input__icon",
    style: l,
    type: o
});
return a  &&  (u = p.default.createElement(f.Tooltip, {

    placement: "top",
    title: a,
    color: "dark"
}, p.default.createElement(h.Icons, {

className: "property-bar-length-input__icon property-bar-length-input__icon-".concat(s),
style: l,
type: o
}))), u
}
}, {

key: "renderLabel",
value: function() {

    var e = this.props.data,
    t = e.label,
    n = e.icon,
    a = t;
    if (n) {

        var r = n.iconPosition;
        a = "left"   == =  (void 0   == =  r ? "right" : r) ? p.default.createElement("div", {

            className: "property-bar-length-input__left"
        }, this.renderIcon(n), t) : p.default.createElement("div", {

        className: "property-bar-length-input__left"
    }, t, this.renderIcon(n))
}
return a
}
}, {

key: "render",
value: function() {

    var e = this.props.data,
    t = e.className,
    n = e.checkboxOptions,
    a = e.tooltip,
    o = e.card,
    i = this.numberInputProps,
    s = i.unit,
    l = i.min,
    u = i.max,
    c = i.precision,
    d = i.isLenghtUnit,
    h = i.disabled,
    v = i.disabledTooltip,
    m = this.state,
    y = m.hoverInput,
    S = m.hoverEle,
    b = d ? HSCore.Util.Unit.ConvertMeterToCustom(s, this.state.value) : this.state.value,
    _ = P("ceil", l, 0 - c),
    C = P("floor", u  ||  Math.floor(2 * b), 0 - c),
    k = {
    };
v  ||  (k.min = _, k.max = C);
var w = n  &&  n.label ? "has-checkbox" : "";
return p.default.createElement("div", {

    className: "property-bar-length-input-wrapper ".concat(t, " ").concat(w)
}, n  &&  n.label  &&  p.default.createElement("div", {

className: "property-bar-length-input-checkbox"
}, p.default.createElement(f.CheckBox, {

checked: this.state.checked,
onChange: this.handleCheckboxChange,
disabled: n.disabled
}, p.default.createElement(f.SmartText, {

className: "checkbox-label"
}, n.label))), p.default.createElement("div", {

className: "property-bar-length-input"
}, p.default.createElement("span", {

className: "property-bar-label length-input-label"
}, this.renderLabel()), p.default.createElement("div", {

className: "length-input",
onMouseOverCapture: this.onMouseOverInput,
onMouseOutCapture: this.onMouseLeaveInput
}, p.default.createElement(f.NumberInput, (0, r.default)({

tooltip: a,
onFocus: this.onFocus,
onBlur: this.onBlur,
autoSelect: !0
}, this.numberInputProps, {

disabled: h  ||  !this.state.checked,
onValueChange: this.handleValueChange,
value: b
}, k, {

baseUnit: "m"
})), o  &&  ReactDOM.createPortal(p.default.createElement(g.default, {

isHover: y,
hoverEle: S,
data: o
}), document.querySelector("body")))))
}
}])
}(_(p.default.Component).with(v.IValueChange));
t.default = w
}
