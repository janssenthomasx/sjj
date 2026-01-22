/**
 * Module: WallBoardBaseboard
 * Original ID: 73483
 * Exports: WallBoardBaseboard
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallBoardBaseboard = void 0;
const i = o(8302),
n = o(14502),
r = o(24567);
class a extends i.WallMolding {

    constructor(e = "", t) {

        super(e, t),
        this.wallBoardBaseboardPath = void 0,
        this.type = n.MoldingTypeEnum.WallBoardBaseboard,
        this.setFlagOn(HSCore.Model.EntityFlagEnum.unselectable)
    }
clone() {

    const e = new a;
    return e._copyFrom(this),
    e
}
}
t.WallBoardBaseboard = a,
r.Entity.registerClass(HSConstants.ModelClass.NgWallBoardBaseboard, a)
}
