/**
 * Module: ContentClipper
 * Original ID: 40884
 * Exports: ContentClipper
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ContentClipper = void 0;
const i = o(42640),
n = o(55256),
r = o(55256),
a = o(41861);
t.ContentClipper = class {

    constructor(e) {

        this.content = e
    }
_getObstacleContents(e) {

    const t = [];
    if (!e.parent) return [];
    const o = Object.values(e.parent.contents).filter((t => t.getHost()   == =  e));
    for (const e of o) e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)  ||  (e.instanceOf(HSConstants.ModelClass.NgCornerWindow)  ||  e instanceof HSCore.Model.CustomizedModel)  &&  (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)  ||  t.push(e));
    for (const o of Object.values(e.parent.parametricOpenings)) t.push(o);
    const i = HSCore.Doc.getDocManager().geometryManager;
    for (const o in e.openings)
    if (!e.openings[o].parameters  ||  "windowHole"  ! ==   e.openings[o].parameters.type) {

        if (HSCore.Util.Content.isWallNiche(e.openings[o])) {

            if (this.content.host  ! ==   e) continue;
            const t = e,
            n = e.openings[o];
            if (!t  ||  !n.bound) continue;
            const r = i.getFaceGeomInfo(t);
            if (!r  ||  !r.faceGeomPath  ||  r.faceGeomPath.length < 4) continue;
            let a = r.faceGeomPath.map((e => ({

                x: e.x,
                y: e.y
            })));
        if (a = HSCore.Util.Math.simplifyPolygon(a), a.length < 2) continue;
        const s = HSCore.Util.Math.getPerpendicularIntersect({

            x: n.x,
            y: n.y
        }, a[0], a[1]);
    if (!HSCore.Util.Math.isPointOnPolygon(s, n.outline)) continue
}
t.push(e.openings[o])
}
const n = this.content.getHost();
if (!(n  &&  n instanceof HSCore.Model.Face)) return t;
if (!i.getFaceRoomInfo(n)) return t;
const r = i.getFaceRoomInfo(n).getPrevWallFace(n);
if (!r) return t;
if (r) {

    const e = Object.values(r.parent.contents).filter((e => e.getHost()   == =  r));
    for (const o of e) !o.instanceOf(HSConstants.ModelClass.NgCornerWindow)  ||  o.instanceOf(HSConstants.ModelClass.NgPOrdinaryWindow)  ||  o.instanceOf(HSConstants.ModelClass.NgBayWindow)  ||  t.push(o)
}
return t
}
getObstacleInfos(e) {

    const t = [],
    o = e;
    if (!o) return t;
    const i = o.surfaceObj.surface;
    if (!i) return t;
    const n = i.getCoord(),
    a = e.parent,
    s = HSCore.Util.Layer.getEntityBaseHeight(a);
    return o.openings.forEach((e => {

        const i = (new r.Matrix4).fromArray(e.getLocalToWorldMatrix().toArray()),
        l = HSCore.Doc.getDocManager().geometryManager.entityId2GeomObject.get(e.ID);
        if (!l) return;
        const c = l.getOpeningLoop(o).map((e => new r.Vector3(e.x, 0, e.y))),
        d = HSCore.Util.Opening.isCrossLayerOpening(e)  &&  e.parent  ! ==   a;
        c.forEach((e => {

            e.transform(i), d  ||  (e.z  +=  s)
        }));
    const h = c.map((e => n.getLocalPtAt(e))),
    u = new r.Loop(h);
    u.isValid()  &&  t.push({

        coord: n,
        loop: u,
        extruderHeight: 200
    })
})),
o.parametricOpenings.forEach((e => {

    const i = HSCore.Doc.getDocManager().geometryManager.entityId2GeomObject.get(e.ID);
    if (!i) return;
    const l = i.getOpeningOuter(o);
    if (!l) return;
    const c = HSCore.Util.Opening.isCrossLayerOpening(e)  &&  e.parent  ! ==   a,
    d = l.points.map((e => (c  ||  (e.z  +=  s), e))).map((e => n.getLocalPtAt(e))),
    h = new r.Loop(d);
    h.isValid()  &&  t.push({

        coord: n,
        loop: h,
        extruderHeight: 200
    })
})),
t
}
getAllClipMeshes(e, t) {

    const o = this.content.getHost();
    if (!(o  &&  o instanceof HSCore.Model.Face)) return;
    const i = new Map,
    n = this._getObstacleContents(o);
    let r = new THREE.Box3;
    e.isBox3 ? r = e.clone() : r.setFromObject(e);
    const a = HSCore.Doc.getDocManager().geometryManager,
    s = [];
    n.forEach((e => {

        const t = a.entityId2GeomObject.get(e.ID);
        if (t) {

            const n = t.entity instanceof HSCore.Model.Door ? t.getClipAidCSGs(o) : t.getClipAidCSGs();
            if (n) {

                const {

                    csgs: t,
                    node: o
                } = n;
            t  &&  Array.isArray(t)  &&  t.forEach((t => {

                const {

                    csg: n,
                    box: a
                } = t;
            r.intersectsBox(a)  &&  (n.entityId = e.ID, s.push(n), i.set(n.uuid, o))
        }))
}
}
}));
const l = HSCore.Geometry.Util.getHostFaceClipContentPlanes(this.content, o, t),
c = this.getObstacleInfos(o);
return {

    clipMeshes: s,
    cutPlanes: l,
    nodeMap: i,
    cutObstacles: c
}
}
getClipInfo(e) {

    const t = e.getHost();
    if (!(t  &&  t instanceof HSCore.Model.Face)) return;
    const o = t.getMaster();
    return {

        obstacles: this._getObstacleContents(t),
        faceInfo: t,
        wallInfo: o
    }
}
cutObstaclesToMeshDefs(e, t) {

    const o = HSCore.Util.Layer.getEntityLayer(t);
    let n = 0;
    o instanceof HSCore.Model.Layer  &&  (n = HSCore.Util.Layer.getAltitude(o));
    const r = (e => {

        e = e > 13 ? 13 : e;
        let t = (new Date).getTime();
        return t  +=  1e3 * Math.floor(1e3 * Math.random() + 1), t.toString().substring(13 - e)
    })(13),
a = [];
return e.forEach(((e, o) => {

    const s = [],
    l = [],
    c = [];
    e.loop.getAllPoints().forEach((e => {

        c.push([e.x, e.y, 0])
    })), i.polygon.triangulate(c, []).forEach((e => {

    e.forEach((e => {

        l.push(e[0], -e[2], e[1] + n)
    }))
}));
for (let e = 0, t = l.length; e < t / 3; e++) s.push(e);
const d = {

    meshKey: r + "/" + t.id + "/" + o,
    faceIndices: s,
    indexCount: s.length,
    vertexPositions: l,
    vertexCount: l.length / 3,
    vertexNormals: new Float32Array(0),
    vertexUVs: new Float32Array(0),
    visible: !1
};
a.push(d)
})),
a
}
clipMeshesToMeshDefs(e, t) {

    const o = [];
    return e.forEach((i => {

        if (!e[0].isMesh) return;
        const n = (new THREE.BufferGeometry).fromGeometry(i.geometry).clone();
        if (t  &&  t.has(i.uuid)) {

            const e = n.attributes.position.array.length,
            t = n.attributes.position.array.slice(0),
            o = n.attributes.normal.array.slice(0),
            r = [],
            a = [];
            for (let n = 0; n + 2 < e; n  +=  3) {

                const e = new THREE.Vector3(t[n], t[n + 1], t[n + 2]),
                s = new THREE.Vector3(o[n], o[n + 1], o[n + 2]);
                e.applyMatrix4(i.matrixWorld), s.applyMatrix4(i.matrixWorld), r.xPushCollection([e.x, e.y, e.z]), a.xPushCollection([s.x, s.y, s.z])
            }
        n.addAttribute("position", new THREE.Float32BufferAttribute(r, 3)), n.addAttribute("normal", new THREE.Float32BufferAttribute(a, 3))
    }
const {

    pos: r,
    normal: a,
    uv: s,
    indices: l
} = HSCore.Geometry.Util.bufferGeometrytoMeshDef(n), c = {

entityId: i.entityId,
meshKey: i.uuid,
faceIndices: l,
indexCount: l.length,
vertexPositions: r,
vertexCount: r.length / 3,
vertexNormals: a,
vertexUVs: s,
visible: !1
};
o.push(c)
})),
o
}
_constructBoxFromCutPlanes(e, t, o = !1) {

    const i = [],
    n = e.map((e => {

        let o = t;
        return t  ||  (o = e.exDir ? e.exDir : this._getExtendDir(this.content, e)), e.map((e => e.clone().add(new THREE.Vector3(o.x, o.z  ||  0, -o.y))))
    }));
for (let t = 0, o = e.length; t < o; t++) {

    const o = [],
    r = e[t],
    a = n[t];
    o.push(r),
    o.push(a.slice().reverse());
    const s = r.length;
    for (let e = 0, t = s - 1; e < s; t = e++) {

        const i = [r[e],
            r[t],
            a[t],
            a[e]];
        o.push(i)
    }
i.push(o)
}
return o  &&  i.forEach((e => {

    e.forEach((e => {

        e.reverse()
    }))
})),
i
}
_getExtendDir(e, t) {

    if (!t  ||  t.length < 3) return;
    const o = t.map((e => this._viewSpaceToModelSpace(e))),
    i = n.Plane.makePlaneByTreePoints(o[0], o[1], o[2]);
    if (!i) return;
    const r = i.getNorm().normalize().reverse(),
    a = 100 * Math.max(e.XSize, e.YSize);
    return r.x = r.x * a,
    r.y = r.y * a,
    new THREE.Vector3(r.x, r.y, 0)
}
cutPlanesToMeshDefs(e, t, o = !1, n = !1, r = 0) {

    const s = HSCore.Util.Layer.getEntityLayer(this.content);
    let l = 0;
    s instanceof HSCore.Model.Layer  &&  (l = HSCore.Util.Layer.getAltitude(s));
    const c = [],
    d = (e => {

        e = e > 13 ? 13 : e;
        let t = (new Date).getTime();
        return t  +=  1e3 * Math.floor(1e3 * Math.random() + 1), t.toString().substring(13 - e)
    })(13);
return (e  &&  e.length ? this._constructBoxFromCutPlanes(e, t, n) : []).forEach(((e, t) => {

    const n = [],
    s = [];
    let h, u;
    e.forEach((e => {

        e.forEach((e => {

            void 0   == =  h ? (h = e.y, u = e.y) : (h = e.y < h ? e.y : h, u = e.y > u ? e.y : u)
        }))
})), e.forEach((e => {

const t = [],
n = [];
e.forEach((e => {

    o  &&  HSCore.Util.Math.nearlyEquals(e.y, h) ? t.push([e.x, e.y - 5e-4, e.z]) : o  &&  HSCore.Util.Math.nearlyEquals(e.y, u) ? t.push([e.x, e.y + 5e-4, e.z]) : t.push([e.x, e.y, e.z])
}));
try {

    i.polygon.triangulate(t, n).forEach((e => {

        e.forEach((e => {

            s.push(e[0], -e[2], e[1] + l)
        }))
}))
} catch (e) {

a.Logger.console.error(`Error occured while call polygon.triangulate(), content id: ${
    this.content.id
}, \n errorInfo: ${
e
}`)
}
}));
for (let e = 0, t = s.length; e < t / 3; e++) n.push(e);
const g = {

    meshKey: d + "/" + r + "/" + t,
    faceIndices: n,
    indexCount: n.length,
    vertexPositions: s,
    vertexCount: s.length / 3,
    visible: !1
};
c.push(g)
})),
c
}
_viewSpaceToModelSpace(e) {

    return new THREE.Vector3(e.x, -e.z, e.y)
}
}
}
