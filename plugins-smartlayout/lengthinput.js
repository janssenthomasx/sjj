/**
 * Module: LengthInput
 * Original ID: 295190
 * Exports: LengthInput
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LengthInput = void 0,
t.assembleProps = function(e) {

    e.label,
    e.className,
    e.disableChange;
    var t = e.options,
    n = void 0   == =  t ? {
    } : t,
o = (e.checkboxOptions, e.scaleStep),
a = (0, u.default)(e, p),
i = HSApp.App.getApp().floorplan,
r = function(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? h(Object(n), !0).forEach((function(t) {

        (0, c.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : h(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}({
}, a);
if (n) {

    var l = n.unitType,
    s = n.displayDigits,
    d = n.includeUnit,
    g = n.readOnly,
    m = n.disabled,
    f = n.rules,
    v = n.disabledTooltip,
    y = l  ||  i.displayLengthUnit,
    b = void 0  ! ==   s ? s : i.displayLengthPrecisionDigits,
    _ = [HSCore.Util.Unit.LengthUnitTypeEnum.foot,
        HSCore.Util.Unit.LengthUnitTypeEnum.inch,
        HSCore.Util.Unit.LengthUnitTypeEnum.meter,
        HSCore.Util.Unit.LengthUnitTypeEnum.centimeter,
        HSCore.Util.Unit.LengthUnitTypeEnum.millimeter,
        HSCore.Util.Unit.LengthUnitTypeEnum.kilometer].includes(y);
    Object.assign(r, {

        unit: y,
        includeUnit: d,
        readOnly: g,
        disabled: m  ||  g,
        precision: b,
        isLenghtUnit: _,
        disabledTooltip: v
    });
var S = 10;
if (y  ! ==   HSCore.Util.Unit.LengthUnitTypeEnum.foot  &&  y  ! ==   HSCore.Util.Unit.LengthUnitTypeEnum.inch  ||  (S = 2), _  ||  (S = 1), Object.assign(r, {

    step: o  ||  Math.pow(S, -b)
}), f) {

var w = f.range,
C = f.positiveOnly,
k = {
};
if (w) {

    var x = {
    };
"number"  ==  typeof w.min  &&  (x.min = _ ? HSCore.Util.Unit.ConvertMeterToCustom(y, w.min) : w.min),
"number"  ==  typeof w.max  &&  (x.max = _ ? HSCore.Util.Unit.ConvertMeterToCustom(y, w.max) : w.max),
Object.assign(k, x)
}
C  &&  w  &&  w.min  &&  w.min < 0  &&  Object.assign(k, {

    min: 0
}),
Object.assign(r, k)
}
}
return r
};
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = o(n(797560)),
u = o(n(592136));
n(973540);
var d = n(662049),
p = ["label",
    "className",
    "disableChange",
    "options",
    "checkboxOptions",
    "scaleStep"];

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}

function h(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var o = Object.getOwnPropertySymbols(e);
        t  &&  (o = o.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, o)
}
return n
}
t.LengthInput = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t),
        (n = g(this, t, [e])).myInput = void 0;
        var o = e.data,
        i = o.value;
        "string"  ==  typeof i  &&  (i = parseFloat(i));
        var r = n.getfloorlan(i),
        l = r.unitType,
        s = r.displayDigits,
        c = r.includeUnit,
        u = r.tunningStep,
        d = r.textExpression;
        return n.state = {

            data: o,
            value: d,
            options: o.options,
            showTunningButtons: !1,
            tunningStep: u,
            unitType: l,
            displayDigits: s,
            includeUnit: c,
            focus: !1,
            invalid: !1,
            lastValue: void 0
        },
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            var t = e.data.value;
            "string"  ==  typeof t  &&  (t = parseFloat(t));
            var n = this.getfloorlan(t, e),
            o = n.unitType,
            a = n.displayDigits,
            i = n.includeUnit,
            r = n.tunningStep,
            l = n.textExpression;
            this.setState({

                data: e.data,
                options: e.data.options,
                value: l,
                tunningStep: r,
                unitType: o,
                displayDigits: a,
                includeUnit: i,
                focus: !1,
                invalid: !1,
                lastValue: parseFloat(l.toString())
            })
    }
}, {

key: "onfocus",
value: function(e) {

    var t = this;
    this.state.focus  ||  (e.target.select(), this.setState({

        focus: !0,
        value: this.props.multiValueState ? "" : this.state.value
    }, (function() {

    t.props.data  &&  t.props.data.onFocus  &&  t.props.data.onFocus({

        e
    })
})))
}
}, {

key: "onclick",
value: function(e) {

    this.state.focus  ||  this.setState({

        focus: !0
    })
}
}, {

key: "_blurFocus",
value: function(e) {

    this.props.data  &&  this.props.data.onBlur  &&  this.props.data.onBlur({

        e
    }), e.target  &&  e.target.select()
}
}, {

key: "onblur",
value: function(e) {

    var t, n, o = this,
    a = "string"  ==  typeof e ? e : this.state.value,
    i = HSApp.Util.ParseUtil.tryGetLengthDatabaseUnitValue(a, this.state.unitType);
    if (this.state.options.rules  &&  this.state.options.rules.warningText  &&  (t = this.state.options.rules.warningText), n = void 0  ! ==   this.state.lastValue ? this.state.lastValue : this.state.data.value, (!this.state.options  ||  !0  ! ==   this.state.options.alwaysCommitValueChange)  &&  HSCore.Util.Math.nearlyEquals(i, n)) this.state.focus  &&  this.setState({

        focus: !1,
        value: "-0"   == =  a ? 0 : parseFloat(a)
    }, (function() {

    o.props.data  &&  o.props.data.onBlur  &&  o.props.data.onBlur({

        e
    })
}));
else if (Number.isFinite(i)  &&  this.isValueMatchRules(i, t)) {

    this.setState({

        value: parseFloat(a),
        focus: !1,
        lastValue: parseFloat(a)
    }, (function() {

    o.props.data  &&  o.props.data.onBlur  &&  o.props.data.onBlur({

        e
    })
}));
var r = {

    detail: {

        value: i
    }
};
this.props.data.disableChange  ||  (this.changeStart(r), this.changed(r), this.changeEnd(r))
} else {

var l = this.state.lastValue ? this.state.lastValue : this.getDisplayString(this.state.data.value);
this.setState({

    value: l,
    invalid: !1,
    focus: !1
}, (function() {

return o._blurFocus(e)
}))
}
}
}, {

key: "onSelectValue",
value: function(e) {

    var t = e.target.innerText;
    this.onblur(t)
}
}, {

key: "getfloorlan",
value: function(e, t) {

    var n = HSApp.App.getApp().floorplan,
    o = this.props.data.options.unitType  ||  n.displayLengthUnit,
    a = void 0  ! ==   this.props.data.options.displayDigits ? this.props.data.options.displayDigits : n.displayLengthPrecisionDigits,
    i = void 0   == =  this.props.data.options.includeUnit  ||  this.props.data.options.includeUnit;
    t  &&  (o = t.data.options.unitType  ||  o, a = void 0  ! ==   t.data.options.displayDigits ? t.data.options.displayDigits : a, i = void 0   == =  t.data.options.includeUnit  ||  t.data.options.includeUnit);
    var r = 10;
    switch (o) {

        case HSCore.Util.Unit.LengthUnitTypeEnum.meter:
        case HSCore.Util.Unit.LengthUnitTypeEnum.centimeter:
        case HSCore.Util.Unit.LengthUnitTypeEnum.millimeter:
        case HSCore.Util.Unit.LengthUnitTypeEnum.kilometer:
        r = 10;
        break;
        case HSCore.Util.Unit.LengthUnitTypeEnum.foot:
        case HSCore.Util.Unit.LengthUnitTypeEnum.inch:
        r = 2;
        break;
        default:
        r = 10
    }
2   == =  r  &&  (i = !1);
var l = Math.pow(r, -a),
s = HSCore.Util.Unit.ConvertLengthToDatabaseUnit(l, o);
return s = this.props.data.options.step ? this.props.data.options.step : s, this.isFeet(o)  &&  (s = .0254), {

    unitType: o,
    displayDigits: a,
    includeUnit: i,
    tunningStep: s,
    textExpression: Number.isFinite(e) ? HSApp.Util.UnitFormater.toLengthDisplayString(e, o, a, !1) : "--"
}
}
}, {

key: "getDisplayString",
value: function(e) {

    if (!Number.isFinite(e)) return "--";
    var t = HSApp.App.getApp().floorplan,
    n = this.props.data.options.unitType  ||  t.displayLengthUnit,
    o = void 0  ! ==   this.props.data.options.displayDigits ? this.props.data.options.displayDigits : t.displayLengthPrecisionDigits;
    return HSApp.Util.UnitFormater.toLengthDisplayString(e, n, o, !1)
}
}, {

key: "isValueInRange",
value: function(e, t) {

    if (!this.state.options.rules.range) return !0;
    var n = this.state.options.rules.range,
    o = n.checkMin,
    a = n.checkMax;
    if (void 0   == =  o  &&  (o = !0), void 0   == =  a  &&  (a = !0), void 0  ! ==   n.min) {

        if (HSCore.Util.Math.nearlyEquals(e, n.min)) return !0;
        if (e < n.min  &&  o) return t  &&  LiveHint.show(t, 1e3, null, {

            status: LiveHint.statusEnum.warning
        }), !1
}
if (void 0  ! ==   n.max) {

    if (HSCore.Util.Math.nearlyEquals(e, n.max)) return !0;
    if (e > n.max  &&  a) return t  &&  LiveHint.show(t, 1e3, null, {

        status: LiveHint.statusEnum.warning
    }), !1
}
return !0
}
}, {

key: "updateValue",
value: function(e) {

    var t = this.state.value;
    "--"   == =  t  &&  (t = 0), t = HSApp.Util.ParseUtil.tryGetLengthDatabaseUnitValue(t, this.state.unitType);
    var n, o = e ? t + this.state.tunningStep : t - this.state.tunningStep;
    this.isValueMatchRules(o) ? n = o : this.isValueMatchRules(t)  &&  (n = t), void 0   == =  n  ||  HSCore.Util.Math.nearlyEquals(this.state.value, n)  ||  this.updateInputText(n)
}
}, {

key: "keydown",
value: function(e) {

    if (!this.state.options.readOnly) {

        var t = void 0;
        switch (e.keyCode) {

            case 13:
            this.myInput.blur();
            break;
            case 38:
            t = !0;
            break;
            case 40:
            t = !1
        }
    void 0  ! ==   t  &&  this.updateValue(t), this.props.data  &&  this.props.data.onKeyDown  &&  this.props.data.onKeyDown(e)
}
}
}, {

key: "handelChange",
value: function(e) {

    if (!this.state.options.readOnly) {

        var t = e.target.value,
        n = HSApp.Util.ParseUtil.tryGetLengthDatabaseUnitValue(t, this.state.unitType);
        this.setState({

            value: t,
            invalid: !Number.isFinite(n)  ||  !this.isIntegerCheck(t)  ||  !this.isValueMatchRules(n)
        })
}
}
}, {

key: "showTunning",
value: function(e) {

    this.state.options.readOnly  ||  this.setState({

        showTunningButtons: e
    })
}
}, {

key: "isIntegerCheck",
value: function(e) {

    return !this.state.options.rules  ||  (!this.state.options.rules.integerOnly  ||  !e.toString().includes("."))
}
}, {

key: "isValueMatchRules",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "";
    return !this.state.options.rules  ||  !(this.state.options.rules.positiveOnly  &&  e < 0)  &&  !!this.isValueInRange(e, t)
}
}, {

key: "updateInputText",
value: function(e) {

    var t = 0;
    t = Number.isFinite(e) ? HSApp.Util.UnitFormater.toLengthDisplayString(e, this.state.unitType, this.state.displayDigits, !1) : "--", this.onblur(t)
}
}, {

key: "isFeet",
value: function(e) {

    return [HSCore.Util.Unit.LengthUnitTypeEnum.foot, HSCore.Util.Unit.LengthUnitTypeEnum.inch].includes(e)
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.data,
    o = t.multiValueState,
    a = n.className,
    i = n.label,
    r = n.listValues,
    l = n.labelPosition,
    s = n.showColor,
    c = n.colorStyle,
    u = this.state,
    d = u.value,
    p = u.showTunningButtons,
    g = u.unitType,
    m = u.focus,
    h = this.state.options,
    f = h.readOnly,
    v = h.includeTunning,
    y = h.forceInt,
    b = this.isFeet(g);
    y = !b  &&  y, void 0   == =  f  &&  (f = !1), void 0   == =  v  &&  (v = !0), !1   == =  v  &&  (p = !1);
    var _ = "length-input-wrapper-dark ";
    a  &&  (_  +=  a);
    var S = "unit-dark ",
    w = "arrow-group-dark ",
    C = "display-color-container ";
    this.state.focus  &&  (w  +=  "focus-input ", S  +=  "focus-input ", C  +=  "focus-input "), !p  &&  this.state.includeUnit  ||  (S  +=  "hide "), p  ||  b  ||  (w  +=  "hide ");
    var k = "input-wrapper ";
    "left"   == =  l ? k  +=  "right " : "bottom"   == =  l  &&  (k  +=  "top "), f  &&  (k  +=  " disabled ");
    var x = "input ";
    this.state.invalid  &&  (x  +=  "error ", w  +=  "error ", S  +=  "error "), this.props.data.showColor  &&  (x  +=  "with-color ");
    var P = [],
    E = "select hidden",
    T = 0;
    if (Array.isArray(r)  &&  (T = r.length), !f)
    for (var M = 0; M < T; M++) E = "select", P.push(React.createElement("li", {

        className: "options",
        onClick: function(t) {

            e.onSelectValue(t)
        },
    role: "menuitem",
    key: M
}, r[M]));
var A, R = o  &&  !m,
H = React.createElement("span", {

    className: k,
    onMouseEnter: this.showTunning.bind(this, !0),
    onMouseLeave: this.showTunning.bind(this, !1)
}, s  &&  React.createElement("span", {

className: C
}, React.createElement("span", {

style: c,
className: "display-color"
})), React.createElement("input", {

className: x,
type: "text",
value: R ? "" : y ? parseInt(d)  ||  0 : d,
ref: function(t) {

    e.myInput = t
},
disabled: f,
onKeyDown: function(t) {

    return e.keydown(t)
},
onChange: function(t) {

    return e.handelChange(t)
},
onBlur: function(t) {

    return e.onblur(t)
},
onFocus: function(t) {

    return e.onfocus(t)
},
onClick: function(t) {

    return e.onclick(t)
}
}), React.createElement("span", {

className: E
}, React.createElement("ul", null, P)), React.createElement("span", {

className: S
}, React.createElement("span", {

className: "unit-value"
}, this.state.unitType)), React.createElement("span", {

className: w
}, React.createElement("div", {

className: "arrow-up-wrapper",
onMouseDown: this.updateValue.bind(this, !0, !0)
}, React.createElement("div", {

className: "arrow-up"
})), React.createElement("div", {

className: "arrow-down-wrapper",
onMouseDown: this.updateValue.bind(this, !1, !0)
}, React.createElement("div", {

className: "arrow-down"
}))));
return A = "left"   == =  l  &&  i ? React.createElement("div", {

    className: "length-input"
}, React.createElement("span", {

className: "label left"
}, i), H) : "bottom"   == =  l  &&  i ? React.createElement("div", {

className: "length-input"
}, H, React.createElement("span", {

className: "label bottom"
}, i)) : React.createElement("div", {

className: "length-input"
}, H), React.createElement("div", {

className: _
}, A)
}
}])
}(d.IValueChange)
}
