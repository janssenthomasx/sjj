/**
 * Module: CmdDeleteCustomizedPMInstance
 * Original ID: 557000
 * Exports: CmdDeleteCustomizedPMInstance
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDeleteCustomizedPMInstance = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294));

function c(e, t, n) {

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
t.CmdDeleteCustomizedPMInstance = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = c(this, t))._instances = e,
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.context.transManager;
            this._request = e.createRequest(HSFPConstants.RequestType.DeleteCustomizedPMInstanceModel, [this._instances]), e.commit(this._request), this.mgr  &&  this.mgr.complete(this)
        }
}, {

key: "getDescription",
value: function() {

    return "删除自由造型模型"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
