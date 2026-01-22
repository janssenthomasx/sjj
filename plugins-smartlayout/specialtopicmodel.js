/**
 * Module: SpecialTopicModel
 * Original ID: 116348
 * Exports: SpecialTopicModel
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SpecialTopicModel = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294)),
u = n(536544),
d = n(635589),
p = n(518193);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}

function h(e, t, n, o) {

    var a = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), t, n);
    return 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.SpecialTopicModel = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = g(this, t))._signalHook = void 0,
        e._app = void 0,
        e._signalHook = new d.HSCore.Util.SignalHook(e),
        e._app = p.HSApp.App.getApp(),
        e
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function(e) {

            var n = this;
            h(t, "onExecute", this, 3)([]);
            var o = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.Welcome);
            o  &&  this._signalHook.listen(o.signalStatusChanged, (function() {

                return n._onChanged(e)
            }));
        var a = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.DesignTemplates);
        a  &&  this._signalHook.listen(a.signalStatusChanged, (function() {

            return n._onChanged(e)
        }));
    var i = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.UnderlayImg);
    i  &&  this._signalHook.listen(i.signalStatusChanged, (function() {

        return n._onChanged(e)
    }));
var r = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.WallAutoBuilder);
r  &&  this._signalHook.listen(r.signalStatusChanged, (function() {

    return n._onChanged(e)
}))
}
}, {

key: "_onChanged",
value: function(e) {

    p.HSApp.Catalog.Manager.showSpecialTopic({

        poolId: e.poolId,
        attributes: {

            COVER: e.coverUrl
        }
}), this.onDestroy()
}
}, {

key: "onDestroy",
value: function() {

    h(t, "onDestroy", this, 3)([]), this._removeWindowUrlParams(), this._signalHook.dispose()
}
}, {

key: "_removeWindowUrlParams",
value: function() {

    var e = p.HSApp.Util.Url.replaceParamsInUrl({

        actionType: "",
        poolId: "",
        coverUrl: ""
    });
p.HSApp.Util.Url.addWindowHistoryState("actionType", "", e), p.HSApp.Util.Url.addWindowHistoryState("poolId", "", e), p.HSApp.Util.Url.addWindowHistoryState("coverUrl", "", e)
}
}])
}(u.Action)
}
