/**
 * Module: NCPContent
 * Original ID: 17004
 * Exports: NCPContent
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCPContent = void 0;
const i = o(87861),
n = o(50265),
r = o(62266),
a = o(55256),
s = o(93596),
l = o(30522);
class c extends n.Content {

    constructor(e, t, o) {

        super(e, t, o),
        this.clipper = void 0,
        this.ncpcontent = void 0,
        this.ncpcontent = e,
        this.clipper = e.doc.docMgr.geometryManager.getContentClipper(e);
        const i = this.getParent(e);
        this.signalHook.listen(i.signalDirty, this.dirtyCache)
    }
getParent(e) {

    let t = e;
    for (; t  &&  (t.parent instanceof HSCore.Model.ParametricModelContent  ||  t.parent instanceof HSCore.Model.ParametricModelArray  ||  t.parent instanceof HSCore.Model.NCustomizedParametricModel);) t = t.parent;
    return t
}
dirtyCache(e) {

    this.geometryDirty = !0,
    this.ncpcontent  &&  e.data.type  &&  e.data.type   == =  l.EntityEventType.Geometry  &&  this.getParent(this.ncpcontent).isFlagOff(HSCore.Model.StructureFlagEnum.dragOn)  &&  this.update(!0)
}
clipGraphicsData(e, t) {

    var o,
    i;
    if (!e) return null;
    if (!(e instanceof r.ParametricModelContent)) return null;
    const n = e.metadata;
    if (!n  ||  !n.extension) return null;
    const l = HSCore.Geometry.Util.getContentNode(e),
    c = HSCore.Util.Layer.getEntityLayer(e);
    let d = 0;
    c instanceof HSCore.Model.Layer  &&  (d = HSCore.Util.Layer.getAltitude(c)),
    l.position.y  +=  d,
    l.updateMatrixWorld();
    const h = l.matrixWorld.clone(),
    u = (new THREE.Box3).setFromCenterAndSize(new THREE.Vector3(0, 0, 0), new THREE.Vector3(e.XLength, e.ZLength, e.YLength));
    if (u.applyMatrix4(h), this.clipper  ||  (this.clipper = HSCore.Doc.getDocManager().geometryManager.getContentClipper(e)), !this.clipper) return null;
    const g = this.clipper.getAllClipMeshes(u, h);
    if (!g  ||  !(g.clipMeshes  &&  g.clipMeshes.length  ||  g.cutPlanes  &&  g.cutPlanes.length  ||  g.cutObstacles  &&  g.cutObstacles.length)) return null;
    const p = this._getContentMaterialData(e, n, t.bounding, t.host);
    if (!p) return null;
    const {

        clipMeshes: f,
        cutPlanes: m,
        nodeMap: y,
        cutObstacles: _
    } = g;
let {

    objects: C,
    meshDefs: S
} = p;
if (!C.length) return {

    objects: C,
    meshDefs: S
};
if (C[0].clipMeshes  ||  (C[0].clipMeshes = []), f  &&  f.length) {

    const e = this.clipper.clipMeshesToMeshDefs(f, y);
    e.forEach((e => {

        C[0].clipMeshes.push(e.meshKey)
    })),
S = S.concat(e)
}
if (m  &&  m.length) {

    const t = (null   == =  (o = this.clipper)  ||  void 0   == =  o ? void 0 : o.cutPlanesToMeshDefs(m, void 0, !0, !!this.entity.flip, e.id))  ||  [];
    m.forEach(((e, o) => {

        const i = a.Plane.makePlaneByPoints(e.map((e => new a.Vector3(e.x, -e.z, e.y))));
        C[0].clipMeshes.push(t[o].meshKey), t[o].clipInfo = {

            fillClip: !0,
            coordinate: s.TransUtil.convertCoordUnit(i.getCoord())
        }
})),
S = S.concat(t)
}
if (_  &&  _.length) {

    const t = (null   == =  (i = this.clipper)  ||  void 0   == =  i ? void 0 : i.cutObstaclesToMeshDefs(_, e))  ||  [];
    _.forEach(((e, o) => {

        C[0].clipMeshes.push(t[o].meshKey), t[o].clipInfo = {

            extrudeClip: !0,
            coordinate: s.TransUtil.convertCoordUnit(e.coord),
            loop: e.loop.getAllPoints().map((e => [e.x, e.y]))
        }
})),
S = S.concat(t)
}
return {

    objects: C,
    meshDefs: S
}
}
toGraphicsData(e = !1) {

    const t = this.entity;
    if (t.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  ||  t.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return {

        objects: [],
        meshDefs: []
    };
const o = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(t),
n = new THREE.Vector3,
r = new THREE.Quaternion,
a = new THREE.Vector3;
o.decompose(n, r, a);
const s = i.Util.getContentBound(t);
return this.clipGraphicsData(t, {

    bounding: s,
    host: {

        doorType: ""
    }
})  ||  super.toGraphicsData(e)
}
}
t.NCPContent = c
}
