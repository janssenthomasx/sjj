/**
 * Module: module_273908
 * Original ID: 273908
 */

(e, t, n) => {

    var i = n(420799),
    a = n(684190),
    o = n(999944),
    r = n(126007),
    l = n(474653),
    s = n(713688),
    c = n(690294);

    function u(e, t, n) {

        return t = l(t),
        r(e, d() ? Reflect.construct(t, n  ||  [], l(e).constructor) : t.apply(e, n))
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
var p = n(635589).HSCore,
g = function(e) {

    "use strict";

    function t(e, n, i) {

        var o;
        return a(this, t),
        (o = u(this, t)).entity = e,
        o.faceType = n,
        o.moldingType = i,
        o._applyFaceMolding = !1,
        o._applyFacePaper = !1,
        o
    }
return c(t, e),
o(t, [{

        key: "_getRoomFaces",
        value: function(e) {

            var t = e.spaceInfos  ||  [],
            n = [];
            return t.forEach((function(e) {

                return n.push.apply(n, i(e.structureFaces))
            })), Array.from(new Set(n)).filter((function(t) {

            return t.id  ! ==   e.id
        }))
}
}, {

key: "onExecute",
value: function() {

    var e, n, i, a, o, r = this.context.transManager.startSession(),
    c = this.faceType,
    u = this.moldingType;
    if (!u  ||  "wallpaper"   == =  u) {

        if (this.entity.getMaster() instanceof p.Model.NCustomizedBeam) {

            var d = this.context.transManager.createRequest(HSFPConstants.RequestType.ApplyToAllBeamFacePaper, [this.entity, c]);
            this.context.transManager.commit(d, !0)
        } else {

        var g = this.context.transManager.createRequest(HSFPConstants.RequestType.ApplyMixPaintToFaces, [this.entity.material.mixpaint, this._getRoomFaces(this.entity)]);
        this.context.transManager.commit(g, !0)
    }
this._applyFacePaper = !0
}
if (!u  ||  "wallpaper"  ! ==   u) {

    var h = this.context.transManager.createRequest(HSFPConstants.RequestType.ApplyToAllWallFaceMolding, [this.entity, u]);
    this.context.transManager.commit(h, !0), this._applyFaceMolding = !0
}
r.commit(), (e = t, n = "onExecute", i = this, o = s(l(1 & (a = 3) ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof o ? function(e) {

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
    var t = "所有墙面";
    return this.entity.getMaster() instanceof p.Model.NCustomizedBeam  &&  (t = "所有梁面"), "应用" + e + "到当前房间" + t
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}])
}(HSApp.Cmd.CompositeCommand);
e.exports = {

    CmdApplyToAllFace: g
}
}
