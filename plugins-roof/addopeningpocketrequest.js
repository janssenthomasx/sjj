/**
 * Module: AddOpeningPocketRequest
 * Original ID: 695716
 * Exports: AddOpeningPocketRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.AddOpeningPocketRequest = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = n(635589),
c = n(114357);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.AddOpeningPocketRequest = function(e) {

    function t(e, n, a) {

        var o;
        return (0, r.default)(this, t),
        (o = d(this, t)).opening = void 0,
        o.contentMeta = n,
        o.materialMeta = a,
        o.opening = e,
        o.savedPocket = void 0,
        o.restoredPocket = void 0,
        o
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this,
            t = this.opening.getPocket();
            t  &&  (this.savedPocket = t, this.opening.removePocket());
            var n = (0, c.getPocketMaterialMeta)(this.opening);
            if (this.contentMeta) {

                var a = u.HSCore.Model.Pocket.create(this.contentMeta);
                n ? a.material = u.HSCore.Material.Material.create(n) : this.materialMeta  &&  (a.material = u.HSCore.Material.Material.create(this.materialMeta)), this._addPocket(a)
            }
        this.opening.dirtyGeometry();
        var r = this.opening.getHost();
        r  &&  Array.isArray(r.faceList)  &&  r.faceList.every((function(e) {

            return e instanceof u.HSCore.Model.Face
        }))  &&  r.faceList.forEach((function(t) {

        [u.HSCore.Model.WallFaceType.back, u.HSCore.Model.WallFaceType.front, u.HSCore.Model.WallFaceType.left, u.HSCore.Model.WallFaceType.right].includes(u.HSCore.Util.Face.getFaceType(t))  &&  (t.dirtyGeometry(), r instanceof u.HSCore.Model.Wall  &&  (e.opening instanceof u.HSCore.Model.Opening  ||  e.opening instanceof u.HSCore.Model.ParametricOpening)  &&  e.opening.linkFaces.forEach((function(e) {

            return u.HSCore.Util.Molding.reAddFaceMolding(e)
        })))
}))
}
}, {

key: "_addPocket",
value: function(e) {

    this.opening.addPocket(e), this.opening instanceof u.HSCore.Model.Door  &&  (0, c.updateDoorSideFaceMaterial)(this.opening, e.side)
}
}, {

key: "onUndo",
value: function() {

    this.restoredPocket = this.opening.getPocket(), this.opening.removePocket(), this.savedPocket  &&  this._addPocket(this.savedPocket)
}
}, {

key: "onRedo",
value: function() {

    this.opening.removePocket(), this.restoredPocket  &&  this._addPocket(this.restoredPocket)
}
}])
}(u.HSCore.Transaction.Request),
t.default = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = d(this, t)).entity = e,
        n._addOpeningType = !1,
        n
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function(e, t) {

            var n = this.context.transManager,
            a = n.createRequest(HSFPConstants.RequestType.AddOpeningPocket, [this.entity, e, t]);
            n.commit(a), e  &&  (this._addOpeningType = !0)
        }
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "getDescription",
value: function() {

    return (this._addOpeningType ? "打开" : "关闭") + "门/垭口套线"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}, {

key: "getMode",
value: function() {

    var e = "hole";
    return this.entity instanceof u.HSCore.Model.Window ? e = "window" : this.entity instanceof u.HSCore.Model.Door  &&  (e = "door"), e
}
}])
}(HSApp.Cmd.Command)
}
