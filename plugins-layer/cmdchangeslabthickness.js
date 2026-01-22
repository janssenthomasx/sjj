/**
 * Module: CmdChangeSlabThickness
 * Original ID: 119682
 * Exports: CmdChangeSlabThickness
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdChangeSlabThickness = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294));

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, c() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function c() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (c = function() {

    return !!e
})()
}
t.CmdChangeSlabThickness = function(e) {

    function t(e, n, i) {

        var r;
        return (0, a.default)(this, t),
        (r = u(this, t)).app = e,
        r.slab = n,
        r.thickness = i,
        r
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            this.slab.thickness  ! ==   this.thickness  &&  (this._request = this.app.transManager.createRequest(HSFPConstants.RequestType.ChangeSlabThickness, [this.slab, this.thickness]), this.app.transManager.commit(this._request), this.mgr.complete(this))
        }
}, {

key: "onCleanup",
value: function() {
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}])
}(HSApp.Cmd.Command)
}
