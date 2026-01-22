/**
 * Module: CabinetBase
 * Original ID: 34225
 * Exports: CabinetBase
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CabinetBase = void 0;
const i = o(75312),
n = o(93596),
r = o(64144),
a = o(15150);
class s extends i.BaseObject {

    constructor(e, t, o) {

        super(e, t, o),
        e.forEachChild  &&  e.forEachChild((e => {

            this.createViewModel(e)
        }), this),
    this.updateMatrix(),
    this.updateWorldMatrix(!0)
}
onEntityDirty(e) {

    this.updateMatrix()
}
updateMatrix() {

    this._matrixLocal = HSCore.Util.Matrix3DHandler.getMatrix4WithAnimationMat(this.entity, !0),
    n.TransUtil.convertMatrixUnit(this._matrixLocal, void 0)
}
updateRoomCustomAttrs() {

    return this._getRoomInfo(this.entity)
}
_getRoomInfo(e) {

    let t = "none";
    const o = this.getHostRoom(e);
    return o  &&  (t = o.roomType ? `${
        o.roomType
    }-${
    o.id
}` : `${
t
}-${
o.id
}`),
{

    roomType: t
}
}
getHostRoom(e) {

    const t = a.EntityUtil.getRootEntity(e),
    o = t.getUniqueParent();
    if (o  &&  o.instanceOf(HSConstants.ModelClass.Layer)) {

        const e = r.ContentUtil.getFloorContentIn(t, o);
        if (e) return e
    }
return null
}
}
t.CabinetBase = s
}
