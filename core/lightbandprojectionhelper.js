/**
 * Module: LightBandProjectionHelper
 * Original ID: 92005
 * Exports: LightBandProjectionHelper
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LightBandProjectionHelper = void 0;
const i = o(55256),
n = o(41861);
class r {

    export2DProjection(e, t) {

        let o = 1e6,
        r = 0;
        const a = [],
        s = e.getSweepPath3D(),
        l = s.map((e => t.getCurve2d(e)));
        let c = [];
        if (!l  ||  !l.length) return {

            paths: a,
            realPaths: c,
            distance: o,
            perimeter: r
        };
    const d = i.MathAlg.CalculateOffset.offsetCurve2dList(l, -.01),
    h = d.curveList.length   == =  l.length ? d.curveList : l;
    for (let e = 0; e < s.length; e++) {

        const l = s[e],
        c = h[e];
        if (r  +=  l.getLength(), c instanceof i.Line2d) {

            const e = l.getStartPt(),
            i = l.getEndPt(),
            n = c.getStartPt(),
            r = c.getEndPt();
            a.push({

                startPoint: n,
                endPoint: r
            });
        const s = t.distanceToPoint(e),
        d = t.distanceToPoint(i);
        s < o  &&  (o = s),
        d < o  &&  (o = d)
    } else if (c instanceof i.Arc2d) {

    const e = c.discrete(),
    i = l.getStartPt(),
    n = l.getEndPt();
    for (let t = 0; t < e.length - 1; t++) {

        const o = e[t],
        i = e[t + 1];
        a.push({

            startPoint: o,
            endPoint: i
        })
}
const r = t.distanceToPoint(i),
s = t.distanceToPoint(n);
r < o  &&  (o = r),
s < o  &&  (o = s)
} else n.Logger.console.assert(!1, "unconsidered curve type, please check!")
}
return c = h,
{

    paths: a,
    realPaths: c,
    distance: o,
    perimeter: r
}
}
static getInstance() {

    return this._instance  ||  (this._instance = new r),
    this._instance
}
}
t.LightBandProjectionHelper = r
}
