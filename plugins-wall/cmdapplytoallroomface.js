/**
 * Module: CmdApplyToAllRoomFace
 * Original ID: 793893
 * Exports: CmdApplyToAllRoomFace
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdApplyToAllRoomFace = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294));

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
t.CmdApplyToAllRoomFace = function(e) {

    function t(e, n, i) {

        var o,
        r = !(arguments.length > 3  &&  void 0  ! ==   arguments[3])  ||  arguments[3];
        return (0, a.default)(this, t),
        (o = u(this, t)).entity = e,
        o.faceType = n,
        o.moldingType = i,
        o._applyFaceMolding = !1,
        o._applyFacePaper = !1,
        o.isApply = r,
        o
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e, n, i, a, o, r = this.context.transManager.startSession(),
            c = this.moldingType;
            if (!c  ||  "wallpaper"  ! ==   c) {

                var u = this.context.transManager.createRequest(HSFPConstants.RequestType.ApplyToAllRoomWallFaceMolding, [this.entity, c, this.isApply]);
                this.context.transManager.commit(u, !0), this._applyFaceMolding = !0
            }
        r.commit(), (e = t, n = "onExecute", i = this, a = 3, o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof o ? function(e) {

            return o.apply(i, e)
        } : o)([]), this.mgr.complete(this)
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    var e = "线条";
    this._applyFacePaper  &&  this._applyFaceMolding ? e = "墙面属性" : this._applyFaceMolding ? e = "cornice"   == =  this.moldingType ? "石膏线" : "踢脚线" : this._applyFacePaper  &&  (e = "材质");
    return (this.isApply ? "应用" : "清空") + e + "到所有房间墙面"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}])
}(HSApp.Cmd.CompositeCommand)
}
