/**
 * Module: NCustomizedCircleColumn_IO
 * Original ID: 19353
 * Exports: NCustomizedCircleColumn, NCustomizedCircleColumn_IO
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedCircleColumn = t.NCustomizedCircleColumn_IO = void 0;
const i = o(55256),
n = o(81711),
r = o(73858),
a = o(24567);
class s extends r.NCustomizedStructre_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i);
    return t  &&  t(n, e),
    n
}
load(e, t, o = {
}) {

super.load(e, t, o)
}
}
t.NCustomizedCircleColumn_IO = s;
class l extends r.NCustomizedStructure {

    constructor(e = "") {

        super(e)
    }
initByMeta(e) {

    super.initByMeta(e)
}
get path() {

    const e = this.calcProfile();
    return e ? e[0] : []
}
get height3d() {

    return this.ZLength * this.ZScale
}
set height3d(e) {

    this.ZLength = e / this.ZScale
}
get radius() {

    return this.XLength * this.XScale
}
get curve() {

    const e = new i.Line2d({

        x: -this.radius / 2,
        y: 0
    }, {

    x: this.radius / 2,
    y: 0
}),
t = this.get2DTransform();
return e.transform(t),
e
}
generateBrep(e = !1, t = !1) {

    if (e  &&  (this.brepcache = void 0), this.brepcache) return this.brepcache;
    const o = this.ZSize;
    if (o < 1e-6) return;
    const r = new i.Coordinate3(i.Vector3.O(), i.Vector3.X(), i.Vector3.Y()),
    a = this.calcProfile(t);
    if (!a) return;
    const s = new i.Polygon(new i.Loop(a[0])),
    l = [];
    return this.brepcache = n.alg.BodyBuilder.extrude(r, s, i.Vector3.Z(), 0, o, !0, l),
    l[0].bottomFace.tag = "bottom",
    l[0].topFace.tag = "top",
    l[0].sideFaces[0][0].tag = "circle",
    this.brepcache
}
calcProfile(e = !0) {

    const t = i.Arc2d.makeArcByStartEndAngles(i.Vector2.O(), this.radius / 2, 0, 2 * Math.PI, !0);
    if (t.userData = {

        curveid: "circle",
        index: 0
    }, e) {

    const e = this.get2DTransform();
    t.transform(e)
}
return [
    [t]
]
}
getFaceDiscreteCount(e) {

    let t = 20;
    if (e.surfaceObj.surface.isPlane()) return t;
    const o = e.rawPath.outer.find((e => Math.abs(e.getStartPt().z) < 1e-6  &&  Math.abs(e.getEndPt().z) < 1e-6));
    return o ? (t = o.getLength() / .012, 100 < t ? 100 : Math.ceil(t)) : t
}
newSelf() {

    return new l
}
getIO() {

    return s.instance()
}
}
t.NCustomizedCircleColumn = l,
a.Entity.registerClass(HSConstants.ModelClass.NCustomizedCircleColumn, l)
}
