/**
 * Module: WindowHole
 * Original ID: 17915
 * Exports: WindowHole
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WindowHole = void 0;
const i = o(94331),
n = o(23462),
r = o(87861);
class a extends i.ParametricModel {

    constructor(e, t, o, i) {

        super(e, t, o, i)
    }
onUpdate() {

    if (super.onUpdate(), this._webCadDocument = new n.WebCadDocument, !this.entity.getHost()) return;
    if (this.entity.getUniqueParent() instanceof HSCore.Model.POrdinaryWindow) return void this._buildWebCadDocument();
    const e = this.entity.parameters;
    if (e.innerFrom  &&  e.innerTo  &&  e.outerFrom  &&  e.outerTo) {

        if (e.bottomNeedFill) {

            const t = [new THREE.Vector3(e.innerFrom.x, e.innerFrom.y, e.elevation),
                new THREE.Vector3(e.innerTo.x, e.innerTo.y, e.elevation),
                new THREE.Vector3(e.outerTo.x, e.outerTo.y, e.elevation),
                new THREE.Vector3(e.outerFrom.x, e.outerFrom.y, e.elevation)];
            let o = GeLib.PolygonUtils.getPlaneFromPolygon(t);
            if (o) {

                const i = new THREE.Vector3(0, 0, 1);
                o.normal.dot(i) < 0  &&  (t.reverse(), o = GeLib.PolygonUtils.getPlaneFromPolygon(t)),
                this._webCADDocument.addPath({

                    paths: [t],
                    plane: o,
                    xRay: (new THREE.Vector3).subVectors(new THREE.Vector3(e.innerFrom.x, e.innerFrom.y, e.elevation), new THREE.Vector3(e.innerTo.x, e.innerTo.y, e.elevation)).normalize(),
                    targetNormal: o.normal,
                    customData: {

                        isBottomFace: !0
                    }
            })
    }
}
if (e.topNeedFill) {

    const t = [new THREE.Vector3(e.innerFrom.x, e.innerFrom.y, e.elevation + this.entity.ZLength),
        new THREE.Vector3(e.innerTo.x, e.innerTo.y, e.elevation + this.entity.ZLength),
        new THREE.Vector3(e.outerTo.x, e.outerTo.y, e.elevation + this.entity.ZLength),
        new THREE.Vector3(e.outerFrom.x, e.outerFrom.y, e.elevation + this.entity.ZLength)];
    let o = GeLib.PolygonUtils.getPlaneFromPolygon(t);
    if (o) {

        const i = new THREE.Vector3(0, 0, -1);
        o.normal.dot(i) < 0  &&  (t.reverse(), o = GeLib.PolygonUtils.getPlaneFromPolygon(t)),
        this._webCADDocument.addPath({

            paths: [t],
            plane: o,
            xRay: (new THREE.Vector3).subVectors(new THREE.Vector3(e.innerFrom.x, e.innerFrom.y, e.elevation), new THREE.Vector3(e.innerTo.x, e.innerTo.y, e.elevation)).normalize(),
            targetNormal: o.normal,
            customData: {

                isTopFace: !0
            }
    })
}
}
if (e.fromSideNeedFill) {

    const t = (new THREE.Vector3).subVectors(new THREE.Vector3(e.innerTo.x, e.innerTo.y, e.elevation), new THREE.Vector3(e.innerFrom.x, e.innerFrom.y, e.elevation)).normalize(),
    o = [new THREE.Vector3(e.innerFrom.x, e.innerFrom.y, e.elevation),
        new THREE.Vector3(e.outerFrom.x, e.outerFrom.y, e.elevation),
        new THREE.Vector3(e.outerFrom.x, e.outerFrom.y, e.elevation + this.entity.ZLength),
        new THREE.Vector3(e.innerFrom.x, e.innerFrom.y, e.elevation + this.entity.ZLength)];
    let i = GeLib.PolygonUtils.getPlaneFromPolygon(o);
    i  &&  !GeLib.VectorUtils.isSameDirection(i.normal, t)  &&  (o.reverse(), i = GeLib.PolygonUtils.getPlaneFromPolygon(o)),
    i  &&  this._webCADDocument.addPath({

        paths: [o],
        plane: i,
        xRay: (new THREE.Vector3).subVectors(new THREE.Vector3(e.innerFrom.x, e.innerFrom.y, e.elevation), new THREE.Vector3(e.outerFrom.x, e.outerFrom.y, e.elevation)).normalize(),
        targetNormal: i.normal,
        customData: {

            isSideFace: !0
        }
})
}
if (e.toSideNeedFill) {

    const t = (new THREE.Vector3).subVectors(new THREE.Vector3(e.innerFrom.x, e.innerFrom.y, e.elevation), new THREE.Vector3(e.innerTo.x, e.innerTo.y, e.elevation)).normalize(),
    o = [new THREE.Vector3(e.innerTo.x, e.innerTo.y, e.elevation),
        new THREE.Vector3(e.outerTo.x, e.outerTo.y, e.elevation),
        new THREE.Vector3(e.outerTo.x, e.outerTo.y, e.elevation + this.entity.ZLength),
        new THREE.Vector3(e.innerTo.x, e.innerTo.y, e.elevation + this.entity.ZLength)];
    let i = GeLib.PolygonUtils.getPlaneFromPolygon(o);
    i  &&  (GeLib.VectorUtils.isSameDirection(i.normal, t)  ||  (o.reverse(), i = GeLib.PolygonUtils.getPlaneFromPolygon(o)), this._webCADDocument.addPath({

        paths: [o],
        plane: i,
        xRay: (new THREE.Vector3).subVectors(new THREE.Vector3(e.innerTo.x, e.innerTo.y, e.elevation), new THREE.Vector3(e.outerTo.x, e.outerTo.y, e.elevation)).normalize(),
        targetNormal: i.normal,
        customData: {

            isSideFace: !0
        }
}))
}
}
}
_buildWebCadDocument() {

    const e = this.entity.getHost(),
    t = function () {

        const t = HSCore.Doc.getDocManager().geometryManager.getGeometry(e);
        if (!t  ||  !t.geometry) return;
        const o = {

            from: t.geometry[t.indices[0]],
            to: t.geometry[t.indices[1]]
        },
    i = {

        from: t.geometry[t.indices[3]],
        to: t.geometry[t.indices[2]]
    };
return {

    innerPoints: {

        topLeft: new THREE.Vector3(o.to.x, o.to.y, e.height3d),
        bottomLeft: new THREE.Vector3(o.to.x, o.to.y, 0),
        bottomRight: new THREE.Vector3(o.from.x, o.from.y, 0),
        topRight: new THREE.Vector3(o.from.x, o.from.y, e.height3d)
    },
outerPoints: {

    topLeft: new THREE.Vector3(i.from.x, i.from.y, e.height3d),
    bottomLeft: new THREE.Vector3(i.from.x, i.from.y, 0),
    bottomRight: new THREE.Vector3(i.to.x, i.to.y, 0),
    topRight: new THREE.Vector3(i.to.x, i.to.y, e.height3d)
}
}
}();
if (!t) return;

function o(e, t, o, i, n) {

    const r = e[1].clone().sub(e[0]).normalize(),
    a = e[0].clone().sub(o.topLeft).applyAxisAngle(r, -Math.PI / 2),
    s = e[0].clone().sub(a);
    let l = i.clone().applyAxisAngle(r, -Math.PI / 2);
    const c = t.normal.clone().cross(l);
    let d,
    h,
    u = o.topLeft.clone().add(o.bottomRight).multiplyScalar(.5);
    if (u = u.sub(e[0]).applyAxisAngle(r, -Math.PI / 2).add(e[0]).sub(s), "yz"   == =  n) {

        const i = .002,
        n = (new THREE.Vector3).subVectors(o.bottomLeft, o.bottomRight).normalize().dot(t.normal);
        d = n < 0 ? {

            leftUAlign: -1
        } : {

        rightUAlign: 1
    },
h = n < 1 + i  &&  n > 1 - i  ||  n < -1 + i  &&  n > -1 - i ? "yzbase" : "yzjoint",
l = n < 0 ? (new THREE.Vector3).subVectors(e[3], e[0]).normalize() : (new THREE.Vector3).subVectors(e[0], e[3]).normalize()
} else {

const i = .09;
let n = (new THREE.Vector3).subVectors(o.bottomLeft, o.bottomRight).normalize().dot(t.normal);
d = n < 0 ? {

    leftUAlign: -1
} : {

rightUAlign: 1
},
n < i  &&  n > -i ? (h = "xzbase", n = new THREE.Vector3(0, 0, 1).dot(t.normal), l = n < 0 ? l.multiplyScalar(-1) : l, d = {

    downVAlign: -2
}) : (h = "xzjoint", l = n < 0 ? (new THREE.Vector3).subVectors(e[3], e[0]).normalize() : (new THREE.Vector3).subVectors(e[0], e[3]).normalize())
}
return {

    uAxis: l,
    basePoint: s,
    center: {

        x: u.dot(l),
        y: u.dot(c)
    },
offsetFlag: d,
jointFlag: h
}
}

function i(e, t) {

    e.x  -=  t.x,
    e.y  -=  t.y,
    e.z  -=  t.z
}
const n = t.innerPoints,
a = (new THREE.Plane).setFromCoplanarPoints(n.topLeft, n.bottomLeft, n.bottomRight),
s = a.clone().translate(a.normal.clone().multiplyScalar(-e.width)),
l = n.bottomRight.clone().sub(n.bottomLeft).clone().normalize(),
c = a.projectPoint((new THREE.Vector3).copy(this.entity)),
d = HSCore.Util.ProfileParser.parseOpeningProfile(this.entity),
h = function (t, o, i, n) {

    const r = i.clone().projectOnVector(n),
    a = Math.max(t.bottomLeft.clone().sub(r).dot(n), o.bottomRight.clone().sub(r).dot(n)),
    s = Math.min(t.bottomRight.clone().sub(r).dot(n), o.bottomLeft.clone().sub(r).dot(n));
    return [{

            x: a,
            y: 0
        },
    {

        x: s,
        y: 0
    },
{

    x: s,
    y: e.height3d
},
{

    x: a,
    y: e.height3d
}]
}(n, t.outerPoints, c, l),
u = HSCore.Util.Collision.ClipPolygon([d], [h], {

    operation: HSCore.Util.Collision.ClipType.inter
})[0];
if (!u) return;
const g = u[0],
p = u[u.length - 1];
HSCore.Util.Math.nearlyEquals(g.x, p.x)  &&  HSCore.Util.Math.nearlyEquals(g.y, p.y)  ||  u.push(u[0]),
HSCore.Util.Math.isClockwise(u)  &&  u.reverse();
const f = r.Util.projectionTo3DPaths(c, a, l, [u])[0],
m = r.Util.projectionTo3DPaths(s.projectPoint(c), s, l, [u])[0],
y = this.entity.parameters;
if (c.z  +=  y.elevation + this.entity.ZLength, y.innerFrom  &&  y.innerTo  &&  y.outerFrom  &&  y.outerTo) {

    if (y.bottomNeedFill) {

        const e = [new THREE.Vector3(y.innerFrom.x, y.innerFrom.y, y.elevation),
            new THREE.Vector3(y.innerTo.x, y.innerTo.y, y.elevation),
            new THREE.Vector3(y.outerTo.x, y.outerTo.y, y.elevation),
            new THREE.Vector3(y.outerFrom.x, y.outerFrom.y, y.elevation)];
        let t = GeLib.PolygonUtils.getPlaneFromPolygon(e);
        if (t) {

            const r = new THREE.Vector3(0, 0, 1);
            t.normal.dot(r) < 0  &&  (e.reverse(), t = GeLib.PolygonUtils.getPlaneFromPolygon(e));
            const a = [f[2],
                f[3],
                m[3],
                m[2]],
            s = o(a, (new THREE.Plane).setFromCoplanarPoints(a[0], a[1], a[2]), n, l, "xz");
            i(s.basePoint, c),
            this._webCADDocument.addPath({

                paths: [e],
                plane: t,
                xRay: s.uAxis,
                customData: {

                    isBottomFace: !0,
                    uvBasePoint: s.basePoint,
                    uvCenter: s.center,
                    offsetFlag: s.offsetFlag
                }
        })
}
}
if (y.topNeedFill) {

    const e = [new THREE.Vector3(y.innerFrom.x, y.innerFrom.y, y.elevation + this.entity.ZLength),
        new THREE.Vector3(y.innerTo.x, y.innerTo.y, y.elevation + this.entity.ZLength),
        new THREE.Vector3(y.outerTo.x, y.outerTo.y, y.elevation + this.entity.ZLength),
        new THREE.Vector3(y.outerFrom.x, y.outerFrom.y, y.elevation + this.entity.ZLength)];
    let t = GeLib.PolygonUtils.getPlaneFromPolygon(e);
    if (t) {

        const r = new THREE.Vector3(0, 0, -1);
        t.normal.dot(r) < 0  &&  (e.reverse(), t = GeLib.PolygonUtils.getPlaneFromPolygon(e));
        const a = [f[1],
            f[0],
            m[0],
            m[1]],
        s = o(a, (new THREE.Plane).setFromCoplanarPoints(a[0], a[1], a[2]), n, l, "xz");
        i(s.basePoint, c),
        this._webCADDocument.addPath({

            paths: [e],
            plane: t,
            xRay: s.uAxis,
            customData: {

                isTopFace: !0,
                uvBasePoint: s.basePoint,
                uvCenter: s.center,
                offsetFlag: s.offsetFlag
            }
    })
}
}
if (c.z  -=  this.entity.ZLength, y.fromSideNeedFill) {

    const e = (new THREE.Vector3).subVectors(new THREE.Vector3(y.innerTo.x, y.innerTo.y, y.elevation), new THREE.Vector3(y.innerFrom.x, y.innerFrom.y, y.elevation)).normalize(),
    t = [new THREE.Vector3(y.innerFrom.x, y.innerFrom.y, y.elevation),
        new THREE.Vector3(y.outerFrom.x, y.outerFrom.y, y.elevation),
        new THREE.Vector3(y.outerFrom.x, y.outerFrom.y, y.elevation + this.entity.ZLength),
        new THREE.Vector3(y.innerFrom.x, y.innerFrom.y, y.elevation + this.entity.ZLength)];
    let r = GeLib.PolygonUtils.getPlaneFromPolygon(t);
    GeLib.VectorUtils.isSameDirection(r.normal, e)  ||  (t.reverse(), r = GeLib.PolygonUtils.getPlaneFromPolygon(t));
    const a = [f[1],
        f[2],
        m[2],
        m[1]],
    s = o(a, (new THREE.Plane).setFromCoplanarPoints(a[0], a[1], a[2]), n, l, "yz");
    i(s.basePoint, c),
    this._webCADDocument.addPath({

        paths: [t],
        plane: r,
        xRay: s.uAxis,
        customData: {

            isSideFace: !0,
            uvBasePoint: s.basePoint,
            uvCenter: s.center,
            offsetFlag: s.offsetFlag
        }
})
}
if (y.toSideNeedFill) {

    const e = (new THREE.Vector3).subVectors(new THREE.Vector3(y.innerFrom.x, y.innerFrom.y, y.elevation), new THREE.Vector3(y.innerTo.x, y.innerTo.y, y.elevation)).normalize(),
    t = [new THREE.Vector3(y.innerTo.x, y.innerTo.y, y.elevation),
        new THREE.Vector3(y.outerTo.x, y.outerTo.y, y.elevation),
        new THREE.Vector3(y.outerTo.x, y.outerTo.y, y.elevation + this.entity.ZLength),
        new THREE.Vector3(y.innerTo.x, y.innerTo.y, y.elevation + this.entity.ZLength)];
    let r = GeLib.PolygonUtils.getPlaneFromPolygon(t);
    if (r) {

        GeLib.VectorUtils.isSameDirection(r.normal, e)  ||  (t.reverse(), r = GeLib.PolygonUtils.getPlaneFromPolygon(t));
        const a = [f[3],
            f[4],
            m[4],
            m[3]],
        s = o(a, (new THREE.Plane).setFromCoplanarPoints(a[0], a[1], a[2]), n, l, "yz");
        i(s.basePoint, c),
        this._webCADDocument.addPath({

            paths: [t],
            plane: r,
            xRay: s.uAxis,
            customData: {

                isSideFace: !0,
                uvBasePoint: s.basePoint,
                uvCenter: s.center,
                offsetFlag: s.offsetFlag
            }
    })
}
}
}
}
_createGraphicsDataFromMeshes(e, t, o, i) {

    return e.reduce((function (e, n) {

        let a, s;
        if (n.customData.offsetFlag  &&  (e => {

            const t = (e => {

                let t = 1 / 0,
                o = 1 / 0,
                i = -1 / 0,
                n = -1 / 0;
                for (let r = 0, a = e.length; r < a; r  +=  2) i = Math.max(e[r], i), n = Math.max(e[r + 1], n), t = Math.min(e[r], t), o = Math.min(e[r + 1], o);
                return {

                    minu: t,
                    minv: o,
                    maxu: i,
                    maxv: n
                }
        })(e.vertexUVs);
    for (let o = 0, i = e.vertexUVs.length; o < i; o  +=  2) e.customData.offsetFlag.leftUAlign  &&  (e.vertexUVs[o] = -(e.vertexUVs[o] - t.minu)), e.customData.offsetFlag.rightUAlign  &&  (e.vertexUVs[o] = -(t.maxu - e.vertexUVs[o])), e.customData.offsetFlag.downVAlign  &&  (e.vertexUVs[o + 1] = -(e.vertexUVs[o + 1] - t.minv))
})(n), n  &&  n.customData.isSideFace  &&  t.parameters.sideMaterialData) {

s = r.Util.getFgiMeshDef(n), e.meshDefs.push(s);
const o = t.parameters.sideMaterialData,
i = r.Util.getUvTransformCommon(n, o);
a = r.Util.getMaterialObject(o), i  &&  (a.diffuseMapUvTransform = i.diffuseMapUvTransform, a.normalMapUvTransform = i.normalMapUvTransform)
} else if (n  &&  n.customData.isTopFace  &&  t.parameters.topMaterialData) {

s = r.Util.getFgiMeshDef(n), e.meshDefs.push(s);
const o = t.parameters.topMaterialData,
i = r.Util.getUvTransformCommon(n, o);
a = r.Util.getMaterialObject(o), i  &&  (a.diffuseMapUvTransform = i.diffuseMapUvTransform, a.normalMapUvTransform = i.normalMapUvTransform)
} else if (n  &&  n.customData.isBottomFace  &&  t.parameters.bottomMaterialData) {

s = r.Util.getFgiMeshDef(n), e.meshDefs.push(s);
const o = t.parameters.bottomMaterialData,
i = r.Util.getUvTransformCommon(n, o);
a = r.Util.getMaterialObject(o), i  &&  (a.diffuseMapUvTransform = i.diffuseMapUvTransform, a.normalMapUvTransform = i.normalMapUvTransform)
} else {

s = r.Util.getFgiMeshDef(n), e.meshDefs.push(s);
const o = t.parameters.materialData,
i = r.Util.getUvTransformCommon(n, o);
a = r.Util.getMaterialObject(o), i  &&  (a.diffuseMapUvTransform = i.diffuseMapUvTransform, a.normalMapUvTransform = i.normalMapUvTransform)
}
return e.objects.push(Object.assign({

    graphicsPath: o.entityId + "/" + n.meshKey,
    mesh: n.meshKey,
    material: a,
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
toGraphicsDataAsync() {

    const e = this.entity,
    t = e.getHost(),
    o = {

        entityId: e.id,
        type: HSConstants.GraphicsObjectType.Mesh,
        visible: e.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)  ||  t  &&  t.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)
    };
return this._webCADDocument.getGraphicsDataAsync({

    isDuringFastComputation: !0,
    sortSmoothPaths: !1
}).then((t => this._createGraphicsDataFromMeshes(t, e, o, void 0))).catch((e => ({

meshDefs: [],
objects: []
})))
}
toGraphicsData() {

    const e = this.entity,
    t = e.getHost(),
    o = {

        entityId: e.id,
        type: HSConstants.GraphicsObjectType.Mesh,
        visible: e.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)  ||  t  &&  t.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)
    },
i = this._webCADDocument.getGraphicsData({

    isDuringFastComputation: !0,
    sortSmoothPaths: !1
});
return this._createGraphicsDataFromMeshes(i, e, o, void 0)
}
}
t.WindowHole = a
}
