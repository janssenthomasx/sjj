/**
 * Module: CaptureFrame
 * Original ID: 73420
 * Exports: CaptureFrame
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CaptureFrame = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = n(304883),
u = o(n(276033)),
d = n(355384);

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
t.CaptureFrame = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = p(this, t, [e])).app = void 0,
        n.editor3d = void 0,
        n.updateView = function() {

            n.forceUpdate(),
            n.updateBound()
        },
    n.state = {
    },
n.app = HSApp.App.getApp(),
n.editor3d = document.querySelector("#editor3d"),
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e = this;
            this.app.getActive3DView().context.signalCanvasRectChanged.listen(this.updateView), window.setTimeout((function() {

                e.updateView()
            }), 500)
    }
}, {

key: "componentWillUnmount",
value: function() {

    this.app.getActive3DView().context.signalCanvasRectChanged.unlisten(this.updateView)
}
}, {

key: "updateBound",
value: function() {

    if (this.state.style  &&  this.props.setBound) {

        var e = this.state.style,
        t = e.left + 282,
        n = e.top + 57,
        o = e.width,
        a = e.height;
        if (this.app.is2DViewActive()) {

            var i = this.get2DViewActiveSize(),
            r = i.borderH,
            l = i.borderW,
            s = i.deltaH,
            c = i.deltaW,
            u = i.frameHeight;
            t = l + c, n = r + s, o = i.frameWidth, a = u
        }
    this.props.setBound({

        left: t,
        top: n,
        width: o,
        height: a
    })
}
}
}, {

key: "componentDidUpdate",
value: function(e) {

    e.proportion  ! ==   this.props.proportion  &&  this.updateBound()
}
}, {

key: "get2DViewActiveSize",
value: function() {

    var e = this.state.style,
    t = e.width,
    n = e.height,
    o = window.innerHeight,
    a = this.editor3d.getBoundingClientRect(),
    i = a.height / o,
    r = i * t,
    l = i * n,
    s = -64 * i / 2,
    c = 40 * i / 2;
    return {

        frameWidth: r,
        frameHeight: l,
        borderH: (a.height - l) / 2,
        borderW: (a.width - r) / 2,
        deltaH: s,
        deltaW: c
    }
}
}, {

key: "render",
value: function() {

    var e = this;
    if (!this.editor3d  ||  this.app.activeEnvironmentId  ! ==   HSFPConstants.Environment.SparkPicEnv) return null;
    if (this.app.is3DViewActive()) return React.createElement("div", {

        className: "spark_pic_center_radius"
    }, React.createElement("div", {

    className: "frame_border_radius",
    style: this.state.style
}, React.createElement(d.CameraPitchLine, this.state.style)));
if (!this.state.style) return null;
var t, n, o, a, i, r, l;
return u.default.createPortal(React.createElement("div", {

    className: "render-frame-2d",
    style: (t = e.get2DViewActiveSize(), n = t.frameWidth, o = t.frameHeight, a = t.borderH, i = t.borderW, r = t.deltaH, l = t.deltaW, {

        width: n,
        height: o,
        left: 0,
        top: 0,
        borderWidth: "".concat(a + r + 1, "px ").concat(i - l + 1, "px ").concat(a - r, "px ").concat(i + l, "px")
    })
}), this.editor3d)
}
}], [{

key: "getDerivedStateFromProps",
value: function(e, t) {

    var n = e.proportion.width,
    o = e.proportion.height,
    a = window.innerWidth - 282 - 242,
    i = window.innerHeight - 57 - 121;
    if ("horizon"   == =  (a / i > n / o ? "horizon" : "vertical")) {

        var r = i / o * n;
        return {

            style: {

                width: r,
                height: i,
                top: 0,
                left: (a - r) / 2
            }
    }
}
var l = a / n * o;
return {

    style: {

        width: a,
        height: l,
        top: (i - l) / 2,
        left: 0
    }
}
}
}])
}(c.Component)
}
