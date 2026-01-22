/**
 * Module: module_77
 * Original ID: 77
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.brepToCsg = t.csgBoolean = void 0;
const i = o(55256),
n = o(81711);
t.csgBoolean = (e, t, o = !1) => {

    let r,
    a;
    e instanceof n.BrepBody  &&  e.getFaces().forEach((e => {

        const {

            mesh: t
        } = e.tessellate(), o = e.tag.split(", ").length > 1 ? e.tag.split(", ")[1] : "";
    if (!t) return;
    const n = [],
    a = [],
    s = [],
    l = [];
    t.faces.forEach((e => n.push(...e))), t.normals.forEach((e => a.push(...e))), t.uvs.forEach((e => s.push(...e))), t.vertices.forEach((e => l.push(...e)));
    const c = {

        faces: n,
        normals: a,
        uvs: s,
        vertices: l
    };
r = r ? i.MathAlg.MeshUtil.merge(r, c) : c, o  &&  (r.material = o)
})),
t instanceof n.BrepBody  &&  t.getFaces().forEach((e => {

    const {

        mesh: t
    } = e.tessellate(), o = e.tag.split(", ").length > 1 ? e.tag.split(", ")[1] : "";
if (!t) return;
const n = [],
r = [],
s = [],
l = [];
t.faces.forEach((e => n.push(...e))), t.normals.forEach((e => r.push(...e))), t.uvs.forEach((e => s.push(...e))), t.vertices.forEach((e => l.push(...e)));
const c = {

    faces: n,
    normals: r,
    uvs: s,
    vertices: l
};
a = a ? i.MathAlg.MeshUtil.merge(a, c) : c, o  &&  (a.material = o)
}));
const s = r ? GeLib.CsgUtils.InitCSGFromMeshData(r) : e,
l = a ? GeLib.CsgUtils.InitCSGFromMeshData(a) : t;
return s.subtract(l, o)
},
t.brepToCsg = e => {

    let t;
    return e.getFaces().forEach((e => {

        const {

            mesh: o
        } = e.tessellate(), n = e.tag.split(", ").length > 1 ? e.tag.split(", ")[1] : "";
    if (!o) return;
    const r = [],
    a = [],
    s = [],
    l = [];
    o.faces.forEach((e => r.push(...e))), o.normals.forEach((e => a.push(...e))), o.uvs.forEach((e => s.push(...e))), o.vertices.forEach((e => l.push(...e)));
    const c = {

        faces: r,
        normals: a,
        uvs: s,
        vertices: l
    };
t = t ? i.MathAlg.MeshUtil.merge(t, c) : c, n  &&  (t.material = n)
})),
GeLib.CsgUtils.InitCSGFromMeshData(t)
}
}
