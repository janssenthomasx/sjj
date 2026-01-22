/**
 * Module: CmdResetLayerIndex
 * Original ID: 794218
 * Exports: CmdResetLayerIndex
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdResetLayerIndex = void 0;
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
t.CmdResetLayerIndex = function(e) {

    function t(e, n, i) {

        var r;
        return (0, a.default)(this, t),
        (r = c(this, t)).targetLayer = e,
        r.newPreLayer = n,
        r.newNextLayer = i,
        r._request = void 0,
        r._session = void 0,
        r
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            this._session = this.context.transManager.startSession();
            var e = this.context.transManager.createRequest(HSFPConstants.RequestType.RemoveConcealedWork, []);
            this.context.transManager.commit(e), this._request = this.context.transManager.createRequest(HSFPConstants.RequestType.ResetLayerIndex, [this.targetLayer, this.newPreLayer, this.newNextLayer]), this.context.transManager.commit(this._request), this._session.commit({

                mergeRequest: !0
            }), this.context.app.cmdManager.complete(this)
    }
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.LayerOperation
}
}, {

key: "getDescription",
value: function() {

    return "拖动楼层顺序"
}
}])
}(u.HSApp.Cmd.Command)
}
