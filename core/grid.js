/**
 * Module: Grid
 * Original ID: 17372
 * Exports: GridFlagEnum, Grid
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GridFlagEnum = t.Grid = void 0;
const i = o(24567);
t.GridFlagEnum = {

    toggleOff: 256
};
class n extends i.Entity {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.width = HSConstants.Constants.Canvas_Width,
        this.height = HSConstants.Constants.Canvas_Height,
        this.space = HSConstants.Constants.Grid_Spacing,
        this.MajorLineEveryNthGridLine = HSConstants.Constants.Major_Lines_Every_Nth_Grid_Line
    }
canSelect() {

    return !1
}
}
t.Grid = n,
i.Entity.registerClass(HSConstants.ModelClass.NgGrid, n)
}
