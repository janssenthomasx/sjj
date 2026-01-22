/**
 * Module: SliderInput
 * Original ID: 180746
 * Exports: SliderInput
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SliderInput = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294));
n(824902);
var c = n(956006),
u = n(295190),
d = n(662049);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.SliderInput = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t),
        n = p(this, t, [e]);
        var o = e.data,
        i = o.value;
        "string"  ==  typeof i  &&  (i = parseFloat(i));
        var r = !1;
        return o.options  &&  (r = !!o.options.readOnly),
        n.state = {

            value: i,
            readOnly: r
        },
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            var t = e.data,
            n = t.value;
            "string"  ==  typeof n  &&  (n = parseFloat(n));
            var o = !1;
            t.options  &&  t.options.readOnly  &&  (o = t.options.readOnly), this.setState({

                value: n,
                readOnly: o
            })
    }
}, {

key: "onValueChangeStart",
value: function(e) {

    var t;
    t = e.detail ? e.detail.value : e, this.setState({

        value: t
    });
var n = {

    detail: {

        value: t
    }
};
this.changeStart(n)
}
}, {

key: "onValueChange",
value: function(e) {

    var t;
    t = e.detail ? e.detail.value : e, this.setState({

        value: t
    });
var n = {

    detail: {

        value: t
    }
};
this.changed(n)
}
}, {

key: "onValueChangeEnd",
value: function(e) {

    var t;
    t = e.detail ? e.detail.value : e, this.setState({

        value: t
    });
var n = {

    detail: {

        value: t
    }
};
this.changeEnd(n)
}
}, {

key: "updateTips",
value: function(e, t) {

    updateMouseTips(e, {

        x: t.clientX,
        y: t.clientY + 50
    }, {

    background: "rgba(60, 60, 60, 0.85)",
    txtColor: "rgba(255, 255, 255, 1)"
})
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
    t = this.props,
    n = t.data,
    o = t.multiValueState,
    a = n.options,
    i = 10,
    r = 0,
    l = void 0,
    s = void 0,
    d = !0,
    p = !0;
    if (a  &&  a.rules  &&  a.rules.range) {

        var g = a.rules.range;
        if (g.max) {

            var m = g.max;
            "string"  ==  typeof m  &&  (m = parseFloat(m)), Number.isFinite(m)  &&  (i = m)
        }
    if (g.min) {

        var h = g.min;
        "string"  ==  typeof h  &&  (h = parseFloat(h)), Number.isFinite(h)  &&  (r = h)
    }
if (g.maxInput) {

    var f = g.maxInput;
    "string"  ==  typeof f  &&  (f = parseFloat(f)), Number.isFinite(f)  &&  (l = f)
}
if (g.minInput) {

    var v = g.minInput;
    "string"  ==  typeof v  &&  (v = parseFloat(v)), Number.isFinite(v)  &&  (s = v)
}
void 0  ! ==   g.checkMin  &&  (d = g.checkMin), void 0  ! ==   g.checkMax  &&  (p = g.checkMax)
}
var y = !0;
a  &&  a.rules  &&  void 0  ! ==   a.rules.positiveOnly  &&  (y = a.rules.positiveOnly);
var b = this.onValueChangeEnd.bind(this);
n.onValueChangeStart  &&  n.onValueChangeStart;
var _ = !1;
a  &&  void 0  ! ==   a.startFromMin  &&  (_ = a.startFromMin);
var S = {

    className: "",
    label: n.label,
    iconSrc: n.iconSrc,
    value: this.state.value,
    delay: n.delay,
    onValueChangeStart: this.onValueChangeStart.bind(this),
    onValueChange: this.onValueChange.bind(this),
    onValueChangeEnd: b,
    options: {

        startFromMin: _,
        readOnly: this.state.readOnly,
        rules: {

            range: {

                min: r,
                max: i
            }
    }
}
},
w = {

    className: "",
    label: "",
    iconSrc: "",
    value: this.state.value,
    listValues: void 0,
    labelPosition: "",
    onValueChangeStart: this.onValueChangeStart.bind(this),
    onValueChange: this.onValueChange.bind(this),
    onValueChangeEnd: b,
    options: {

        unitType: a.unitType,
        displayDigits: a.displayDigits,
        includeUnit: a.includeUnit,
        readOnly: this.state.readOnly,
        rules: {

            range: {

                min: void 0  ! ==   s ? s : r,
                max: void 0  ! ==   l ? l : i,
                checkMin: d,
                checkMax: p
            },
        positiveOnly: y
    }
}
},
C = React.createElement("div", {

    className: "slider-input ".concat(n.className)
}, React.createElement("div", {

className: "slider-outer"
}, React.createElement(c.Slider, {

data: S
})), React.createElement("div", {

className: "length-input-outer"
}, React.createElement(u.LengthInput, {

data: w,
multiValueState: o
})));
if (a  &&  a.tips) {

    var k = a.tips;
    C = React.createElement("div", {

        className: "slider-input ".concat(n.className),
        onMouseEnter: function(t) {

            return e.updateTips(k, t)
        },
    onMouseMove: function(t) {

        return e.updateTips(k, t)
    },
onMouseLeave: function(t) {

    return e.deleteTips()
}
}, React.createElement("div", {

className: "slider-outer"
}, React.createElement(c.Slider, {

data: S
})), React.createElement("div", {

className: "length-input-outer"
}, React.createElement(u.LengthInput, {

data: w,
multiValueState: o
})))
}
return C
}
}])
}(d.IValueChange)
}
