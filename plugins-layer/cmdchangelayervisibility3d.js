/**
 * Module: CmdChangeLayerVisibility3d
 * Original ID: 967466
 * Exports: CmdChangeLayerVisibility3d
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdChangeLayerVisibility3d = void 0;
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
t.CmdChangeLayerVisibility3d = function(e) {

    function t(e, n) {

        var i,
        r = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2],
        o = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3];
        return (0, a.default)(this, t),
        (i = u(this, t)).context = e,
        i.layer = n,
        i.visible = r,
        i.singleLayerMode = o,
        i
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            this._request = this.context.transManager.createRequest(HSFPConstants.RequestType.ChangeLayerVisibility, [this.layer, this.visible, this.singleLayerMode]), this.context.transManager.commit(this._request), this.mgr.complete(this)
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
}])
}(HSApp.Cmd.Command)
}
