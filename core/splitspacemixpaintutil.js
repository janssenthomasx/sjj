/**
 * Module: SplitSpaceMixpaintUtil
 * Original ID: 81936
 * Exports: SplitSpaceMixpaintUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SplitSpaceMixpaintUtil = void 0;
const i = o(55256),
n = o(20198),
r = o(62786);
t.SplitSpaceMixpaintUtil = class {

    static getBasePoint(e, t) {

        const o = e.min;
        return new i.Vector2(t.min.x, t.max.y).subtract(o)
    }
static updateFaceMixpaint(e, t) {

    let o;
    if (t) {

        const {

            outerPath: i,
            surfaceObj: r
        } = t,
    a = new n.Path(r.getCurve2ds(e.rawPath.outer), []),
    s = new n.Path(r.getCurve2ds(i), []);
    o = {

        basePoint: this.getBasePoint(a.BBox, s.BBox)
    }
}
r.PaintsUtil.updateFaceMixpaint(e, o)
}
}
}
