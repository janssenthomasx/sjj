/**
 * Module: OutdoorDrawingSketch2dBuilder
 * Original ID: 69747
 * Exports: OutdoorDrawingSketch2dBuilder
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OutdoorDrawingSketch2dBuilder = void 0;
const i = o(55256),
n = o(77756),
r = o(81283),
a = o(39593);
class s extends n.ExtraordinarySketch2dBuilder {

    constructor(e) {

        super(e),
        this._layer = e,
        this._initByOuterDoorLayer(e)
    }
_initByOuterDoorLayer(e) {

    const t = e.slabSketch2dGuildLines.map((e => a.ExtraordinaryGuideline.create(e.curve, e.fromAnchor, e.endAnchor, e.type))),
    o = {

        background: this._createSuperLargeBackground(),
        faces: [],
        guidelines: t
    };
this.updateSketch2d(o);
const i = Object.values(e.faces).filter((e => e instanceof HSCore.Model.Floor)).map((e => e.worldRawPath2d)),
n = [];
i.forEach((e => {

    const t = {

        outer: e.outer.map((e => ({

            curve: e
        }))),
    holes: e.holes.map((e => e.map((e => ({

        curve: e
    }))))),
topo: `-1_${
    s.FaceTopoTag
}`
};
n.push(t)
})),
this.addRegions(n),
this._filterValidFaces(),
this.updateSketch2d(this._sketch2d)
}
updateAppendix(e) {

    var t;
    if (this._filterValidFaces(), (null  ==  e ? void 0 : e.removeFacesWithBkg)  &&  this._removeFacesWithBkg(), this._layer.slabSketch2dGuildLines = this._sketch2d ? this._sketch2d.guidelines : [], this._sketch2d) {

        let o = this._sketch2d.faces.filter((e => this._isToposDrawFace(e.topos)));
        if (o.forEach((e => {

            e.replaceTopoName(s.DrawFaceTopoTag, s.FaceTopoTag)
        })), null   == =  (t = null  ==  e ? void 0 : e.drawRegions)  ||  void 0   == =  t ? void 0 : t.length) {

        const t = e.drawRegions.map((e => new i.Loop(e.outer.map((e => e.curve)))));
        o = o.filter((e => {

            const o = HSCore.Util.ExtraordinarySketch2d.getAllPointsFromFaces([e], !0).map((e => new i.Vector2(e)));
            return t.some((e => o.some((t => i.MathAlg.PositionJudge.ptToLoop(t, e).type  ! ==   i.MathAlg.PtLoopPositonType.IN))))
        }))
}
o.length > 1  &&  this.mergeFaces(o),
this._filterValidFaces();
const n = this._sketch2d.faces.map((e => e.toPolygon()));
HSCore.Util.Slab.updateOutdoorLayerSlabsByCurves(n, !1, [], !0, null  ==  e ? void 0 : e.faceTranslation),
this._initByOuterDoorLayer(this._layer)
}
}
_getPreBuildFaceRegions(e) {

    return this._sketch2d ? this._sketch2d.faces.filter((e => this._isToposValid(e.topos))).map((t => t.toBuilderRegion(e))) : []
}
_filterValidFaces() {

    this._sketch2d  &&  (this._sketch2d.faces = this._sketch2d.faces.filter((e => this._isToposValid(e.topos))))
}
_removeFacesWithBkg() {

    if (this._sketch2d  &&  this._sketch2d.faces.length  &&  this._sketch2d.background.regions.length) {

        const e = this._sketch2d.background.regions[0],
        t = new i.Loop(e.outer);
        this._sketch2d.faces = this._sketch2d.faces.filter((e => {

            const o = e.toPolygon(),
            n = new i.Loop(o.outer);
            return i.MathAlg.PositionJudge.loopToLoop(n, t)  ! ==   i.MathAlg.LoopLoopPositonType.EQUAL
        }))
}
}
_isToposValid(e) {

    return e.includes(s.FaceTopoTag)  ||  e.includes(s.DrawFaceTopoTag)
}
_isToposDrawFace(e) {

    return e.includes(s.DrawFaceTopoTag)
}
_createSuperLargeBackground() {

    const e = 1e4,
    t = [{

            x: -1e4,
            y: e
        },
    {

        x: -1e4,
        y: -1e4
    },
{

    x: e,
    y: -1e4
},
{

    x: e,
    y: e
}],
o = {

    outer: new i.Loop(t).getAllCurves(),
    holes: []
};
return new r.ExtraordinaryBackground([o])
}
}
t.OutdoorDrawingSketch2dBuilder = s,
s.FaceTopoTag = "face",
s.DrawFaceTopoTag = "drawFace"
}
