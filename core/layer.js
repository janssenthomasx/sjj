/**
 * Module: Layer
 * Original ID: 62193
 * Exports: Layer
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Layer = void 0;
const i = o(75312),
n = o(93596);
class r extends i.BaseObject {

    constructor(e, t, o) {

        super(e, t, o)
    }
onInit() {

    Object.values(this.entity.children).forEach((e => {

        this.createViewModel(e)
    }), this),
this._updateMatrix()
}
_updateMatrix() {

    const e = HSCore.Doc.getDocManager().activeDocument.scene.getLayerAltitude(this.entity);
    this._matrixLocal = (new THREE.Matrix4).makeTranslation(0, 0, e),
    n.TransUtil.convertMatrixUnit(this._matrixLocal, void 0)
}
onUpdatePosition() {

    this._updateMatrix()
}
onChildAdded(e) {

    e.data.entity  &&  (super.onChildAdded(e), this.dirtyGraph())
}
}
t.Layer = r
}
