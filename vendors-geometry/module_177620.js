/**
 * Module: module_177620
 * Original ID: 177620
 */

(e, t, n) => {

    var o = n(142443),
    r = n(423250),
    a = n(416516),
    i = n(780964),
    s = function() {

        this.polygons = []
    };
s.fromPolygons = function(e) {

    var t = new s;
    return t.polygons = e,
    t
},
s.fromMesh = function(e) {

    e.updateMatrix();
    var t = e.matrixWorld.clone(),
    n = e.geometry;
    n instanceof THREE.BufferGeometry  &&  (n = (new THREE.Geometry).fromBufferGeometry(n));
    var o = [],
    i = null;
    n.faceVertexUvs  &&  n.faceVertexUvs.length > 0  &&  (i = n.faceVertexUvs[0]);
    for (var c = i  &&  i.length > 0, l = 0; l < n.faces.length; l++) {

        var d = n.faces[l],
        u = [];
        if (d instanceof THREE.Face3) {

            var h = [];
            h.push(d.a),
            h.push(d.b),
            h.push(d.c);
            for (var f = 0; f < 3; f++) {

                var g = h[f],
                p = n.vertices[g].clone();
                p.applyMatrix4(t);
                var y = d.vertexNormals.length > 0 ? d.vertexNormals[f] : d.normal,
                m = c ? i[l][f].x : 0,
                b = c ? i[l][f].y : 0,
                v = new THREE.Vector3(m, b, 0);
                p = new r(p, y, v),
                u.push(p)
            }
        var T = new a(u);
        o.push(T)
    }
}
var _ = new s;
return _.polygons = o,
_.matrix = t,
_.material = e.material,
_
},
s.toMesh = function(e) {

    var t = new THREE.Geometry,
    n = e.material,
    o = e.toPolygons();
    if (o.length < 1) return null;
    var r = 0;
    o.map((function(e) {

        for (var n = 0, o = [], a = (e.vertices.map((function(e) {

            var r = new THREE.Vector3(e.pos.x, e.pos.y, e.pos.z),
            a = new THREE.Vector2(e.uv.x, e.uv.y);
            o.push(a), t.vertices.push(r), n++
        })), 2); a < n; a++) {

        var i = new THREE.Face3(r, r + a - 1, r + a),
        s = [];
        s.push(o[0]), s.push(o[a - 1]), s.push(o[a]), t.faceVertexUvs[0].push(s), t.faces.push(i)
    }
r  +=  n
})),
t.computeFaceNormals(),
t.computeVertexNormals();
var a = new THREE.Mesh(t, n),
i = new THREE.Matrix4;
return i.identity(),
a.position.setFromMatrixPosition(i),
a.rotation.setFromRotationMatrix(i),
a
},
s.prototype = {

    clone: function() {

        var e = new s;
        return e.polygons = this.polygons.map((function(e) {

            return e.clone()
        })),
    e
},
toPolygons: function() {

    return this.polygons
},
union: function(e) {

    var t = new i(this.clone().polygons),
    n = new i(e.clone().polygons);
    return t.clipTo(n),
    n.clipTo(t),
    n.invert(),
    n.clipTo(t),
    n.invert(),
    t.build(n.allPolygons()),
    s.fromPolygons(t.allPolygons())
},
subtract: function(e, t = !1) {

    var n = new i(this.clone().polygons),
    o = new i(e.clone().polygons);
    return n.invert(),
    n.clipTo(o),
    t  &&  (o.clipTo(n), o.invert(), o.clipTo(n), o.invert(), n.build(o.allPolygons()), n.invert()),
    (e = s.fromPolygons(n.allPolygons())).material = this.material,
    e
},
intersect: function(e) {

    var t = new i(this.clone().polygons),
    n = new i(e.clone().polygons);
    return t.invert(),
    n.clipTo(t),
    n.invert(),
    t.clipTo(n),
    n.clipTo(t),
    t.build(n.allPolygons()),
    t.invert(),
    s.fromPolygons(t.allPolygons())
},
inverse: function() {

    var e = this.clone();
    return e.polygons.map((function(e) {

        e.flip()
    })),
e
},
toMeshData: function() {

    const e = [],
    t = [],
    n = [],
    r = (...e) => {

        const t = {

            faces: [],
            vertices: [],
            normals: [],
            uvs: []
        };
    for (const n of e) {

        const e = t.vertices.length / 3;
        for (const o of n.faces) t.faces.push(o + e);
        t.vertices.push(...n.vertices),
        t.normals.push(...n.normals),
        t.uvs.push(...n.uvs)
    }
return t
},
a = (e, t) => {

    t.vertices.push(e.pos.x, e.pos.y, e.pos.z),
    e.normal  &&  t.normals.push(e.normal.x, e.normal.y, e.normal.z),
    e.uv  &&  t.uvs.push(e.uv.x, e.uv.y)
};
for (const i of this.polygons) {

    const s = new o(0, 0, 1),
    c = new o(0, 0, -1),
    l = s.dot(i.plane.normal)  >=  .095,
    d = c.dot(i.plane.normal)  >=  .095;
    let u;
    u = l ? e : d ? t : n;
    const h = {

        vertices: [],
        normals: [],
        uvs: [],
        faces: [],
        material: i.material
    },
f = h.vertices.length / 3;
i.vertices.forEach((e => {

    a(e, h)
}));
for (let e = 0; e  <=  i.vertices.length - 3; e++) h.faces.push(f, f + e + 1, f + e + 2);
const g = u.find((e => e.material   == =  i.material));
if (g) {

    const e = u.indexOf(g);
    u[e] = r(g, h),
    u[e].material = i.material
} else u.push(h)
}
return {

    top: e,
    bottom: t,
    sides: [n]
}
}
},
s.fromGeometry = function(e) {

    e instanceof THREE.BufferGeometry  &&  (e = (new THREE.Geometry).fromBufferGeometry(e));
    var t = [],
    n = null;
    e.faceVertexUvs  &&  e.faceVertexUvs.length > 0  &&  (n = e.faceVertexUvs[0]);
    for (var o = n  &&  n.length > 0, i = 0; i < e.faces.length; i++) {

        var c = e.faces[i],
        l = [];
        if (c instanceof THREE.Face3) {

            var d = [];
            d.push(c.a),
            d.push(c.b),
            d.push(c.c);
            for (var u = 0; u < 3; u++) {

                var h = d[u],
                f = e.vertices[h].clone(),
                g = c.vertexNormals.length > 0 ? c.vertexNormals[u] : c.normal,
                p = o ? n[i][u].x : 0,
                y = o ? n[i][u].y : 0,
                m = new THREE.Vector3(p, y, 0);
                f = new r(f, g, m),
                l.push(f)
            }
        var b = new a(l);
        t.push(b)
    }
}
var v = new s;
return v.polygons = t,
v
},
s.toGeometry = function(e) {

    var t = new THREE.Geometry,
    n = e.toPolygons();
    if (n.length < 1) return null;
    var o = 0;
    return n.map((function(e) {

        for (var n = 0, r = [], a = (e.vertices.map((function(e) {

            var o = new THREE.Vector3(e.pos.x, e.pos.y, e.pos.z),
            a = new THREE.Vector2(e.uv.x, e.uv.y);
            r.push(a), t.vertices.push(o), n++
        })), 2); a < n; a++) {

        var i = new THREE.Face3(o, o + a - 1, o + a),
        s = [];
        s.push(r[0]), s.push(r[a - 1]), s.push(r[a]), t.faceVertexUvs[0].push(s), t.faces.push(i)
    }
o  +=  n
})),
t.computeFaceNormals(),
t.computeVertexNormals(),
t
},
s.fromT3DMeshNode = function(e) {

    var t = e.getWorldTransform().getMatrix(),
    n = e.getComponent(T3D.MeshComponent),
    o = n.getMesh(),
    r = s.fromT3DMesh(o, t);
    return r.matrix = t,
    r.material = n.getMaterial(),
    r
},
s.fromT3DMesh = function(e, t) {

    var n = [],
    o = new T3D.MeshAccessor(e),
    i = [],
    c = [0,
        0,
        0],
    l = [0,
        0,
        0],
    d = [0,
        0,
        0],
    u = new T3D.Vector3;
    o.traverseFaces((function(e, s, h, f) {

        var g = [];
        i[0] = s, i[1] = h, i[2] = f, i.forEach((function(n) {

            o.getVertex(T3D.AttributeIndex.VET_POSITION, e, n, c), u.set(c[0], c[1], c[2]), t  &&  t.transformVectorToRef(u), o.getVertex(T3D.AttributeIndex.VET_NORMAL, e, n, l), d[0] = 0, d[1] = 0, o.getVertex(T3D.AttributeIndex.VET_TEXCOORD0, e, n, d);
            var a = new r(u, l, d);
            g.push(a)
        }));
    var p = new a(g);
    n.push(p)
}));
var h = new s;
return h.polygons = n,
h
},
s.toT3DMeshNode = function(e) {

    var t = s.toT3DMesh(e);
    if (!t) return null;
    var n = e.material,
    o = new T3D.Node,
    r = new T3D.MeshComponent;
    return r.setMesh(t),
    r.setMaterial(n),
    o.addComponent(r),
    o
},
s.toT3DMesh = function(e) {

    var t = s.toGeometry(e);
    return t ? T3Dx.Three2T3d.convertGeometryToStreamingMesh(t) : null
},
s.fromPolygonPoints = function(e) {

    var t = [];
    return e.forEach((function(e) {

        var n = [];
        e.forEach((function(e) {

            var t = new o(e.x, e.y, e.z),
            a = new o(0, 0, 0),
            i = new o(0, 0, 1),
            s = new r(t, i, a);
            n.push(s)
        }));
    var i = new a(n, !0);
    t.push(i)
})),
s.fromPolygons(t)
},
s.setFromMeshData = function(e) {

    var t = new s;
    if (!e) return t;
    const n = e.vertices,
    i = e.normals,
    c = e.uvs,
    l = e.faces,
    d = e.material;

    function u(e) {

        const t = new o(n[3 * e], n[3 * e + 1], n[3 * e + 2]),
        a = new o(i[3 * e], i[3 * e + 1], i[3 * e + 2]),
        s = c ? new o(c[2 * e], c[2 * e + 1], 0) : void 0;
        return new r(t, a, s)
    }
for (let e = 0; e < l.length; e  +=  3) {

    const n = u(l[e]),
    o = u(l[e + 1]),
    r = u(l[e + 2]);
    t.polygons.push(new a([n, o, r], void 0, d))
}
return t
},
e.exports = s
}
