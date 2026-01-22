/**
 * Module: NCustomizedCeilingModel_IO
 * Original ID: 64926
 * Exports: NCustomizedCeilingModel, NCustomizedCeilingModel_IO
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedCeilingModel = t.NCustomizedCeilingModel_IO = void 0;
const i = o(62229),
n = o(24567),
r = o(55256),
a = o(39078);
class s extends i.NCustomizedSketchModel_IO {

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
t.NCustomizedCeilingModel_IO = s;
class l extends i.NCustomizedSketchModel {

    constructor(e = "", t) {

        super(e, t)
    }
onSketchDirty(e) {

    super.onSketchDirty(e),
    this.moveAttachedContents("sketch")
}
moveAttachedContents(e, t) {

    if ("z"   == =  e  ||  "sketch"   == =  e) {

        const e = this.z + this.ZSize,
        t = this.sketch.faces.map((e => ({

            outer: e.outerLoop.getDiscretePoints(),
            holes: e.innerLoops.map((e => e.getDiscretePoints())),
            height: this.sketch.getExtrusionValue(e.id)
        })));
    this.forEachContent((o => {

        const i = new HSCore.Util.Math.Vec2(o.x, o.y);
        for (const n of t)
        if (HSCore.Util.Math.isPointInPolygonWithHoles(i, n.outer, n.holes, !1)) {

            o.z = e - n.height - o.ZSize;
            break
        }
}))
} else null  !=  t  &&  super.moveAttachedContents(e, t)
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
        let n = new r.Vector3(t[0] + t[2], t[1] + t[3], -i);
        n = n.transform(this.getSketchTransformMatrix());
        const a = (new r.Matrix4).fromArray(this.sketch.convert3dMatrix.toArray()),
        s = new r.Vector3(this.sketch.bound.getCenter().x, this.sketch.bound.getCenter().y, -i);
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

    const e = (new r.Matrix4).fromArray(this.sketch.convert3dMatrix.toArray());
    let t = 0;
    for (const e of this.sketch.faces) {

        const o = this.sketch.getExtrusionValue(e.id);
        o > t  &&  (t = o)
    }
const o = new r.Vector3(this.sketch.bound.getCenter().x, this.sketch.bound.getCenter().y, t),
i = r.Matrix4.makeMirror(o, new r.Vector3(0, 0, 1)),
n = o.clone().transform(e),
a = r.Matrix4.makeTranslate({

    x: -n.x,
    y: -n.y,
    z: -n.z
});
return i.clone().preMultiply(e.clone().preMultiply(a))
}
mirror(e) {

    this.sketch.mirror(e.matrix3);
    const t = this.parent.height,
    o = (new THREE.Matrix4).makeTranslation(0, 0, t);
    this.sketch.convert3dMatrix = o,
    super.mirror(e)
}
getIO() {

    return s.instance()
}
getFaceProjectionPlane(e, t) {

    const o = super.getFaceProjectionPlane(e, t);
    return o ? (a.MaterialUtil.isRCP(this, e)  &&  o.xRay.negate(), o) : o
}
}
t.NCustomizedCeilingModel = l,
n.Entity.registerClass(HSConstants.ModelClass.NCustomizedCeilingModel, l)
}
