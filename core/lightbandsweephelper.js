/**
 * Module: LightBandSweepHelper
 * Original ID: 53355
 * Exports: LightBandSweepHelper
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LightBandSweepHelper = void 0;
const i = o(38096),
n = o(55256);
class r extends i.SweepHelper {

    getLocalCoordinateBySweepPath(e, t, o) {

        if (0   == =  e.length) return;
        const i = o.getSurface().getUVAt(t),
        r = o.getNormAt(i),
        a = e[0].getStartTangent().clone().cross(r);
        return new n.Coordinate3(t, r, a)
    }
static getInstance() {

    return this._lightbandInstance  ||  (this._lightbandInstance = new r),
    this._lightbandInstance
}
}
t.LightBandSweepHelper = r
}
