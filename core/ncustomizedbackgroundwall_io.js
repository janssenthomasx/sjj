/**
 * Module: NCustomizedBackgroundWall_IO
 * Original ID: 77790
 * Exports: NCustomizedBackgroundWall, NCustomizedBackgroundWall_IO
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedBackgroundWall = t.NCustomizedBackgroundWall_IO = void 0;
const i = o(62229),
n = o(55256),
r = o(24567),
a = o(41861);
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
t.NCustomizedBackgroundWall_IO = s;
class l extends i.NCustomizedSketchModel {

    constructor(e = "", t) {

        super(e, t),
        this._singleHooKOnHost = new HSCore.Util.SignalHook(this)
    }
getFrontProjectionPlane() {

    const e = n.Plane.XOY(),
    t = this.getSketchTransformMatrix();
    return e.transform(t),
    e
}
mirror(e) {

    const t = this.sketch.bound.center(),
    o = n.Matrix3.makeMirror(t, {

        x: 0,
        y: 1
    });
this.sketch.mirror(o);
const i = this.host;
if (!i) return void a.Logger.console.assert(!1, "户型翻转：背景墙的host不能为空!");
const r = HSCore.Util.SameLineFace.getSameLineConnectedFaces(i);
this.sketch.convert3dMatrix = this.getSameLineFacesMatrix(r),
super.mirror(e)
}
getSameLineFacesMatrix(e) {

    const t = e.map((e => {

        const t = e.wirePath.outer.filter((e => {

            if (!(e instanceof n.Line3d)) return !1;
            const t = e.getStartPt(),
            o = e.getEndPt();
            return Math.abs(t.z - o.z)  <=  1e-6  &&  Math.abs(t.z) < 1e-6
        }));
    return {

        face: e,
        floorLine: t.length ? t[0] : void 0
    }
}));
if (0   == =  t.length  ||  !t[0].floorLine) return (new THREE.Matrix4).fromArray(t[0].face.surfaceObj.localToWorld.toArray());
const o = t[0].floorLine.clone().extendDouble(1e6);
return t.sort(((e, t) => (e.floorLine ? o.getParamAt(e.floorLine.getStartPt()) : 1e6) - (t.floorLine ? o.getParamAt(t.floorLine.getStartPt()) : 1e6))),
(new THREE.Matrix4).fromArray(t[0].face.surfaceObj.localToWorld.toArray())
}
getIO() {

    return s.instance()
}
getBaseboardCutterInfo(e) {

    var t;
    const o = [];
    if (!e  ||  this.host  ! ==   e) return o;
    const i = null   == =  (t = e.faceInfo)  ||  void 0   == =  t ? void 0 : t.curve;
    if (!i) return o;
    const r = new n.Line3d({

        x: i.getStartPt().x,
        y: i.getStartPt().y,
        z: 0
    }, {

    x: i.getEndPt().x,
    y: i.getEndPt().y,
    z: 0
}),
a = r.clone();
a.translate(e.surfaceObj.getNormal()),
a.reverse();
const s = new n.Line3d(r.getEndPt(), a.getStartPt()),
l = new n.Line3d(a.getEndPt(), r.getStartPt());
return o.push({

    cutPath: [r.clone(), s, a, l],
    patchLines: []
}),
o
}
}
t.NCustomizedBackgroundWall = l,
r.Entity.registerClass(HSConstants.ModelClass.NCustomizedBackgroundWall, l)
}
