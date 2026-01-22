/**
 * Module: CameraTiltCorrection
 * Original ID: 440236
 * Exports: CameraTiltCorrection
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CameraTiltCorrection = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = n(304883),
u = n(538639),
d = n(909751),
p = n(32071),
g = n(554926),
m = o(n(736723)),
h = o(n(972461)),
f = n(635589);

function v(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
var b = new HSApp.Util.Storage(HSFPConstants.PluginType.SparkPic),
_ = {

    text: "plugin_render_camera_tilt_correction_tip",
    anchor: "topRight",
    items: [{

            icon: h.default,
            label: "plugin_render_camera_tilt_correction_off"
        },
    {

        icon: m.default,
        label: "plugin_render_camera_tilt_correction_on"
    }]
};
t.CameraTiltCorrection = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = v(this, t, [e])).signalHook = new f.HSCore.Util.SignalHook,
        n._onChangeVerticalTiltCorrection = function(e) {

            e  &&  !0  ! ==   b.get("render_cam_vertical_tilt_correction")  &&  LiveHint.show(ResourceManager.getString("plugin_render_camera_tilt_correction_warning"), void 0, (function() {

                LiveHint.hide(), b.set("render_cam_vertical_tilt_correction", "true")
            }), {

            canclose: !0
        }),
    (0, p.setTiltCorrection)(e),
    HSApp.App.getApp().userTrackLogger.push(g.userTrackId, {

        description: "设置相机垂直校正:".concat(e ? "开" : "关"),
        activeSection: "SparkPic.RightPanel",
        group: HSFPConstants.LogGroupTypes.SparkPic
    }, {
})
},
n.state = {

    tiltCorrection: !1
},
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e = this;
            this.signalHook.listen((0, p.getTiltCorrectionSignal)(), (function(t) {

                e.setState({

                    tiltCorrection: t.data
                })
        }))
}
}, {

key: "componentWillUnmount",
value: function() {

    this.signalHook.unlistenAll()
}
}, {

key: "render",
value: function() {

    var e = this.state.tiltCorrection;
    return React.createElement("div", {

        className: "camera-switch-bar"
    }, React.createElement("div", {

    className: "switch-bar-title"
}, (0, p.getString)("plugin_render_camera_tilt_correction"), React.createElement(d.InfoPopover, {

data: _,
overlayClassName: "camera-correction-overwrap"
})), React.createElement(u.Switch, {

className: "camera-clip-switch",
checked: e,
onChange: this._onChangeVerticalTiltCorrection
}))
}
}])
}(c.PureComponent)
}
