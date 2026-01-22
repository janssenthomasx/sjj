/**
 * Module: module_508198
 * Original ID: 508198
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(772479));
(t.default = function() {

    function e() {

        (0, r.default)(this, e), this._is2dViewActivated = !1, this._is3dViewActivated = !1, this._watchingCmds = [], this._watchingCmdTypes = [HSFPConstants.CommandType.MoveNGWall, HSFPConstants.CommandType.MoveNGWallPoint], this.signal3dPerformanceChanged = new HSCore.Util.Signal(this), this.lowFpsThreshold = 20, this.showPerformanceLowHint = !0, this.showPerformanceStartupHint = !0
    }
return (0, o.default)(e, [{

        key: "_webgl2dView",
        get: function() {

            return this._app.getActive2DView()
        }
}, {

key: "_webgl3dView",
get: function() {

    return this._app.getActive3DView()
}
}, {

key: "init",
value: function(e, t, n) {

    this._app = e, this._localStorage = n, this._is2dViewActivated = e.is2DViewActive(), this._is3dViewActivated = e.is3DViewActive();
    var a = this._app.cmdManager;
    this._app.signalViewActivated.listen(this.onViewActive, this), a.signalCommandStarted.listen(this.onCommandRunning, this), a.signalCommandResumed.listen(this.onCommandRunning, this), a.signalCommandSuspending.listen(this.onCommandStopped, this), a.signalCommandTerminating.listen(this.onCommandStopped, this), this._statsMonitor = new i.default(this._app, 30), this._statsMonitor.signalFpsCounted.listen(this._onFpsCounted, this)
}
}, {

key: "onViewActive",
value: function(e) {

    this._is2dViewActivated = this._app.is2DViewActive(), this._is3dViewActivated = this._app.is3DViewActive()
}
}, {

key: "onCommandRunning",
value: function(e) {

    this._freezeView(e, !0)
}
}, {

key: "onCommandStopped",
value: function(e) {

    this._freezeView(e, !1)
}
}, {

key: "_freezeView",
value: function(e) {

    var t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1];
    if (this._is2dViewActivated  &&  this._webgl3dView) {

        if (!this._isWatchingCommand(e.data.cmd)) return;
        t ? this._webgl3dView.freeze() : this._webgl3dView.unfreeze()
    } else if (this._is3dViewActivated  &&  this._webgl2dView) {

    if (!this._isWatchingCommand(e.data.cmd)) return;
    t ? this._webgl2dView.freeze() : this._webgl2dView.unfreeze()
}
}
}, {

key: "_isWatchingCommand",
value: function(e) {

    var t = !1;
    return this._watchingCmds.forEach((function(n) {

        t  ||  e instanceof n  &&  (t = !0)
    })), this._watchingCmdTypes.forEach((function(n) {

    n   == =  e.type  &&  (t = !0)
})), (e.type   == =  HSFPConstants.CommandType.MoveContent  &&  e.content  &&  e.content.instanceOf(HSConstants.ModelClass.NgCornerWindow)  ||  e.type   == =  HSFPConstants.CommandType.PlaceProduct  &&  e.output  &&  e.output.instanceOf(HSConstants.ModelClass.NgCornerWindow)  ||  e.type   == =  HSFPConstants.CommandType.ResizeContent  &&  e.output  &&  e.output.instanceOf(HSConstants.ModelClass.NgOpening)  ||  e.type   == =  HSFPConstants.CommandType.ResizeContents  &&  e.output  &&  e.output.some((function(e) {

return e.instanceOf(HSConstants.ModelClass.NgOpening)
})))  &&  (t = !0), t
}
}, {

key: "_isWatchingCommandType",
value: function(e) {

    return this._watchingCmdTypes.some((function(t) {

        return t   == =  e
    }))
}
}, {

key: "_onPopulateStatusBar",
value: function(e) {

    if (this._app.activeEnvironmentId  ! ==   HSFPConstants.Environment.FaceMaterial) {

        var t = e.data.rightItems;
        this._initStatusBarItems().forEach((function(e) {

            return t.push(e)
        }))
}
}
}, {

key: "_initStatusBarItems",
value: function() {

    var t = [];
    if (this._app.is3DViewActive()  &&  HSApp.Config.RENDER_SPEED_SWITCH_ENABLED) {

        var n = {

            id: "performance3dWidget",
            type: StatusBarItemTypeEnum.Performance3dWidget,
            order: 1e3,
            data: {

                level: HSApp.App.getApp().appSettings.renderSpeedLevel,
                onLevelSelected: function(e) {

                    appSettingsUtil.renderSpeedLevel = e, appSettingsUtil.save()
                },
            onNoMoreShowStartupHint: function() {

                this.showPerformanceStartupHint = !1, this._setShowStartupPerformanceHint(!1)
            }.bind(this),
        onSessionlyNomoreShowStartupHint: function() {

            this.showPerformanceStartupHint = !1
        }.bind(this),
    onNoMoreShowFpsLowHint: function() {

        this.showPerformanceLowHint = !1, this._setShowPerformanceLowHint(!1), this._statsMonitor.stop()
    }.bind(this),
signal3dPerformanceChanged: this.signal3dPerformanceChanged
}
};
t.push(n), e._firstCreated  &&  (this.showPerformanceStartupHint = this._showStartupPerformanceHint(), this.showPerformanceLowHint = this._showPerformanceLowHint()), this.showPerformanceStartupHint  &&  setTimeout(function() {

    this.signal3dPerformanceChanged.dispatch({

        status: "low",
        startup: "true"
    })
}.bind(this), 100), e._firstCreated  &&  this.showPerformanceLowHint  &&  setTimeout(function() {

this._statsMonitor.start()
}.bind(this), 100), e._firstCreated = !1
}
return t
}
}, {

key: "_showStartupPerformanceHint",
value: function() {

    return this._showPerformanceHintImpl("startup_performance_hint")
}
}, {

key: "_setShowStartupPerformanceHint",
value: function(e) {

    this._localStorage.set("startup_performance_hint", e)
}
}, {

key: "_showPerformanceLowHint",
value: function() {

    return this._showPerformanceHintImpl("low_performance_hint")
}
}, {

key: "_setShowPerformanceLowHint",
value: function(e) {

    this._localStorage.set("low_performance_hint", e)
}
}, {

key: "_showPerformanceHintImpl",
value: function(e) {

    var t = this._localStorage.get(e);
    return !1  ! ==   t  &&  "false"  ! ==   t
}
}, {

key: "_onFpsCounted",
value: function(e) {

    if (this.showPerformanceLowHint) {

        var t = e.data.fpsArray;
        if (!(t.length  <=  0)) {

            for (var n = 0, a = 0, r = t.length; a < r; a++) t[a] < this.lowFpsThreshold  &&  n++;
            n / t.length > .5  &&  this.signal3dPerformanceChanged.dispatch({

                status: "low"
            })
    }
}
}
}])
}())._firstCreated = !0
}
