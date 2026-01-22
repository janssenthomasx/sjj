/**
 * Module: NCustomizedOutlet_IO
 * Original ID: 6054
 * Exports: NCustomizedOutlet, NCustomizedOutlet_IO
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedOutlet = t.NCustomizedOutlet_IO = void 0;
const i = o(24567),
n = o(73858),
r = o(55256),
a = o(81711);
class s extends n.NCustomizedStructre_IO {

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
t.NCustomizedOutlet_IO = s;
class l extends n.NCustomizedStructure {

    constructor(e = "") {

        super(e),
        this.structureMode = n.StructureMode.independent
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
get curve() {

    const e = new r.Line2d({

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
get radius() {

    return this.XLength * this.XScale
}
setStructureMode(e) {

}
generateBrep(e = !1, t = !1) {

    if (e  &&  (this.brepcache = void 0), this.brepcache) return this.brepcache;
    const o = this.ZSize;
    if (o < 1e-6) return;
    const i = new r.Coordinate3(r.Vector3.O(), r.Vector3.X(), r.Vector3.Y()),
    n = this.calcProfile(t);
    if (!n) return;
    const s = n.map((e => new r.Loop(e))),
    l = new r.Polygon(s),
    c = [];
    return this.brepcache = a.alg.BodyBuilder.extrude(i, l, r.Vector3.Z(), 0, o, !0, c),
    c[0].bottomFace.tag = "bottom",
    c[0].topFace.tag = "top",
    c[0].sideFaces[0][0].tag = "circle",
    c[0].sideFaces[1][0].tag = "circle_inner",
    this.brepcache
}
calcProfile(e = !0) {

    const t = r.Arc2d.makeArcByStartEndAngles(r.Vector2.O(), this.radius / 2, 0, 2 * Math.PI, !0);
    t.userData = {

        curveid: "circle",
        index: 0
    };
const o = r.Arc2d.makeArcByStartEndAngles(r.Vector2.O(), .9 * this.radius / 2, 0, 2 * Math.PI, !1);
if (o.userData = {

    curveid: "circle_inner",
    index: 0
}, e) {

const e = this.get2DTransform();
t.transform(e),
o.transform(e)
}
return [
    [t],
    [o]
]
}
getFaceDiscreteCount(e) {

    let t = 20;
    if (e.surfaceObj.surface.isPlane()) return t;
    const o = e.rawPath.outer.find((e => Math.abs(e.getStartPt().z) < 1e-6  &&  Math.abs(e.getEndPt().z) < 1e-6));
    return o ? (t = o.getLength() / .012, 100 < t ? 100 : Math.ceil(t)) : t
}
syncLayerHeight() {

}
newSelf() {

    return new l
}
getIO() {

    return s.instance()
}
}
t.NCustomizedOutlet = l,
i.Entity.registerClass(HSConstants.ModelClass.NCustomizedOutlet, l)
}
