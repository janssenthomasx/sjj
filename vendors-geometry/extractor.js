/**
 * Module: Extractor
 * Original ID: 722495
 * Exports: Extractor
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Extractor = void 0;
const o = n(815362);
t.Extractor = class {

    constructor(e, t = "center") {

        this.floorPlan = e._floorplan,
        this.floor = e,
        this.normalizeType = t;
        const n = new o.Loop(this.floor.worldRawPath2d.outer);
        this.translate2D = this._getTranslate2D(n)
    }
normalize(e) {

    return e.translate(this.translate2D)
}
get needNormalize() {

    return "none"  ! ==   this.normalizeType
}
_getTranslate2D(e) {

    const t = e.getBoundingBox();
    switch (this.normalizeType) {

        case "center":
        return new o.Vector2(-t.getCenter().x, -t.getCenter().y);
        case "centroid":
        const n = new o.Polygon(e).getCentroidPoint();
        return new o.Vector2(-n.x, -n.y);
        case "topLeft":
        return new o.Vector2(-t.min.x, -t.max.y);
        default:
        return new o.Vector2(0, 0)
    }
}
}
}
