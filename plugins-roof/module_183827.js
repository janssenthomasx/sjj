/**
 * Module: module_183827
 * Original ID: 183827
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = a(n(684190)),
    o = a(n(999944)),
    i = a(n(126007)),
    s = a(n(474653)),
    l = a(n(690294)),
    u = a(n(998641)),
    c = n(500992);

    function d(e, t, n) {

        return t = (0, s.default)(t),
        (0, i.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
    }

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
n(879528);
var f = "hsw.plugin.orbitview.orbitviewpopup",
g = HSApp.Util.Core.define(f),
h = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, [{

                name: "orbitview popup plugin",
                description: "orbitview popup plugin"
            }])
}
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            var n = e.app;
            g.Handler.init(n, t)
        }
}, {

key: "onDeactive",
value: function() {

    g.Handler.uninit()
}
}, {

key: "toggle",
value: function(e, t) {

    return g.Handler.toggle(e, t)
}
}, {

key: "hide",
value: function(e) {

    g.Handler.hide(e)
}
}, {

key: "isPin",
value: function() {

    return g.Handler.isPin
}
}])
}(HSApp.Plugin.IPlugin);
g.Handler = {

    propertyBarPopup: void 0,
    isShow: !1,
    triggerTargetBound: void 0,
    app: void 0,
    cmdMgr: void 0,
    camera: void 0,
    init: function(e, t) {

        var n = this;
        this.app = e,
        this.cmdMgr = this.app.cmdManager,
        this.cameraZIcon = "plugin/orbitview/res/ImgOrbitView/setting_height.svg",
        this.cameraFovIcon = "plugin/orbitview/res/ImgOrbitView/setting_fov.svg",
        this.cameraClipIcon = "plugin/orbitview/res/ImgOrbitView/camera_clip.svg",
        this.pinIcon = "./plugin/orbitview/res/ImgOrbitView/pin.svg",
        this.signalHook = new HSCore.Util.SignalHook(this),
        this.contextualToolsPlugin = t[HSFPConstants.PluginType.ContextualTools],
        $("#plugin-container").append('<div class="camera-setting-popup-container"></div>'),
        document.addEventListener("mousedown", (function(e) {

            n.documentClickedHidePopup(e)
        }))
},
uninit: function() {

    var e = this;
    document.removeEventListener("mousedown", (function(t) {

        e.documentClickedHidePopup(t)
    }))
},
toggle: function(e, t) {

    if (HSApp.App.getApp().activeEnvironmentId  ! ==   HSFPConstants.Environment.Render  &&  HSApp.App.getApp().activeEnvironmentId  ! ==   HSFPConstants.Environment.FaceMaterial  &&  HSApp.App.getApp().activeEnvironmentId  ! ==   HSFPConstants.Environment.Elevation) {

        if (t) this.camera = t;
        else {

            var n = HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.orbitview.Plugin").getCurrentCameraType();
            this.camera = this.getCameraByType(n)
        }
    if (e ? this.triggerTargetBound = e : document.querySelector(".camera-setting")  &&  (this.triggerTargetBound = document.querySelector(".camera-setting").getBoundingClientRect()), this.triggerTargetBound) {

        this.isPin  ||  (this.isShow = !this.isShow);
        var a = HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.orbitview.Plugin");
        return this.isShow  ||  this.isPin ? this.isPin  ||  (this.camera.signalFieldChanged.listen(this.setCameraZValue, this), this.updatePopup(), a.signalOrbitViewPopup.dispatch({

            isActive: !0
        })) : this.hide(!0),
    this.isShow
}
}
},
getCameraByType: function(e) {

    for (var t = 0, n = Object.values(HSApp.App.getApp().floorplan.cameras); t < n.length; t++) {

        var a = n[t];
        if (a.type  ==  e) return a
    }
return null
},
hide: function(e) {

    if (e  ||  this.isShow  &&  !this.isPin) {

        HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.orbitview.Plugin").signalOrbitViewPopup.dispatch({

            isActive: !1
        }),
    this.isShow = !1;
    this.cmdMgr.current;
    this.isPin = !1,
    ReactDOM.unmountComponentAtNode(document.querySelector(".camera-setting-popup-container"))
}
},
documentClickedHidePopup: function(e) {

    if (this.isShow) {

        var t = $(".camera-setting-popup-container, .camera-setting");
        (!t.is(e.target)  &&  0   == =  t.has(e.target).length  ||  3   == =  e.which)  &&  this.hide(!0)
    }
},
setCameraZValue: function(e) {

    this.isShow  &&  this.updatePopup()
},
onResetBtnClk: function() {

    this._launchCmd(HSFPConstants.CommandType.ResetCamera, this.camera),
    this.cmdMgr.complete()
},
onZInputChange: function(e) {

    this._launchCmd(HSFPConstants.CommandType.MoveCamera3D, this.camera),
    this.cmdMgr.receive("movealongaxis", {

        type: "z",
        value: e
    }),
this.cmdMgr.complete()
},
onFovSliderChange: function(e) {

    this._launchCmd(HSFPConstants.CommandType.ChangeCameraFov, this.camera),
    this.cmdMgr.receive("update_horizontal_fov", {

        value: e
    }),
this.cmdMgr.complete()
},
onFovInputChange: function(e) {

    this._launchCmd(HSFPConstants.CommandType.ChangeCameraFov, this.camera),
    this.cmdMgr.receive("update_horizontal_fov", {

        value: e
    }),
this.cmdMgr.complete()
},
updatePopup: function() {

    var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Guide);
    e  &&  e.showGuide()  ||  ReactDOM.render(React.createElement(v, null), document.querySelector(".camera-setting-popup-container")),
    $("#editor3d").focus()
},
_launchCmd: function(e, t) {

    var n = this.cmdMgr.createCommand(e, [t]);
    return this.cmdMgr.execute(n),
    n
}
};
var v = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onResetClick",
        value: function() {

            g.Handler.onResetBtnClk(), g.Handler.updatePopup()
        }
}, {

key: "render",
value: function() {

    var e = this,
    t = {

        bottom: window.innerHeight - g.Handler.triggerTargetBound.top + 4,
        left: g.Handler.triggerTargetBound.left - 200
    },
n = {

    className: "camera-z-position",
    label: ResourceManager.getString("plugin_style_camera_height"),
    value: g.Handler.camera.z,
    options: {

        includeUnit: !0,
        showTunningButtons: !0,
        startFromMin: !0,
        rules: {

            range: {

                min: -6,
                max: 6,
                checkMax: !1
            },
        positiveOnly: !1
    }
},
onValueChange: function(e) {

    g.Handler.onZInputChange(e.detail  &&  e.detail.value)
}
},
a = {

    className: "camera-angle",
    label: ResourceManager.getString("plugin_style_viewport_angle"),
    value: g.Handler.camera.horizontal_fov < 40 ? 40 : g.Handler.camera.horizontal_fov,
    options: {

        unitType: "°",
        displayDigits: 0,
        includeUnit: !0,
        rules: {

            range: {

                min: 40,
                max: 120
            }
    }
},
onValueChange: function(e) {

    var t = e.detail.value;
    g.Handler.onFovSliderChange(t)
},
onValueChangeEnd: function() {

    g.Handler.updatePopup()
}
};
return "orbitview"   == =  g.Handler.camera.type  &&  (n.options.rules.range = {

    min: -60,
    max: 60
}, a.options.rules.range = {

min: 40,
max: 120
}), a.marks = {

40: ResourceManager.getString("plugin_render_eye"),
55: ResourceManager.getString("plugin_render_standard"),
120: ResourceManager.getString("plugin_render_wide_angle")
}, React.createElement("div", {

className: "camera-setting-popup",
style: t
}, React.createElement("div", {

className: "camera-slider"
}, React.createElement(u.default, {

data: n
}), React.createElement(u.default, {

data: a
})), React.createElement(c.Button, {

className: "reset-button",
type: "default",
onClick: function() {

    return e.onResetClick()
}
}, ResourceManager.getString("plugin_style_rotate_reset")))
}
}])
}(React.Component);
HSApp.Plugin.registerPlugin(f + ".Plugin", h)
}
