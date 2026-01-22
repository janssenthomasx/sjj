/**
 * Module: Handler
 * Original ID: 571270
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = n(304883),
l = n(635589),
s = n(841756),
c = n(453423),
u = n(554926),
d = n(985785),
p = n(518193);
t.Handler = function() {

    return (0, i.default)((function e() {

        var t = this;
        (0, a.default)(this, e), this._app = void 0, this._prevEnv = void 0, this._appRef = void 0, this._signalHook = void 0, this.cameraRefreshSignal = void 0, this._toolbarPlugin = void 0, this._sparkPicImagePlugin = void 0, this.timeId = void 0, this.cameraCache = void 0, this.camera = void 0, this.tiltCorrectionSignal = void 0, this.onCameraFieldChanged = function(e) {

            t.cameraRefreshSignal.dispatch(e.data), t.timeId  &&  clearTimeout(t.timeId), t.timeId = setTimeout((function() {

                t.updateRoomType.apply(t)
            }), 200)
    }, this._app = p.HSApp.App.getApp(), this._signalHook = new l.HSCore.Util.SignalHook(this), this.cameraRefreshSignal = new l.HSCore.Util.Signal(this), this.tiltCorrectionSignal = new l.HSCore.Util.Signal
}), [{

    key: "init",
    value: function(e) {

        this._toolbarPlugin = e[HSFPConstants.PluginType.Toolbar], this._sparkPicImagePlugin = e[HSFPConstants.PluginType.SparkPicImage], this._injectToolbarFp(), this._signalHook.listen(this.cameraRefreshSignal, this._cameraRefresh, this), this._app.registerEnvironment(HSFPConstants.Environment.SparkPicEnv, new s.SparkPicEnv({

            app: this._app,
            dependencies: e
        }));
    var t = document.createElement("div");
    t.setAttribute("id", u.rootDivId), document.querySelector("#plugin-container").appendChild(t), this._appRef = (0, r.createRef)(), ReactDOM.render(React.createElement(c.AppContainer, {

        quitEnv: this.quitEnv.bind(this),
        ref: this._appRef
    }), document.getElementById(u.rootDivId))
}
}, {

key: "_cameraRefresh",
value: function(e) {

    var t, n = !1;
    switch (null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.fieldName) {

        case "x":
        case "y":
        case "z":
        n = !1
    }
n  &&  this.updateT3dCameraTiltCorrection(!1)
}
}, {

key: "updateT3dCameraTiltCorrection",
value: function(e) {

    var t = this._app.getActive3DView();
    t  &&  t.camera  &&  (t.camera.getT3dCamera().setEnableVerticalTiltCorrection(e), t.camera.entity.dirty()), this.tiltCorrectionSignal.dispatch(e)
}
}, {

key: "start",
value: function() {

    var e, t;
    this.camera = Object.values(this._app.floorplan.cameras).find((function(e) {

        return e.type   == =  p.HSApp.View.ViewModeEnum.FirstPerson
    })), this.cacheCameraData(this.camera), this._signalHook.listen(this.camera.signalFieldChanged, this.onCameraFieldChanged), localStorage.setItem(u.TOOL_BAR_NEW_RED_ICON, "false"), this._prevEnv = HSFPConstants.Environment.Default, this._app.activateEnvironment(HSFPConstants.Environment.SparkPicEnv), p.HSApp.App.getApp().userTrackLogger.push(u.userTrackId, {

    description: "进入灵图环境",
    group: HSFPConstants.LogGroupTypes.SparkPic
}, {

triggerType: d.LogTriggerType.START
}), this._app.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).autoSave(!0), null  ! ==   (e = this._appRef)  &&  void 0  ! ==   e  &&  e.current  &&  (this._appRef.current.updateView(!0), this.cameraRefreshSignal.dispatch()), this.updateT3dCameraTiltCorrection(null   == =  (t = this._app)  ||  void 0   == =  t  ||  null   == =  (t = t.getActive3DView())  ||  void 0   == =  t  ||  null   == =  (t = t.camera)  ||  void 0   == =  t  ||  null   == =  (t = t.getT3dCamera())  ||  void 0   == =  t ? void 0 : t.mEnableVerticalTiltCorrection)
}
}, {

key: "quitEnv",
value: function() {

    this.updateT3dCameraTiltCorrection(!1), this.recoverCameraData(), this._signalHook.unlistenAll(), this._app.activateEnvironment(this._prevEnv), this._appRef.current.updateView(!1), p.HSApp.App.getApp().userTrackLogger.push(u.userTrackId, {

        description: "退出灵图环境",
        group: HSFPConstants.LogGroupTypes.SparkPic
    }, {

    triggerType: d.LogTriggerType.END
})
}
}, {

key: "_injectToolbarFp",
value: function() {

    var e = this;
    if ("fp"   == =  p.HSApp.Config.TENANT) {

        var t = {

            order: 1,
            type: "button",
            label: "AI Styler",
            name: "toolBar_spark_pic",
            onclick: function() {

                return e.start()
            }
    };
this._toolbarPlugin.addItem(t, "toolBar_ai_tools", p.HSApp.UI.ToolbarIdEnum.DEFAULT_TOOLBAR_ID)
}
}
}, {

key: "onDeactive",
value: function() {

    ReactDOM.unmountComponentAtNode(document.getElementById(u.rootDivId))
}
}, {

key: "updateRoomType",
value: function() {

    this._appRef.current.updateSelectedRoomType()
}
}, {

key: "getRefreshSignal",
value: function() {

    return this.cameraRefreshSignal
}
}, {

key: "getTiltCorrectionSignal",
value: function() {

    return this.tiltCorrectionSignal
}
}, {

key: "cacheCameraData",
value: function(e) {

    this.cameraCache = e.dump()[0]
}
}, {

key: "recoverCameraData",
value: function() {

    Object.assign(this.camera, this.cameraCache)
}
}])
}()
}
