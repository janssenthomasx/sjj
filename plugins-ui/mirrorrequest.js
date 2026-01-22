/**
 * Module: MirrorRequest
 * Original ID: 953001
 * Exports: MirrorRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MirrorRequest = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294)),
u = n(635589);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function h(e, t, n, i) {

    var o = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.MirrorRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, o.default)(this, t),
        (i = d(this, t))._floorplan = void 0,
        i._direction = void 0,
        i._targets = void 0,
        i._mirrorInfo = void 0,
        i._floorplan = e.floorplan,
        i._direction = e.direction,
        i._mirrorInfo = n,
        i._reset(),
        i
    }
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = Object.values(this._floorplan.scene.layers);
            u.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(e), this.mirror(this._mirrorInfo), u.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), h(t, "onCommit", this, 3)([])
        }
}, {

key: "onUndo",
value: function() {

    h(t, "onUndo", this, 3)([]), this.refreshParametricModel()
}
}, {

key: "onRedo",
value: function() {

    h(t, "onRedo", this, 3)([]), this.refreshParametricModel()
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "_reset",
value: function() {

    this._targets = {

        layers: [],
        slabs: [],
        walls: [],
        structures: [],
        beams: [],
        sketchmodels: [],
        parametricopenings: [],
        faces: new Set,
        openings: [],
        contents: [],
        auxiliaryLines: []
    }
}
}, {

key: "_load",
value: function() {

    var e = this;
    this._reset(), this._floorplan.scene.forEachLayer((function(t) {

        e._targets.layers.push(t)
    })), this._floorplan.forEachSlab((function(t) {

    e._targets.slabs.push(t)
})), this._floorplan.forEachWall((function(t) {

e._targets.walls.push(t)
})), this._floorplan.forEachStructure((function(t) {

e._targets.structures.push(t)
})), this._floorplan.forEachBeam((function(t) {

e._targets.beams.push(t)
})), this._targets.layers.forEach((function(t) {

return Object.values(t.faces).forEach((function(t) {

    return e._targets.faces.add(t)
}))
})), this._floorplan.forEachOpening((function(t) {

e._targets.openings.push(t)
})), this._floorplan.forEachParametricOpenings((function(t) {

e._targets.parametricopenings.push(t)
})), this._floorplan.forEachContent((function(t) {

t.Class  ! ==   HSConstants.ModelClass.DAssembly  &&  t.Class  ! ==   HSConstants.ModelClass.DContent  &&  t.Class  ! ==   HSConstants.ModelClass.DExtruding  &&  t.Class  ! ==   HSConstants.ModelClass.DMolding  &&  t.Class  ! ==   HSConstants.ModelClass.DSweep  &&  (t._host instanceof u.HSCore.Model.PAssembly  ||  t._host instanceof u.HSCore.Model.PContent  ||  t._host instanceof u.HSCore.Model.Content  ||  (t instanceof u.HSCore.Model.NCustomizedSketchModel ? e._targets.sketchmodels.push(t) : e._targets.contents.push(t)))
})), this._targets.layers.forEach((function(t) {

Object.values(t.children).forEach((function(t) {

    t instanceof u.HSCore.Model.AuxiliaryLine  &&  e._targets.auxiliaryLines.push(t)
}))
}))
}
}, {

key: "mirror",
value: function(e) {

    if ([u.HSCore.Model.MirrorType.Horizontal, u.HSCore.Model.MirrorType.Vertical].includes(this._direction)) return this._load(), e.transLen  ! ==   1 / 0  &&  (this._targets.layers.forEach((function(t) {

        t.mirror(e)
    })), this._targets.slabs.forEach((function(t) {

    t.mirror(e)
})), this._targets.walls.forEach((function(t) {

t.mirror(e)
})), this._targets.structures.forEach((function(t) {

t.mirror(e)
})), this._targets.beams.forEach((function(t) {

t.mirror(e)
})), this._targets.faces.forEach((function(t) {

t.mirror(e)
})), this._targets.sketchmodels.forEach((function(t) {

t.mirror(e)
})), this._targets.openings.forEach((function(t) {

t.mirror(e)
})), this._targets.parametricopenings.forEach((function(t) {

t.mirror(e)
})), this._targets.contents.forEach((function(t) {

t.mirror(e)
})), this.flagMirrorBuilding(!0), this._floorplan.scene.forEachLayer((function(e) {

e.roomBuilder.build({

    spaceOptions: {

        splitData: {
        }
}
})
})), this.flagMirrorBuilding(!1), this._targets.auxiliaryLines.forEach((function(t) {

t.mirror(e)
})), this._targets.layers.forEach((function(e) {

var t;
Object.values(e.faces).forEach((function(e) {

    e.holes = e.holes.filter((function(e) {

        return e.type  ! ==   u.HSCore.Model.FaceHoleType.OpeningHole
    }))
}));
var n = null   == =  (t = e.prev)  ||  void 0   == =  t ? void 0 : t.holeBuilder.holes.map((function(e) {

    return e.source
})).filter((function(t) {

return u.HSCore.Util.Opening.isOpeningPartialInLayer(t, e)
}));
e.holeBuilder.buildAllWallHole(n), e.holeBuilder.buildAllSlabHole()
})), !0)
}
}, {

key: "flagMirrorBuilding",
value: function(e) {

    this._floorplan.scene.forEachLayer((function(t) {

        t.roomBuilder.mirrorBuilding = e
    }))
}
}, {

key: "refreshParametricModel",
value: function() {

    this._floorplan.forEachContent((function(e) {

        e instanceof u.HSCore.Model.NCustomizedParametricModel  &&  e.initModelDocument(e.parameters)
    }))
}
}, {

key: "getDescription",
value: function() {

    return "户型".concat("horizontal"   == =  this._direction ? "左右" : "上下", "翻转")
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ViewOperation
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
