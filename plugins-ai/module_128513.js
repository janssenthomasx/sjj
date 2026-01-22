/**
 * Module: module_128513
 * Original ID: 128513
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944));
t.default = function() {

    return (0, i.default)((function e(t) {

        (0, o.default)(this, e), this._userTrackLogger = void 0, this._pageId = void 0, this._ipcRenderer = void 0, this._app = void 0;
        var n = t.app;
        this._app = n, this._userTrackLogger = n.userTrackLogger, this._pageId = n.appParams.pageId, this._ipcRenderer = window.electron.ipcRenderer
    }), [{

        key: "monitor",
        value: function() {

            var e = this,
            t = HSApp.Config.LOG_SERVICE_API_SERVER,
            n = function() {

                try {

                    var n = e._userTrackLogger.getStoreLog(30);
                    e._ipcRenderer.send("monitor:heartbeat", {

                        type: "monitor",
                        pageId: e._pageId,
                        logServer: t,
                        userTrackLogs: JSON.parse(JSON.stringify(n))
                    })
            } catch (t) {

            ! function(t) {

                var n = "plugin client api send heartbeat error";
                e._app.errorLogger.push(n, {

                    errorStack: new Error(n),
                    description: n,
                    errorInfo: {

                        info: t,
                        path: {

                            file: "homestyler-tools-web/web/plugin/client/monitorCrash.ts",
                            functionName: "monitor()"
                        }
                }
        })
}(t)
}
};
window.addEventListener("beforeunload", (function() {

    e._ipcRenderer.send("monitor:beforeunload", {

        pageId: e._pageId
    })
})), document.addEventListener("visibilitychange", (function() {

e._ipcRenderer.send("monitor:visibilitychange", {

    pageId: e._pageId,
    hidden: document.hidden  ||  document.msHidden  ||  document.webkitHidden
})
})), setInterval((function() {

n()
}), 5e3)
}
}])
}()
}
