/**
 * Module: CmdReplaceZooWeeRRModel
 * Original ID: 938282
 * Exports: CmdReplaceZooWeeRRModel
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdReplaceZooWeeRRModel = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
u = n(500992);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.CmdReplaceZooWeeRRModel = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = p(this, t))._catalogPlugin = void 0,
        e._app = HSApp.App.getApp(),
        e._catalogPlugin = e._app.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog),
        e
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e;
            null   == =  (e = this._catalogPlugin)  ||  void 0   == =  e  ||  e.signalIndependentHidden.listen(this._onPanelHidden, this), this._showReplacePanel()
        }
}, {

key: "onCleanup",
value: function() {

    var e, t;
    (null   == =  (e = this._catalogPlugin)  ||  void 0   == =  e  ||  e.signalIndependentHidden.unlisten(this._onPanelHidden, this), this._hiddenHandlerCalled)  ||  (null   == =  (t = this._catalogPlugin)  ||  void 0   == =  t  ||  t.closeIndependent(), this._panelHiddenHandler())
}
}, {

key: "_showReplacePanel",
value: function() {

    this._catalogPlugin.openReverseRenderReplacePanel({

        source: "customedRender",
        customTitle: "替换模型",
        queryProducts: function() {

            return NWTK.mtop.Catalog.customedRenderEnterPriseModelSearch()
        }
})
}
}, {

key: "onReceive",
value: function(e, n) {

    var a, o, i, r, c, u = !1;
    if (e   == =  HSFPConstants.CommandMessage.Content) this._replaceSelectedModel(this.context, n), u = !0;
    else u = (a = t, o = "onReceive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

        return c.apply(i, e)
    } : c)([e, n]);
return u
}
}, {

key: "_onPanelHidden",
value: function(e) {

    e.data  &&  e.data.keepOpening  ||  (this._hiddenHandlerCalled = !0, this._panelHiddenHandler(), this.mgr.complete(this))
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "canUndoRedoInCommand",
value: function() {

    return !0
}
}, {

key: "_panelHiddenHandler",
value: function() {

    var e = this._app.selectionManager,
    t = e.selected()[0];
    t  &&  e.unselect(t)
}
}, {

key: "_replaceSelectedModel",
value: function(e, t) {

    var n = e.selectionManager,
    a = e.transManager,
    o = n.selected()[0],
    i = a.createRequest(HSFPConstants.RequestType.ReplaceProduct, [o, t, {
        }]),
r = a.commit(i);
r  &&  (n.select(r), u.Message.success(ResourceManager.getString("successfully_replace"), {

    duration: 4e3
}))
}
}])
}(HSApp.Cmd.Command)
}
