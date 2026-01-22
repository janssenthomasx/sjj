/**
 * Module: LayerSketch2dBuilder
 * Original ID: 57362
 * Exports: LayerSketch2dBuilder
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LayerSketch2dBuilder = void 0;
const i = o(55256),
n = o(77756),
r = o(44783),
a = o(41861),
s = o(33797);
class l extends n.ExtraordinarySketch2dBuilder {

    constructor(e) {

        super(e),
        this.layer = e,
        this.faceHoleIDMp = new Map;
        const t = r.LayerSketchUtil.createLayerSketch2dData(e);
        a.Logger.console.assert(!!t, "Generate Layer Sketch failed!");
        const o = this.generateSketch(t.background, t.holes, t.guideLines);
        e.setSketch(o),
        this._sketch2d = Object.assign({
        }, o),
    t  &&  this._establishHoleFaceMap(t.holes)
}
generateSketch(e, t, o) {

    return this._sketch2d = {

        background: e,
        faces: [],
        guidelines: o
    },
this.addRegions(t),
this._sketch2d
}
update(e, t, o) {

    super.update(e, t, o)
}
updateAppendix() {

    this.updateLayer()
}
updateLayer() {

    this._completeUpdate(),
    this._updateSlabs()
}
_getPreBuildFaceRegions(e) {

    return this._sketch2d ? this._sketch2d.faces.filter((e => e.topos.includes(l.HoleTopoTag))).map((t => t.toBuilderRegion(e))) : []
}
_completeUpdate() {

    if (!this._sketch2d) return;
    const e = this._sketch2d.faces.filter((e => e.topos.includes(l.HoleTopoTag)));
    this.mergeFaces(e)
}
_updateSlabs() {

    const e = this._extractSlabHoles();
    this.layer.slabSketch2dHoles = e,
    this.layer.slabSketch2dGuildLines = this._sketch2d ? this._sketch2d.guidelines : [];
    const t = this._extractSlabProfile(),
    o = this.layer.prev;
    o  &&  o.slabBuilder.buildCeilingFromSketch2d(t),
    this.layer.slabBuilder.buildFloorFromSketch2d(t),
    s.TgSlab.updateLayerSlabFaces(this.layer),
    Object.values(this.layer.floorSlabs).forEach((e => {

        const t = [...Object.values(e.topFaces), ...Object.values(e.bottomFaces)];
        this.layer.holeBuilder.updateSlabHole(t.map((e => e.id)), e)
    }))
}
_extractSlabHoles() {

    var e;
    return ((null   == =  (e = this._sketch2d)  ||  void 0   == =  e ? void 0 : e.faces.filter((e => e.topos.includes(l.HoleTopoTag))))  ||  []).map((e => {

        const t = e.outerLoop.toMathLoop();
        return t.isAnticlockwise()  ||  t.reverse(), {

            loop: t,
            id: this.faceHoleIDMp.get(e.id)  ||  e.id
        }
}))
}
_extractSlabProfile() {

    var e;
    return (null   == =  (e = this._sketch2d)  ||  void 0   == =  e ? void 0 : e.background.regions)  ||  []
}
_establishHoleFaceMap(e) {

    e.forEach((e => {

        var t;
        const o = null   == =  (t = this._sketch2d)  ||  void 0   == =  t ? void 0 : t.faces.find((t => {

            const o = t.outerLoop.toMathLoop(),
            n = i.MathAlg.PositionJudge.loopToLoop(o, new i.Loop(e.outer.map((e => e.curve))));
            return [i.MathAlg.LoopLoopPositonType.EQUAL, i.MathAlg.LoopLoopPositonType.IN].includes(n)
        }));
    o  &&  this.faceHoleIDMp.set(o.id, e.id)
}))
}
}
t.LayerSketch2dBuilder = l,
l.HoleTopoTag = "slabhole"
}
