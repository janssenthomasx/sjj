/**
 * Module: FinitePlane
 * Original ID: 128486
 * Exports: FinitePlane
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FinitePlane = void 0;
const o = n(815362),
r = n(560778);
class a extends o.Plane {

    constructor() {

        super(...arguments),
        this._uSize = 100,
        this._vSize = 100
    }
get uSize() {

    return this._uSize
}
set uSize(e) {

    this._uSize = e
}
get vSize() {

    return this._vSize
}
set vSize(e) {

    this._vSize = e
}
setUVSize(e, t) {

    return this._uSize = e,
    this._vSize = t,
    this
}
clone() {

    const e = new a(this.getOrigin(), this.getNorm());
    return e.uSize = this._uSize,
    e.vSize = this._vSize,
    e
}
getBoundingBox() {

    const e = new o.Box3;
    e.setFromCenterAndSize({

        x: 0,
        y: 0,
        z: 0
    }, {

    x: this._uSize,
    y: this._vSize,
    z: 0
});
const t = this.getCoord().getLocalToWorldMatrix();
return (0, r.transformHSBox)(e, t),
e
}
dump() {

    const e = super.dump();
    return e.uSize = this._uSize,
    e.vSize = this._vSize,
    e
}
load(e) {

    return super.load(e),
    this._uSize = e.uSize  ||  100,
    this._vSize = e.vSize  ||  100,
    this
}
}
t.FinitePlane = a
}
