/**
 * Module: MixHost
 * Original ID: 88801
 * Exports: MixHost
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MixHost = void 0;
const i = o(41861);
class n {

    constructor() {

    }
clone() {

    const e = new n;
    return e.copyFrom(this),
    e
}
copyFrom(e) {

    this._faceEntity = e._faceEntity,
    this._faceId = e._faceId
}
isValid() {

    return null  !=  this._faceEntity
}
get faceEntity() {

    return this._faceEntity
}
set faceEntity(e) {

    i.Logger.console.assert(Boolean(e), "face should not be null"),
    this._faceEntity  &&  e.id   == =  this._faceEntity.id  ||  (this._faceEntity = e)
}
get faceId() {

    return this._faceId
}
set faceId(e) {

    this._faceId = e
}
get defaultMaterial() {

    return this._faceEntity instanceof HSCore.Model.Floor ? HSConstants.Constants.DEFAULT_FLOOR_MATERIAL : HSConstants.Constants.DEFAULT_WALL_WHITE_PAINT
}
load(e, t) {

    this._faceId = e.faceId;
    let o = e.faceEntity;
    if (t.migrateEntitiesMap  &&  t.migrateEntitiesMap.get(o)  &&  (o = t.migrateEntitiesMap.get(o).id), o) {

        let e = t.entities[o];
        e  ||  (e = HSCore.Doc.getDocManager().activeDocument.getEntityById(o)),
        e  &&  (this.faceEntity = e)
    }
}
dump() {

    return {

        faceEntity: this._faceEntity  &&  this._faceEntity.id,
        faceId: this._faceId
    }
}
}
t.MixHost = n
}
