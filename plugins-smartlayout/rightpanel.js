/**
 * Module: RightPanel
 * Original ID: 449689
 * Exports: RightPanelContainer, RightPanel
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RightPanelContainer = t.RightPanel = void 0;
var a = o(n(332541)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(690294)),
u = n(304883),
d = o(n(166861)),
p = n(32071);
n(380769);
var g = n(554926),
m = n(235387),
h = n(440236),
f = n(294134),
v = n(334004);

function y(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, b() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function b() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (b = function() {

    return !!e
})()
}
var _ = t.RightPanel = function(e) {

    function t(e) {

        var n;
        return (0, i.default)(this, t),
        (n = y(this, t, [e])).resizeWidget = void 0,
        n.state = {

            showLargerView: !1
        },
    n.resizeWidget = document.querySelector(".resizewidgetcontainer"),
    n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e = this,
            t = HSApp.App.getApp().layoutMgr,
            n = document.querySelector(".spark_pic_right_panel");
            !t.isRegister("SparkPicLeftPanel")  &&  n  &&  (t.register("SparkPicLeftPanel", n), t.addConstrain("ThumbnailView", "SparkPicLeftPanel", (function(t) {

                var n = t.isModal,
                o = t.left,
                a = document.documentElement.clientWidth,
                i = o  &&  o  >=  a ? "add" : "remove",
                r = !!(n  ||  o  &&  o  >=  a);
                e.setState({

                    showLargerView: r,
                    opeFunc: i
                })
        })))
}
}, {

key: "componentDidUpdate",
value: function(e, t) {

    var n, o = this.state.opeFunc;
    HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.SparkPicEnv  &&  o  &&  (null   == =  (n = this.resizeWidget)  ||  void 0   == =  n  ||  null   == =  (n = n.classList)  ||  void 0   == =  n  ||  n[o](g.SPARK_PIC_RESIZE_WIDGET_EXTRA))
}
}, {

key: "componentWillUnmount",
value: function() {

    HSApp.App.getApp().layoutMgr.unregister("SparkPicLeftPanel"), this.resizeWidget = null
}
}, {

key: "render",
value: function() {

    var e = this.state.showLargerView;
    return React.createElement("div", {

        className: (0, d.default)("spark_pic_right_panel", {

            larger_panel: e
        })
}, React.createElement("div", {

className: "header"
}, (0, p.getString)("camera_settings_title")), React.createElement("div", {

className: "camera_setting"
}, React.createElement(m.CameraClip, null), React.createElement(h.CameraTiltCorrection, null), React.createElement(f.CameraSettings, null), React.createElement(v.CameraPosition, {

visible: this.props.visible,
frameBound: this.props.frameBound
})))
}
}])
}(u.Component);
t.RightPanelContainer = (0, u.forwardRef)((function(e, t) {

    var n = (0, u.useRef)(null);
    return (0, u.useImperativeHandle)(t, (function() {

        return {
        }
}), []), React.createElement(_, (0, a.default)({
}, e, {

ref: n
}))
}))
}
