/**
 * Module: CustomizedCeilingModel_IO
 * Original ID: 66306
 * Exports: CustomizedCeilingModel_IO, CustomizedCeilingModel
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedCeilingModel_IO = t.CustomizedCeilingModel = void 0;
const i = o(10653),
n = o(24567);
class r extends i.CustomizedFeatureModel_IO {

}
t.CustomizedCeilingModel_IO = r;
class a extends i.CustomizedFeatureModel {

    constructor(e = "", t = void 0) {

        super(e, t)
    }
_getExtrudeDirection() {

    return -1
}
_getExtrudePlane(e) {

    if (!this._sketch) return;
    const t = this._sketch.getBackgroundOuter(),
    o = this._to3dPointArray(t, e),
    i = GeLib.PolygonUtils.getPlaneFromPolygon(o);
    return i  &&  i.normal.dot(new THREE.Vector3(0, 0, -1)) < 0  &&  i.negate(),
    i
}
_getExtrudePaths(e, t) {

    const o = super._getExtrudePaths(e, t);
    return o.forEach((e => {

        e.reverse()
    })),
o
}
_getUpdatedClockWise(e) {

    return !e.clockwise
}
getIO() {

    return r.instance()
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
} else void 0  ! ==   t  &&  super.moveAttachedContents(e, t)
}
}
t.CustomizedCeilingModel = a,
n.Entity.registerClass(HSConstants.ModelClass.CustomizedCeilingModel, a)
}
