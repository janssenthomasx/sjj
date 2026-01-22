/**
 * Module: ParametricModelArray_IO
 * Original ID: 28309
 * Exports: ParametricModelArray, ParametricModelArray_IO
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__awaiter  ||  function (e, t, o, i) {

        return new (o  ||  (o = Promise))((function (n, r) {

            function a(e) {

                try {

                    l(i.next(e))
                } catch (e) {

                r(e)
            }
    }

function s(e) {

    try {

        l(i.throw(e))
    } catch (e) {

    r(e)
}
}

function l(e) {

    var t;
    e.done ? n(e.value) : (t = e.value, t instanceof o ? t : new o((function (e) {

        e(t)
    }))).then(a, s)
}
l((i = i.apply(e, t  ||  [])).next())
}))
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.ParametricModelArray = t.ParametricModelArray_IO = void 0;
const n = o(24567),
r = o(78283),
a = o(55256),
s = o(67171),
l = o(55995),
c = o(72517),
d = o(62781),
h = o(68681),
u = o(86998),
g = o(23875),
p = o(53697),
f = o(97740),
m = o(41861);
class y extends n.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i);
    return n[0].eId = e.eId,
    n
}
load(e, t, o = {
}) {

super.load(e, t, o),
e.eId = t.eId
}
}
t.ParametricModelArray_IO = y;
class C extends n.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.topProjection = void 0,
        this.bottomProjection = void 0,
        this.frontProjection = void 0,
        this.lightBands = [],
        this.lightSlots = [],
        this.moldings = [],
        this.contents = new Map,
        this.signalArrayChanged = new l.Signal(this)
    }
initArray(e) {

    var t,
    o;
    this.eId = e.eId,
    this.srcId = e.srcId;
    const i = this.getUniqueParent(),
    n = i.getChildByEId(this.srcId);
    this.srcModel = n  ||  i,
    this.splitPlane = null   == =  (t = e.last)  ||  void 0   == =  t ? void 0 : t.plane;
    let r = e.matrix;
    if ((null   == =  (o = e.last)  ||  void 0   == =  o ? void 0 : o.matrix)  &&  (r = null  ==  r ? void 0 : r.concat([e.last.matrix])), this.matrixes = this.transformMatrixes(r), this.clearAllGeneratedSweepers(), n) {

        const e = n.getDeepLightBandEntities();
        this.generateArrayLightBands(e);
        const t = n.getDeepLightSlotEntities();
        this.generateArrayLightSlots(t);
        const o = n.getDeepMoldingEntities();
        this.generateArrayMoldings(o);
        const i = n.getDeepContents();
        this.generateArrayContents(i, n)
    }
this._graphicsData = void 0,
this.topProjection = void 0,
this.bottomProjection = void 0,
this.frontProjection = void 0,
this.dirtyGeometry()
}
dirtyGeometry() {

    this._graphicsData = void 0,
    super.dirtyGeometry(),
    this.signalArrayChanged.dispatch()
}
getGraphicsData() {

    if (this._graphicsData) return this._graphicsData;
    const e = {

        faces: new Map,
        edges: new Map,
        contents: new Map
    };
if (!this.eId  ||  !this.srcId) return e;
const t = this.getUniqueParent();
if (!t) return e;
const o = t.getChildByEId(this.srcId);
let i;
if (i = o ? this.getSrcModelGraphicsData(o) : t.getBrepGraphicsDataByEId(this.srcId), !i) return e;
const n = this.matrixes,
r = (null  ==  n ? void 0 : n.length)  ||  0;
return null  ==  n  ||  n.forEach(((t, o) => {

    let n = _.cloneDeep(i);
    if (o   == =  r - 1) {

        const e = this.getClipCoord();
        e  &&  (n = d.GraphicsCutter.getInstance().clipGeomByPlanes(n, [e]))
    }
const a = this.transformGraphicsData(n, t);
a.faces.forEach(((t, i) => {

    const n = i + `-${
        this.id
    }>${
    o
}`;
t.meshKey = n, e.faces.set(n, t)
})), a.edges.forEach(((t, i) => {

const n = i + `-${
    this.id
}>${
o
}`;
t.meshKey = n, e.edges.set(n, t)
}))
})),
this._graphicsData = e,
e
}
transformGraphicsData(e, t) {

    const o = t.toArray();
    return e.faces.forEach(((e, i) => {

        f.MeshTransformUtil.transformPositions3d(e.bounding, o), f.MeshTransformUtil.transformPositions3d(e.vertexPositions, o), e.facePaths.forEach((e => {

            let t = e.length;
            t = t  &&  e[0]   == =  e[t - 1] ? t - 1 : t;
            for (let i = 0; i < t; i++) f.MeshTransformUtil.transformXYZ(e[i], o)
        })), e.surface.transform(t)
})),
e.edges.forEach(((e, t) => {

    f.MeshTransformUtil.transformPositions3d(e.bounding, o), f.MeshTransformUtil.transformPositions3d(e.vertexPositions, o)
})),
e
}
transformProjectionData(e, t) {

    return e.forEach((e => {

        e.paths.forEach((e => {

            e.paths.forEach((e => e.forEach((e => {

                e.x  +=  t.x, e.y  +=  t.y
            })))), e.realPaths.forEach((e => e.forEach((e => e.translate(t)))))
    }))
})),
e
}
getClipCoord() {

    if (!this.splitPlane  ||  !this.matrixes) return;
    const e = this.splitPlane.clone();
    return this.getUniqueParent()  ! ==   this.srcModel  &&  this.srcModel  &&  (this.srcModel instanceof HSCore.Model.NCPBackgroundWallSubpart  ||  this.srcModel instanceof HSCore.Model.ParametricContentSubpart)  &&  e.transform(this.srcModel.subpartMatrix.inversed()),
    e.getCoord()
}
transformMatrixes(e) {

    const t = this.getUniqueParent(),
    o = e;
    if (t  &&  t  ! ==   this.srcModel  &&  (this.srcModel instanceof HSCore.Model.NCPBackgroundWallSubpart  ||  this.srcModel instanceof HSCore.Model.ParametricContentSubpart)) {

        const e = this.srcModel.subpartMatrix;
        o.forEach((t => {

            t.multiply(e)
        }))
}
return o
}
getSrcModelGraphicsData(e, t) {

    if (t  ||  (t = {

        faces: new Map,
        edges: new Map,
        contents: new Map
    }), !e) return t;
const o = e.getGraphicsData();
return o.faces.forEach((e => {

    null  ==  t  ||  t.faces.set(e.meshKey, e)
})),
o.edges.forEach((e => {

    null  ==  t  ||  t.edges.set(e.meshKey, e)
})),
0  ! ==   Object.keys(e.children).length  &&  e.forEachChild((e => {

    if (e instanceof C  ||  e instanceof h.NCPBackgroundWallSubpart  ||  e instanceof g.ParametricContentSubpart) {

        const o = this.getSrcModelGraphicsData(e),
        i = _.cloneDeep(o);
        e instanceof h.NCPBackgroundWallSubpart  &&  e.subpartMatrix  &&  this.transformGraphicsData(i, e.subpartMatrix), i.faces.forEach((e => {

            null  ==  t  ||  t.faces.set(e.meshKey, e)
        })), i.edges.forEach((e => {

        null  ==  t  ||  t.edges.set(e.meshKey, e)
    }))
}
})),
t
}
getSrcModelTopProjections(e) {

    if (!e) return;
    const t = [],
    o = e.getTopProjection();
    return o  &&  t.push(...o),
    0  ! ==   Object.keys(e.children).length  &&  e.forEachChild((e => {

        if (e instanceof C  ||  e instanceof h.NCPBackgroundWallSubpart  ||  e instanceof g.ParametricContentSubpart) {

            const o = this.getSrcModelTopProjections(e),
            i = _.cloneDeep(o);
            if (e instanceof HSCore.Model.ParametricContentSubpart) {

                const t = e.subpartMatrix.getTranslation();
                this.transformProjectionData(i, t.toXY())
            }
        t.push(...i)
    }
})),
t
}
getSrcModelFrontProjections(e) {

    if (!e) return;
    const t = [],
    o = e.getFrontProjection();
    return o  &&  t.push(...o),
    0  ! ==   Object.keys(e.children).length  &&  e.forEachChild((e => {

        if (e instanceof C  ||  e instanceof h.NCPBackgroundWallSubpart  ||  e instanceof g.ParametricContentSubpart) {

            const o = this.getSrcModelFrontProjections(e),
            i = _.cloneDeep(o);
            if (e instanceof HSCore.Model.ParametricContentSubpart) {

                const t = e.subpartMatrix.getTranslation();
                this.transformProjectionData(i, {

                    x: t.x,
                    y: t.z
                })
        }
    t.push(...i)
}
})),
t
}
_getUnion(e) {

    const t = [];
    return e.forEach((e => {

        e.paths.forEach((({

            paths: e
        }) => {

        t.push(new a.Polygon(e))
    }))
})),
t.map((e => e.toPaths().map((e => e.map((e => new u.BigXY(e.x, e.y)))))))
}
getGraphicsDataAsync() {

    return i(this, void 0, void 0, (function* () {

        return new Promise((e => i(this, void 0, void 0, (function* () {

            if (!this._graphicsData) {

                const e = this.getGraphicsData();
                this._graphicsData = e
            }
        e(this._graphicsData)
    }))))
}))
}
getHost() {

    return null
}
getMaterial() {

}
hasFaceMaterial(e) {

    if (!e  ||  !this.srcModel) return !1;
    const t = e.split("-"),
    o = t.slice(0, t.length - 1).join("-");
    return t[t.length - 1].split(">")[0]   == =  this.id  &&  this.srcModelHasFaceMaterial(this.srcModel, o)
}
srcModelHasFaceMaterial(e, t) {

    if (e.hasFaceMaterial(t)) return !0;
    if (Object.keys(e.children).length)
    for (const o of Object.values(e.children))
    if ((o instanceof r.NCustomizedParametricModel  ||  o instanceof C)  &&  this.srcModelHasFaceMaterial(o, t)) return !0;
    return !1
}
getFaceMaterial(e) {

    var t;
    if (!e  ||  -1   == =  e.indexOf("/")) return void m.Logger.console.assert(!1, "please input meshKey");
    let o = e.split("-");
    o = o[1].split("/");
    const i = o[0],
    n = o[o.length - 1];
    let r;
    return null   == =  (t = this.parent)  ||  void 0   == =  t  ||  t.traverse((e => (e.id   == =  i  &&  (r = e), !r))),
    null  ==  r ? void 0 : r.getFaceMaterialByFaceTag(n)
}
getFaceMaterialData(e) {

    var t;
    if (!e  ||  -1   == =  e.indexOf("/")) return void m.Logger.console.assert(!1, "please input meshKey");
    const o = e.split("-"),
    i = o[1],
    n = [o[0],
        o[1]].join("-"),
    r = i.split("/")[0];
    let a;
    return null   == =  (t = this.parent)  ||  void 0   == =  t  ||  t.traverse((e => (e.id   == =  r  &&  (a = e), !a))),
    null  ==  a ? void 0 : a.getFaceMaterialData(n)
}
getFaceTagByMeshKey(e) {

    let t = e.split("-");
    return t = t[1].split("/"),
    t[t.length - 1]
}
getTopProjectionAsync(e, t) {

    return i(this, void 0, void 0, (function* () {

        return this.getTopProjection(e, t)
    }))
}
getTopProjection(e, t) {

    if (t  &&  t.useCacheProjection  &&  this.topProjection) return this.topProjection;
    if ((e  ||  !this.topProjection)  &&  this.srcId) {

        const e = this.getUniqueParent(),
        t = [];
        if (!e) return t;
        const o = e.getChildByEId(this.srcId);
        let i;
        i = o ? this.getSrcModelTopProjections(o) : e.getTopProjectionByEId(this.srcId);
        const n = this.matrixes;
        null  ==  n  ||  n.length,
        i  &&  (null  ==  n  ||  n.forEach(((e, o) => {

            const n = _.cloneDeep(i),
            r = e.getTranslation();
            this.transformProjectionData(n, r.toXY()), n.forEach((e => {

                e.paths.forEach((e => {

                    e.graphicsPath = e.graphicsPath + `-${
                        this.id
                    }>${
                    o
                }`
        }))
})), t.push(...n)
}))),
t  &&  t.length  &&  (t.unioned = this._getUnion(t), this.topProjection = t)
}
return this.topProjection
}
getBottomProjection(e) {

}
getFrontProjection(e) {

    if (!this.frontProjection  &&  this.srcId) {

        const e = this.getUniqueParent(),
        t = [];
        if (!e) return t;
        const o = e.getChildByEId(this.srcId);
        let i;
        i = o ? this.getSrcModelFrontProjections(o) : e.getFrontProjectionByEId(this.srcId);
        const n = this.matrixes;
        null  ==  n  ||  n.length,
        t  &&  i  &&  (null  ==  n  ||  n.forEach(((e, o) => {

            const n = _.cloneDeep(i),
            r = e.getTranslation();
            this.transformProjectionData(n, {

                x: r.x,
                y: r.z
            }), n.forEach((e => {

            e.paths.forEach((e => {

                e.graphicsPath = e.graphicsPath + `-${
                    this.id
                }>${
                o
            }`
    }))
})), t.push(...n)
}))),
t  &&  t.length  &&  (t.unioned = this._getUnion(t), this.frontProjection = t)
}
return this.frontProjection
}
_getFaceGraphicData(e) {

    const t = this.getGraphicsData().faces;
    if (t)
    for (const [o, i] of t)
    if (o   == =  e) return i
}
getFaceProjectionPlane(e, t) {

    if ((t = t  ||  this._getFaceGraphicData(e))  &&  t.surface.isPlane()  &&  t.surface  &&  t.facePaths[0]  &&  t.facePaths[0][0]) {

        const e = t.surface.getOrigin(),
        o = new THREE.Plane,
        i = t.surface.getCoord(),
        n = i.getDz(),
        r = i.getDx();
        return o.setFromNormalAndCoplanarPoint(new THREE.Vector3(n.x, n.y, n.z), new THREE.Vector3(e.x, e.y, e.z)),
        o.xRay = new THREE.Vector3(r.x, r.y, r.z),
        o
    }
}
getDeepLightBandEntities() {

    return this.lightBands
}
getDeepLightSlotEntities() {

    return this.lightSlots
}
getDeepMoldingEntities() {

    return this.moldings
}
getDeepContents() {

    return this.contents
}
clearAllGeneratedSweepers() {

    this.lightBands.length  &&  (this.lightBands.forEach((e => {

        var t;
        null   == =  (t = this.parent)  ||  void 0   == =  t  ||  t.removeChild(e)
    })), this.lightBands.length = 0),
this.lightSlots.length  &&  (this.lightSlots.forEach((e => {

    var t;
    null   == =  (t = this.parent)  ||  void 0   == =  t  ||  t.removeChild(e)
})), this.lightSlots.length = 0),
this.moldings.length  &&  (this.moldings.forEach((e => {

    var t;
    null   == =  (t = this.parent)  ||  void 0   == =  t  ||  t.removeChild(e)
})), this.moldings.length = 0)
}
_getsubpartToSrcModelMatrix(e) {

    const t = new a.Matrix4;
    let o = e;
    for (; o  &&  (o instanceof h.NCPBackgroundWallSubpart  ||  o instanceof g.ParametricContentSubpart)  &&  o  ! ==   this.srcModel;) t.multiply(o.subpartMatrix),
    o = e.parent;
    return t
}
generateArrayLightBands(e) {

    if (!(e  &&  e.length  &&  this.matrixes  &&  this.matrixes.length)) return;
    const t = this.matrixes;
    t.forEach(((o, i) => {

        e.forEach((e => {

            var n, r;
            const s = e.clone(),
            l = s.getSweepPath3D();
            if (e.parent  ! ==   this.srcModel) {

                const t = this._getsubpartToSrcModelMatrix(e.parent);
                l.forEach((e => {

                    e.transform(t)
                }))
        }
    if (this.splitPlane  &&  i   == =  t.length - 1) {

        const e = this.getClipCoord();
        if (e) {

            const t = d.GraphicsCutter.getInstance().clipPathByPlanes(l, [e]);
            if (!t.length) return;
            s.parameters  &&  (s.parameters.pathCoedge3dsTags = t)
        }
}
null   == =  (n = s.parameters)  ||  void 0   == =  n  ||  n.pathCoedge3dsTags.forEach((e => {

    "string"  !=  typeof e  &&  e instanceof a.Curve3d  &&  e.transform(o)
}));
const c = `${
    e.lightBandId
}_${
this.id
}-${
i
}`;
s.lightBandId = c, this.lightBands.push(s), null   == =  (r = this.parent)  ||  void 0   == =  r  ||  r.addChild(s)
}))
}))
}
generateArrayLightSlots(e) {

    if (!(e  &&  e.length  &&  this.matrixes  &&  this.matrixes.length)) return;
    const t = this.matrixes;
    t.forEach(((o, i) => {

        e.forEach((e => {

            var n, r;
            const a = e.clone(),
            s = a.getSweepPath3D();
            if (e.parent  ! ==   this.srcModel) {

                const t = this._getsubpartToSrcModelMatrix(e.parent);
                s.forEach((e => {

                    e.transform(t)
                }))
        }
    if (this.splitPlane  &&  i   == =  t.length - 1) {

        const e = this.getClipCoord();
        if (e) {

            const t = d.GraphicsCutter.getInstance().clipPathByPlanes(s, [e]);
            if (!t.length) return;
            a.parameters  &&  (a.parameters.pathCoedge3dsTags = t)
        }
}
null   == =  (n = a.parameters)  ||  void 0   == =  n  ||  n.pathCoedge3dsTags.forEach((e => {

    "string"  !=  typeof e  &&  e.transform(o)
}));
const l = `${
    e.lightSlotId
}_${
this.id
}-${
i
}`;
a.lightSlotId = l, this.lightSlots.push(a), null   == =  (r = this.parent)  ||  void 0   == =  r  ||  r.addChild(a)
}))
}))
}
generateArrayMoldings(e) {

    if (!(e  &&  e.length  &&  this.matrixes  &&  this.matrixes.length)) return;
    const t = this.matrixes;
    t.forEach(((o, i) => {

        e.forEach((e => {

            var n, r;
            const a = e.clone(),
            s = a.getSweepPath3D();
            if (e.parent  ! ==   this.srcModel) {

                const t = this._getsubpartToSrcModelMatrix(e.parent);
                s.forEach((e => {

                    e.transform(t)
                }))
        }
    if (this.splitPlane  &&  i   == =  t.length - 1) {

        const e = this.getClipCoord();
        if (e) {

            const t = d.GraphicsCutter.getInstance().clipPathByPlanes(s, [e]);
            if (!t.length) return;
            a.parameters  &&  (a.parameters.pathCoedge3dsTags = t)
        }
}
null   == =  (n = a.parameters)  ||  void 0   == =  n  ||  n.pathCoedge3dsTags.forEach((e => {

    "string"  !=  typeof e  &&  e.transform(o)
}));
const l = `${
    e.moldingId
}_${
this.id
}-${
i
}`;
a.moldingId = l, this.moldings.push(a), null   == =  (r = this.parent)  ||  void 0   == =  r  ||  r.addChild(a)
}))
}))
}
_createArrayContent() {

    return new p.ParametricModelContent
}
generateArrayContents(e, t) {

    if (!(e  &&  e.length  &&  this.matrixes  &&  this.matrixes.length)) return;
    const o = [],
    i = this.matrixes;
    i.forEach(((r, l) => {

        e.forEach((e => {

            var c, d;
            const h = `${
                e.uId
            }_${
            this.eId
        }_${
        l
    }`;
o.push(h);
let u = this.contents.get(h);
if (u) u.copyFrom(e), u.srcModel = e, u.splitPlanes.length = 0, u.dirtyMaterial(), u.dirtyClipGeometry();
else {

    u = this._createArrayContent();
    const t = s.Manager.instance().getProductBySeekIdSync(e.seekId, void 0);
    u.initByMeta(t), u.copyFrom(e), u.uId = h, u.eId = this.eId, u.srcId = e.eId, u.srcModel = e, this.contents.set(h, u), null   == =  (c = this.parent)  ||  void 0   == =  c  ||  c.addChild(u), u.isSubpartArrayModel = !0
}
if (this.isFlagOn(n.EntityFlagEnum.hidden) ? u.setFlagOn(n.EntityFlagEnum.hidden) : u.setFlagOff(n.EntityFlagEnum.hidden), this.splitPlane  &&  l   == =  i.length - 1) {

    const o = null   == =  (d = this.splitPlane)  ||  void 0   == =  d ? void 0 : d.clone().transform(t.subpartMatrix.inversed()).transform(r);
    u.splitPlanes = e.splitPlanes.concat(o  ||  [])
}
const g = new a.Vector3(e).transform(r);
u.updatePosition(g)
}))
})),
this._removeInexistentContent(o)
}
_removeInexistentContent(e) {

    this.contents.forEach(((t, o) => {

        var i;
        e.includes(o)  ||  (this.contents.delete(o), null   == =  (i = this.parent)  ||  void 0   == =  i  ||  i.removeChild(t))
    }))
}
isContentInRoom(e) {

    const t = c.NCustomizedFeatureModelUtil.getParentByEntityTypes(this, [HSConstants.ModelClass.NCPBackgroundWallUnit, HSConstants.ModelClass.NCustomizedParametricBackgroundWall]);
    return !!t  &&  t.isContentInRoom(e)
}
getIO() {

    return y.instance()
}
}
t.ParametricModelArray = C,
n.Entity.registerClass(HSConstants.ModelClass.ParametricModelArray, C)
}
