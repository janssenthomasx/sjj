/**
 * Module: CustomizedPlatform
 * Original ID: 26885
 * Exports: CustomizedPlatform
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedPlatform = void 0;
const i = o(10653),
n = o(24567);
class r extends i.CustomizedFeatureModel {

    constructor(e) {

        super(e)
    }
_getZOffsetScale() {

    return 0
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
} else null  !=  t  &&  super.moveAttachedContents(e, t)
}
}
t.CustomizedPlatform = r,
n.Entity.registerClass(HSConstants.ModelClass.CustomizedPlatform, r)
}
