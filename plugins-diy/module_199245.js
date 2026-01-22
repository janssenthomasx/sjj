/**
 * Module: module_199245
 * Original ID: 199245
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
c = n(300025);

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
        (n = d(this, t))._selections = e.selections,
        n._userinputPlugin = e.userinputPlugin,
        n._floorplan = e.floorplan,
        n._app = e.app,
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e, t = this,
            n = this.context.transManager.startSession();
            this.mgr.createCommand(HSFPConstants.CommandType.Copy, [{

                    selections: this._selections,
                    userinputPlugin: this._userinputPlugin,
                    floorplan: this._floorplan,
                    app: this._app
                }]).onExecute(), HSApp.Selection.Manager.unselectAll(), this._selections.forEach((function(n) {

            (0, c.isCopyPasteSupported)(n.Class)  &&  (e = t.context.transManager.createRequest(HSFPConstants.RequestType.DeleteProduct, [n]), t.context.transManager.commit(e))
        })), n.commit(), this.mgr.complete(this)
}
}, {

key: "onReceive",
value: function() {
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "getDescription",
value: function() {

    return "剪切物品"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
