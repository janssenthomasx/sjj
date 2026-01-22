/**
 * Module: WallLoopInfo
 * Original ID: 24292
 * Exports: LayerInfo, FloorRoomInfo, WallLoopInfo
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LayerInfo = t.FloorRoomInfo = t.WallLoopInfo = void 0;
const i = o(41464),
n = o(40239),
r = o(93932),
a = o(93363);
class s extends n.TgRoomInfo {

    constructor(e, t) {

        super(e, t)
    }
get loopGeom() {

    return this.geometry.outer
}
get loop() {

    return {

        loopPath: this.geometry.outer
    }
}
get isolatedWallFaces() {

    return this._isolatedWallFaces  ||  (this._isolatedWallFaces = {

        walls: [],
        faces: [],
        loop: []
    }),
this._isolatedWallFaces
}
get wallsInRoomSide() {

    return this._wallsInRoomSide  ||  (this._wallsInRoomSide = {
    }, this.wallFaces.faces.forEach((e => {

    e.getLinkStructure().forEach((t => {

        t instanceof i.Wall  &&  (this._wallsInRoomSide[t.id] = t.getFaceType(e))
    }))
}))),
this._wallsInRoomSide
}
get wallFaces() {

    return {

        walls: this.structures.filter((e => e instanceof i.Wall)),
        faces: this.faces,
        loop: this.geometry.outer
    }
}
}
t.WallLoopInfo = s;
class l extends n.TgRoomInfo {

    constructor(e, t, o) {

        super(t, o),
        this.floor = e
    }
get ceilingFace() {

    return this._ceilingFace  ||  (this._ceilingFace = HSCore.Util.Floor.getFloorCeiling(this.floor)),
    this._ceilingFace
}
get loop() {

    return {

        loopPath: this.geometry.outer
    }
}
get wallFaces() {

    return {

        walls: this.structures.filter((e => e instanceof i.Wall)),
        faces: this.faces,
        loop: this.geometry.outer
    }
}
get interiorWalls() {

    return this._interiorWalls  ||  (this._interiorWalls = HSCore.Util.Room.findInteriorWallsInRoom(this.floor)),
    this._interiorWalls
}
get wallsInRoomSide() {

    return this._wallsInRoomSide  ||  (this._wallsInRoomSide = {
    }, this.wallFaces.faces.forEach((e => {

    const t = e.getMaster();
    t  &&  (this._wallsInRoomSide[t.id] = t.getFaceType(e))
}))),
this._wallsInRoomSide
}
get boundWalls() {

    return this.structures.filter((e => e instanceof i.Wall))
}
getNextWallFace(e) {

    return r.TgUtil.getNextWallFace(e, this)
}
getPrevWallFace(e) {

    return r.TgUtil.getPrevWallFace(e, this)
}
}
t.FloorRoomInfo = l;
class c extends a.TgLayerInfo {

    init() {

        super.init();
        const e = log.logger("HSCore.Geometry.LayerInfo");
        this._wallLoopInfos = [],
        this._floorsFloorRoomInfo = new Map,
        this._ceilingsFloorRoomInfo = new Map,
        this._rawRoomInfos.forEach((e => {

            const t = new s(e, this.layer);
            this._wallLoopInfos.push(t)
        })),
    this.layer.forEachFloor((t => {

        const o = this.layer.slabBuilder.getFloorRoomInfo(t);
        if (!o) return void e.error(`no roomInfo found for Floor ${
            t.id
        }`);
    const i = new l(t, o, this.layer);
    this._floorsFloorRoomInfo.set(t.id, i), i.ceilingFace  &&  this._ceilingsFloorRoomInfo.set(i.ceilingFace.id, i)
}))
}
getFaceWallLoopInfo(e) {

    return this._wallLoopInfos.find((t => t.faces.includes(e)))
}
getFloorRoomInfo(e) {

    return this._floorsFloorRoomInfo.get(e.id)
}
getCeilingRoomInfo(e) {

    return this._ceilingsFloorRoomInfo.get(e.id)
}
getFaceRoomInfo(e) {

    return Array.from(this._floorsFloorRoomInfo.values()).filter((t => t.faces.includes(e)))[0]
}
getWallRoomsInfo(e) {

    return Array.from(this._floorsFloorRoomInfo.values()).filter((t => t.structures.includes(e)))
}
}
t.LayerInfo = c
}
