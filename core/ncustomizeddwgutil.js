/**
 * Module: NCustomizedDwgUtil
 * Original ID: 88861
 * Exports: NCustomizedDwgUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedDwgUtil = void 0;
const i = o(55256),
n = o(20198),
r = o(40747),
a = o(47195),
s = o(62581),
l = o(77237),
c = o(62786);
t.NCustomizedDwgUtil = class {

    static getDwgData(e, t, o) {

        const d = e.getFaceMaterial(t)  ||  e.getFaceMaterialData(t);
        if (!d) return;
        let h,
        u,
        g,
        p,
        f;
        if (d instanceof r.Material) {

            const {

                mixpaint: r
            } = d;
        if (r) {

            const a = l.NCustomizedFaceGroupUtil.isFaceGroup(e, t);
            let d,
            u,
            f = !1;
            if (a  &&  (f = l.NCustomizedFaceGroupUtil.faceGroupNeedClearRCP(e, t)), g = c.PaintsUtil.getCustomizedModelFacePaintInfo(e, t, void 0, f), !g) return;
            if (p = this._getWorldTransform(g), a  &&  (u = l.NCustomizedFaceGroupUtil.getFaceGroupTransform(e, t), d = [this._getCurve2dPath(g)], s.BaseDwgUtil.preFaceGroupTransform(d, u)), h = new n.MixPaveDwgDecorator(r.mixPave, o).getDwgData(d), a) {

                const e = s.BaseDwgUtil.postFaceGroupTransform(u);
                e  &&  p.multiply(i.Matrix4.makeByMatrix3(e))
            }
    } else u = d.getMaterialData()
} else d instanceof a.MaterialData  &&  (u = d);
if (u) {

    if (g = c.PaintsUtil.getCustomizedModelFacePaintInfo(e, t), !g) return;
    p = this._getWorldTransform(g);
    const o = [this._getCurve2dPath(g)];
    h = s.BaseDwgUtil.getDwgDataByMaterialData(u, o)
}
return h  &&  p  &&  (f = {

    paveDwgData: h,
    worldTransform: p
}),
f
}
static _getCurve2dPath(e) {

    var t;
    const o = {

        outer: e.facePaths2d[0],
        holes: e.facePaths2d.slice(1)
    };
return {

    outer: n.MathService.ins.getLinesFromVectors(o.outer),
    holes: null   == =  (t = o.holes)  ||  void 0   == =  t ? void 0 : t.map((e => n.MathService.ins.getLinesFromVectors(e)))
}
}
static _getWorldTransform(e) {

    const t = (new i.Matrix4).fromArray(e.worldProjectMatrix.toArray());
    return t.inverse(),
    t
}
}
}
