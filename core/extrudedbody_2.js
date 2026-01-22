/**
 * Module: ExtrudedBody
 * Original ID: 65238
 * Exports: ExtrudedBody
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExtrudedBody = void 0;
const i = o(94331),
n = o(87861),
r = o(41861);
class a extends i.ParametricModel {

    constructor(e, t, o, i) {

        super(e, t, o, i),
        this.originalPoints = []
    }
onUpdate() {

    super.onUpdate();
    const e = this.entity.parameters;
    if (e.points  &&  e.points.length > 2) {

        const t = e.points.map((function (t) {

            return new THREE.Vector3(t.x, t.y, e.elevation)
        }));
    this.originalPoints = t;
    const o = GeLib.PolygonUtils.getPlaneFromPolygon(t);
    if (!o) return void r.Logger.console.error("Invalid PExtruding paths.");
    o.normal = e.direction  ||  o.normal,
    o.normal = new THREE.Vector3(o.normal.x, o.normal.y, o.normal.z);
    const i = o.xRay;
    this._webCADDocument.addExtrudedBody({

        paths: [t],
        plane: o,
        xRay: i,
        targetNormal: o.normal
    }, e.height)
}
if (e.replacePoints) {

    this._webCADDocument.compute({

        isDuringFastComputation: !0,
        sortSmoothPaths: !1
    });
const t = e.replacePoints.map((function (t) {

    return new THREE.Vector3(t.x, t.y, e.elevation - e.height)
})),
o = GeLib.PolygonUtils.getPlaneFromPolygon(t);
if (!o) return void r.Logger.console.error("Invalid PExtruding paths.");
o.normal = e.direction  ||  o.normal,
o.normal = new THREE.Vector3(o.normal.x, o.normal.y, o.normal.z),
this._webCADDocument._documentJSON = WebCADModelAPI.addPath(this._webCADDocument._documentJSON, {

    xRay: o.xRay,
    plane: o,
    paths: [t],
    planeOption: {

        independent: !0
    },
customData: {

    isReplacedPath: !0
}
}),
this._webCADDocument._meshes = WebCADModelAPI.getGraphicsData(this._webCADDocument._documentJSON, void 0, {

    sortSmoothPaths: !1
}).faces
}
}
_getRoom() {

    if (this.entity.instanceOf(HSConstants.ModelClass.NgParametricWindowSill)  ||  this.entity.instanceOf(HSConstants.ModelClass.NgParametricWall)  ||  this.entity.instanceOf(HSConstants.ModelClass.NgParametricWindowCeiling)) {

        const e = Object.values(this.entity.parents)[0];
        e  &&  e.getHost  &&  e.getHost()
    }
}
_createGraphicsDataFromMeshes(e, t, o, i, r, a) {

    return e.reduce(((e, s) => {

        const l = [];
        for (let e = 0; e < s.vertexPositions.length - 2;) l.push(new THREE.Vector3(s.vertexPositions[e], s.vertexPositions[e + 1], s.vertexPositions[e + 2])), e  +=  3;
        const c = this._getIndicesFromOriginalPoints(l);
        let d = "originalface";
        s.customData  &&  s.customData.isReplacedPath  ||  0   == =  c.length ? d = "extrudedface" : 2   == =  c.length  &&  (d = "sideface" + (1   == =  Math.abs(c[0] - c[1]) ? Math.min(c[0], c[1]) : Math.max(c[0], c[1])));
        const h = t.get(d);
        if (!h) return assert(!1, `no material data specified for face ${
            d
        }`, "HSCore.Geometrymanager.Fgi"), e;
    let u;
    const g = n.Util.getFgiMeshDef(s),
    p = n.Util.getUvTransformCommon(s, h);
    return u = n.Util.getMaterialObject(h), p  &&  (u.diffuseMapUvTransform = p.diffuseMapUvTransform, u.normalMapUvTransform = p.normalMapUvTransform), e.meshDefs.push(g), -1  ! ==   r.indexOf(d)  &&  s.sketchModelData  &&  "FACE"   == =  s.sketchModelData.type  &&  a.push(s.meshKey), e.objects.push(Object.assign({

        graphicsPath: o.entityId + "/" + s.meshKey,
        mesh: s.meshKey,
        material: u,
        customAttrs: {

            roomType: i ? (i.roomType  ||  "none") + "-" + i.id : "none",
            roomArea: i ? HSCore.Util.Room.getArea(i) : 0,
            type: "BayWindow"
        }
}, o)), e
}), {

meshDefs: [],
objects: []
})
}
_createMeshesFromGraphicsData(e, t) {

    const o = [];
    return (e = e  ||  []).forEach((e => {

        const i = [];
        for (let t = 0, o = e.vertexPositions.length - 2; t < o;) i.push(new THREE.Vector3(e.vertexPositions[t], e.vertexPositions[t + 1], e.vertexPositions[t + 2])), t  +=  3;
        const n = this._getIndicesFromOriginalPoints(i);
        let r = "originalface";
        0   == =  n.length ? r = "extrudedface" : 2   == =  n.length  &&  (r = "sideface" + (1   == =  Math.abs(n[0] - n[1]) ? Math.min(n[0], n[1]) : Math.max(n[0], n[1]))), (-1   == =  t.indexOf(r)  ||  e.customData  &&  e.customData.isReplacedPath)  &&  o.push(e)
    })),
o
}
toGraphicsDataAsync() {

    const e = this.entity,
    t = e.getHost(),
    o = this.entity.materialsForFGI,
    i = {

        entityId: e.id,
        type: HSConstants.GraphicsObjectType.Mesh,
        visible: e.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)  ||  t  &&  t.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)
    },
n = this._getRoom(),
r = e.snappingFaceKeys,
a = e.hideFaceKeys,
s = [];
let l = [];
return a.length > 0 ? this._webCADDocument.getGraphicsDataAsync({

    isDuringFastComputation: !0,
    sortSmoothPaths: !1
}).then((e => (l = this._createMeshesFromGraphicsData(e, a), l))).then((e => this._createGraphicsDataFromMeshes(e, o, i, n, r, s))).catch((e => ({

meshDefs: [],
objects: []
}))) : this._webCADDocument.getGraphicsDataAsync({

isDuringFastComputation: !0,
sortSmoothPaths: !1
}).then((e => (l = e  ||  [], l))).then((e => this._createGraphicsDataFromMeshes(e, o, i, n, r, s))).catch((e => ({

meshDefs: [],
objects: []
})))
}
toGraphicsData() {

    const e = this.entity,
    t = e.getHost(),
    o = this.entity.materialsForFGI,
    i = {

        entityId: e.id,
        type: HSConstants.GraphicsObjectType.Mesh,
        visible: e.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)  ||  t  &&  t.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)
    },
n = this._getRoom(),
r = e.snappingFaceKeys,
a = e.hideFaceKeys,
s = [];
let l = [];
if (a.length > 0) {

    const e = this._webCADDocument.getGraphicsData({

        isDuringFastComputation: !0,
        sortSmoothPaths: !1
    });
l = this._createMeshesFromGraphicsData(e, a)
} else l = this._webCADDocument.getGraphicsData({

isDuringFastComputation: !0,
sortSmoothPaths: !1
});
const c = this._createGraphicsDataFromMeshes(l, o, i, n, r, s);
return this._webCADDocument.setSnappingPlanes(s),
c
}
_getIndicesFromOriginalPoints(e) {

    const t = function (e, t) {

        let o = -1;
        for (let i = 0; i < t.originalPoints.length; ++i)
        if (GeLib.VectorUtils.isPointEqual(t.originalPoints[i], e, HSCore.Util.Math.defaultTolerance)) {

            o = i;
            break
        }
    return o
},
o = [];
for (let i = 0; i < e.length; ++i) {

    const n = t(e[i], this);
    - 1  !=  n  &&  o.push(n)
}
return o
}
}
t.ExtrudedBody = a
}
