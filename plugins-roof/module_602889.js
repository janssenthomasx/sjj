/**
 * Module: module_602889
 * Original ID: 602889
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(332541)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(690294)),
c = a(n(304883)),
d = n(500992);
n(801544);
var p = n(932203),
f = n(71188);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
var v = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = g(this, t, [e])).onFocus = function() {

            var e = n.props.data.onFocus;
            e  &&  e()
        },
    n.onBlur = function() {

        var e = n.props.data.onBlur;
        e  &&  e()
    },
n.numberInputProps = (0, f.assembleProps)(n.props.data),
n.state = {

    value: n.numberInputProps.value  ||  0
},
n.dirty = !1,
n.handleSliderChange = n.handleSliderChange.bind(n),
n.handleBeforeSliderChange = n.handleBeforeSliderChange.bind(n),
n.handleAfterSliderChange = n.handleAfterSliderChange.bind(n),
n.handleInputChange = n.handleInputChange.bind(n),
n
}
return (0, u.default)(t, e),
(0, i.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            this.numberInputProps = (0, f.assembleProps)(e.data), this.setState({

                value: this.numberInputProps.value
            }), this.updateController(e)
    }
}, {

key: "handleSliderChange",
value: function(e) {

    var t = this.props.data,
    n = (t.onValueChange, t.delay),
    a = this.numberInputProps.isLenghtUnit ? HSCore.Util.Unit.ConvertToMeter(this.numberInputProps.unit, e) : e;
    if (this.dirty  ||  (this.handleBeforeSliderChange(e), this.dirty = !0), this.setState({

        value: a
    }), !n) {

    var r = {

        detail: {

            value: a
        }
};
this.changed(r)
}
}
}, {

key: "handleBeforeSliderChange",
value: function(e) {

    var t = {

        detail: {

            value: this.numberInputProps.isLenghtUnit ? HSCore.Util.Unit.ConvertToMeter(this.numberInputProps.unit, e) : e
        }
};
this.changeStart(t)
}
}, {

key: "handleAfterSliderChange",
value: function(e) {

    var t = {

        detail: {

            value: this.numberInputProps.isLenghtUnit ? HSCore.Util.Unit.ConvertToMeter(this.numberInputProps.unit, e) : e
        }
};
this.changeEnd(t), this.dirty = !1
}
}, {

key: "handleInputChange",
value: function(e) {

    this.setState({

        value: e
    });
var t = {

    detail: {

        value: e
    }
};
this.changeStart(t), this.changed(t), this.changeEnd(t)
}
}, {

key: "updateTips",
value: function(e) {

    var t = this.props.data.options;
    if (t  &&  t.tips) {

        var n = t.tips;
        updateMouseTips(n, {

            x: e.clientX,
            y: e.clientY + 50
        }, {

        background: "rgba(60, 60, 60, 0.85)",
        txtColor: "rgba(255, 255, 255, 1)"
    })
}
}
}, {

key: "deleteTips",
value: function() {

    updateMouseTips()
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.data,
    n = t.className,
    a = t.label,
    o = (t.checkboxOptions, t.twoWays),
    i = t.startValue,
    s = void 0   == =  i ? 0 : i,
    l = t.disabled,
    u = (t.options, t.tooltip),
    p = this.numberInputProps,
    g = p.min,
    h = p.max,
    v = p.readOnly,
    m = p.step,
    y = p.unit,
    S = p.precision,
    b = p.isLenghtUnit ? HSCore.Util.Unit.ConvertMeterToCustom(y, this.state.value) : this.state.value,
    _ = "fp"   == =  HSApp.Config.TENANT,
    C = (0, f.decimalAdjust)("round", g, 0 - S),
    k = (0, f.decimalAdjust)("round", h  ||  Math.floor(2 * b), 0 - S);
    return c.default.createElement("div", {

        className: "property-bar-slider-input ".concat(n),
        onMouseEnter: function(t) {

            return e.updateTips(t)
        },
    onMouseMove: function(t) {

        return e.updateTips(t)
    },
onMouseLeave: function(t) {

    return e.deleteTips()
}
}, c.default.createElement("div", {

className: "property-bar-slider-input-content"
}, c.default.createElement("div", {

className: "property-bar-slider"
}, c.default.createElement("span", {

className: "property-bar-label slider-input-label"
}, a), c.default.createElement(d.Slider, {

min: C,
max: k,
value: b,
disabled: l  ||  v,
twoWays: o,
startValue: s,
step: m,
onChange: this.handleSliderChange,
onAfterChange: this.handleAfterSliderChange
})), c.default.createElement("div", {

className: "property-bar-input"
}, c.default.createElement(d.NumberInput, (0, r.default)({

tooltip: u,
onFocus: this.onFocus,
onBlur: this.onBlur
}, this.numberInputProps, {

baseUnit: "m",
autoSelect: !0,
value: b,
min: C,
max: _ ? void 0 : k,
disabledTooltip: _,
onValueChange: this.handleInputChange
})))))
}
}])
}((0, n(407692).mix)(c.default.Component).with(p.IValueChange));
t.default = v
}
