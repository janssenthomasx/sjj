/**
 * Module: module_971992
 * Original ID: 971992
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(776936));
t.default = function() {

    return (0, r.default)((function e(t) {

        var n = this;
        (0, a.default)(this, e), this._app = void 0, this.logger = void 0, this.eventLogger = void 0, this.metricsInfo = void 0, this._cmdArray = void 0, this._graphicsConfig = void 0, this._clientData = void 0, this._machineInfo = void 0, this._app = t, this.logger = log.logger("hsw.metrics.performance"), this.logger.silence = !0, this.eventLogger = log.logger("hsw.metrics.behavior"), this.eventLogger.silence = !0, this.metricsInfo = new o.default(t);
        var i = new HSCore.Util.SignalHook(this);
        if (this._cmdArray = [], this._graphicsConfig = null, this._clientData = null, this._machineInfo = this._getMachineInfo(), this._getGraphicsConfig(), i.listen(this._app.cmdManager.signalCommandStarted, this._onCommandRunning), window.electron) {

            var r = window.electron.ipcRenderer,
            s = window.location.origin + "/fpsCpuData";
            r.on(s, (function(e, t) {

                n._clientData = t
            }))
    }
}), [{

    key: "log",
    value: function(e) {

        var t = this._app.activeView.name,
        n = this._app.getActive3DView(),
        i = n  &&  n.renderingMgr.getRenderTime(),
        a = {

            cmd: this._cmdArray,
            userId: adskUser.uid,
            assetId: this._app.floorplan.designMetadata.get("designId"),
            browsersInfo: navigator.userAgent,
            machineInfo: this._machineInfo,
            graphicsConfig: this._graphicsConfig,
            fps: e,
            renderTime: i,
            view: t,
            memory: this.metricsInfo.memory(),
            graphics: this.metricsInfo.graphics(),
            selected: this._app.selectionManager.selected().map((function(e) {

                return e.ID
            })),
        publishVersion: window.publishVersion,
        publishVersionByType: window.publishVersionByType,
        environmentId: this._app.activeEnvironmentId,
        clientData: {
        }
};
this._clientData  &&  (a.clientData = this._clientData), this.logger.info(JSON.stringify(a), !0)
}
}, {

key: "logCommand",
value: function(e) {

    var t = {

        commandlist: e,
        timestamp: new Date(Date.now()),
        sessionId: adskUser.sid,
        userId: adskUser.uid,
        designId: this._app.designMetadata.get("designId")
    };
this.eventLogger.info(JSON.stringify(t), !0)
}
}, {

key: "_onCommandRunning",
value: function(e) {

    this._cmdArray.unshift({

        cmd: e.data.cmd.type,
        startTime: (new Date).toISOString()
    }), this._cmdArray.length > 5  &&  (this._cmdArray.length = 5)
}
}, {

key: "_getGraphicsConfig",
value: function() {

    try {

        if (!this._graphicsConfig) {

            var e = this._app.getWebglInfo();
            this._graphicsConfig = {

                webglName: e.graphicsCard,
                graphicsCardName: e.webglName
            }
    }
} catch (e) {
}
}
}, {

key: "_getMachineInfo",
value: function() {

    var e = /\(([^()]+)\)/g.exec(navigator.userAgent)[0]  ||  "";
    return e = e.substr(1, e.length - 2)
}
}])
}()
}
