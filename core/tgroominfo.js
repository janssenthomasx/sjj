/**
 * Module: TgRoomInfo
 * Original ID: 40239
 * Exports: TgRoomInfo
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TgRoomInfo = void 0;
const i = o(55256),
n = o(93932),
r = o(20198);
t.TgRoomInfo = class {

    constructor(e, t, o) {

        this._rawRoomInfo = e,
        this._layer = t,
        this._worldRawPath2dMap = o
    }
_getFaceInfo(e) {

    if (e.isAux) return [];
    const t = this._layer.roomBuilder.getFaceByTopoKey(e.topoKey);
    return t.sort(((e, t) => this._layer.roomBuilder.faceMap.get(t.id).order - this._layer.roomBuilder.faceMap.get(e.id).order)),
    t.map((e => e.faceInfo))
}
get structureFaceInfos() {

    if (!this._structureFaceInfos) {

        const e = this._rawRoomInfo.structureFaceInfos.outer.reduce(((e, t) => (this._getFaceInfo(t).forEach((t => e.push(t))), e)), []),
        t = this._rawRoomInfo.structureFaceInfos.holes.map((e => e.reduce(((e, t) => (this._getFaceInfo(t).forEach((t => e.push(t))), e)), [])));
        this._structureFaceInfos = {

            outer: e,
            holes: t
        }
}
return this._structureFaceInfos
}
get splitCurves() {

    return this._rawRoomInfo.region.splitCurves.map((e => e.curve))
}
_isPathInRoom(e) {

    return n.TgUtil.clip([e], [this._rawRoomInfo.path], r.ClipMode.Inter).length > 0
}
get spaceInfos() {

    return this._layer.layerInfo.getSpaceInfosByRoomRegion(this._rawRoomInfo.region.id)
}
get floors() {

    if (!this._floors) {

        const e = [];
        this._layer.forEachFloor((t => e.push(t))),
        this._floors = e.filter((e => {

            const t = this._worldRawPath2dMap  &&  this._worldRawPath2dMap.get(e)  ||  e.worldRawPath2d;
            return this._isPathInRoom(t)
        }))
}
return this._floors
}
get ceilings() {

    if (!this._ceilings) {

        const e = [];
        this._layer.forEachCeiling((t => e.push(t))),
        this._ceilings = e.filter((e => {

            const t = this._worldRawPath2dMap  &&  this._worldRawPath2dMap.get(e)  ||  e.worldRawPath2d;
            return this._isPathInRoom(t)
        }))
}
return this._ceilings
}
get structures() {

    return this._rawRoomInfo.structures
}
get faces() {

    return this._rawRoomInfo.faces
}
get beamFaces() {

    if (!this._beamFaces) {

        const e = new i.Polygon([this._rawRoomInfo.path.outer].concat(this._rawRoomInfo.path.holes).map((e => new i.Loop(e)))),
        t = Object.values(this._layer.beams).map((e => e.faceList)).flat();
        this._beamFaces = t.filter((t => t.rawPath.outer.map((e => e.getStartPt())).some((t => i.MathAlg.PositionJudge.ptToPolygon(new i.Vector2(t), e)  ! ==   i.MathAlg.PtLoopPositonType.OUT))))
    }
return this._beamFaces
}
get path() {

    return this._rawRoomInfo.path
}
get geometry() {

    return this._rawRoomInfo.geometry
}
}
}
