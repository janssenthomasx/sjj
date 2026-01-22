/**
 * Module: module_736760
 * Original ID: 736760
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(976983)),
l = n(806450),
s = n(741826);
t.default = function() {

    return (0, o.default)((function e() {

        (0, a.default)(this, e), this._Clipper = new r.default
    }), [{

        key: "_getContentBound",
        value: function(e) {

            var t = new THREE.BoxGeometry(e.XSize, e.YSize, e.ZSize);
            t.translate(e.x, e.y, e.z), t.rotateZ(THREE.Math.degToRad(-e.rotation)), t.computeBoundingBox();
            var n = t.boundingBox;
            return [n.min.x, n.min.y, n.min.z, n.max.x, n.max.y, n.max.z]
        }
}, {

key: "_getContentMaterial",
value: function(e) {

    return {

        texture: e.modelTexture ? e.modelTexture.slice(0, e.modelTexture.lastIndexOf("/") + 1) + "model.png" : "",
        seekId: e.seekId
    }
}
}, {

key: "_keyGenerate",
value: function(e) {

    return e = e > 13 ? 13 : e, (new Date).getTime().toString().substring(13 - e)
}
}, {

key: "_doClipByclipMeshes",
value: function(e, t) {

    var n = new Map;
    e.traverse((function(e) {

        if (e instanceof THREE.Mesh) {

            var i = new THREE.Matrix4;
            i.getInverse(e.matrixWorld);
            var a = GeLib.CsgUtils.subtrctByMeshes(e, t);
            if (a) {

                var o = a.geometry;
                o.applyMatrix(i), n.set(e.name, o)
            }
    }
})), e.traverse((function(e) {

if (e instanceof THREE.Mesh) {

    var t = n.get(e.name);
    t  &&  (e.geometry = t)
}
}))
}
}, {

key: "_doClipBycutPlanes",
value: function(e, t) {

    e.traverse((function(e) {

        if (e instanceof THREE.Mesh) {

            var n = new THREE.Matrix4;
            n.getInverse(e.matrixWorld);
            var i = t.map((function(e) {

                return e.map((function(e) {

                    return e.clone().applyMatrix4(n)
                }))
        })),
    a = GeLib.CsgUtils.subtrctByPolygons(e.geometry, i);
    a  &&  (e.geometry = a)
}
}))
}
}, {

key: "_constructBoxFromCutPlanes",
value: function(e, t) {

    if (!t) return [];
    for (var n = [], i = [], a = e.map((function(e) {

        return e.map((function(e) {

            return e.clone().add(new THREE.Vector3(t.x, 0, -t.y))
        }))
})), o = 0, r = e.length; o < r; o++) {

var l = e[o],
s = a[o];
i.push(l), i.push(s.slice().reverse());
for (var c = l.length, u = 0, d = c - 1; u < c; d = u++) {

    var p = [l[u], l[d], s[d], s[u]];
    i.push(p)
}
n.push(i)
}
return n
}
}, {

key: "_getGraphicsDataWithClipMesh",
value: function(e, t, n, i, a, o) {

    var r = e.clipMeshes,
    s = e.cutPlanes,
    c = e.nodeMap;
    t.type = HSConstants.GraphicsObjectType.Model, t.clipMeshes = new Array, t.model = a, r.forEach((function(e) {

        if (e instanceof THREE.Mesh) {

            var i = (new THREE.BufferGeometry).fromGeometry(e.geometry).clone();
            if (c  &&  c.has(e.uuid) ? c.get(e.uuid) : void 0) {

                for (var a = i.attributes.position.array.length, o = i.attributes.position.array.slice(0), r = i.attributes.normal.array.slice(0), l = [], s = [], u = 0; u + 2 < a; u  +=  3) {

                    var d = new THREE.Vector3(o[u], o[u + 1], o[u + 2]),
                    p = new THREE.Vector3(r[u], r[u + 1], r[u + 2]);
                    d.applyMatrix4(e.matrixWorld), p.applyMatrix4(e.matrixWorld), l = l.concat(Object.values(d)), s = s.concat(Object.values(p))
                }
            i.addAttribute("position", new THREE.Float32BufferAttribute(l, 3)), i.addAttribute("normal", new THREE.Float32BufferAttribute(s, 3))
        }
    var g = HSCore.Geometry.Util.bufferGeometrytoMeshDef(i),
    h = g.pos,
    f = g.normal,
    m = g.uv,
    v = g.indices,
    y = {

        meshKey: e.uuid,
        faceIndices: v,
        indexCount: v.length,
        vertexPositions: h,
        vertexCount: h.length / 3,
        vertexNormals: f,
        vertexUVs: m
    };
t.clipMeshes.push(y.meshKey), n.push(y)
}
}));
var u = [],
d = [],
p = this._keyGenerate(13);
(s  &&  s.length ? this._constructBoxFromCutPlanes(s, o) : []).forEach((function(e, i) {

    u = [], d = [], e.forEach((function(e) {

        var t = [];
        e.forEach((function(e) {

            t.push([e.x, e.y, e.z])
        })), l.polygon.triangulate(t, []).forEach((function(e) {

        e.forEach((function(e) {

            d.push(e[0], -e[2], e[1])
        }))
}))
}));
for (var a = 0, o = d.length; a < o / 3; a++) u.push(a);
var r = {

    meshKey: p + "/" + i,
    faceIndices: u,
    indexCount: u.length,
    vertexPositions: d,
    vertexCount: d.length / 3
};
n.push(r), t.clipMeshes.push(r.meshKey)
})), i.push(t)
}
}, {

key: "_getClipedGraphicsData",
value: function(e, t, n, i, a, o, r) {

    var l = n.clipMeshes,
    s = n.cutPlanes;
    l  &&  l.length > 0  &&  this._doClipByclipMeshes(e, l), s  &&  s.length > 0  &&  this._doClipBycutPlanes(e, s), e.traverse((function(e) {

        if (e instanceof THREE.Mesh) {

            if (!e.geometry.faceVertexUvs  ||  !e.geometry.faceVertexUvs.length) return;
            var n = (new THREE.BufferGeometry).fromGeometry(e.geometry),
            l = HSCore.Geometry.Util.bufferGeometrytoMeshDef(n),
            s = l.pos,
            c = l.normal,
            u = l.uv,
            d = l.indices;
            t.type = HSConstants.GraphicsObjectType.Mesh, t.mesh = i + "/" + a++;
            var p = {

                meshKey: t.mesh,
                faceIndices: d,
                indexCount: d.length,
                vertexPositions: s,
                vertexCount: s.length / 3,
                vertexNormals: c,
                vertexUVs: u
            };
        o.push(t), r.push(p)
    }
}))
}
}, {

key: "_getExtendDir",
value: function(e) {

    var t = HSCore.Util.Content.getCoWall(e);
    if (t  &&  t.coWall) {

        var n = (new THREE.Vector2).subVectors(t.coWall.to, t.coWall.from).normalize();
        return (new THREE.Vector2).subVectors(e, t.coWall.to).length() < (new THREE.Vector2).subVectors(e, t.coWall.from).length() ? n.clone() : n.clone().multiplyScalar(-1)
    }
}
}, {

key: "_doClipMeshTask",
value: function(e, t, n, i, a) {

    var o = this,
    r = HSCore.Geometry.Util.getContentNode(t),
    l = HSCore.Geometry.Util.getContentBound(t),
    c = this._getContentMaterial(t),
    u = s.getContentHostRoom(t),
    d = new Float32Array(l),
    p = new Float32Array([t.x, t.y, t.z + t.ZSize / 2]),
    g = new Float32Array(HSCore.Geometry.Util.getContentRotationQuaternion(t)),
    h = new Float32Array([t.flip ? -t.XScale : t.XScale, t.YScale, t.ZScale]),
    f = t.ID + this._keyGenerate(13),
    m = this._getExtendDir(t);
    return e.load(n, HSApp.Io.Load.LoadTypeEnum.ContentModel, {
    }).then((function(e) {

    try {

        r.add(e);
        var l = o._Clipper.getAllClipMeshes(t, r),
        s = [],
        v = [];
        if (!l  ||  (!l.clipMeshes  ||  l.clipMeshes.length  <=  0)  &&  (!l.cutPlanes  ||  l.cutPlanes.length  <=  0)) return {

            objects: s,
            meshDefs: v
        };
    var y = Object.assign(i, {

        graphicsPath: t.ID + "/model",
        bounding: d,
        position: p,
        rotation: g,
        scale: h,
        material: c,
        customAttrs: {

            type: "Wainscot",
            roomType: u ? (u.roomType  ||  "none") + "-" + u.ID : "none"
        }
});
return a ? o._getClipedGraphicsData(r, y, l, f, 0, s, v) : o._getGraphicsDataWithClipMesh(l, y, v, s, n, m), t.isClipped = !0, {

    objects: s,
    meshDefs: v
}
} catch (e) {

throw e
}
}))
}
}, {

key: "getContentsInLayer",
value: function() {

    var e = HSApp.App.getApp().floorplan.scene.layers,
    t = {
    };
for (var n in e) e[n].forEachContent((function(e) {

    t[e.id] = e
}));
return t
}
}, {

key: "wallboradclip",
value: function(e) {

    var t = this,
    n = HSApp.App.getApp(),
    i = (n.floorplan, this.getContentsInLayer()),
    a = Object.values(i),
    o = n.resourceManager,
    r = [];
    return a.filter((function(e) {

        return e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)  &&  e instanceof HSCore.Model.Content
    })).forEach((function(n) {

    var i = [],
    a = [],
    l = n.model3d;
    if (l) {

        var s = {

            entityId: n.ID,
            seekId: n.variationId  ||  n.seekId,
            contentType: n.contentType.getTypeString(),
            selected: n.isFlagOn(HSCore.Model.EntityFlagEnum.selected),
            visible: n.isContentValid()
        },
    c = t._doClipMeshTask(o, n, l, s, e).then((function(e) {

        return i = i.concat(e.meshDefs), a = a.concat(e.objects), {

            meshDefs: i,
            objects: a
        }
}));
r.push(c)
}
})), Promise.all(r)
}
}])
}()
}
