/**
 * Module: GussetBrick
 * Original ID: 8066
 * Exports: GussetModelInstance, GussetBrick
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GussetModelInstance = t.GussetBrick = void 0;
class o {

    constructor(e) {

        this.meta = e,
        this.thickness = this._getThickness(),
        this.hZLength = .5 * e.ZLength
    }
_getThickness() {

    const e = this.meta;
    return void 0   == =  e.attrBaseline ? e.ZLength : .001 * e.attrBaseline
}
}
t.GussetBrick = class {

    constructor(e, t) {

        this.viewTranslation = new THREE.Vector3,
        this.viewRotation = new THREE.Quaternion,
        this.viewScale = new THREE.Vector3(1, 1, 1),
        this.id = e,
        this.metaDecorator = t
    }
static toLocalCenter(e, t, o) {

    return t ? !o  ||  t.containsPoint(e) ? new THREE.Vector2(e.x - t.min.x, e.y - t.min.y) : void 0 : e
}
setViewTransfrom(e, t, o) {

    const i = this.metaDecorator.thickness,
    n = .5 * Math.PI,
    r = t,
    a = new THREE.Matrix4;
    o instanceof HSCore.Model.Face ? this.viewTranslation.z = -(i - this.metaDecorator.hZLength) : this.viewTranslation.z = i - this.metaDecorator.hZLength,
    a.makeRotationX(n),
    0  !=  r  &&  a.multiply((new THREE.Matrix4).makeRotationY(r)),
    this.viewScale.y = -1,
    this.viewTranslation.x = e.x,
    this.viewTranslation.y = e.y,
    this.viewRotation.setFromRotationMatrix(a)
}
},
t.GussetModelInstance = class {

    constructor(e) {

        this.bricks = [],
        this.metaDecorator = new o(e),
        this.metaData = e
    }
}
}
