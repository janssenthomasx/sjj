/**
 * Module: DoubleSliderInput
 * Original ID: 385270
 * Exports: DoubleSliderInput
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DoubleSliderInput = void 0;
var a = o(n(332541)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(690294)),
u = o(n(526209)),
d = n(500992);
n(834889);
var p = n(295190),
g = n(662049);

function m(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
var f = t.DoubleSliderInput = function(e) {

    function t(e) {

        var n;
        (0, i.default)(this, t),
        (n = m(this, t, [e])).numberInputProps = void 0,
        n.dirty = void 0,
        n.onValueChangeStart = function(e) {

            var t;
            t = e.detail ? e.detail.value : e,
            n.setState({

                value: t
            }),
        n.changeStart(t)
    },
n.valueChange = function(e) {

    var t;
    t = e  &&  e.detail ? e.detail.value : e,
    n.setState({

        value: t
    }),
n.changed(t)
},
n.onValueChangeEnd = function(e) {

    var t;
    t = e.detail ? e.detail.value : e,
    n.setState({

        value: t
    }),
n.changeEnd(t)
},
n.onFocus = function() {

    var e = n.props.data.onFocus;
    e  &&  e()
},
n.onBlur = function() {

    var e = n.props.data.onBlur;
    e  &&  e()
},
n.handleInputChange = function(e) {

    var t;
    t = e.detail ? e.detail.value : e,
    n.setState({

        value: t
    }),
n.changeStart(t),
n.changed(t),
n.changeEnd(t)
},
n.handleBeforeSliderChange = function(e) {

    var t = n.numberInputProps.isLenghtUnit ? HSCore.Util.Unit.ConvertToMeter(n.numberInputProps.unit, e) : e;
    n.changeStart(t)
},
n.handleSliderChange = function(e) {

    var t = n.props.data.delay,
    o = n.numberInputProps.isLenghtUnit ? HSCore.Util.Unit.ConvertToMeter(n.numberInputProps.unit, e) : e;
    n.dirty  ||  (n.handleBeforeSliderChange(e), n.dirty = !0),
    n.setState({

        value: o
    }),
t  ||  n.changed(o)
},
n.handleAfterSliderChange = function(e) {

    var t = n.numberInputProps.isLenghtUnit ? HSCore.Util.Unit.ConvertToMeter(n.numberInputProps.unit, e) : e;
    n.changeEnd(t),
    n.dirty = !1
},
n.numberInputProps = (0, p.assembleProps)(n.props.data),
n.dirty = !1;
var o = e.data,
a = o.value;
"string"  ==  typeof a  &&  (a = parseFloat(a));
var r = !1;
return o.options  &&  o.options.readOnly  &&  (r = o.options.readOnly),
n.state = {

    value: a,
    readOnly: r
},
n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            var t = e.data,
            n = t.value;
            this.numberInputProps = (0, p.assembleProps)(e.data), "string"  ==  typeof n  &&  (n = parseFloat(n));
            var o = !1;
            t.options  &&  t.options.readOnly  &&  (o = t.options.readOnly), this.setState({

                value: n,
                readOnly: o
            })
    }
}, {

key: "render",
value: function() {

    var e = this.props.data,
    t = e.options,
    n = e.tooltip,
    o = e.twoWays,
    i = e.startValue,
    r = e.step,
    l = e.label,
    s = "fp"   == =  HSApp.Config.TENANT,
    c = 10;
    if (t  &&  t.rules  &&  t.rules.range  &&  t.rules.range.max) {

        var u = t.rules.range.max;
        "string"  ==  typeof u  &&  (u = parseFloat(u)), Number.isFinite(u)  &&  (c = u)
    }
var p = 0 - c;
if (t  &&  t.rules  &&  t.rules.range  &&  t.rules.range.min) {

    var g = t.rules.range.min;
    "string"  ==  typeof g  &&  (g = parseFloat(g)), Number.isFinite(g)  &&  (p = g)
}
return e.onValueChangeStart  &&  e.onValueChangeStart, React.createElement("div", {

    className: "render-double-slider-input ".concat(e.className)
}, React.createElement("div", {

className: "left-content"
}, React.createElement("span", {

className: "label-text"
}, l), React.createElement(d.Slider, {

min: p,
max: c,
value: this.state.value,
disabled: this.state.readOnly,
twoWays: o,
startValue: i,
step: r,
onChange: this.handleSliderChange,
onAfterChange: this.handleAfterSliderChange
})), React.createElement(d.NumberInput, (0, a.default)({

tooltip: n,
onFocus: this.onFocus,
onBlur: this.onBlur
}, this.numberInputProps, {

baseUnit: "m",
autoSelect: !0,
value: this.state.value,
min: p,
max: s ? void 0 : c,
disabledTooltip: !0,
onValueChange: this.handleInputChange
})))
}
}])
}(g.IValueChange);
f.propTypes = {

    data: u.default.object
},
f.defaultProps = {

    data: {

        className: "",
        label: "",
        value: 0,
        delay: !1,
        options: {

            unitType: void 0,
            displayDigits: void 0,
            includeUnit: void 0,
            readOnly: !1,
            rules: {

                range: {
                }
        }
}
}
}
}
