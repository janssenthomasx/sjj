/**
 * Module: TaskHander
 * Original ID: 488045
 * Exports: TaskHander
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TaskHander = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = n(584695),
l = n(57618),
s = n(286285);
t.TaskHander = function() {

    return (0, i.default)((function e() {

        var t = this;
        (0, a.default)(this, e), this._config = new Map, this.configReadySignal = new HSCore.Util.Signal, this._documentOpened = !1, this._configReady = !1, "fp"   == =  HSApp.Config.TENANT  &&  (0, s.getConfig)().then((function(e) {

            e  &&  (Object.keys(e).forEach((function(n) {

                var o = r.TaskConfig.load(e[n]);
                t._config.set(n, o)
            })), t._configReady = !0, t._handleDom(), t.configReadySignal.dispatch())
    }))
}), [{

    key: "config",
    get: function() {

        return this._config
    }
}, {

key: "getDefaultTaskConfig",
value: function() {

    var e = HSApp.Util.Url.getQueryStrings().taskcode;
    return e ? this.getTaskConfig(e) : null
}
}, {

key: "getTaskConfig",
value: function(e) {

    return this._config.get(e)
}
}, {

key: "init",
value: function() {

    var e = this;
    if ((0, s.isTaskLegal)()) {

        var t = !1;
        this._disableWelcome(), HSApp.App.getApp().signalDocumentOpened.listen((function() {

            t  ||  (t = !0, e._documentOpened = !0, e._handleDom())
        }))
}
}
}, {

key: "_disableWelcome",
value: function() {

    if (HSApp.Util.Url.getQueryStrings().taskcode) {

        var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Welcome);
        e.setShowWelcome(!1);
        var t = document.getElementsByClassName("welcomecontainer")[0];
        e.disableWalkthrough(), (t = document.getElementsByClassName("walkthrough-container")[0])  &&  (t.style.display = "none"), HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Guide).handler.setDisableGuide(!0), (t = document.getElementsByClassName("guideSystem")[0])  &&  (t.style.display = "none")
    }
}
}, {

key: "_handleDom",
value: function() {

    var e = HSApp.Util.Url.getQueryStrings().taskcode;
    if (e  &&  this._configReady  &&  this._documentOpened) {

        var t = HSApp.App.getApp(),
        n = this.getTaskConfig(e);
        if (n) {

            var o = t.pluginManager.getPlugin(HSFPConstants.PluginType.Welcome);
            n.showWelcome  &&  o.showWelcome()
        }
}
}
}, {

key: "_getTargetTask",
value: function() {

    var e = HSApp.Util.Url.getQueryStrings().taskcode;
    if (e) return l.TaskTemplate.find((function(t) {

        return t.taskCode   == =  e
    }))
}
}, {

key: "loadTaskCenter",
value: function() {

    var e, t, n, o = this._getTargetTask();
    o  &&  (null   == =  (e = o.preLoad)  ||  void 0   == =  e  ||  e.call(o), null   == =  (t = o.loadTask)  ||  void 0   == =  t  ||  t.call(o), null   == =  (n = o.showHint)  ||  void 0   == =  n  ||  n.call(o))
}
}, {

key: "nextStep",
value: function(e) {

    var t, n = this._getTargetTask();
    n  &&  (null   == =  (t = n.nextStep)  ||  void 0   == =  t  ||  t.call(n, e))
}
}])
}()
}
