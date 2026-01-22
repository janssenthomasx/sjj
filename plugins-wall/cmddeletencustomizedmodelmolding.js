/**
 * Module: CmdDeleteNCustomizedModelMolding
 * Original ID: 182988
 * Exports: CmdDeleteNCustomizedModelMolding
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDeleteNCustomizedModelMolding = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294)),
c = n(518193);

function u(e, t, n) {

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
t.CmdDeleteNCustomizedModelMolding = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = u(this, t))._molding = void 0,
        n._request = void 0,
        n._molding = Array.isArray(e) ? e : [e],
        n
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.context.transManager;
            this._request = e.createRequest(HSFPConstants.RequestType.DeleteNCustomizedModelMolding, [this._molding]), e.commit(this._request), this.mgr  &&  this.mgr.complete(this)
        }
}])
}(c.HSApp.Cmd.Command)
}
