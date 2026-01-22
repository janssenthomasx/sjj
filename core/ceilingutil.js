/**
 * Module: CeilingUtil
 * Original ID: 55098
 * Exports: CeilingUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CeilingUtil = void 0;
const i = o(14269),
n = o(94828),
r = {

    getSplitCeilings(e, t) {

        const o = [],
        i = HSCore.Model.SlabFaceType.bottom,
        n = Object.values(t.getFaces(i)),
        r = e.getOuterLoopPolygon();
        return n.forEach((e => {

            const t = e.getOuterLoopPolygon(),
            i = t  &&  t.every((e => HSCore.Util.Math.isPointInPolygon(e, r, !0)));
            e.isSplitCeiling  &&  i  &&  o.push(e)
        })),
    o
},
dumpCeilingDivideInfo(e, t) {

    if (!e  ||  !t) return;
    const o = [],
    i = this.getSplitCeilings(e, t);
    i.length > 1  &&  i.forEach((e => {

        const t = HSCore.Util.Loop.getLoopPoints(e.outerLoop);
        o.push(t)
    })),
i.length > 0  &&  (e.divideInfo = o)
},
getDividedCeilingPath(e) {

    if (!e) return [];
    const t = [],
    o = e.getMaster();
    if (!(o instanceof n.Slab)) return [];
    const r = HSCore.Model.SlabFaceType.bottom;
    return Object.values(o.getFaces(r)).forEach((e => {

        if (e  &&  e instanceof i.Ceiling  &&  e.isSplitCeiling) {

            const o = this.getFaceInnerPath(e);
            t.push(o)
        }
})),
t
},
getFaceInnerPath(e) {

    if (!e) return [];
    const t = HSCore.Doc.getDocManager().geometryManager.getGeometryObjectWithoutUpdate(e.id);
    return t ? t.provider.getFacePath(e) : []
}
};
t.CeilingUtil = r
}
