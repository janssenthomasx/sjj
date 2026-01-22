/**
 * Module: module_317480
 * Original ID: 317480
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(796219)),
o = a(n(751224)),
i = a(n(420799)),
s = a(n(684190)),
l = a(n(999944)),
u = n(635589),
c = n(186005),
d = n(693131),
p = n(902064),
f = n(980820),
g = n(911026),
h = n(686774),
v = a(n(756379));
t.default = function() {

    return (0, l.default)((function e() {

        (0, s.default)(this, e), this.signalHook = void 0, this.propertyBarHandler = new c.PropertyBarHandler, this.app = void 0, this.catalogPlugin = void 0, this.stairTypes = void 0
    }), [{

        key: "init",
        value: function(e, t) {

            this.app = e.app, this.catalogPlugin = t[HSFPConstants.PluginType.Catalog], this.signalHook = new u.HSCore.Util.SignalHook(this), this.registerCommands(), this.registerRequests(), this.bindHooks(t)
        }
}, {

key: "uninit",
value: function() {

    this.unbindHooks()
}
}, {

key: "bindHooks",
value: function(e) {

    var t = e[HSFPConstants.PluginType.PropertyBar],
    n = e["hsw.brand.ezhome.firstlogin.Plugin"];
    this.signalHook.listen(t.signalPopulatePropertyBar, this.onPopulatePropertyBar).listen(n.signalUserRightsCompleted, this.onCheckPermissionsCompleted)
}
}, {

key: "onCheckPermissionsCompleted",
value: function() {

    var e = this.app.selectionManager.selected();
    (null  ==  e ? void 0 : e.length) > 0  &&  this.app.signalPropertyBarRefresh.dispatch()
}
}, {

key: "onPopulatePropertyBar",
value: function(e) {

    this.propertyBarHandler.getProperty(e)
}
}, {

key: "unbindHooks",
value: function() {

    this.signalHook.unlistenAll()
}
}, {

key: "registerCommands",
value: function() {

    var e = HSFPConstants.CommandType;
    this.app.cmdManager.register([
        [e.ChangeParametricStairProperty, f.ChangeParametricStairPropertyCmd],
        [e.ReplaceParametricStairMaterial, e.OpenIndependentPanel, g.changeParameticStairMaterialAdapter],
        [e.ReplaceParametricStair, h.CmdReplaceParametricStair]
    ])
}
}, {

key: "registerRequests",
value: function() {

    this.app.transManager.register([
        [HSFPConstants.RequestType.ChangeParametricStairProperty, d.ChangeParametricStairPropertyRequest],
        [HSFPConstants.RequestType.ReplaceParametricStair, p.ReplaceParametricStairRequest]
    ])
}
}, {

key: "fetchStairTypes",
value: function() {

    var e = this;
    this.stairTypes = [];
    var t = {

        categoriesIds: "fp"   == =  HSApp.Config.TENANT ? "9f6cd653-c1e0-434b-b10a-97076baf1c05" : "cf42e541-46e6-4612-ac85-854d3f09f1fc",
        limit: 100,
        order: "desc",
        sort: "default",
        branch: "",
        treeId: "fp"   == =  HSApp.Config.TENANT ? "140841be-6e42-511a-b336-d9f6a17a5a3e" : "f5a8155d-3340-35e4-9f57-68572d392bbd"
    };
v.default.searchProducts(t).then((function(t) {

    var n, a;
    (null  ==  t  ||  null   == =  (n = t.data)  ||  void 0   == =  n  ||  null   == =  (n = n.items)  ||  void 0   == =  n ? void 0 : n.length) > 0  &&  (a = e.stairTypes).push.apply(a, (0, i.default)(t.data.items))
}))
}
}, {

key: "getStairTypes",
value: function() {

    return this.stairTypes
}
}, {

key: "replaceStair",
value: function(e, t) {

    var n = this;
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Propertybar, "change_parametric_stair_type_event", {

        seekId: t
    }), LiveHint.show(ResourceManager.getString("carousel_panel_viewer_pick_all_loading"), void 0, null, {

    status: LiveHint.statusEnum.loading
}), setTimeout((function() {

u.HSCatalog.Manager.instance().getProductBySeekId(t).then(function() {

    var t = (0, o.default)(r.default.mark((function t(a) {

        var o, i;
        return r.default.wrap((function(t) {

            for (;;) switch (t.prev = t.next) {

                case 0:
                o = n.app.cmdManager, i = o.createCommand(HSFPConstants.CommandType.ReplaceParametricStair, [e, a], {
                }), n.app.cmdManager.execute(i), LiveHint.hide();
            case 1:
            case "end":
            return t.stop()
        }
}), t)
})));
return function(e) {

    return t.apply(this, arguments)
}
}())
}), 200)
}
}])
}()
}
