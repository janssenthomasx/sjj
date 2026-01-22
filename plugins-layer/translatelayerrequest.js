/**
 * Module: TranslateLayerRequest
 * Original ID: 579416
 * Exports: TranslateLayerRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TranslateLayerRequest = void 0;
var a = i(n(420799)),
r = i(n(684190)),
o = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
u = i(n(713688)),
c = i(n(690294)),
d = n(635589),
p = n(876712);

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}

function g(e, t, n, i) {

    var a = (0, u.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.TranslateLayerRequest = function(e) {

    function t(e, n, i) {

        var a;
        return (0, r.default)(this, t),
        (a = f(this, t)).targetLayer = void 0,
        a.sketch2d = void 0,
        a.offset = void 0,
        a._targets = void 0,
        a._floorplan = void 0,
        a.targetLayer = n,
        a.offset = i,
        a._floorplan = e,
        a
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "doRequest",
        value: function() {

            this._reset(), this._collect(), this._translate()
        }
}, {

key: "_reset",
value: function() {

    this._targets = {

        layer: void 0,
        slabs: [],
        walls: [],
        structures: [],
        beams: [],
        sketchmodels: [],
        parametricopenings: [],
        faces: new Set,
        openings: [],
        contents: [],
        dcontents: [],
        auxiliaryLines: []
    }
}
}, {

key: "_collect",
value: function() {

    var e, t = this;
    this._targets.layer = this.targetLayer, (e = this._targets.slabs).push.apply(e, (0, a.default)(Object.values(this.targetLayer.floorSlabs))), this.targetLayer.forEachWall((function(e) {

        t._targets.walls.push(e)
    })), this.targetLayer.forEachStructure((function(e) {

    t._targets.structures.push(e)
})), this.targetLayer.forEachBeam((function(e) {

t._targets.beams.push(e)
})), Object.values(this.targetLayer.faces).forEach((function(e) {

return t._targets.faces.add(e)
})), this.targetLayer.forEachOpening((function(e) {

t._targets.openings.push(e)
})), this.targetLayer.forEachParametricOpening((function(e) {

t._targets.parametricopenings.push(e)
})), this.targetLayer.forEachContent((function(e) {

e instanceof d.HSCore.Model.DAssembly  ||  e instanceof d.HSCore.Model.DContent  ||  e instanceof d.HSCore.Model.DExtruding  ||  e instanceof d.HSCore.Model.DHole  ||  e instanceof d.HSCore.Model.DWindow  ||  e instanceof d.HSCore.Model.DSweep ? e.parent instanceof d.HSCore.Model.Layer  &&  t._targets.dcontents.push(e) : (e.host instanceof d.HSCore.Model.PAssembly  ||  e.host instanceof d.HSCore.Model.PContent  ||  e.host instanceof d.HSCore.Model.Content  ||  (e instanceof d.HSCore.Model.NCustomizedSketchModel ? t._targets.sketchmodels.push(e) : t._targets.contents.push(e)), e.host instanceof d.HSCore.Model.NCustomizedCeilingModel  &&  (e.host = null, t._targets.contents.push(e)))
})), Object.values(this._targets.layer.children).forEach((function(e) {

e instanceof d.HSCore.Model.AuxiliaryLine  &&  t._targets.auxiliaryLines.push(e)
}))
}
}, {

key: "_isLayerSlabsEdited",
value: function() {

    return (0, p.isLayerSlabsEdited)(this._targets.layer)
}
}, {

key: "_translate",
value: function() {

    var e = this.offset;
    this._isLayerSlabsEdited()  &&  new d.HSCore.Model.Geom.SplitHelper(this._targets.layer).reset(!0), this._targets.layer.translate(e), this._targets.layer.slabBuilder.translate(e), this._targets.walls.forEach((function(t) {

        t.translate(e)
    })), this._targets.structures.forEach((function(t) {

    t.translate(e)
})), this._targets.beams.forEach((function(t) {

t.translate(e)
})), this._targets.faces.forEach((function(t) {

t.translate(e)
})), this._targets.sketchmodels.forEach((function(t) {

t instanceof d.HSCore.Model.NCustomizedCeilingModel ? t.parent.removeChild(t) : (t instanceof d.HSCore.Model.NCustomizedBackgroundWall  ||  t instanceof d.HSCore.Model.NCustomizedPlatform)  &&  (t.x  +=  e.x, t.y  +=  e.y)
})), this._targets.openings.forEach((function(t) {

t.translate(e)
})), this._targets.parametricopenings.forEach((function(t) {

t.translate(e)
})), this._targets.contents.forEach((function(t) {

t.translate(e)
})), this._targets.dcontents.forEach((function(t) {

t.x  +=  e.x, t.y  +=  e.y
})), this._rebuildTargetLayer(), this._targets.auxiliaryLines.forEach((function(t) {

t.translate(e)
})), Object.values(this._targets.layer.faces).forEach((function(e) {

e.holes = e.holes.filter((function(e) {

    return e.type  ! ==   d.HSCore.Model.FaceHoleType.OpeningHole
}))
}));
var t = this._targets.layer.holeBuilder.holes.map((function(e) {

    return e.source
})).filter((function(e) {

return d.HSCore.Util.Opening.isCrossLayerOpening(e)
}));
return this._targets.layer.holeBuilder.buildAllWallHole(t), this._targets.layer.holeBuilder.buildAllSlabHole(), d.HSCore.Util.Opening.buildOpeningsInRelevantLayers(t, [this._targets.layer]), !0
}
}, {

key: "refreshParametricModel",
value: function() {

    this.targetLayer.forEachContent((function(e) {

        e instanceof d.HSCore.Model.NCustomizedParametricModel  &&  e.initModelDocument(e.parameters)
    }))
}
}, {

key: "_rebuildTargetLayer",
value: function() {

    var e = this.targetLayer.roomBuilder;
    e.mirrorBuilding = !0, e.build({

        spaceOptions: {

            splitData: {
            }
    }
}), e.mirrorBuilding = !1
}
}, {

key: "onCommit",
value: function() {

    var e = Object.values(this._floorplan.scene.layers);
    d.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(e), this.doRequest(), d.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), g(t, "onCommit", this, 3)([])
}
}, {

key: "onUndo",
value: function() {

    g(t, "onUndo", this, 3)([]), this.refreshParametricModel(), HSApp.App.getApp().selectionManager.unselectAll()
}
}, {

key: "onRedo",
value: function() {

    g(t, "onRedo", this, 3)([]), this.refreshParametricModel(), HSApp.App.getApp().selectionManager.unselectAll()
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "平移楼层"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.LayerOperation
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
