/**
 * Module: module_889127
 * Original ID: 889127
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

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = c(this, t)).contents = e  ||  [],
        a.show = n,
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this,
            t = this.context.transManager,
            n = this.contents.map((function(n) {

                return t.createRequest(HSFPConstants.RequestType.DisplayContent, [n, e.show])
            }), []),
        a = t.createRequest(HSConstants.RequestType.Composite, [n]);
        t.commit(a), this._updateHiddenModels()
    }
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "_updateHiddenModels",
value: function() {

    this.context.app.pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar).updateHiddenModels(this.show)
}
}, {

key: "getDescription",
value: function() {

    return "隐藏多个物品"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ViewOperation
}
}])
}(HSApp.Cmd.Command)
}
