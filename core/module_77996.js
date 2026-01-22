/**
 * Module: module_77996
 * Original ID: 77996
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.resolveZoweeOriginData = void 0;
const i = o(49604),
n = o(55256),
r = o(67171),
a = o(41861),
s = new i.Vector3,
l = new i.Quaternion,
c = new i.Vector3,
d = new i.Euler;

function h(e, t = .001) {

    const o = {
    },
r = [];
for (let o = 0; o < e.position.length; o  +=  3) r.push(e.position[o] * t, e.position[o + 2] * t, e.position[o + 1] * t);
o.faces = Uint32Array.from(e.index.reverse()),
o.vertices = Float32Array.from(r),
o.uvs = (e => {

    if (e.uv.some((e => 0  ! ==   e))) return Float32Array.from(e.uv);
    const t = (() => {

        for (let e = 0; e < 3; e++) {

            const t = r.filter(((t, o) => o % 3   == =  e));
            if (t.every((e => n.MathUtil.isNearlyEqual(e, t[0])))) return e
        }
    return 0
})(),
o = r.filter(((e, o) => o % 3  ! ==   t));
return Float32Array.from(o)
})(e);
const a = [];
for (let e = 0; e < r.length; e  +=  3) a.push(new i.Vector3(r[e], r[e + 1], r[e + 2]));
return o.normals = function (e, t) {

    if (t.length  ! ==   e.length) return new Float32Array;
    const o = [];
    for (let i = 0; i < t.length; i  +=  3) {

        const n = e[t[i]].clone().sub(e[t[i + 1]]).cross(e[t[i + 2]].clone().sub(e[t[i + 1]])).normalize().negate().toArray();
        o.push(...n, ...n, ...n)
    }
return Float32Array.from(o)
}(a, o.faces),
o.material = e.material,
o
}

function u(e) {

    var t;
    let o;
    if (e.coordMatrix  &&  e.coordMatrix.length) {

        const t = Array.from(e.coordMatrix);
        o = (new i.Matrix4).fromArray(t)
    }
if (o  &&  (null   == =  (t = e.angleOrg)  ||  void 0   == =  t ? void 0 : t.length)  &&  e.angleOrg.some((e => 0  ! ==   e))) {

    o.decompose(s, l, c),
    d.setFromQuaternion(l);
    const t = new i.Euler;
    t.x = d.x + e.angleOrg[0] * i.Math.DEG2RAD,
    t.y = d.y + e.angleOrg[1] * i.Math.DEG2RAD,
    t.z = d.z + e.angleOrg[2] * i.Math.DEG2RAD,
    l.setFromEuler(t),
    o.compose(s, l, c)
}
return o
}

function g(e, t, o, n, a = .001) {

    var h;
    for (let m = 0; m < e.length; m++) {

        const y = e[m];
        if (y.type   == =  r.IMeshContent.NodeType.BaseNode) {

            const e = u(y);
            let i;
            e  &&  n  &&  (i = e.premultiply(n)),
            g(y.children, t, o, i, a)
        } else if (y.type   == =  r.IMeshContent.NodeType.FlatMesh) {

        let o = m,
        i = m;
        for (; i < e.length; i++)
        if (e[i].type  ! ==   r.IMeshContent.NodeType.FlatMesh) {

            o = i;
            break
        }
    i   == =  e.length  &&  (o = e.length);
    const s = e.slice(m, o - m);
    if (s.length < 6) return;
    const l = p(s, a);
    l  &&  (f(l, n), t.meshes.push(...l)),
    m  +=  o - m - 1
} else if (y.type   == =  r.IMeshContent.NodeType.PresetModel) {

const e = o.meta.get(y.modelId);
if (e) {

    const o = e;
    let r;
    _(o);
    let u = new i.Matrix4;
    if (n) {

        r = (new i.Matrix4).fromArray(n.toArray()),
        r.elements[12]  *=  a,
        r.elements[13]  *=  a,
        r.elements[14]  *=  a,
        r.decompose(s, l, c),
        d.setFromQuaternion(l);
        const e = new i.Euler(d.x, d.z, d.y),
        t = (new i.Quaternion).setFromEuler(e),
        o = new i.Vector3(s.x, s.z, s.y),
        h = new i.Vector3(c.x, c.z, c.y);
        u = (new i.Matrix4).compose(o, t, h)
    }
null   == =  (h = t.contents)  ||  void 0   == =  h  ||  h.push({

    jid: y.modelId,
    matrix: Float32Array.from(u.toArray()),
    originMeta: o
})
}
}
}
}

function p(e, t = .001) {

    const o = [];
    if (!(e.length < 6)) {

        for (let i = 0; i < e.length; i++) o.push(h(e[i], t));
        return o
    }
}

function f(e, t) {

    if (!t) return;
    const o = new i.Vector3;
    e.forEach((e => {

        for (let n = 0; n < e.vertices.length; n  +=  3) {

            o.set(e.vertices[n], e.vertices[n + 2], e.vertices[n + 1]);
            const r = t.clone();
            r.elements[12]  /=  1e3, r.elements[13]  /=  1e3, r.elements[14]  /=  1e3, o.applyMatrix4(r), e.vertices[n] = o.x, e.vertices[n + 2] = o.y, e.vertices[n + 1] = o.z, o.set(e.normals[n], e.normals[n + 2], e.normals[n + 1]), o.applyMatrix4((new i.Matrix4).extractRotation(t)), e.normals[n] = o.x, e.normals[n + 2] = o.y, e.normals[n + 1] = o.z
        }
}))
}

function m(e) {

    if (e.pos  &&  e.angle) {

        const t = e.angle[0] * Math.PI / 180,
        o = e.angle[1] * Math.PI / 180,
        n = e.angle[2] * Math.PI / 180,
        r = (new i.Euler).set(t, o, n),
        a = (new i.Matrix4).makeRotationFromEuler(r);
        return a.elements[12] = e.pos[0],
        a.elements[13] = e.pos[1],
        a.elements[14] = e.pos[2],
        a
    }
return new i.Matrix4
}
const y = "default";

function _(e) {

    const t = e.YLength;
    e.YLength = e.ZLength,
    e.ZLength = t
}
t.resolveZoweeOriginData = function (e, t) {

    var o,
    n;
    const s = [],
    l = t.modelMetaInfo,
    c = t.originData,
    d = t.materialInfo;
    if (a.Logger.console.log("materialInfo", d), !c) return s;
    const h = (c.unit, r.IMeshContent.Unit.mm, .001),
    u = c.modelNodes[0];
    let p;
    p = u.type   == =  r.IMeshContent.NodeType.BaseNode  &&  u.pos  &&  u.angle ? m(u) : new i.Matrix4;
    for (let e = 0; e < c.modelNodes.length; e++) {

        let t = c.modelNodes[e];
        if (t.type   == =  r.IMeshContent.NodeType.BaseNode) {

            let n;
            const r = (new i.Matrix4).makeTranslation(0, (null   == =  (o = t.coordMatrix)  ||  void 0   == =  o ? void 0 : o[13])  ||  0, 0);
            0  ! ==   e ? (n = m(t), n = n.multiply((new i.Matrix4).getInverse(p)), n.multiply(r)) : n = r;
            const a = {

                meshes: [],
                contents: []
            };
        g(t.children, a, l, n, h),
        s.push(a)
    }
}
const f = function (e) {

    const t = {

        meshes: [],
        contents: []
    };
return e.forEach((e => {

    var o, i;
    (null   == =  (o = e.contents)  ||  void 0   == =  o ? void 0 : o.length)  &&  (null   == =  (i = t.contents)  ||  void 0   == =  i  ||  i.push(...e.contents)), e.meshes  &&  t.meshes.push(...e.meshes)
})),
t
}(s),
_ = function (e) {

    const t = e => {

        const t = {

            faces: [],
            vertices: [],
            normals: [],
            uvs: []
        };
    for (const o of e) {

        const e = t.vertices.length / 3;
        for (const i of o.faces) t.faces.push(i + e);
        t.vertices.push(...o.vertices),
        t.normals.push(...o.normals),
        t.uvs.push(...o.uvs)
    }
return {

    faces: new Uint32Array(t.faces),
    vertices: new Float32Array(t.vertices),
    normals: new Float32Array(t.normals),
    uvs: new Float32Array(t.uvs),
    material: e[0].material
}
},
o = e => {

    if (e) return `${
        e.id
    }/${
    e.groupId
}/${
e.uvAsImage ? 1 : 0
}`
},
i = new Map;
for (const t of e) {

    const e = o(t.material);
    e ? i.has(e) ? i.get(e).push(t) : i.set(e, [t]) : (t.material = {

        id: "default"
    }, i.has(y) ? i.get(y).push(t) : i.set(y, [t]))
}
const n = [];
for (const [e, o] of i.entries()) o  &&  n.push(t(o));
return n
}(f.meshes);
return c.modelNodes.length > 1  &&  function (e) {

    let t = 1 / 0,
    o = -1 / 0,
    i = 1 / 0,
    n = -1 / 0,
    r = 1 / 0,
    a = -1 / 0;
    e.forEach((e => {

        for (let s = 0; s < e.vertices.length; s  +=  3) t > e.vertices[s]  &&  (t = e.vertices[s]), o < e.vertices[s]  &&  (o = e.vertices[s]), i > e.vertices[s + 1]  &&  (i = e.vertices[s + 1]), n < e.vertices[s + 1]  &&  (n = e.vertices[s + 1]), r > e.vertices[s + 2]  &&  (r = e.vertices[s + 2]), a < e.vertices[s + 2]  &&  (a = e.vertices[s + 2])
    }));
const s = (t + o) / 2,
l = (i + n) / 2;
e.forEach((e => {

    for (let t = 0; t < e.vertices.length; t  +=  3) e.vertices[t]  -=  s, e.vertices[t + 1]  -=  l, r < 0  &&  (e.vertices[t + 2]  -=  r)
}))
}(_),
f.meshes = _,
a.Logger.console.log("combinedMesh", f),
e.mesh = f.meshes,
(null   == =  (n = f.contents)  ||  void 0   == =  n ? void 0 : n.length)  &&  (e.metaInfo = f.contents),
e.materialInfo = d,
s
}
}
