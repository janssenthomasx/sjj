/**
 * Module: module_677377
 * Original ID: 677377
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
var u = HSApp.Util.Core.define("hsw.plugin.customizedmodeling.cmd"),
p = t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = c(this, t))._meta = e,
        a._customizedModel = n,
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.context.transManager;
            this._request = e.createRequest(HSFPConstants.RequestType.AddCustomizedModelLightSlot, [this._meta, this._customizedModel]), e.commit(this._request), this.mgr  &&  this.mgr.complete(this)
        }
}])
}(HSApp.Cmd.Command);
u.CmdAddCustomizedModelLightSlot = p
}
