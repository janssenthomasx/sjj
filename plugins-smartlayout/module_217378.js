/**
 * Module: module_217378
 * Original ID: 217378
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294));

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

        var o;
        return (0, a.default)(this, t),
        (o = c(this, t))._room = e,
        o._isCeilingOn = n,
        o
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            if (this._room.isFlagOff(HSCore.Model.RoomFlagEnum.ceilingOff)  ! ==   this._isCeilingOn) {

                var e = this.context.transManager.createRequest(HSFPConstants.RequestType.ToggleCeilingStatus, [this._room, this._isCeilingOn]);
                this.context.transManager.commit(e), this.mgr.complete(this)
            }
    }
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}])
}(HSApp.Cmd.Command)
}
