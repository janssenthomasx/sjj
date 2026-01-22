/**
 * Module: CmdRenameLayer
 * Original ID: 193957
 * Exports: CmdRenameLayer
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdRenameLayer = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
u = n(518193);

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.CmdRenameLayer = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = c(this, t))._layer = e,
        i._name = n,
        i._request = void 0,
        i
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            this._request = this.context.transManager.createRequest(HSFPConstants.RequestType.RenameLayer, [this._layer, this._name]), this.context.transManager.commit(this._request), this.mgr.complete(this)
        }
}, {

key: "onCleanup",
value: function() {
}
}, {

key: "canUndoRedo",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "重命名楼层"
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.LayerOperation
}
}])
}(u.HSApp.Cmd.Command)
}
