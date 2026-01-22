/**
 * Module: TgWallInfo
 * Original ID: 93600
 * Exports: TgWallInfo
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TgWallInfo = void 0,
t.TgWallInfo = class {

    constructor(e) {

        if (this.wall = e, !e.parent) throw new Error(`wall ${
            e.id
        } has no parent, failed to create wall info!`);
    this.layer = e.parent;
    const {

        outerWallSide: t,
        reversed: o
    } = this.layer.slabBuilder.getOuterWallInfo(e);
this.outerWallSide = t,
this.reversed = o,
this.shared = this.layer.slabBuilder.isWallShared(e);
const i = this.layer.roomBuilder.getWallInfo(e.id);
this.regions = i.regions
}
get isInteriorWall() {

    return void 0   == =  this._isInteriorWall  &&  (this._isInteriorWall = this.layer.slabBuilder.isInteriorWall(this.wall)),
    this._isInteriorWall
}
}
}
