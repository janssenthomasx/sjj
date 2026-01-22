/**
 * Module: UnifyOpeningUtil
 * Original ID: 61072
 * Exports: UnifyOpeningUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UnifyOpeningUtil = void 0;
const i = o(73858),
n = o(82625),
r = o(41464),
a = o(55256);
t.UnifyOpeningUtil = {

    getCorniceCutterInfo(e, t, o) {

        const s = e.getMaster();
        if (!(s instanceof i.NCustomizedStructure  ||  s instanceof r.Wall)  ||  !s.contents[t]) return {

            cutPath: [],
            replaceSweepCurves: void 0
        };
    const l = o.flat().find((t => !(!e.surfaceObj.surface.containsCurve(t, 1e-4)  ||  !t.getStartTangent().isPerpendicular({

        x: 0,
        y: 0,
        z: 1
    }))));
if (!l) return {

    cutPath: [],
    replaceSweepCurves: void 0
};
const c = l.getMidPt(),
d = e.holes.find((e => e.type   == =  n.FaceHoleType.OpeningHole  &&  e.outer.some((e => {

    const t = [e.getStartPt().x, e.getEndPt().x],
    o = [e.getStartPt().y, e.getEndPt().y];
    t.sort(((e, t) => e - t)), o.sort(((e, t) => e - t));
    const i = new a.Interval(t[0], t[1]),
    n = new a.Interval(o[0], o[1]);
    return !!(i.getLength() > 1e-5  &&  i.containsPoint(c.x)  ||  n.getLength() > 1e-5  &&  n.containsPoint(c.y))
}))));
return d ? {

    cutPath: d.outer,
    replaceSweepCurves: void 0
} : {

cutPath: [],
replaceSweepCurves: void 0
}
}
}
}
