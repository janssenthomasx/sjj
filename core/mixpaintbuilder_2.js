/**
 * Module: MixpaintBuilder
 * Original ID: 31530
 * Exports: MixpaintBuilder
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MixpaintBuilder = void 0;
const i = o(81346),
n = o(482),
r = o(85409);
class a extends i.Sketch2dBuilder {

    constructor(e) {

        super(e)
    }
createFace(e, t) {

    const o = new n.Face2d;
    return o.init(e, t),
    this._addEntity(o),
    o
}
check(e, t) {

    let o = 0;
    for (let t = 0; t < e.length; ++t) o  +=  r.Util.getOuterArea(e[t]);
    return Math.abs(o) > Math.abs(.8 * t)  ||  t < .1
}
changeBackground(e, t) {

    if ((!t  ||  !t.forceChangeBackground)  &&  this.background.isSameBackground(e)) return !1;
    this.background = e,
    this.sketch2d.background = e;
    let o = 0;
    e.toDiscretePolygons().forEach((e => o  +=  GeLib.PolygonUtils.getArea(e.outer)));
    const i = this._getLargestBackgroundFace(),
    n = i ? i.getAllCurves() : [];
    this.preBuild();
    const {

        curveInfos: r
    } = this.getBackgroundInfo();
this.addCurvesFromInfos(r, !1),
t  &&  t.keepBackgroundCurve  ||  this._removeNoBackgroundCurve(n),
this._removeOutsideCurves(),
this.tryMergeReduntPoints();
const a = this.updateFacesFromNoCrossCurves();
return o  &&  !this.check(a, o) ? (this.sketch2d.faces = [], this.postBuild(), !0) : (this.sketch2d.faces = a, this.postBuild(), !0)
}
}
t.MixpaintBuilder = a
}
