/**
 * Module: ProfileUtil
 * Original ID: 70804
 * Exports: ProfileUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ProfileUtil = void 0;
const i = o(55256);
t.ProfileUtil = class {

    static calcProfileScaleMatrix(e, t) {

        const o = i.SVGParser.stringToPolyCurves(e)[0];
        if (!o) return;
        const n = o.getBoundingBox().getSize();
        return (new i.Matrix3).applyScale(i.Vector3.O(), {

            x: t.x / n.x,
            y: t.y / n.y
        })
}
}
}
