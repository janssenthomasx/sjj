/**
 * Module: NCustomizedSketchModel_IO
 * Original ID: 62229
 * Exports: NCustomizedSketchModel, NCustomizedSketchModel_IO
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedSketchModel = t.NCustomizedSketchModel_IO = void 0;
const i = o(24567),
n = o(84202),
r = o(52881),
a = o(55995),
s = o(55256),
l = o(81711),
c = o(82945),
d = o(30522),
h = o(58),
u = o(41923),
g = o(47324),
p = o(40747),
f = o(20799),
m = o(41861);
class y extends r.NCustomizedFeatureModel_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i);
    return n[0].sketchId = e.sketch.id,
    t  &&  t(n, e),
    n
}
load(e, t, o = {
}) {

super.load(e, t, o);
const n = i.Entity.loadFromDumpById(t.sketchId, o);
n  &&  (e.sketch = n),
e.bindSketchSignal(),
(null  ==  t ? void 0 : t.ignoreGenerateBrep)  ||  e.generateBrep()
}
}
t.NCustomizedSketchModel_IO = y;
class _ extends r.NCustomizedFeatureModel {

    constructor(e = "", t) {

        super(e, t),
        this.signalSketchDirty = new a.Signal(this),
        this._sketchSignalHook = new a.SignalHook(this),
        this.faceShells = []
    }
get sketch() {

    return this._sketch  ||  (this._sketch = new n.DecorateSketch2d, this.addChild(this._sketch), this.bindSketchSignal()),
    this._sketch
}
set sketch(e) {

    this._sketch = e,
    this.addChildSketch(e)
}
addChildSketch(e) {

    this.clearChildSketch(e),
    this.addChild(e)
}
clearChildSketch(e) {

    const t = Object.values(this.children);
    for (const o of t)
    if (o instanceof n.DecorateSketch2d) {

        if (e  &&  e.id   == =  o.id) continue;
        this.removeChild(o)
    }
}
bindSketchSignal() {

    this._sketchSignalHook.unlistenAll(),
    this._sketch  &&  (this._sketchSignalHook.listen(this._sketch.signalDirty, this.onSketchDirty), this._sketchSignalHook.listen(this._sketch.face2dCopied, this.onCopyFace2d), this._sketchSignalHook.listen(this._sketch.signalBuildComplete, this.onSketchBuildComplete))
}
onSketchBuildComplete() {

    this.dirtyGeometry(),
    this.generateBrep(),
    this.dirtyChildModels(!0)
}
onSketchDirty(e) {

    e  &&  e.data  &&  [d.EntityEventType.Geometry].includes(e.data.type)  &&  (this.generateBrep(!0), this.dirtyGeometry(), this.dirtyChildModels(!0))
}
onCopyFace2d(e) {

    var t;
    if (e  &&  e.data  &&  e.data.sourceId  &&  e.data.copyId) {

        const {

            materialDatas: o,
            materials: i
        } = this.extractSketchFaceRelatedMaterials(e.data.sourceId),
    n = this.extractCopySketchFaceAsso(e.data.sourceId, e.data.copyId);
    for (const [e, t] of o) {

        const o = n.get(e);
        if (!o) continue;
        const i = {

            material: t.material.clone(),
            sketchComId: o,
            tag: o
        };
    this.defaultmaterialmap.set(o, i)
}
for (const [e, t] of i) {

    const o = n.get(e);
    if (!o) continue;
    const i = {

        material: t.material.clone(),
        sketchComId: o,
        tag: o
    };
this.facematerialmap.set(o, i)
}
const r = e => e.map((e => {

    const t = e.split("|").map((e => n.get(e)  ||  e));
    if (3   == =  t.length) return t.reduce(((e, t) => e + "|" + t), "").substr(1);
    {

        const e = [t[1], t[2]];
        return e.sort(((e, t) => e.localeCompare(t))), t[0] + "|" + e[0] + "|" + e[1] + "|" + t[3]
    }
})),
a = e => {

    for (const t of e) {

        const e = this.getCoedgeByTag(t);
        if (!e) return !1;
        const o = e.getFace().tag;
        if (!n.get(o)) return !1
    }
return !0
},
s = this.getLightSlotEntities();
for (const e of s) {

    const t = e.parameters.pathCoedge3dsTags;
    if (!a(t)) continue;
    const o = e.parameters.faceTag,
    i = r(t);
    if (i.length)
    if (o) {

        const t = n.get(o);
        e.copy(this.id, i, t)
    } else e.copy(this.id, i)
}
const l = this.getMoldingEntities();
for (const e of l)
if (e.parameters.relyerId   == =  this.id) {

    const t = e.parameters.pathCoedge3dsTags;
    if (!a(t)) continue;
    const o = e.parameters.faceTag,
    i = r(t);
    if (!i.length) continue;
    if (o) {

        const t = n.get(o);
        e.copy(this.id, i, t)
    } else e.copy(this.id, i)
}
const c = this.getLightBandEntities();
for (const e of c)
if ((null   == =  (t = e.parameters)  ||  void 0   == =  t ? void 0 : t.relyerId)   == =  this.id) {

    const t = e.parameters.pathCoedge3dsTags;
    if (!a(t)) continue;
    const o = e.parameters.faceTag,
    i = r(t);
    if (!i.length) continue;
    if (o) {

        const t = n.get(o);
        e.copy(this.id, i, t)
    } else e.copy(this.id, i)
}
}
}
getSketchFacesBoundInfo() {

    if (!this._sketch) return;
    const e = [];
    let t = Number.MIN_VALUE;
    return this._sketch.faces.forEach((o => {

        const i = o.outerLoop.bound;
        if (!i.isValid()) return;
        e.push({

            x: i.left,
            y: i.top
        }, {

        x: i.left,
        y: i.top + i.height
    }, {

    x: i.left + i.width,
    y: i.top
}, {

x: i.left + i.width,
y: i.top + i.height
});
const n = this.sketch.getExtrusionValue(o.id);
n > t  &&  (t = n)
})),
{

    sketchBound: f.MathUtil.getBounds(e),
    maxValue: t
}
}
initializeContentPositionBySketch() {

    if (!this._sketch) return;
    let e = new THREE.Vector3(0, 0, 0);
    const t = this.getSketchFacesBoundInfo();
    if (!t) return;
    const o = t.sketchBound;
    if (o) {

        let i = new THREE.Vector3(o[0], o[1], 0);
        i = i.applyMatrix4(this._sketch.convert3dMatrix);
        const n = t.maxValue;
        let r = new THREE.Vector3(o[0] + o[2], o[1] + o[3], n);
        r = r.applyMatrix4(this._sketch.convert3dMatrix),
        e = new THREE.Vector3(o[0] + o[2] / 2, o[1] + o[3] / 2, n / 2),
        e = e.applyMatrix4(this._sketch.convert3dMatrix),
        this.x = e.x,
        this.y = e.y,
        this.z = e.z,
        this.XLength = Math.abs(r.x - i.x),
        this.YLength = Math.abs(r.y - i.y),
        this.ZLength = Math.abs(r.z - i.z),
        this.signalBrepChanged.dispatch()
    }
}
getBottomFaceInfo(e = "") {

    const t = this.sketch.faces,
    o = [];
    for (const i of t) {

        let t;
        for (const e of this.breps) {

            const o = e.getFaceByTag(i.id);
            o  &&  (t = o)
        }
    if (!t) return [];
    let n = !0;
    (!t  ||  e  &&  t.tag  ! ==   e)  &&  (n = !1),
    n  &&  o.push(t)
}
return o
}
dirtyGeometry(e) {

    this._graphicsData = void 0,
    this._graphicsDataPromise = void 0,
    super.dirtyGeometry(e),
    this.signalBrepChanged.dispatch()
}
dirtyClipGeometry(e) {

    this._graphicsData = void 0,
    this._graphicsDataPromise = void 0,
    super.dirtyGeometry(e),
    this.signalBrepChanged.dispatch()
}
generateBrep(e = !1) {

    if (!this._sketch  ||  !this.sketch.faces.length  ||  !this._sketch.convert3dMatrix) return;
    this.initializeContentPositionBySketch();
    const t = g.Sketch2BrepHelper.getInstance().generateBrep(this.sketch, this.faceShells);
    if (!t) return void m.Logger.console.assert(!1, "基于sketch生成shell失败!");
    const o = t.brep;
    o.tag = this.id,
    o.transform(s.Matrix4.makeTranslate({

        x: 0,
        y: 0,
        z: _.DEFAULT_Z_OFFSET
    }));
const i = this.getSketchTransformMatrix();
o.transform(i),
e ? this._breps = [o] : this.breps = [o],
this.faceShells = t.faceShells,
this.updateMaterialMpBysketchAssoc(!1),
this.refreshAllMitres()
}
generateBrepBefore(e = !1) {

    if (!this._sketch  ||  !this._sketch.convert3dMatrix) return;
    if (this.initializeContentPositionBySketch(), !this._sketch.faces.length) return;
    const t = u.SketchEncoder.getInstance().generateEncodedSketchFaces(this._sketch);
    let o = this.generateSketchShellsFromOrigin();
    o = o.filter((e => e.getFaces().length));
    const i = o[0],
    n = this.calcShellSketchFaceMp(i, t);
    n.sort(((e, t) => e.value - t.value)),
    this.pullPushSketchFaces(n, o),
    c.SketchBrepNameHelper.getInstance().reconstructBrepNames([i], this.sketch);
    const r = this.getSketchTransformMatrix();
    i.transform(r),
    e ? this._breps = [i] : this.breps = [i],
    this.updateMaterialMpBysketchAssoc()
}
generateSketchShells() {

    const e = this.extract3DCurvesFromSketch(),
    t = [];
    for (const o of e) {

        const e = l.alg.ShellEdit.addEdges(o, t, s.Plane.XOY());
        e.errorStr  &&  m.Logger.console.assert(!1, e.errorStr),
        e.addShells  &&  t.push(...e.addShells)
    }
return t.map((e => e.transform(s.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: _.DEFAULT_Z_OFFSET
})))),
t
}
generateSketchShellsFromOrigin() {

    const e = [],
    t = s.Plane.XOY(),
    o = h.SketchHelper.getInstance().SketchTolerance,
    i = h.SketchHelper.getInstance().extract3DFaceCurvesFromSketch(this.sketch),
    n = l.alg.ShellBuilder.createFacesFromCurves(t, i, {

        checkOverlap: !0
    }, new s.Tolerance(o, o, o, o));
return n.errorStr  &&  m.Logger.console.assert(!1, n.errorStr),
n.addShells  &&  e.push(...n.addShells),
e.map((e => e.transform(s.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: _.DEFAULT_Z_OFFSET
})))),
e
}
pullPushSketchFaces(e, t) {

    for (const o of e) {

        if (o.value < s.Tolerance.NUMBER_EPS) continue;
        const e = l.alg.ShellEdit.pullPushFace(o.face, s.Vector3.Z().multiply(o.value), t);
        e.errorStr  &&  m.Logger.console.assert(!1, "generateBrep: Brep.alg.ShellEdit.pullPushFace error: " + e.errorStr)
    }
}
getSketchTransformMatrix() {

    const e = (new s.Matrix4).fromArray(this.sketch.convert3dMatrix.toArray());
    let t = 0;
    for (const e of this.sketch.faces) {

        const o = this.sketch.getExtrusionValue(e.id);
        o > t  &&  (t = o)
    }
const o = new s.Vector3(this.sketch.bound.getCenter().x, this.sketch.bound.getCenter().y, t / 2);
o.transform(e);
const i = s.Matrix4.makeTranslate({

    x: -o.x,
    y: -o.y,
    z: -o.z
});
return e.clone().preMultiply(i)
}
updateMaterialMpBysketchAssoc(e = !0) {

    const t = [],
    o = this.breps.reduce(((e, t) => e.concat(t.getFaces())), []),
    i = new Map,
    n = new Map;
    this.defaultmaterialmap.forEach((e => {

        this.breps.filter((t => !!t.getFaceByTag(e.tag))).length > 0  &&  i.set(e.tag, e)
    })),
this.facematerialmap.forEach((i => {

    this.breps.filter((e => e.getFaceByTag(i.tag))).length > 0  &&  ((e  ||  o.filter((e => e.tag   == =  i.tag  &&  e.userData  &&  e.userData.update)))  &&  t.push(i.tag), n.set(i.tag, i))
})),
this.defaultmaterialmap = i,
this.facematerialmap = n,
this.refreshFaceMaterial(t)
}
updateMaterialMpBySketchComId() {

    const e = new Map,
    t = new Map;
    this.defaultmaterialmap.forEach((t => {

        t.sketchComId  &&  this.breps.filter((e => !!e.getFaceByTag(t.sketchComId))).length > 0  &&  (t.tag = t.sketchComId, e.set(t.sketchComId, t))
    })),
this.facematerialmap.forEach((e => {

    e.sketchComId  &&  this.breps.filter((t => !!t.getFaceByTag(e.sketchComId))).length > 0  &&  (e.tag = e.sketchComId, t.set(e.sketchComId, e))
})),
this.defaultmaterialmap = e,
this.facematerialmap = t
}
calcShellSketchFaceMp(e, t) {

    const o = new Map,
    i = e.getVertexs();
    let n = [];
    n = n.concat(...t.map((e => e.face2d.getAllPoints()))),
    n = Array.from(new Set(n));
    for (const e of i) {

        const t = e.getPoint();
        for (const i of n) new s.Vector2({

            x: t.x,
            y: t.y
        }).equals(i)  &&  o.set(e.tag, i)
}
const r = e.getFaces(),
a = [];
for (const e of r) {

    const o = l.alg.BRepCalculateProject.face(e, s.Coordinate3.XOY());
    if (!(o instanceof s.Polygon)) {

        m.Logger.console.assert(!1, "逻辑错误，拉伸前不可能出现投影为一条线的情况");
        continue
    }
const i = c.SketchBrepNameHelper.getInstance().matchFace(o, t.map((e => e.face2d)));
if (!i) {

    m.Logger.console.assert(!1, "精度匹配问题：brep面未匹配到sketch面!");
    continue
}
const n = t.filter((e => e.face2d   == =  i));
a.push({

    face2d: i,
    face: e,
    value: n[0].value
})
}
return a
}
extract3DCurvesFromSketch() {

    const e = [];
    if (!this._sketch) return e;
    for (let t = 0; t < this.sketch.faces.length; t++) {

        const o = this.sketch.faces[t],
        i = [],
        n = o.outerLoop.curves;
        if (0   == =  n.length) return [];
        n.map((e => h.SketchHelper.getInstance().sketchCurve2MathCurve3d(e))).forEach((e => {

            e  &&  i.push(e)
        })),
    e.push(i)
}
return e
}
extractSketchFaceRelatedMaterials(e) {

    const t = new Map,
    o = new Map,
    i = this.extractSketchFaceByFaceId(e);
    if (!i) return {

        materialDatas: t,
        materials: o
    };
const n = [];
n.push(e),
n.push(...i.getAllCurves().map((e => e.id)));
for (const [e, o] of this.defaultmaterialmap.entries()) t.set(e, o);
for (const [e, t] of this.facematerialmap.entries()) o.set(e, t);
return {

    materialDatas: t,
    materials: o
}
}
extractSketchFaceByFaceId(e) {

    const t = this.sketch.faces.filter((t => t.id   == =  e));
    if (0  ! ==   t.length) return t[0]
}
extractCopySketchFaceAsso(e, t) {

    const o = new Map,
    i = this.extractSketchFaceByFaceId(e),
    n = this.extractSketchFaceByFaceId(t);
    if (!i  ||  !n) return o;
    o.set(e, t);
    const r = i.getAllCurves(),
    a = n.getAllCurves();
    for (let e = 0; e < r.length; e++) {

        const t = r[e],
        i = a[e];
        o.set(t.id, i.id)
    }
return o
}
setBottomFaceMaterial(e) {

    const t = this.getBottomFaceInfo();
    if (t  &&  0  ! ==   t.length)
    for (const o of t)
    if (e instanceof p.Material)
    if (e.mixpaint) {

        this.setFaceMaterialPolygon(e, o.tag),
        e.mixpaint.faceGroup.faceGroupId  &&  e.mixpaint.faceGroup.clear(),
        e.mixpaint.faceEntity = this;
        const t = this.getMeshKeyByFaceTag(o.tag);
        e.mixpaint.faceId = t,
        this.setFaceMaterialByTag(o.tag, e, o.tag)
    } else this.setFaceMaterialDataByTag(o.tag, e.getMaterialData(), o.tag);
else this.setFaceMaterialDataByTag(o.tag, e.clone(), o.tag)
}
getBottomFaceMeshKey(e) {

    const t = this.getBottomFaceInfo(e);
    if (1  ! ==   t.length) return "";
    const o = t[0];
    return this.tag + "/" + o.getShell().tag + "/" + o.tag
}
dirtyFaceMaterial(e, t = !0) {

    0   == =  e.length  &&  (e = Array.from(this.facematerialmap.keys()).map((e => this.getMeshKeyByFaceTag(e))));
    const o = e  &&  e.slice();
    super.dirtyFaceMaterial(o, t),
    this.onFaceMaterialChanged(o)
}
onFaceMaterialChanged(e) {

    this.sketch.dirtyMaterial({

        faceMeshKeys: e
    })
}
mirror(e) {

    this.breps = [],
    this.generateBrep(),
    this.dirtyGeometry(),
    this.dirtyMaterial(),
    this.dirtyChildModels(!0)
}
showSketch() {

    const e = h.SketchHelper.getInstance().extract3DFaceCurvesFromSketch(this.sketch).flat().flat();
    s.Log.d(e)
}
setFlagOn(e, t) {

    e  ! ==   i.EntityFlagEnum.selected  &&  this.forEachChild((o => {

        o.setFlagOn(e, t)
    })),
super.setFlagOn(e, t)
}
setFlagOff(e, t) {

    e  ! ==   i.EntityFlagEnum.selected  &&  this.forEachChild((o => {

        o.setFlagOff(e, t)
    })),
super.setFlagOff(e, t)
}
getIO() {

    return y.instance()
}
}
t.NCustomizedSketchModel = _,
_.DEFAULT_Z_OFFSET = 6e-4,
i.Entity.registerClass(HSConstants.ModelClass.NCustomizedSketchModel, _)
}
