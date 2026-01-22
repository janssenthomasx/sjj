/**
 * Module: GussetBlock
 * Original ID: 35414
 * Exports: GussetBlock
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GussetBlock = void 0;
const i = o(24567),
n = o(68073);
class r extends n.FreePatternBlock {

    constructor(e = "", t) {

        super(e, t),
        this._viewTranslation = new THREE.Vector3,
        this._viewRotation = new THREE.Quaternion,
        this._viewScale = new THREE.Vector3(1, 1, 1)
    }
getThickness(e) {

    return e  ||  (e = this.getMetaData()),
    void 0   == =  e.attrBaseline ? e.ZLength : .001 * e.attrBaseline
}
getLocalCenter() {

    const e = this.points;
    if (!e  ||  0   == =  e.length) return;
    let t = Number.POSITIVE_INFINITY,
    o = Number.POSITIVE_INFINITY;
    for (let i = 0, n = e.length; i < n; ++i) {

        const n = e[i];
        n.x < t  &&  (t = n.x),
        n.y < o  &&  (o = n.y)
    }
const i = this._pavingOption.point;
return new THREE.Vector3(t + i.x, o + i.y, 0)
}
getMetaData() {

    return this.pattern  &&  this.pattern.getChildBlockMetaData()
}
static create(e) {

    const t = new r;
    return t.points = e.map((e => ({

        x: e.x,
        y: e.y
    }))),
t.originPoints = e.map((e => ({

    x: e.x,
    y: e.y
}))),
t
}
copyFrom(e) {

    super.copyFrom(e)
}
clone() {

    const e = new r;
    return e.copyFrom(this),
    e
}
get viewTranslation() {

    return this._viewTranslation
}
get viewRotation() {

    return this._viewRotation
}
get viewScale() {

    return this._viewScale
}
getRelativeCenter(e, t) {

    const o = this.getLocalCenter();
    if (!o  ||  !t) return o;
    const i = (e, t, o) => {

        const i = o.min,
        n = o.max;
        return e  >=  i.x  &&  e  <=  n.x  &&  t  >=  i.y  &&  t  <=  n.y
    };
if (e  &&  !i(o.x, o.y, t)) {

    const e = this.points;
    if (!e  ||  e.length < 3) return;
    if (!i(.5 * (e[0].x + e[2].x), .5 * (e[0].y + e[2].y), t)) return
}
return o.x  -=  t.min.x,
o.y  -=  t.min.y,
o
}
setViewTransfrom(e, t, o) {

    o = o  ||  this.getMetaData();
    const i = this.getThickness(o),
    n = .5 * Math.PI,
    r = this.rotationAngle,
    a = new THREE.Matrix4,
    s = this._viewTranslation;
    t ? (s.z = i - .5 * o.ZLength, a.makeRotationX(-n), 0  !=  r  &&  a.multiply((new THREE.Matrix4).makeRotationY(-r))) : (s.z = .5 * o.ZLength - i, a.makeRotationX(n), 0  !=  r  &&  a.multiply((new THREE.Matrix4).makeRotationY(r))),
    s.x = e.x,
    s.y = e.y,
    this._viewRotation.setFromRotationMatrix(a)
}
}
t.GussetBlock = r,
i.Entity.registerClass(HSConstants.ModelClass.GussetBlock, r)
}
