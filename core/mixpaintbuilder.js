/**
 * Module: MixpaintBuilder
 * Original ID: 79117
 * Exports: MixpaintBuilder
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MixpaintBuilder = void 0;
const i = o(81346);
class n extends i.Sketch2dBuilder {

    constructor(e, t) {

        super(e),
        this.defaultMaterial = t,
        this.mixpaint = e
    }
createFace(e, t) {

    const o = new HSCore.Model.Polygon;
    o.init(e, t);
    let i = this.defaultMaterial;
    return i = this.defaultMaterial instanceof HSCore.Material.MaterialData ? i.clone() : HSCore.Material.MaterialData.create(this.defaultMaterial),
    o.setMaterial(i),
    this._addEntity(o),
    o
}
changeBackground(e, t) {

    if (this.background.isSameBackground(e)) return !1;
    this.background = e,
    this.sketch2d.background = e;
    const o = this._getLargestBackgroundFace(),
    i = o ? o.getAllCurves() : [];
    let n = this.mixpaint.backgroundMaterial;
    o  &&  (n = o.material),
    this.defaultMaterial = n,
    this.preBuild();
    const {

        curveInfos: r
    } = this.getBackgroundInfo();
return this.addCurvesFromInfos(r, !1),
t  &&  t.keepBackgroundCurve  ||  this._removeNoBackgroundCurve(i),
this._removeOutsideCurves(),
this.tryMergeReduntPoints(),
this.sketch2d.faces = this.updateFacesFromNoCrossCurves(),
this.postBuild(),
!0
}
}
t.MixpaintBuilder = n
}
