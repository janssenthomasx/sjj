/**
 * Module: EllipseLight
 * Original ID: 79959
 * Exports: EllipseLight_IO, EllipseLight
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EllipseLight_IO = t.EllipseLight = void 0;
const i = o(5543),
n = o(3577),
r = o(24567),
a = .2;
class s extends i.VirtualAreaLight_IO {

}
t.EllipseLight_IO = s;
class l extends i.VirtualAreaLight {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.type = n.LightTypeEnum.EllipseLight,
        this.width = a,
        this.height = a
    }
static create() {

    const e = new l;
    return e.reset(),
    e
}
reset() {

    super.reset(),
    this.width = a,
    this.height = a,
    this.double_flat = !1
}
getIO() {

    return s.instance()
}
getArea() {

    return Math.PI * this.height * this.width / 4
}
constructPath(e) {

    if (e < 4) return [];
    const t = 4 * Math.floor(e / 4) / 4,
    o = this.width / 2,
    i = this.height / 2,
    n = [],
    r = Math.PI / 2 / t;
    for (let e = 1; e < t; ++e) {

        const a = r * e,
        s = o * Math.cos(a),
        l = i * Math.sin(a);
        n[e] = new THREE.Vector3(s, l, 0),
        n[2 * t - e] = new THREE.Vector3(-s, l, 0),
        n[2 * t + e] = new THREE.Vector3(-s, -l, 0),
        n[4 * t - e] = new THREE.Vector3(s, -l, 0)
    }
return n[0] = new THREE.Vector3(o, 0, 0),
n[t] = new THREE.Vector3(0, i, 0),
n[2 * t] = new THREE.Vector3(-o, 0, 0),
n[3 * t] = new THREE.Vector3(0, -i, 0),
n
}
}
t.EllipseLight = l,
r.Entity.registerClass(HSConstants.ModelClass.NgEllipseLight, l)
}
