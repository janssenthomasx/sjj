/**
 * Module: FlatLight
 * Original ID: 73660
 * Exports: FlatLight_IO, FlatLight
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FlatLight_IO = t.FlatLight = void 0;
const i = o(5543),
n = o(3577),
r = o(24567);
class a extends i.VirtualAreaLight_IO {

    postLoad(e, t) {

        if (super.postLoad(e, t), HSCore.Util.Version.isEarlierThan(t.version, "0.6")) {

            const t = e.getArea();
            t  &&  (e.intensity = Math.round(e.intensity / t))
        }
}
}
t.FlatLight_IO = a;
class s extends i.VirtualAreaLight {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.type = n.LightTypeEnum.FlatLight,
        this.width = 1,
        this.height = 1
    }
static create() {

    const e = new s;
    return e.reset(),
    e
}
reset() {

    super.reset(),
    this.width = 1,
    this.height = 1
}
getIO() {

    return a.instance()
}
getArea() {

    return this.height * this.width
}
constructPath(e = 4) {

    if (4  ! ==   e) return [];
    const t = this.width / 2,
    o = this.height / 2;
    return [new THREE.Vector3(-t, -o, 0),
        new THREE.Vector3(t, -o, 0),
        new THREE.Vector3(t, o, 0),
        new THREE.Vector3(-t, o, 0)]
}
}
t.FlatLight = s,
r.Entity.registerClass(HSConstants.ModelClass.NgFlatLight, s)
}
