/**
 * Module: NCustomizedPlatform_IO
 * Original ID: 34449
 * Exports: NCustomizedPlatform, NCustomizedPlatform_IO
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedPlatform = t.NCustomizedPlatform_IO = void 0;
const i = o(62229),
n = o(24567),
r = o(55256),
a = o(81711),
s = o(82945),
l = o(41861),
c = o(55995);
class d extends i.NCustomizedSketchModel_IO {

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
t.NCustomizedPlatform_IO = d;
class h extends i.NCustomizedSketchModel {

    constructor(e = "", t) {

        super(e, t),
        this.signalHook = new c.SignalHook(this),
        this.signalHook.listen(this.signalHostChanged, (() => {

            null   == =  this.host  &&  this.remove()
        }))
}
onSketchDirty(e) {

    super.onSketchDirty(e),
    this.moveAttachedContents("sketch")
}
moveAttachedContents(e, t) {

    if ("z"   == =  e  ||  "sketch"   == =  e) {

        const e = this.sketch.faces.map((e => ({

            outer: e.outerLoop.getDiscretePoints(),
            holes: e.innerLoops.map((e => e.getDiscretePoints())),
            height: this.sketch.getExtrusionValue(e.id)
        })));
    this.forEachContent((t => {

        const o = new HSCore.Util.Math.Vec2(t.x, t.y);
        for (const i of e)
        if (HSCore.Util.Math.isPointInPolygonWithHoles(o, i.outer, i.holes, !1)) {

            t.z = i.height + this.z;
            break
        }
}))
}
}
initializeContentPositionBySketch() {

    if (!this._sketch) return;
    const e = this.getSketchFacesBoundInfo();
    if (!e) return;
    const t = e.sketchBound;
    if (t) {

        let o = new r.Vector3(t[0], t[1], 0);
        o = o.transform(this.getSketchTransformMatrix());
        const i = e.maxValue;
        let n = new r.Vector3(t[0] + t[2], t[1] + t[3], i);
        n = n.transform(this.getSketchTransformMatrix());
        const a = (new r.Matrix4).fromArray(this.sketch.convert3dMatrix.toArray()),
        s = new r.Vector3(this.sketch.bound.getCenter().x, this.sketch.bound.getCenter().y, 0);
        s.transform(a),
        this.x = s.x,
        this.y = s.y,
        this.z = s.z,
        this.XLength = Math.abs(n.x - o.x),
        this.YLength = Math.abs(n.y - o.y),
        this.ZLength = Math.abs(n.z - o.z),
        this.signalBrepChanged.dispatch()
    }
}
getSketchTransformMatrix() {

    const e = (new r.Matrix4).fromArray(this.sketch.convert3dMatrix.toArray()),
    t = new r.Vector3(this.sketch.bound.getCenter().x, this.sketch.bound.getCenter().y, 0);
    t.transform(e);
    const o = r.Matrix4.makeTranslate({

        x: -t.x,
        y: -t.y,
        z: -t.z
    });
return e.clone().preMultiply(o)
}
generateBrep(e = !1) {

    if (!this._sketch  ||  !this._sketch.convert3dMatrix) return;
    this.initializeContentPositionBySketch();
    const t = this._sketch.faces;
    if (!t.length) return void (this._breps = []);
    const o = t.map((e => {

        var t;
        return {

            face2d: e,
            value: (null   == =  (t = this._sketch)  ||  void 0   == =  t ? void 0 : t.getExtrusionValue(e.ID))  ||  0
        }
})),
i = this.generateSketchShells();
for (const e of i) {

    const t = this.calcShellSketchFaceMp(e, o);
    t.sort(((e, t) => e.value - t.value));
    for (const o of t) {

        if (o.value < r.Tolerance.NUMBER_EPS) continue;
        const t = e.getFaceByTag(o.face.tag),
        n = a.alg.ShellEdit.pullPushFace(t, r.Vector3.Z().multiply(o.value), i);
        n.errorStr  &&  l.Logger.console.assert(!1, "generateBrep: Brep.alg.ShellEdit.pullPushFace error: " + n.errorStr)
    }
}
s.SketchBrepNameHelper.getInstance().reconstructBrepNames(i, this.sketch);
const n = this.getSketchTransformMatrix();
i.map((e => e.transform(n))),
e ? this._breps = i : this.breps = i,
this.updateMaterialMpBysketchAssoc(),
this.refreshAllMitres()
}
getBottomProjectionPlane() {

    const e = this.ZSize > 0 ? -this.ZSize : 0;
    return r.Plane.makePlaneByPointNormal(new r.Vector3(0, 0, e), r.Vector3.Z(), new r.Vector3(1, 0, 0))
}
mirror(e) {

    this.sketch.mirror(e.matrix3),
    this.sketch.convert3dMatrix = (new THREE.Matrix4).identity(),
    super.mirror(e)
}
getIO() {

    return d.instance()
}
}
t.NCustomizedPlatform = h,
n.Entity.registerClass(HSConstants.ModelClass.NCustomizedPlatform, h)
}
