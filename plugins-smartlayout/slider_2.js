/**
 * Module: Slider
 * Original ID: 956006
 * Exports: Slider
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Slider = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294));
n(455644);
var c = n(662049);

function u(e, t, n) {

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
}
t.Slider = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t),
        (n = u(this, t, [e])).startMove = void 0,
        n.showVal = void 0,
        n.readOnly = void 0,
        n.startX = void 0,
        n.startValue = void 0,
        n.sliderLength = void 0,
        n.slider = void 0,
        n.leftOne = void 0,
        n.leftTwo = void 0,
        n.leftPixel = void 0,
        n.rightPixel = void 0,
        n.onmousedown = function(e) {

            0   == =  e.button  &&  !1   == =  n.state.readOnly  &&  (n.handleResize(), n.startMove = !0, n.startX = e.pageX, n.startValue = n.state.value, n.addEventListener(), n.changeStart(n.startValue)),
            n.pauseEvent(e)
        },
    n.onmousemove = function(e) {

        if (n.startMove) {

            var t = n.calMouseMoveValue(e);
            n.setState({

                value: t
            }, (function() {

            n.changed(t)
        }))
}
},
n.delayMousemoveFun = function(e) {

    if (n.startMove) {

        var t = n.calMouseMoveValue(e);
        n.setState({

            value: t
        })
}
},
n.onmouseup = function() {

    n.startMove = !1,
    n.removeEventListener(),
    n.changeEnd(n.state.value)
},
n.delayMouseupFun = function() {

    n.startMove = !1,
    n.removeEventListener(),
    n.changeEnd(n.state.value)
},
n.handleResize = function() {

    var e = n.slider;
    if (e) {

        var t = e.getBoundingClientRect();
        n.leftPixel = t.left,
        n.rightPixel = t.right,
        n.sliderLength = n.rightPixel - n.leftPixel
    }
};
var o = 0,
i = e.data;
return n.startMove = !1,
i.value  ||  (i.value = 0),
o = i.value > i.options.rules.range.max ? i.options.rules.range.max : i.value,
n.state = {

    value: o,
    readOnly: i.options.readOnly
},
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            window.addEventListener("resize", this.handleResize)
        }
}, {

key: "componentWillUnmount",
value: function() {

    this.onDeactive(), window.removeEventListener("resize", this.handleResize), this.removeEventListener()
}
}, {

key: "UNSAFE_componentWillReceiveProps",
value: function(e) {

    var t = 0,
    n = e.data;
    n.value  ||  (n.value = 0), t = n.value > n.options.rules.range.max ? n.options.rules.range.max : n.value, this.setState({

        value: t,
        readOnly: n.options.readOnly
    })
}
}, {

key: "calMouseMoveValue",
value: function(e) {

    var t = this.props.data.options.rules.range,
    n = t.min,
    o = t.max,
    a = (e.pageX - this.startX) / this.sliderLength * (o - n),
    i = this.startValue + a;
    return i < n ? i = n : i > o  &&  (i = o), i
}
}, {

key: "addEventListener",
value: function() {

    this.props.data.delay ? (document.addEventListener("mousemove", this.delayMousemoveFun, !1), document.addEventListener("mouseup", this.delayMouseupFun, !1)) : (document.addEventListener("mousemove", this.onmousemove, !1), document.addEventListener("mouseup", this.onmouseup, !1))
}
}, {

key: "removeEventListener",
value: function() {

    this.props.data.delay  &&  (document.removeEventListener("mousemove", this.delayMousemoveFun, !1), document.removeEventListener("mouseup", this.delayMouseupFun, !1)), document.removeEventListener("mousemove", this.onmousemove, !1), document.removeEventListener("mouseup", this.onmouseup, !1)
}
}, {

key: "pauseEvent",
value: function(e) {

    return e.stopPropagation  &&  e.stopPropagation(), !1
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.data,
    n = t.options.rules.range,
    o = n.max,
    a = n.min;
    if (!Number.isFinite(o)  ||  !Number.isFinite(this.state.value)  ||  !Number.isFinite(a)) return null;
    var i = this.state.value;
    this.state.value < a  &&  (i = a), this.state.value > o  &&  (i = o);
    var r = 100 * +(i / o).toFixed(3);
    t.options  &&  t.options.startFromMin  &&  (r = 100 * +((i - a) / (o - a)).toFixed(3));
    var l = {

        width: "".concat(parseFloat(r.toString()), "%")
    },
s = {

    left: "".concat(parseFloat(r.toString()), "%")
},
c = React.createElement("div", {

    className: "slider-track"
}, React.createElement("div", {

className: "slider-track-left-one",
ref: function(t) {

    e.leftOne = t
}
}), React.createElement("div", {

className: "slider-track-left-two",
ref: function(t) {

    e.leftTwo = t
},
style: l
})),
u = {

    display: this.state.readOnly ? "block" : "none"
},
d = this.props.data,
p = d.className,
g = d.label,
m = (d.iconSrc, "slider-bar-wrapper-dark ");
p  &&  (m  +=  p);
var h = "slider-label hide";
return g  &&  (h = "slider-label"), React.createElement("div", {

    className: m
}, React.createElement("div", {

className: "slider-bar"
}, React.createElement("span", {

className: h
}, g), React.createElement("div", {

style: {

    height: 16,
    position: "relative",
    bottom: 1
}
}, React.createElement("div", {

className: "slider-wrapper",
ref: function(t) {

    e.slider = t
}
}, React.createElement("div", {

style: u,
className: "slider-disable-mask"
}), c, React.createElement("div", {

className: "slider-circle",
style: s,
onMouseDown: function(t) {

    return e.onmousedown(t)
}
})))))
}
}])
}(c.IValueChange)
}
