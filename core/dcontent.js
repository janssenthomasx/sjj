/**
 * Module: DContent
 * Original ID: 47391
 * Exports: DContent
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DContent = void 0;
const i = o(49604),
n = o(55256),
r = o(50265),
a = o(93596),
s = o(40747),
l = o(41861);
class c extends r.Content {

    constructor(e, t, o) {

        super(e, t, o),
        this.needClip = e.needClip,
        this.clipper = this.needClip ? HSCore.Doc.getDocManager().geometryManager.getContentClipper(e) : void 0,
        e.forEachChild  &&  e.forEachChild((e => {

            this.createViewModel(e)
        }), this)
}
get dcontent() {

    return this.entity
}
toGraphicsData() {

    if (this.needClip) {

        const e = this.dcontent;
        if (e.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  ||  e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return {

            objects: [],
            meshDefs: []
        };
    const t = HSCore.Geometry.Util.getContentBound(e);
    return this.handleContentGraphicsData(e, {

        bounding: t
    })
}
return super.toGraphicsData()
}
resizeMaterial(e) {

    const t = super.resizeMaterial(e);
    return this.entity.textureType   == =  s.TexturePaveTypeEnum.stretch  &&  (t.tileSize_x = this.entity.XLength, t.tileSize_y = this.entity.YLength),
    t
}
onUpdatePosition() {

    this._matrixLocal = HSCore.Util.Matrix3DHandler.getMatrix4(this.dcontent, !0),
    a.TransUtil.convertMatrixUnit(this._matrixLocal, void 0)
}
updateWorldMatrix(e) {

    if (!e  &&  !this.needUpdateMatrix) return;
    const t = this.dcontent.getLocalMatrix(!this.dcontent.poseData);
    a.TransUtil.convertMatrixUnit(t, void 0);
    let o = this.parent;
    for (; o;) o.matrix  &&  t.premultiply(o.matrix),
    o = o.parent;
    this._matrixWorld = t,
    this.needUpdateMatrix = !1
}
handleContentGraphicsData(e, t) {

    var o;
    if (!e) return null;
    const r = e.metadata;
    if (!r  ||  !r.extension) return null;
    const s = r.extension.objInfo;
    if (!s  ||  !s.bounding  ||  !s.bounding.length) return null;
    const l = s.bounding[0],
    c = l.min_vertex,
    d = l.max_vertex;
    if (!c  ||  !d) return null;
    const h = this._getContentMaterialData(e, r, t.bounding, t.host);
    if (!h) return null;
    const u = e.getParentsInPath().some((e => e instanceof HSCore.Model.DMolding  ||  e instanceof HSCore.Model.DAssembly  &&  e.isCountertop));
    let {

        meshDefs: g
    } = h;
const {

    objects: p
} = h;
p[0].clipMeshes  ||  (p[0].clipMeshes = []);
const f = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(e),
m = (null   == =  (o = e.getRealScale)  ||  void 0   == =  o ? void 0 : o.call(e))  ||  {

    x: 1,
    y: 1,
    z: 1
},
y = f.clone().setPosition(new i.Vector3(0, 0, 0));
if (this.clipper  &&  e.layoutInfo) {

    const t = this._createCutPlanes(e, f, m);
    let o;
    if (e.layoutInfo.localXDirection) {

        const {

            x: t,
            y: n,
            z: r
        } = e.layoutInfo.localXDirection;
    o = new i.Vector3(t, n, r).applyMatrix4(y).normalize()
} else {

const {

    x: t,
    y: n,
    z: r
} = e.layoutInfo.xDirection;
o = new i.Vector3(t, n, r),
e.parent  &&  o.transformDirection(HSCore.Util.Matrix3DHandler.getGlobalMatrix4(e.parent))
}
if (t  &&  2   == =  t.length) {

    if (t[0]) {

        const r = o.clone().multiplyScalar(-e.XLength),
        s = GeLib.PolygonUtils.getPlaneFromPolygon(t[0]).normal,
        l = new i.Vector3(o.x, o.z, -o.y).normalize();
        if (!HSCore.Util.Math.isZero(s.dot(l))) {

            const o = this._getZupOriginAndNormal(t[0]),
            i = this.clipper.cutPlanesToMeshDefs([t[0]], r);
            i.forEach((t => {

                t.meshKey = t.meshKey.slice(0, t.meshKey.length - 1) + "0" + e.id, p[0].clipMeshes.push(t.meshKey), o  &&  (t.clipInfo = {

                    fillClip: u,
                    coordinate: a.TransUtil.convertCoordUnit(new n.Coordinate3(o.coordOrigin, o.coordNormal))
                })
        })),
    g = g.concat(i)
}
}
if (t[1]) {

    const r = o.clone().multiplyScalar(e.XLength),
    s = GeLib.PolygonUtils.getPlaneFromPolygon(t[1]).normal,
    l = new i.Vector3(o.x, o.z, -o.y).normalize();
    if (!HSCore.Util.Math.isZero(s.dot(l))) {

        const o = this._getZupOriginAndNormal(t[1]),
        i = this.clipper.cutPlanesToMeshDefs([t[1]], r);
        i.forEach((t => {

            t.meshKey = t.meshKey.slice(0, t.meshKey.length - 1) + "1" + e.id, p[0].clipMeshes.push(t.meshKey), o  &&  (t.clipInfo = {

                fillClip: u,
                coordinate: a.TransUtil.convertCoordUnit(new n.Coordinate3(o.coordOrigin, o.coordNormal))
            })
    })),
g = g.concat(i)
}
}
}
}
const _ = e.modelCutPlanes;
if (this.clipper  &&  _  &&  _.length) {

    let t = 0;
    const o = 1,
    r = (new n.Matrix4).fromArray(f.toArray());
    _.forEach((s => {

        var l;
        const c = s.getDx(),
        d = s.getDy(),
        h = s.getDz(),
        m = s.getOrigin(),
        _ = new i.Vector3(h.x, h.y, h.z).applyMatrix4(y).normalize(),
        C = _.clone().multiplyScalar(-2.6),
        S = new i.Vector3(c.x, c.y, c.z),
        P = new i.Vector3(d.x, d.y, d.z),
        E = new i.Vector3(m.x, m.y, m.z - e.ZLength / 2),
        M = [E.clone().addScaledVector(S, o).addScaledVector(P, o), E.clone().addScaledVector(S, -o).addScaledVector(P, o), E.clone().addScaledVector(S, -o).addScaledVector(P, -o), E.clone().addScaledVector(S, o).addScaledVector(P, -o)].map((e => {

            const t = e.clone().applyMatrix4(f);
            return new i.Vector3(t.x, t.z, -t.y)
        })),
    v = (null   == =  (l = this.clipper)  ||  void 0   == =  l ? void 0 : l.cutPlanesToMeshDefs([M], C))  ||  [];
    v.forEach((o => {

        o.meshKey = `${
            o.meshKey.slice(0, o.meshKey.length - 1)
        }${
        t
    }${
    e.id
}`, p[0].clipMeshes.push(o.meshKey), o.clipInfo = {

fillClip: u,
coordinate: a.TransUtil.convertCoordUnit(new n.Coordinate3(new n.Vector3(E).transformed(r), _))
}
})), g = g.concat(v), t++
}))
}
return {

    objects: p,
    meshDefs: g
}
}
_getZupOriginAndNormal(e) {

    var t;
    const o = e.map((e => new n.Vector3(e.x, -e.z, e.y))),
    i = o[0],
    r = null   == =  (t = n.Plane.makePlaneByPoints(o))  ||  void 0   == =  t ? void 0 : t.getNorm();
    if (i  &&  r) return {

        coordOrigin: i,
        coordNormal: r
    }
}
_createCutPlanes(e, t, o) {

    const n = n => n ? n.map((n => {

        const r = new i.Vector3(n.x * o.x, -n.z * o.y, n.y * o.z).applyMatrix4(t),
        a = (new i.Vector3).setFromMatrixColumn(t, 2);
        return a.setLength(e.getOriginSize().z / 2), r.x  +=  a.x, r.y  +=  a.y, r.z  +=  a.z, new i.Vector3(r.x, r.z, -r.y)
    })) : n,
r = e.layoutInfo,
a = [];
return (r.startCutPolygons  ||  r.endCutPolygons)  &&  (a.push(n(r.startCutPolygons)), a.push(n(r.endCutPolygons))),
a
}
_createUvTransform(e) {

    const t = super._createUvTransform(e);
    if (!t) return t;
    try {

        const o = {

            x: e.tileSize_x  ||  1,
            y: e.tileSize_y  ||  1
        },
    n = e.override;
    n  &&  (o.x = n.tileSize_x, o.y = n.tileSize_y);
    const r = this.dcontent.getLocalMatrix(!0),
    a = new i.Vector3;
    let s = 0,
    l = 1;
    const c = 3,
    d = this.dcontent.XLength * this.dcontent.YLength,
    h = this.dcontent.XLength * this.dcontent.ZLength,
    u = this.dcontent.ZLength * this.dcontent.YLength;
    (h > c * d  ||  u > c * d)  &&  (h > u ? (s = 0, l = 2) : (s = 1, l = 2));
    let g = 1;
    if (0   == =  s  &&  this.entity instanceof HSCore.Model.DContent) {

        const e = this.entity.getInfoForSkeleton();
        e  &&  (g = e.extraXScale)
    }
const p = a.setFromMatrixColumn(r, s).length(),
f = a.setFromMatrixColumn(r, l).length();
let m = 0;
isFinite(e.textureRotation) ? m = e.textureRotation * Math.PI / 180 : isFinite(e.rotation)  &&  (m = e.rotation * Math.PI / 180);
const y = Math.sin(m);
- .7 < y  &&  y < .7 ? t.diffuseMapUvTransform.setUvTransform(0, 0, p / o.x * g, f / o.y, m, 0, 0) : t.diffuseMapUvTransform.setUvTransform(0, 0, f / o.x, p / o.y * g, m, 0, 0)
} catch (e) {

l.Logger.console.log(`Calculate content repeat error. ${
    e
}`)
}
return t
}
updateRoomCustomAttrs() {

    const e = HSCore.Util.Entity.getRootEntity(this.entity);
    return this._getRoomInfo(e)
}
}
t.DContent = c
}
