/**
 * Module: CustomizedPMModel_IO
 * Original ID: 10850
 * Exports: CustomizedPMModel, CustomizedPMModel_IO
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
t.CustomizedPMModel = t.CustomizedPMModel_IO = void 0;
const n = o(24567),
r = o(97027),
a = o(7513);
class s extends n.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.creator = e.creator,
    r.unit = e.unit,
    r.webCADDocument = e.webCADDocument,
    t  &&  t(n, e),
    n
}
load(e, t, o) {

    super.load(e, t, o);
    const i = new Map;
    if (t.faceMaterials)
    for (const e of Object.keys(t.faceMaterials)) {

        const r = n.Entity.loadFromDumpById(t.faceMaterials[e], o);
        r  &&  i.set(e, r)
    }
e._faceMaterials = i,
HSCore.Util.Version.isEarlierThan(o.version, "0.28")  &&  e._faceMaterials.forEach((e => {

    const t = e.mixpaint,
    o = e.mixpaint.sketch2d,
    i = o.bound.left,
    n = o.bound.top,
    r = (new THREE.Matrix3).translate(-i, -n);
    t.transform(r)
})),
e.initByData(t),
o.duringRestore  &&  e.dirtyGeometry(void 0)
}
}
t.CustomizedPMModel_IO = s;
class l extends n.Entity {

    constructor(e) {

        super(e),
        this._faceMaterials = new Map,
        this._faceTmpMaterials = new Map,
        this.height = 0,
        this._webCADDocument = void 0,
        this.defineField("webCADDocument", void 0, {

            get() {

                return this._webCADDocument
            },
        partialSet(e) {

            this._setWebCADDocument(e)
        },
    equals: () => !1
}),
this.defineField("creator", void 0, {
}),
this.defineField("unit", void 0, {
})
}
get modelingDocId() {

    return this._modelingDocId
}
isDiyDocOpened() {

    return this.webCADDocument  &&  DiySdk.DmDiyApi.existDocument(this._modelingDocId)
}
get webCADDocument() {

    return this._webCADDocument
}
get faceMaterials() {

    return new Map(this._faceMaterials)
}
_setWebCADDocument(e) {

    const t = JSON.parse(e);
    this._webCADDocument = e,
    this._modelingDocId = t.docUUID
}
destroy() {

    super.destroy()
}
getFaceCount() {

    try {

        return JSON.parse(this._webCADDocument + "").faceCount  ||  -1
    } catch (e) {

    return -1
}
}
openDiyDocument(e = !0, t = !1) {

    return i(this, void 0, void 0, (function* () {

        if (this.webCADDocument) {

            if (t) {

                const e = JSON.parse(this.webCADDocument);
                if (e.paveRefDatas) {

                    const t = [];
                    for (const [o, i] of e.paveRefDatas) ""  ! ==   i ? HSCatalog.Manager.instance().getProductBySeekIdSync(o, {

                        data: i
                    }) : t.push(HSCatalog.Manager.instance().getProductBySeekId(o));
                yield Promise.all(t)
            }
    }
if (yield DiySdk.DmDiyApi.openDocument(this.webCADDocument, .001, !0), this._faceMaterials.size) {

    const e = new Map;
    for (const [t, o] of this._faceMaterials) {

        const i = o.mixpaint.mixPave;
        e.set(t, i)
    }
yield DiySdk.DmDiyApi.updatePaveInfo(this._modelingDocId, e), this._setWebCADDocument(DiySdk.DmDiyApi.dumpDocument(this._modelingDocId)), this._faceMaterials.clear()
}
e  &&  this.getAllChildren().forEach((e => e.dirtyGeometry()))
}
}))
}
initByData(e) {

    e.webCADDocument  &&  this._setWebCADDocument(e.webCADDocument),
    this.__creator = e.creator,
    this.__unit = e.unit
}
updateByData(e) {

    e.webCADDocument  &&  (this.webCADDocument = e.webCADDocument, this.creator = e.creator, this.unit = e.unit)
}
getIO() {

    return s.instance()
}
getChildrenByClass(e) {

    return Object.values(this.children).filter((t => t instanceof e))
}
getAllChildren() {

    return Object.values(this.children)
}
removeInstanceEntity(e) {

    if (!e  ||  !e.length) return;
    const t = e.map((e => e.instanceId));
    DiySdk.DmDiyApi.deleteFirstLevelInstance(this._modelingDocId, t),
    this._webCADDocument = DiySdk.DmDiyApi.dumpDocument(this._modelingDocId),
    e.forEach((e => {

        this.getAllChildren().some((t => t   == =  e))  &&  this.removeChild(e)
    }))
}
addInstanceEntity(e) {

    e  &&  this.getAllChildren().every((t => t  ! ==   e))  &&  this.addChild(e)
}
getDefaultMaterialData() {

    return HSCore.Material.MaterialData.create(HSConstants.Constants.DEFAULT_CUSTOMIZEDMODEL_MATERIAL)
}
get curMixPaintFaceInfo() {

    return this._curMixPaintFaceInfo
}
set curMixPaintFaceInfo(e) {

    this._curMixPaintFaceInfo = e
}
getFaceInstanceEntity(e) {

    const t = e.split("/"),
    o = t.length > 1 ? t.shift() : void 0;
    return this.getAllChildren().find((e => e.instanceId   == =  o))
}
getFaceMaterial(e) {

    return this._faceTmpMaterials.get(e)
}
getGussetMaterials() {

    if (!this.isDiyDocOpened()) return new Map;
    this._faceTmpMaterials.clear(),
    this._faceTmpMaterials = DiySdk.DmDiyApi.getGussetMaterials(this.modelingDocId);
    for (const e of this._faceTmpMaterials.values()) e.mixpaint.faceEntity = this,
    e.mixpaint.faceGroup = new a.FaceGroup,
    e.mixpaint.faceGroupId = "",
    e.paveTo3dMatrix = (new THREE.Matrix4).fromArray(e.paveTo3dMatrix);
    return this._faceTmpMaterials
}
dirtyGussetSurface() {

    if (this.isDiyDocOpened()) {

        this.getGussetMaterials();
        for (const e of this._faceTmpMaterials.values()) e  &&  e.mixpaint  &&  r.GussetGroup.dirtyGussetSurface(e.mixpaint)
    }
}
getAllMaterialSeekIds() {

    return this._modelingDocId ? DiySdk.DmDiyApi.getAllMaterialSeekIds(this._modelingDocId) : []
}
}
t.CustomizedPMModel = l,
n.Entity.registerClass(HSConstants.ModelClass.CustomizedPMModel, l)
}
