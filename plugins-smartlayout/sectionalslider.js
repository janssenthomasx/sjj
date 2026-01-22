/**
 * Module: SectionalSlider
 * Original ID: 233882
 * Exports: SectionalSlider
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SectionalSlider = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = o(n(526209));
n(213350);
var u = n(500992),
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
var m = t.SectionalSlider = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t),
        n = p(this, t, [e]);
        var o = e.data,
        i = o.value;
        "string"  ==  typeof i  &&  (i = parseFloat(i));
        var r = !1;
        return o.options  &&  o.options.readOnly  &&  (r = o.options.readOnly),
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

key: "onSliderChangeStart",
value: function(e) {

    var t = parseFloat(e),
    n = this.props.data.controller;
    n  &&  n.onValueChangeStart  &&  n.onValueChangeStart(t)
}
}, {

key: "onSliderChangeEnd",
value: function(e) {

    var t = parseFloat(e),
    n = this.props.data.controller;
    n  &&  n.onValueChangeEnd  &&  n.onValueChangeEnd(t)
}
}, {

key: "onChangeHandle",
value: function(e) {

    var t = e,
    n = this.props.data,
    o = n.marks,
    a = n.options,
    i = n.snappingStep,
    r = n.controller;
    if (i) {

        var l = 0,
        s = 10;
        a  &&  a.rules  &&  a.rules.range  &&  (l = n.options.rules.range.min, s = n.options.rules.range.max);
        var c = (s - l) * i;
        Object.keys(o).forEach((function(e) {

            var n = parseFloat(e);
            t < n + c  &&  t > n - c  &&  (t = n)
        })), t  ! ==   this.state.value  &&  this.setState({

        value: t
    })
}
r  &&  r.onValueChanged(t)
}
}, {

key: "render",
value: function() {

    var e = this.props.data,
    t = e.options,
    n = this.state.value,
    o = 0,
    a = 10;
    t  &&  t.rules  &&  t.rules.range  &&  (o = e.options.rules.range.min, a = e.options.rules.range.max);
    var i = e.marks;
    return React.createElement("div", {

        className: "slider-input "
    }, React.createElement("div", {

    className: "slider-outer"
}, React.createElement(u.Slider, {

marks: i,
min: o,
max: a,
value: n,
step: e.step,
tipFormatter: e.tip,
onChange: this.onChangeHandle.bind(this),
onAfterChange: this.onSliderChangeEnd.bind(this)
})))
}
}])
}(d.IValueChange);
m.propTypes = {

    data: c.default.object
},
m.defaultProps = {

    data: {

        className: "",
        label: "",
        iconSrc: "",
        value: 0,
        delay: !1,
        options: {

            unitType: void 0,
            displayDigits: void 0,
            includeUnit: void 0,
            readOnly: !1,
            tips: "",
            startFromMin: !1,
            rules: {

                range: {
                }
        }
}
}
}
}
