/**
 * Module: CustomizedModelLightSlot
 * Original ID: 83553
 * Exports: CustomizedModelLightSlot_IO, CustomizedModelLightSlot
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedModelLightSlot_IO = t.CustomizedModelLightSlot = void 0;
const i = o(24567),
n = o(55995),
r = o(41861);
class a extends i.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0],
    a = e.getParameters();
    return a.backgroundFaceNormal = e.backgroundFaceNormal,
    a.options  &&  e.options  &&  Object.assign(a.options, e.options),
    r.parameters = JSON.stringify(a, ((e, t) => t  &&  t.toFixed ? Number(t.toFixed(6)) : t)),
    t  &&  t(n, e),
    n
}
load(e, t, o = {
}) {

const i = JSON.parse(t.parameters);
if (i.options) {

    const e = i.options.validateNormal;
    e  &&  (i.options.validateNormal = new THREE.Vector3(e.x, e.y, e.z));
    const t = i.options.validateNormals;
    if (t) {

        const e = [];
        t.forEach((t => {

            t  &&  e.push(new THREE.Vector3(t.x, t.y, t.z))
        })),
    i.options.validateNormals = e
}
}
e.initByMeta(i),
super.load(e, t, o)
}
}
t.CustomizedModelLightSlot_IO = a;
class s extends i.Entity {

    constructor(e = "", t = void 0) {

        super(e, t),
        this._host = null,
        this.metadata = {
        },
    this._parameters = {
    },
this.bottomProjection = void 0,
this.topProjection = void 0,
this.signalMaterialChanged = new n.Signal(this),
this.signalWebCADDocChanged = new n.Signal(this)
}
get parameters() {

    return this._parameters  ||  (this._parameters = {
    }),
this._parameters
}
set parameters(e) {

    this._parameters = e  ||  {
    }
}
get contentType() {

    return r.Logger.console.assert(this.metadata, `${
        this.tag
    }.contentType: invalid metadata!`),
this.metadata  &&  this.metadata.contentType
}
get hasLightBand() {

    return r.Logger.console.assert(this.metadata, `${
        this.tag
    }.hasLightBand: invalid metadata!`),
!!this.metadata  &&  !!this.metadata.hasLightBand
}
get path() {

    return this.parameters.path
}
get options() {

    return this.parameters.options
}
get lightSlotId() {

    return this.parameters.options ? this.parameters.options.lightSlotId : ""
}
get flip() {

    return !!this.parameters.flip
}
get width() {

    return null  !=  this.parameters.width ? this.parameters.width : HSConstants.Constants.CUSTOMIZEDMODEL_LIGHTSLOT_DEFAULT_WIDTH
}
get height() {

    return null  !=  this.parameters.height ? this.parameters.height : HSConstants.Constants.CUSTOMIZEDMODEL_LIGHTSLOT_DEFAULT_HEIGHT
}
get backgroundFaceNormal() {

    return this.parameters.backgroundFaceNormal
}
getIO() {

    return a.instance()
}
static constructMetaData(e, t = {
}, o = {
}) {

return {

    path: e,
    parameters: t,
    options: o
}
}
initByMeta(e) {

    const t = Object.assign({
    }, e.parameters);
t.options = e.options  ||  {
},
t.path = e.path,
t.aLength = t.height / 100,
t.bLength = t.width / 100,
e.backgroundFaceNormal  &&  (t.backgroundFaceNormal = new THREE.Vector3(e.backgroundFaceNormal.x, e.backgroundFaceNormal.y, e.backgroundFaceNormal.z)),
this.parameters = t,
this.createDefaultMetaData()
}
createDefaultMetaData() {

    const e = {

        id: "light-slot-default",
        categories: [],
        contentType: new HSCatalog.ContentType(HSCatalog.ContentTypeEnum.CustomizedModelLightSlot)
    };
this.metadata = e
}
getEntitesAppendOnLightSlot() {

    return r.Logger.console.error("use getEntitiesAppendOnLightSlot instead."),
    this.getEntitiesAppendOnLightSlot()
}
getEntitiesAppendOnLightSlot() {

    const e = this.getUniqueParent();
    if (!e) return [];
    if (e  &&  e.webCADDocument) {

        const t = WebCADModelAPI.getAffectedChildIds(e.webCADDocument, this.lightSlotId),
        o = e.getMoldingEntities(),
        i = [];
        return t.forEach((e => {

            o.forEach((t => {

                t  &&  t.moldingId   == =  e  &&  i.push(t)
            }))
    })),
i
}
return []
}
dirtyGeometry() {

    super.dirtyGeometry(),
    this.getEntitiesAppendOnLightSlot().forEach((e => {

        e.dirtyGeometry()
    }))
}
dirtyMaterial(e) {

    super.dirtyMaterial(e),
    this.signalMaterialChanged.dispatch(e)
}
_getGraphicsDataFromParent(e, t) {

    e.faces.forEach(((e, o) => {

        e  &&  e.sketchModelData  &&  e.sketchModelData.documentId   == =  this.lightSlotId  &&  t.faces.set(o, e)
    })),
e.edges.forEach(((e, o) => {

    e  &&  e.sketchModelData  &&  e.sketchModelData.documentId   == =  this.lightSlotId  &&  t.edges.set(o, e)
}))
}
getGraphicsData() {

    const e = {

        faces: new Map,
        edges: new Map,
        contents: new Map
    },
t = this.getUniqueParent();
if (!t) return e;
const o = t.getGraphicsData();
return this._getGraphicsDataFromParent(o, e),
e
}
getGraphicsDataAsync() {

    const e = {

        faces: new Map,
        edges: new Map,
        contents: new Map
    },
t = this.getUniqueParent();
return t ? t.getGraphicsDataAsync().then((t => (this._getGraphicsDataFromParent(t, e), e))) : Promise.resolve(e)
}
getHost() {

    return this._host
}
assignTo(e) {

    this._host = e
}
getFaceMaterial(e) {

    const t = this.getUniqueParent();
    if (t) return t.getFaceMaterial(e)
}
applyToCustomizedModel(e) {

    if (!e) return;
    const t = {

        path: this.path
    };
e.webCADDocument  &&  delete e.webCADDocument.cachedID;
const o = WebCADModelAPI.createLightSlotV2(e.webCADDocument, t, this.parameters, this.options);
return !!(o  &&  o.lightSlotId  &&  o.isValid)  &&  (e.setWebCADDocumentQuietly(o.webCADDocument), this.options.lightSlotId = o.lightSlotId, this.options.relativeIndices = o.relativeIndices, this.dirtyGeometry(), !0)
}
updateMetadata(e) {

    this.initByMeta(e);
    const t = this.getUniqueParent();
    t  &&  (t.setWebCADDocumentQuietly(WebCADModelAPI.editLightSlot(t.webCADDocument, this.lightSlotId, this.parameters)), WebCADModelAPI.updateGraphicsDataByChild(t.webCADDocument, t._graphicsData, this.lightSlotId, !0), this.dirtyGeometry(), this.dirtyMaterial())
}
getParameters() {

    const e = this.getUniqueParent();
    if (e) {

        const t = WebCADModelAPI.getLightSlotParameters(e.webCADDocument, this.lightSlotId);
        return this.parameters.backgroundFaceNormal  &&  t  &&  t.parameters  &&  (t.parameters.backgroundFaceNormal = this.parameters.backgroundFaceNormal),
        t
    }
return {
}
}
isContentInLoop(e, t = !1) {

    if (!HSCore.Util.Layer.isInSameLayer(e, this)) return !1;
    const o = this.getUniqueParent();
    return !(!o  ||  !o.isContentInLoop(e))
}
getTopProjection() {

    const e = this.getUniqueParent().getTopProjection(!1);
    return null  ==  e ? void 0 : e.filter((e => e.docId   == =  this.lightSlotId))
}
getBottomProjection() {

    const e = this.getUniqueParent().getBottomProjection(!1);
    return null  ==  e ? void 0 : e.filter((e => e.docId   == =  this.lightSlotId))
}
getFrontProjection() {

    return this.getUniqueParent().getFrontProjection(!1).filter((e => e.docId   == =  this.lightSlotId))
}
canTransactField() {

    return !1
}
}
t.CustomizedModelLightSlot = s,
i.Entity.registerClass(HSConstants.ModelClass.CustomizedModelLightSlot, s)
}
