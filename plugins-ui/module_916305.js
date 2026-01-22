/**
 * Module: module_916305
 * Original ID: 916305
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = n(635589),
s = n(282290),
l = n(974568),
c = n(263767);
t.default = function() {

    return (0, a.default)((function e() {

        (0, o.default)(this, e), this.signalHook = void 0, this.queryTerminateSignal = void 0, this.app = void 0, this._storage = void 0, this.bucket = "B", this.loginLoaded = !1
    }), [{

        key: "init",
        value: function(e) {

            var t = this;
            this.app = e.app, this.queryTerminateSignal = new r.HSCore.Util.Signal(this);
            var n = this.app.pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin");
            this.signalHook = new r.HSCore.Util.SignalHook(this), this.signalHook.listen(n.signalCheckPermissionsCompleted, (function() {

                t.loginLoaded = !0, t.createEntry()
            })).listen(this.app.environmentManager.signalEnvironmentActivated, this.onEnvironmentActivated), this._storage = new l.Storage, this.registerCmd(), "ezhome"   == =  HSApp.Config.TENANT ? this.createEntry() : this.getAICopilotABTest()
    }
}, {

key: "getAICopilotABTest",
value: function() {

    var e = this;
    HSApp.ABManager.register({

        scene: "abRAICopilotCountry",
        buckets: ["A", "B"],
        notFetch: "fp"  ! ==   HSApp.Config.TENANT,
        describe: "AI Desgin Copilot",
        default: "B",
        onLoad: function(t) {

            "A"   == =  (null  ==  t ? void 0 : t.bucket)  &&  (e.bucket = "A", e.createEntry())
        }
})
}
}, {

key: "createEntry",
value: function() {

    if (!document.getElementById("homegpt-container")  &&  ("fp"  ! ==   HSApp.Config.TENANT  ||  "A"   == =  this.bucket  &&  this.loginLoaded  &&  !adskUser.agentId  &&  !adskUser.isEnterpriseAgent)) {

        var e = document.querySelector("#plugin-container"),
        t = document.createElement("div");
        t.id = "homegpt-container", e.appendChild(t), ReactDOM.render(React.createElement(s.HomeGPTEntry, null), t)
    }
}
}, {

key: "onEnvironmentActivated",
value: function(e) {

    var t, n = e.data.newEnvironmentId;
    this.setVisibility(n  &&  [HSFPConstants.Environment.Render, HSFPConstants.Environment.Default].includes(n));
    var i = this.app.pluginManager.getPlugin("hsw.plugin.render.Plugin"),
    o = null   == =  (t = this.app.pluginManager.getPlugin("hsw.plugin.render.Plugin"))  ||  void 0   == =  t  ||  null   == =  (t = t.getHandler())  ||  void 0   == =  t ? void 0 : t.onRenderTypeChangeSignal;
    if (o)
    if (n  ==  HSFPConstants.Environment.Render) {

        this.signalHook.listen(o, this.onRenderTypeChanged);
        this.setVisibility("4"  !=  i.getImageType())
    } else this.signalHook.unlisten(o, this.onRenderTypeChanged)
}
}, {

key: "onRenderTypeChanged",
value: function(e) {

    this.setVisibility("video"  !=  e.data.renderType)
}
}, {

key: "setVisibility",
value: function(e) {

    var t, n, i = document.getElementById("homegpt-container");
    e ? i  &&  "block"  ! ==   (null  ==  i  ||  null   == =  (t = i.style)  ||  void 0   == =  t ? void 0 : t.display)  &&  (i.style.display = "block") : i  &&  "none"  ! ==   (null  ==  i  ||  null   == =  (n = i.style)  ||  void 0   == =  n ? void 0 : n.display)  &&  (i.style.display = "none")
}
}, {

key: "getSignalHook",
value: function() {

    return this.signalHook
}
}, {

key: "uninit",
value: function() {

    this.signalHook.unlistenAll()
}
}, {

key: "registerCmd",
value: function() {

    this.app.cmdManager.register([
        [HSFPConstants.CommandType.HomeGptSmartLayout, c.CmdHomeGptSmartLayout]
    ])
}
}, {

key: "collectRestoreData",
value: function(e) {

    this._storage.rooms = e, this._storage.undoData = HSApp.Util.ImportUtil.collectRestoreData([])
}
}, {

key: "onSmartLayout",
value: function(e) {

    var t = this.app.cmdManager.createCommand(HSFPConstants.CommandType.HomeGptSmartLayout, [this.app, c.ApplyTypeEnum.All, this._storage, e]);
    this.app.cmdManager.execute(t)
}
}, {

key: "restoreLayout",
value: function() {

    var e = this;
    if (this._storage.rooms  &&  this._storage.rooms.length > 0) this._storage.rooms.forEach((function(t) {

        var n = e.app.cmdManager.createCommand(HSFPConstants.CommandType.CmdRestoreTemplate, [e.app, e._storage.undoData, t, e._storage.proxyObjectsMap]);
        e.app.cmdManager.execute(n), e.app.cmdManager.complete(n)
    }));
else {

    var t = this.app.cmdManager.createCommand(HSFPConstants.CommandType.CmdRestoreTemplate, [this.app, this._storage.undoData, void 0, this._storage.proxyObjectsMap]);
    this.app.cmdManager.execute(t), this.app.cmdManager.complete(t)
}
}
}, {

key: "queryTerminate",
value: function() {

    return this.queryTerminateSignal
}
}])
}()
}
