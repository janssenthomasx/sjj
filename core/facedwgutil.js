/**
 * Module: FaceDwgUtil
 * Original ID: 70465
 * Exports: FaceDwgUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FaceDwgUtil = void 0;
const i = o(55256),
n = o(20198),
r = o(62581),
a = o(98790),
s = o(74098),
l = o(73858);
t.FaceDwgUtil = class {

    static getDwgData(e, t) {

        const {

            material: o
        } = e;
    if (!o) return;
    const c = a.FaceUtil.getFloorLinkRawPath2d(e).map((e => ({

        outer: e
    }))),
d = c.length ? {

    mergePaths: c
} : void 0,
h = e.surfaceObj.localToWorld,
{

    realPath2d: u,
    softHolesPath2d: g
} = e;
let p,
f = u;
if (g.length  &&  (f = n.ClipperService.ins.clip(u, g, n.ClipMode.Diff)), !f.length) return;
const {

    mixpaint: m
} = o;
if (m) {

    const o = s.FaceGroupUtil.getFaceGroupTransform(e);
    r.BaseDwgUtil.preFaceGroupTransform(f, o),
    (null  ==  d ? void 0 : d.mergePaths.length)  &&  r.BaseDwgUtil.preFaceGroupTransform(d.mergePaths, o),
    p = new n.MixPaveDwgDecorator(m.mixPave, t).getDwgData(f, d);
    const a = r.BaseDwgUtil.postFaceGroupTransform(o);
    a  &&  h.multiply(i.Matrix4.makeByMatrix3(a))
} else p = r.BaseDwgUtil.getDwgDataByMaterialData(o.getMaterialData(), f);
if (!p) return;
const y = e.getMaster();
return y instanceof l.NCustomizedStructure  &&  y.structureMode   == =  l.StructureMode.independent  &&  h.preMultiply(y.getLocalToWorldTransform()),
{

    paveDwgData: p,
    worldTransform: h
}
}
}
}
