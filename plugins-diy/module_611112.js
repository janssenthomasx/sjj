/**
 * Module: module_611112
 * Original ID: 611112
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
s = a(n(690294)),
c = n(635589);

function d(e, t, n) {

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

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = d(this, t))._userinputPlugin = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.UserInput),
        n._isComplete = !0,
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = HSApp.Selection.Manager.selected();
            if (this._isValid(e)) {

                var t = this.mgr,
                n = !1;
                1   == =  e.length  &&  (e[0] instanceof c.HSCore.Model.Content  &&  e[0].contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_tubeLamp)  ||  e[0] instanceof c.HSCore.Model.Door  ||  e[0] instanceof c.HSCore.Model.Window  ||  e[0] instanceof c.HSCore.Model.CornerWindow  ||  e[0] instanceof c.HSCore.Model.ParametricOpening)  &&  (n = !0);
                var a = {

                    ignoreSnapOffset: !0,
                    cyclicExecutive: n,
                    completeSequenceOnCancel: n
                },
            o = t.createCommand(HSFPConstants.CommandType.DuplicateSequence, [e, this._userinputPlugin, a]);
            t.execute(o), this.mgr.complete(this)
        } else this.mgr.cancel(this)
}
}, {

key: "_isValid",
value: function(e) {

    return !(!e  ||  0   == =  e.length)  &&  e.every((function(e) {

        return e.instanceOf(HSConstants.ModelClass.NgContent)  ||  e.instanceOf(HSConstants.ModelClass.NgSoftCloth)  ||  e.instanceOf(HSConstants.ModelClass.NgGroup)
    }))
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "canSuspend",
value: function() {

    return !1
}
}, {

key: "getDescription",
value: function() {

    return "复制物品"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
