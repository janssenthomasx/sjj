/**
 * Module: CameraSettings
 * Original ID: 294134
 * Exports: CameraSettings
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CameraSettings = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = n(304883),
u = n(554926);
n(596905);
var d = n(635589),
p = n(32071),
g = n(233882),
m = n(295190),
h = n(180746),
f = n(385270);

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
t.CameraSettings = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t),
        (n = v(this, t, [e])).signalHook = void 0,
        n.onLayerViewModeChanged = function(e) {

            if ("displayMode"   == =  (e  &&  e.data  &&  e.data.fieldName)) {

                var t = n.getLayerRange(e.data.value);
                n.updateCameraHeightParams(t)
            }
    },
n.onActiveLayerChanged = function() {

    var e = HSApp.App.getApp(),
    t = n.getLayerRange(e.appSettings.displayMode);
    n.updateCameraHeightParams(t)
},
n.updateCameraHeightParams = function(e) {

    var t = 1e3 * (0, p.getCurrentCamera)().z;
    n.setState({

        heightRange: e,
        cameraElevation: t
    })
},
n.onElevationChange = function(e) {

    var t = 0;
    t = e  &&  e.detail ? parseFloat(1e3 * e.detail.value + "") : e;
    var o = Math.round(1e3 * n.state.heightRange[0]),
    a = n._validateValue(t, o, Number.MAX_SAFE_INTEGER);
    n.setState({

        cameraElevation: a
    });
var i = HSApp.App.getApp().cmdManager,
r = (0, p.getCurrentCamera)(),
l = i.createCommand(HSFPConstants.CommandType.MoveCamera3D, [r]);
i.execute(l),
i.receive("movealongaxis", {

    type: "z",
    value: a / 1e3
}),
i.complete()
},
n.onFOVChange = function(e) {

    var t = 0;
    t = e  &&  e.detail ? e.detail.value : e,
    n.setState({

        cameraFOV: t
    });
var o = n._validateValue(t, u.CAMERA.MIN_FOV, u.CAMERA.MAX_FOV);
if (o   == =  t) {

    var a = HSApp.App.getApp().cmdManager,
    i = (0, p.getCurrentCamera)(),
    r = a.createCommand(HSFPConstants.CommandType.ChangeCameraFov, [i]);
    a.execute(r),
    a.receive("update_horizontal_fov", {

        value: o
    }),
a.complete()
}
},
n.onPitchChange = function(e) {

    var t = 0;
    t = e  &&  e.detail ? e.detail.value : e;
    var o = n._validateValue(t, u.CAMERA.MIN_ANGLE, u.CAMERA.MAX_ANGLE);
    n.setState({

        cameraPitch: o
    }),
n._receivePitchCommand(o, !1)
},
n.onPitchChangeSlide = function(e) {

    var t = n._validateValue(e, u.CAMERA.MIN_ANGLE, u.CAMERA.MAX_ANGLE);
    n._receivePitchCommand(t, !0)
};
var o = HSApp.App.getApp(),
i = o.appSettings.displayMode,
r = n.getLayerRange(i);
n.state = {

    cameraElevation: 1200,
    cameraFOV: 55,
    cameraPitch: 0,
    heightRange: r
},
n.signalHook = new d.HSCore.Util.SignalHook(n);
var l = o.appSettings.signalValueChanged,
s = (0, p.getRefreshSignal)();
return n.signalHook.listen(l, n.onLayerViewModeChanged).listen(o.floorplan.scene.signalActiveLayerChanged, n.onActiveLayerChanged).listen(s, n._cameraRefresh),
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this._cameraRefresh()
        }
}, {

key: "componentWillUnmount",
value: function() {

    this.signalHook.unlistenAll()
}
}, {

key: "getLayerRange",
value: function(e) {

    var t = 0,
    n = 0,
    o = HSApp.App.getApp().floorplan.scene;
    if (e   == =  HSApp.App.DisplayModeEnum.SingleLayer) {

        var a = o.activeLayer;
        n = (t = d.HSCore.Util.Layer.getEntityBaseHeight(a)) + a.height
    } else {

    var i = o.rootLayer.prev;
    t = i ? d.HSCore.Util.Layer.getEntityBaseHeight(i) : u.CAMERA.MIN_ELEVATION;
    var r = (0, p.getCeilingLayerHeight)();
    n = r ? r / 1e3 : r
}
return [t, n]
}
}, {

key: "_receivePitchCommand",
value: function(e, t) {

    var n = HSApp.App.getApp().cmdManager,
    o = (0, p.getCurrentCamera)(),
    a = n.createCommand(HSFPConstants.CommandType.MoveCamera3D, [o]);
    n.execute(a), n.receive("pitch", {

        pitch: e,
        snap: t
    }), n.complete()
}
}, {

key: "_cameraRefresh",
value: function() {

    var e = (0, p.getCurrentCamera)();
    if (e) {

        var t = 1e3 * e.z,
        n = Math.round(1e3 * this.state.heightRange[0]),
        o = this._validateValue(t, n, Number.MAX_SAFE_INTEGER);
        this.setState({

            cameraElevation: o,
            cameraPitch: Math.round(e.pitch),
            cameraFOV: e.horizontal_fov
        })
}
}
}, {

key: "_validateValue",
value: function(e, t, n) {

    return e > n ? n : e < t ? t : e
}
}, {

key: "buildSliderData",
value: function(e, t) {

    var n = {

        className: "camera-".concat(t),
        controller: {

            onValueChanged: this.onElevationChange.bind(this)
        },
    value: "height"   == =  t  &&  e ? e / 1e3 : e,
    step: 1,
    options: {

        unitType: HSApp.App.getApp().floorplan.displayLengthUnit,
        rules: {

            positiveOnly: !0,
            range: {

                checkMax: !1,
                checkMin: !1,
                max: this.state.heightRange[1],
                min: this.state.heightRange[0]
            }
    }
}
};
return "fov"   == =  t  &&  (n.controller.onValueChanged = this.onFOVChange.bind(this), n.options.unitType = "°", n.options.displayDigits = 0, n.options.rules.range.max = u.CAMERA.MAX_FOV, n.options.rules.range.min = u.CAMERA.MIN_FOV, n.value = e, n.marks = {

    10: (0, p.getString)("plugin_render_long_focus"),
    40: (0, p.getString)("plugin_render_eye"),
    55: (0, p.getString)("plugin_render_standard"),
    120: (0, p.getString)("plugin_render_wide_angle")
}, n.step = 1, n.tip = !1, n.snappingStep = .04, n.lengthInputData = this.buildLengthInputData(n, t)), "height"   == =  t  &&  (n.options.rules.positiveOnly = !1, n.options.startFromMin = !0, n.label = (0, p.getString)("plugin_manuallighting_attr_height_without_unittype"), n.lengthInputData = this.buildLengthInputData(n, t), n.startValue = this.state.heightRange[0]), "pitch"   == =  t  &&  (n.controller.onValueChanged = this.onPitchChange.bind(this), n.options.unitType = "°", n.options.displayDigits = 0, n.options.rules.range.max = u.CAMERA.MAX_ANGLE, n.options.rules.range.min = u.CAMERA.MIN_ANGLE, n.options.rules.positiveOnly = !1, n.options.disabledTooltip = !0, n.doubleSliderData = this.buildDoubleSliderData(n), n.lengthInputData = this.buildLengthInputData(n, t), n.label = (0, p.getString)("plugin_render_pitch_angle"), n.twoWays = !0, n.startValue = 0), n
}
}, {

key: "buildDoubleSliderData",
value: function(e) {

    return {

        className: "",
        label: "",
        value: e.value,
        delay: !1,
        onValueChangeStart: "",
        onValueChange: this.onPitchChangeSlide.bind(this),
        onValueChangeEnd: "",
        options: {

            readOnly: !1,
            rules: {

                range: {

                    min: e.options.rules.range.min,
                    max: e.options.rules.range.max
                }
        }
}
}
}
}, {

key: "buildLengthInputData",
value: function(e, t) {

    return {

        className: "".concat(e.className),
        label: "",
        iconSrc: "",
        value: e.value,
        listValues: void 0,
        labelPosition: "",
        onValueChangeStart: "",
        onValueChange: e.controller.onValueChanged,
        options: {

            unitType: e.options.unitType,
            displayDigits: e.options.displayDigits,
            includeUnit: e.options.includeUnit,
            readOnly: e.options.readOnly,
            rules: {

                range: {

                    min: e.options.rules.range.min,
                    max: e.options.rules.range.max,
                    checkMin: e.options.checkMin,
                    checkMax: e.options.checkMax
                },
            positiveOnly: e.options.positiveOnly
        }
}
}
}
}, {

key: "render",
value: function() {

    var e = this.state,
    t = e.cameraElevation,
    n = e.cameraFOV,
    o = e.cameraPitch,
    a = this.buildSliderData(n, "fov");
    return React.createElement("div", {

        className: "camera-settings"
    }, React.createElement("div", {

    className: "title"
}, React.createElement("span", null, ResourceManager.getString("plugin_render_edit_image_param"))), React.createElement("div", {

className: "content"
}, React.createElement("div", {

className: "setting-view"
}, React.createElement("div", {

className: "camera-fov-container"
}, React.createElement("div", {

className: "slide-name"
}, ResourceManager.getString("render_camera_fov_without_unittype")), React.createElement(m.LengthInput, {

data: a.lengthInputData
})), React.createElement("div", {

className: "sectional-slider-container"
}, React.createElement(g.SectionalSlider, {

data: a
}))), React.createElement(h.SliderInput, {

data: this.buildSliderData(t, "height")
}), React.createElement(f.DoubleSliderInput, {

data: this.buildSliderData(o, "pitch")
})))
}
}])
}(c.PureComponent)
}
