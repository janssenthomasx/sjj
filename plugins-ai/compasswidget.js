/**
 * Module: CompassWidget
 * Original ID: 796049
 * Exports: CompassWidget
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CompassWidget = void 0;
var o = a(n(797560)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(690294)),
u = n(678797);
n(527993);
var p = a(n(304883)),
d = n(635589);

function g(e, t) {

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

function f(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? g(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : g(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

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
t.CompassWidget = function(e) {

    function t(e) {

        var n;
        return (0, i.default)(this, t),
        (n = m(this, t, [e])).defaultPosition = void 0,
        n.compassWidth = void 0,
        n.circleRadius = void 0,
        n.circleStrokeWidth = void 0,
        n.circleStroke = void 0,
        n.centerPoint = void 0,
        n.startPoint = void 0,
        n.startDegree = void 0,
        n.signalHook = void 0,
        n.handleMouseOver = function() {

            n.setState({

                isMouseOver: !0
            })
    },
n.handleMouseOut = function() {

    n.setState({

        isMouseOver: !1
    }),
n.state.dragging
},
n.state = {

    degree: e.degree  ||  0,
    active: !1,
    dragging: !1,
    show: !0,
    isMouseOver: !1
},
n.defaultPosition = {

    top: 80,
    left: 380
},
n.compassWidth = 80,
n.circleRadius = 28,
n.circleStrokeWidth = 3,
n.circleStroke = "#396EFE",
n.centerPoint = {

    x: n.defaultPosition.left + n.compassWidth / 2,
    y: n.defaultPosition.top + n.compassWidth / 2
},
n.startPoint = {

    x: n.centerPoint.x,
    y: n.centerPoint.y
},
n.startDegree = 0,
n.signalHook = new d.HSCore.Util.SignalHook(n),
n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "componentDidMount",
        value: function() {

            $("#compass .dragarea").draggable({

                drag: this.onDrag.bind(this),
                start: this.onStart.bind(this),
                stop: this.onStop.bind(this)
            })
    }
}, {

key: "componentWillUnmount",
value: function() {

    this.signalHook.unlistenAll()
}
}, {

key: "show",
value: function() {

    this.setState({

        show: !0
    })
}
}, {

key: "hide",
value: function() {

    this.setState({

        show: !1
    })
}
}, {

key: "updateDegree",
value: function(e) {

    this.setState({

        degree: e
    })
}
}, {

key: "onStart",
value: function(e) {

    this.startPoint.x = e.clientX, this.startPoint.y = e.clientY, this.startDegree = this.state.degree, this.setState({

        dragging: !0
    })
}
}, {

key: "onStop",
value: function() {

    this.setState({

        dragging: !1
    }), this.props.onDragStop(this.state.degree)
}
}, {

key: "onDrag",
value: function(e, t) {

    var n = Math.round(t.position.top - this.defaultPosition.top);
    if (!isNaN(n)  &&  0  ! ==   n) {

        var a = this.getNowDegree({

            x: e.clientX,
            y: e.clientY
        });
    this.setState({

        degree: a
    })
}
}
}, {

key: "getStrokeDashArray",
value: function(e) {

    var t = e / 360,
    n = 2 * Math.PI * this.circleRadius;
    return "".concat(n * t, " ").concat(n * (1 - t))
}
}, {

key: "getTransformStyle",
value: function(e) {

    return {

        transform: "rotate(".concat(e, "deg)"),
        WebkitTransform: "rotate(".concat(e, "deg)"),
        MozTransform: "rotate(".concat(e, "deg)")
    }
}
}, {

key: "getNowDegree",
value: function(e) {

    var t = -Math.round(d.HSCore.Util.Math.lineLineAngleCCW(this.centerPoint, this.startPoint, this.centerPoint, e)),
    n = this.startDegree + t;
    return n < 0  &&  (n  +=  360), n % 360
}
}, {

key: "getCircleTransformMatrix",
value: function() {

    return "matrix(0, -1, 1, 0, 0, ".concat(this.compassWidth, ")")
}
}, {

key: "toggleCompass",
value: function(e) {

    this.setState({

        active: e
    })
}
}, {

key: "render",
value: function() {

    var e = this.getTransformStyle(this.state.degree),
    t = this.getStrokeDashArray(this.state.degree),
    n = this.state,
    a = n.active,
    o = n.dragging,
    i = n.degree,
    r = n.show,
    l = n.isMouseOver;
    return p.default.createElement("div", {

        className: "compasswidget",
        style: f(f({
        }, this.defaultPosition), {
    }, {

    display: "".concat(r ? "block" : "none")
}),
onMouseOver: this.handleMouseOver,
onMouseOut: this.handleMouseOut
}, p.default.createElement("div", {

className: "compasspercentage",
style: {

    display: l ? "block" : "none"
}
}, p.default.createElement("svg", {

width: this.compassWidth,
height: this.compassWidth
}, p.default.createElement("circle", {

cx: this.compassWidth / 2,
cy: this.compassWidth / 2,
r: this.circleRadius,
strokeWidth: this.circleStrokeWidth,
stroke: "#CED0D5",
fill: "none"
})), p.default.createElement("svg", {

width: this.compassWidth,
height: this.compassWidth
}, p.default.createElement("circle", {

cx: this.compassWidth / 2,
cy: this.compassWidth / 2,
r: this.circleRadius,
strokeWidth: this.circleStrokeWidth,
stroke: this.circleStroke,
fill: "none",
transform: this.getCircleTransformMatrix(),
strokeDasharray: t
}))), p.default.createElement("div", {

id: "compass",
style: e,
draggable: "true",
onMouseEnter: this.toggleCompass.bind(this, !0),
onMouseLeave: this.toggleCompass.bind(this, !1)
}, p.default.createElement(u.IconfontView, {

customClass: "dragarea ui-draggable",
showType: a  ||  o ? "hs_huabu_zhibeizhen_hover" : "hs_huabu_zhibeizhen",
customStyle: {

    fontSize: "30px"
}
})), p.default.createElement("div", {

className: "compassdegree",
style: {

    display: l ? "block" : "none"
}
}, p.default.createElement("div", {

className: "anglediv"
}, p.default.createElement(u.IconfontView, {

showType: "hs_huabu_zhibeizhenjiaodu",
customStyle: {

    fontSize: "18px"
}
})), p.default.createElement("span", null, i, "°"), p.default.createElement("div", {

className: "clear"
})))
}
}])
}(p.default.Component)
}
