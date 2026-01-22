/**
 * Module: CustomizedModelLightBand
 * Original ID: 97922
 * Exports: CustomizedModelLightBand_IO, CustomizedModelLightBand
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedModelLightBand_IO = t.CustomizedModelLightBand = void 0;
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

super.load(e, t, o);
const i = JSON.parse(t.parameters);
e.initByMeta(i)
}
}
t.CustomizedModelLightBand_IO = a;
class s extends i.Entity {

    constructor(e = "", t = void 0) {

        super(e, t),
        this._host = void 0,
        this.metadata = {

            contentType: new HSCatalog.ContentType(HSCatalog.ContentTypeEnum.CustomizedModelLightBand)
        },
    this._parameters = {
    },
this._graphicsData = void 0,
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
get path() {

    return this.parameters.path
}
get options() {

    return this.parameters.options
}
get lightBandId() {

    return this.parameters.options ? this.parameters.options.lightBandId : ""
}
get flip() {

    return r.Logger.console.assert(this.metadata, `${
        this.tag
    }.flip: invalid metadata!`),
!(!this.metadata  ||  !this.metadata.parameters  ||  !this.metadata.parameters.flip)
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

    this.parameters = Object.assign({
    }, e.parameters),
this.parameters.options = e.options  ||  {
},
this.parameters.path = e.path,
this.metadata = {

    id: "light-band-default",
    categories: [],
    contentType: new HSCatalog.ContentType(HSCatalog.ContentTypeEnum.CustomizedModelLightBand)
}
}
dirtyMaterial() {

    super.dirtyMaterial(),
    this.signalMaterialChanged.dispatch()
}
getHost() {

    return this._host
}
assignTo(e) {

    this._host = e
}
_getGraphicsDataFromParent(e, t) {

    e.faces.forEach(((e, o) => {

        e  &&  e.sketchModelData  &&  e.sketchModelData.documentId   == =  this.lightBandId  &&  t.faces.set(o, e)
    })),
e.edges.forEach(((e, o) => {

    e  &&  e.sketchModelData  &&  e.sketchModelData.documentId   == =  this.lightBandId  &&  t.edges.set(o, e)
}))
}
getGraphicsData() {

    const e = {

        faces: new Map,
        edges: new Map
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
        edges: new Map
    },
t = this.getUniqueParent();
return t ? t.getGraphicsDataAsync().then((t => (this._getGraphicsDataFromParent(t, e), e))) : Promise.resolve(e)
}
applyToCustomizedModel(e) {

    if (!e) return;
    const t = {

        path: this.path
    },
o = WebCADModelAPI.createLightBandV2(e.webCADDocument, t, this.parameters, this.options);
return !(!o  ||  !o.lightBandId  ||  (e.setWebCADDocumentQuietly(o.webCADDocument), this.options.lightBandId = o.lightBandId, this.options.relativeIndices = o.relativeIndices, this.dirtyGeometry(), 0))
}
updateMetadata(e) {

    this.initByMeta(e);
    const t = this.getUniqueParent();
    t  &&  (t.setWebCADDocumentQuietly(WebCADModelAPI.editLightBand(t.webCADDocument, this.lightBandId, this.parameters)), WebCADModelAPI.updateGraphicsDataByChild(t.webCADDocument, t._graphicsData, this.lightBandId, !0), this.dirtyGeometry(), this.dirtyMaterial())
}
getParameters() {

    const e = this.getUniqueParent();
    if (e) {

        const t = WebCADModelAPI.getLightBandParameters(e.webCADDocument, this.lightBandId);
        return this.parameters.backgroundFaceNormal  &&  t  &&  t.parameters  &&  (t.parameters.backgroundFaceNormal = this.parameters.backgroundFaceNormal),
        t
    }
return {
}
}
isContentInLoop(e, t = !1) {

    if (!HSCore.Util.Layer.isInSameLayer(e, this)) return !1;
    const o = e.getOuterLoopPolygon(),
    i = this.getUniqueParent();
    return !(!o  ||  !HSCore.Util.Math.isPointInPolygon({

        x: i.x,
        y: i.y
    }, o, t))
}
canTransactField() {

    return !1
}
}
t.CustomizedModelLightBand = s,
i.Entity.registerClass(HSConstants.ModelClass.CustomizedModelLightBand, s)
}
