/**
 * Module: ExtraordinaryCurve2d
 * Original ID: 35656
 * Exports: ExtraordinaryCurve2d
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExtraordinaryCurve2d = void 0;
const i = o(55256);
t.ExtraordinaryCurve2d = class {

    constructor() {

    }
toMathCurve() {

    return new i.Line2d({

        x: 0,
        y: 0
    }, {

    x: 1,
    y: 0
})
}
}
}
