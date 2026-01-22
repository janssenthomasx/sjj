/**
 * Module: module_370585
 * Original ID: 370585
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = n(635589),
l = a(n(128513)),
s = a(n(349515));
t.default = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.app = void 0, this.isDownloadEntryShown = !1
    }), [{

        key: "init",
        value: function(e) {

            if (this.app = e.app, this.isDesktopClient()) {

                var t = new r.HSCore.Util.SignalHook(this),
                n = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.SignIn);
                t.listen(e.app.signalAppReady, this._onSignalWebAppReady).listen(n.signals.signalSigninSucceeded, this._onSignInStatusChanged), this._monitorCrash(this.app)
            }
    }
}, {

key: "showDownloadEntry",
value: function() {

    var e = document.querySelector("#client-download-container");
    if (!e) {

        (e = document.createElement("div")).id = "client-download-container";
        var t = document.querySelector("#ui-container");
        null  ==  t  ||  t.append(e), ReactDOM.render(React.createElement(s.default), e)
    }
this.isDownloadEntryShown  ||  (e.hidden = !1, this.isDownloadEntryShown = !0)
}
}, {

key: "hideDownloadEntry",
value: function() {

    var e = document.querySelector("#client-download-container");
    e  &&  this.isDownloadEntryShown  &&  (e.hidden = !0, this.isDownloadEntryShown = !1)
}
}, {

key: "checkDownloadDisplay",
value: function() {

    HSApp.App.getApp().activeEnvironmentId  ! ==   HSFPConstants.Environment.Default  ||  "fp"  ! ==   HSApp.Config.TENANT  ||  !adskUser.showClientDownloadEntry  ||  adskUser.isEnterprise  ||  window.electron ? this.hideDownloadEntry() : this.showDownloadEntry()
}
}, {

key: "_onSignInStatusChanged",
value: function() {

    try {

        if (this.isDesktopClient()) window.electron.ipcRenderer.send("SignInSucceed", {

            SignInSucceed: !0
        })
} catch (t) {

var e = "plugin client api send SignInSucceed error";
this.app.errorLogger.push(e, {

    errorStack: new Error(e),
    description: e,
    errorInfo: {

        info: t,
        path: {

            file: "homestyler-tools-web/web/plugin/client/handler.ts",
            functionName: "_onSignInStatusChanged()"
        }
}
})
}
}
}, {

key: "_onSignalWebAppReady",
value: function() {

    try {

        if (this.isDesktopClient()) {

            var e = window.electron,
            t = e.ipcRenderer,
            n = this.app.appParams.pageId,
            a = e.remote.getCurrentWebContents().id;
            t.send("SignalWebAppReady", {

                SignalWebAppReady: !0,
                idObj: {

                    pageId: n,
                    webContentId: a
                }
        })
}
} catch (e) {

var o = "plugin client api send SignalWebAppReady error";
this.app.errorLogger.push(o, {

    errorStack: new Error(o),
    description: o,
    errorInfo: {

        info: e,
        path: {

            file: "homestyler-tools-web/web/plugin/client/handler.ts",
            functionName: "_onSignalWebAppReady()"
        }
}
})
}
}
}, {

key: "isDesktopClient",
value: function() {

    return window.electron
}
}, {

key: "_monitorCrash",
value: function(e) {

    new l.default({

        app: e
    }).monitor()
}
}])
}()
}
