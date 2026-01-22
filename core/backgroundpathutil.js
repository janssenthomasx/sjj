/**
 * Module: BackgroundPathUtil
 * Original ID: 32441
 * Exports: BackgroundPathUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BackgroundPathUtil = void 0;
const i = o(20198),
n = o(30325),
r = o(97771);
t.BackgroundPathUtil = class {

    static getCurvePath(e, t) {

        if (e instanceof HSCore.Model.Face) {

            const t = e.rawPath2d,
            o = i.ServiceManager.getMathService().getVectorsFromCurves(t.outer, n.math.DiscreteParameter.HIGH),
            r = t.holes.map((e => i.ServiceManager.getMathService().getVectorsFromCurves(e, n.math.DiscreteParameter.HIGH)));
            return this.toCurvePath({

                outer: o,
                holes: r
            })
    }
const o = function (e) {

    return {

        outer: i.MathService.ins.getLinesFromVectors(e[0]),
        holes: e.slice(1).map((e => i.MathService.ins.getLinesFromVectors(e)))
    }
};
if (e instanceof HSCore.Model.CustomizedPMModel) {

    if (e.curMixPaintFaceInfo  &&  e.curMixPaintFaceInfo.facePaths2d.length) return o(e.curMixPaintFaceInfo.facePaths2d)
} else if (e instanceof HSCore.Model.CustomizedModel  ||  e instanceof HSCore.Model.NCustomizedFeatureModel  ||  e instanceof HSCore.Model.NCustomizedModelLightSlot) {

const i = r.PaintsUtil.getCustomizedModelFacePaintInfo(e, t, void 0);
if (i  &&  i.facePaths2d  &&  i.facePaths2d.length > 0) return o(i.facePaths2d)
}
return {

    outer: []
}
}
static getDiscretePath(e, t) {

    let o = [];
    const a = {

        outer: [],
        holes: []
    };
if (e instanceof HSCore.Model.Face) {

    const t = e.rawPath2d;
    a.outer = i.ServiceManager.getMathService().getVectorsFromCurves(t.outer, n.math.DiscreteParameter.HIGH),
    a.holes = t.holes.map((e => i.ServiceManager.getMathService().getVectorsFromCurves(e, n.math.DiscreteParameter.HIGH)))
} else if (e instanceof HSCore.Model.CustomizedModel) {

const i = r.PaintsUtil.getCustomizedModelFacePaintInfo(e, t, void 0);
i  &&  i.facePaths2d  &&  i.facePaths2d.length > 0  &&  (o = i.facePaths2d[0], a.outer = o, a.holes = i.facePaths2d.slice(1))
} else if (e instanceof HSCore.Model.CustomizedPMModel) e.curMixPaintFaceInfo  &&  e.curMixPaintFaceInfo.facePaths2d.length  &&  (o = e.curMixPaintFaceInfo.facePaths2d[0], a.outer = o, a.holes = e.curMixPaintFaceInfo.facePaths2d.slice(1));
else if (e instanceof HSCore.Model.NCustomizedFeatureModel  ||  e instanceof HSCore.Model.NCustomizedModelLightSlot) {

    const i = r.PaintsUtil.getCustomizedModelFacePaintInfo(e, t, void 0);
    i  &&  i.facePaths2d  &&  i.facePaths2d.length > 0  &&  (o = i.facePaths2d[0], a.outer = o, a.holes = i.facePaths2d.slice(1))
}
return a
}
static toCurvePath(e) {

    var t;
    return {

        outer: i.MathService.ins.getLinesFromVectors(e.outer),
        holes: null   == =  (t = e.holes)  ||  void 0   == =  t ? void 0 : t.map((e => i.MathService.ins.getLinesFromVectors(e)))
    }
}
}
}
