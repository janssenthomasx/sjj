/**
 * Module: module_69833
 * Original ID: 69833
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
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.default = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = c(this, t))._invisibleContents = [],
        e._invisibleWalls = [],
        e
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = HSApp.Util.Design.getHiddenModelsInEnv();
            if (e.length) {

                var t = [],
                n = this.context.transManager;
                e.forEach((function(e) {

                    t.push(n.createRequest(HSFPConstants.RequestType.DisplayContent, [e, !0]))
                }));
            var a = n.createRequest(HSConstants.RequestType.Composite, [t]);
            n.commit(a), this._clearAllHiddenModels(e), this.mgr.complete(this)
        }
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "_clearAllHiddenModels",
value: function(e) {

    this.context.app.pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar).clearAllHiddenModels(e)
}
}, {

key: "getDescription",
value: function() {

    return "显示隐藏物品"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ViewOperation
}
}])
}(HSApp.Cmd.Command)
}
