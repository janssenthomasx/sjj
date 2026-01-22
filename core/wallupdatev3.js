/**
 * Module: WallUpdateV3
 * Original ID: 31345
 * Exports: WallUpdateV3
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallUpdateV3 = void 0;
const i = o(55256),
n = o(20198);
t.WallUpdateV3 = class {

    migrationOpeningFaces(e) {

        const t = e.ZRotation  ||  0;
        for (const o in e.faces) {

            const n = e.faces[o];
            n.material  &&  n.material.mixpaint  &&  (e.bottomFaces.indexOf(n) > -1  ||  (i.MathUtil.isNearlySmaller(n.surfaceObj.getNormal().z, 0)  ||  i.MathUtil.isNearlyEqual(n.surfaceObj.getNormal().z, 1))  &&  this.migrationHoleFace(n, t))
        }
}
migrationHoleFace(e, t) {

    var o,
    r;
    const a = null   == =  (r = null   == =  (o = e.material)  ||  void 0   == =  o ? void 0 : o.mixpaint)  ||  void 0   == =  r ? void 0 : r.mixPave;
    if (!a) return;
    const s = a.BBox;
    if (!s.isValid()) return;
    if (HSCore.Util.Paints.updateFaceMixpaint(e), !e.surfaceObj.surface.isPlane()) return;
    const l = a.regions[0];
    if (l) {

        const o = l.pattern,
        r = o.pavingOption.rotation + t + 180,
        a = new i.Vector2(s.min.x, s.max.y),
        c = 180 - t,
        d = i.Vector3.X(1).vecRotate(i.Vector3.Z(1), c * Math.PI / 180),
        h = e.surfaceObj.surface.getCoord().getOrigin(),
        u = i.Plane.makePlaneByPointNormal(h, i.Vector3.Z(1), d).getCoord().getLocalToWorldMatrix(),
        g = o.pavingOption.point,
        p = new i.Line3d(i.Vector3.XY(a), i.Vector3.XY(g)).transformed(u),
        f = e.surfaceObj.getCurve2ds([p])[0],
        m = e.surfaceObj.sameDirWithSurface ? f.getStartPt() : f.getEndPt();
        let y = t / 180 * Math.PI;
        y = Math.PI - y;
        const _ = g.added(a);
        _.vecRotate(-y),
        _.add(m);
        const C = new i.Vector2(l.path.BBox.min.x, l.path.BBox.max.y),
        S = _.subtracted(C);
        (new n.PavingOptionApi).setPavingOption(l, {

            point: S,
            rotation: r,
            sliderOffsetX: o.pavingOption.sliderOffsetX,
            sliderOffsetY: o.pavingOption.sliderOffsetY
        })
}
}
}
}
