/**
 * Module: FeatureExtractor
 * Original ID: 577714
 * Exports: FeatureExtractor
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FeatureExtractor = void 0;
const o = n(888439);
t.FeatureExtractor = class {

    constructor(e, t) {

        this.featureClazz = e,
        this.floorContext = t
    }
extractFrom(e) {

    let t = e,
    n = this._getMatchedPolygon(t);
    const o = [];
    for (; n;) {

        const e = new this.featureClazz(t, n, this.floorContext);
        if (e.toPolygon = e.fromPolygon.cut(e), e.fromPolygon.area   == =  e.toPolygon.area) {

            console.error("fromPolygon cut out feature remains the same.");
            break
        }
    t = e.toPolygon,
    o.push(e),
    n = this._getMatchedPolygon(t)
}
return o
}
_getMatchedPolygon(e) {

    const t = this.featureClazz.matcher(e, this.floorContext);
    return t.length ? new o.Polygon(t) : null
}
}
}
