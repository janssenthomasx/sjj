/**
 * Module: ArcCurve
 * Original ID: 9619
 * Exports: ArcCurve_IO, ArcCurve
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ArcCurve_IO = t.ArcCurve = void 0;
const i = o(68469);
class n extends i.Curve_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i);
    return n.cx = e.cx,
    n.cy = e.cy,
    n.clockwise = e.clockwise,
    t  &&  t(n, e),
    n
}
load(e, t, o, i) {

    super.load(e, t, o, i),
    e.cx = t.cx,
    e.cy = t.cy,
    e.clockwise = t.clockwise
}
}

function r(e) {

    return new THREE.Vector3(e.x, e.y, 0)
}
t.ArcCurve_IO = n;
class a extends i.Curve {

    constructor() {

        super(),
        this.cx = 0,
        this.cy = 0,
        this.clockwise = !1
    }
mirror(e, t) {

    t ? this.cx = e - this.cx : this.cy = e - this.cy,
    this.clockwise = !this.clockwise
}
flip() {

    this.clockwise = !this.clockwise
}
getSagitta(e, t) {

    const o = r(e),
    i = r(t),
    n = this.center,
    a = this.getRadius(e, t);
    return GeLib.ArcUtils.getSagitta(o, i, n, a, this.clockwise)
}
get center() {

    return new THREE.Vector3(this.cx, this.cy, 0)
}
getRadius(e, t) {

    const o = new THREE.Vector3(this.cx, this.cy, 0),
    i = r(e);
    return o.distanceTo(i)
}
static createBySagitta(e, t, o, i = !1) {

    const n = r(e),
    s = r(t),
    l = GeLib.ArcUtils.getCenterRadiusBySagitta(n, s, o);
    return a.create(l.center, i)
}
static create(e, t) {

    const o = new a;
    return o.cx = e.x,
    o.cy = e.y,
    o.clockwise = t,
    o
}
getIO() {

    return n.instance()
}
toTHREECurve(e, t) {

    const o = this.center,
    i = r(e),
    n = r(t),
    a = this.getRadius(e, t);
    return GeLib.ArcUtils.createArcFromPoints(i, n, o, a, this.clockwise)
}
clone() {

    return a.create(this.center, this.clockwise)
}
reverseClone() {

    return a.create(this.center, !this.clockwise)
}
}
t.ArcCurve = a,
i.Curve.registerClass(HSConstants.ModelClass.ArcCurve, a)
}
