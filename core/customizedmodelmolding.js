/**
 * Module: CustomizedModelMolding
 * Original ID: 27705
 * Exports: CustomizedModelMolding_IO, CustomizedModelMolding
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
t.CustomizedModelMolding_IO = t.CustomizedModelMolding = void 0;
const n = o(14502),
r = o(24567),
a = o(55995);
class s extends n.Molding_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0],
    a = Object.assign({
    }, e.parameters);
return e.parameters.materialData  &&  (a.materialData = e.parameters.materialData.id, HSCore.Material.MaterialData.dumpMaterialData(e.parameters.materialData, i)),
r.parameters = JSON.stringify(a, ((e, t) => t  &&  t.toFixed ? Number(t.toFixed(6)) : t)),
r.profileId = e.metadata.id,
delete e.metadata.offsetX,
delete e.metadata.offsetY,
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

if (t.parameters) {

    e.parameters = JSON.parse(t.parameters),
    e.parameters.materialData  &&  "string"  ==  typeof e.parameters.materialData ? e.parameters.materialData = HSCore.Material.MaterialData.loadFromDumpById(e.parameters.materialData, o) : e.parameters.materialData  &&  (e.parameters.materialData = HSCore.Material.MaterialData.create(e.parameters.materialData));
    const i = e.parameters.options.validateNormal;
    i  &&  (e.parameters.options.validateNormal = new THREE.Vector3(i.x, i.y, i.z));
    const n = e.parameters.options.validateNormals;
    if (n) {

        const t = [];
        n.forEach((e => {

            e  &&  t.push(new THREE.Vector3(e.x, e.y, e.z))
        })),
    e.parameters.options.validateNormals = t
}
if (t.profileId  &&  o.productsMap) {

    const i = o.productsMap.get(t.profileId);
    i  &&  (e.metadata = i, delete e.metadata.offsetX, delete e.metadata.offsetY)
}
} else t.metadata  &&  e.initByMeta(JSON.parse(t.metadata));
super.load(e, t, o)
}
}
t.CustomizedModelMolding_IO = s;
class l extends n.Molding {

    constructor(e = "", t = void 0) {

        super(e, t),
        this._parameters = {
        },
    this.signalMaterialChanged = new a.Signal(this),
    this.signalWebCADDocChanged = new a.Signal(this)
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
get path() {

    return this.parameters.path
}
get wholePath() {

    return this.parameters.wholePath
}
get options() {

    return this.parameters.options
}
get moldingId() {

    return this.parameters.options ? this.parameters.options.moldingId : ""
}
get profileWidth() {

    return this.parameters.profileWidth  ||  0
}
get profileHeight() {

    return this.parameters.profileHeight  ||  0
}
get offsetX() {

    return this.parameters.offsetX  ||  0
}
get offsetY() {

    return this.parameters.offsetY  ||  0
}
get flip() {

    return !!this.parameters.flip
}
get flipVertical() {

    return !!this.parameters.flipVertical
}
get flipHorizontal() {

    return !!this.parameters.flipHorizontal
}
get materialData() {

    return this.parameters.materialData
}
set materialData(e) {

    this.parameters.materialData = e instanceof HSCore.Material.MaterialData ? e : HSCore.Material.MaterialData.create(e)
}
get keepProfileCordinate() {

    return !!this.parameters.keepProfileCordinate
}
getIO() {

    return s.instance()
}
static constructMetaData(e, t, o, i, n, r = !0, a = "", s = {
}) {

return o.keepProfileCordinate = r,
s.moldingId = a,
{

    path: e,
    wholePath: t,
    profile: o,
    flip: !!i,
    flipVertical: !!n,
    flipHorizontal: !!o.flipHorizontal,
    materialData: o.materialData instanceof HSCore.Material.MaterialData ? o.materialData : HSCore.Material.MaterialData.create(o.materialData),
    options: s
}
}
initByMeta(e) {

    if (!e  ||  !e.profile) return;
    const t = this._parseProfileMetaData(e.profile);
    t  &&  t.profileMeta  &&  (this.metadata = t.profileMeta, !this.metadata.contentType  ||  this.metadata.contentType instanceof HSCatalog.ContentType ? this.metadata.contentType  ||  (assert(!1, `${
        this.tag
    }.contentType: invalid contentType!`, "HSCore.Model.customizedmodel"), this.metadata.contentType = new HSCatalog.ContentType("")) : this.metadata.contentType = this.metadata.contentType._types ? new HSCatalog.ContentType(this.metadata.contentType._types) : new HSCatalog.ContentType(this.metadata.contentType)),
this.metadata.id  ||  (this.metadata.id = "moldingDefault"),
this.parameters = Object.assign({
}, e),
delete this.parameters.profile,
Object.assign(this.parameters, t.profileParameters),
!this.parameters  ||  !this.parameters.materialData  ||  this.parameters.materialData instanceof HSCore.Material.MaterialData  ||  (this.parameters.materialData = HSCore.Material.MaterialData.create(this.parameters.materialData)),
this.parameters.options = this.parameters.options  ||  {
}
}
getMetadataFilterKeys() {

    return null
}
_parseProfileMetaData(e) {

    let t,
    o;
    return e.data ? (o = Object.assign({
    }, e), delete o.data, t = Object.assign({
}, e.data), delete e.data.offsetX, delete e.data.offsetY, t.data  &&  (t = this._parseProfileMetaData(t).metadata)) : (t = Object.assign({
}, e), delete e.offsetX, delete e.offsetY, o = {
}),
null  !=  t.materialData  &&  (o.materialData = t.materialData),
null  !=  t.flipHorizontal  &&  (o.flipHorizontal = t.flipHorizontal),
null  !=  t.flipVertical  &&  (o.flipVertical = t.flipVertical),
null  !=  t.profileWidth  &&  (o.profileWidth = t.profileWidth),
null  !=  t.profileHeight  &&  (o.profileHeight = t.profileHeight),
void 0  ! ==   t.offsetX  &&  (o.offsetX = t.offsetX),
void 0  ! ==   t.offsetY  &&  (o.offsetY = t.offsetY),
null  !=  t.considerYRayNegate  &&  (o.considerYRayNegate = t.considerYRayNegate),
null  !=  t.keepProfileCordinate  &&  (o.keepProfileCordinate = t.keepProfileCordinate),
delete t.materialData,
delete t.flipHorizontal,
delete t.flipVertical,
delete t.profileWidth,
delete t.profileHeight,
delete t.offsetX,
delete t.offsetY,
delete t.considerYRayNegate,
delete t.keepProfileCordinate,
{

    profileMeta: t,
    profileParameters: o
}
}
getProfileFullData() {

    const e = {

        data: this.metadata.toJSON ? this.metadata.toJSON() : Object.assign({
        }, this.metadata),
    flipHorizontal: this.flipHorizontal,
    flipVertical: this.flipVertical,
    flip: this.flip,
    materialData: this.materialData instanceof HSCore.Material.MaterialData ? this.materialData.toJson() : this.materialData,
    normalTexture: this.metadata.normalTexture,
    keepProfileCordinate: this.keepProfileCordinate
};
return e.data.considerYRayNegate = this.parameters.considerYRayNegate,
e.data.profileWidth = this.parameters.profileWidth,
e.data.profileHeight = this.parameters.profileHeight,
void 0  ! ==   this.parameters.offsetX  &&  (e.data.offsetX = this.parameters.offsetX),
void 0  ! ==   this.parameters.offsetY  &&  (e.data.offsetY = this.parameters.offsetY),
e
}
dirtyGeometry() {

    super.dirtyGeometry()
}
dirtyMaterial(e) {

    super.dirtyMaterial(e),
    this.signalMaterialChanged.dispatch(e)
}
_getGraphicsDataFromParent(e, t) {

    e.faces.forEach(((e, o) => {

        e  &&  e.sketchModelData  &&  e.sketchModelData.documentId   == =  this.moldingId  &&  t.faces.set(o, e)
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

    return i(this, void 0, void 0, (function* () {

        const e = {

            faces: new Map,
            edges: new Map,
            contents: new Map
        },
    t = this.getUniqueParent();
    if (!t) return Promise.resolve(e);
    const o = yield t.getGraphicsDataAsync();
    return this._getGraphicsDataFromParent(o, e), e
}))
}
applyToCustomizedModel(e) {

    if (!this.metadata  ||  !e) return;
    const t = this.getProfileFullData(),
    o = {

        path: this.path,
        wholePath: this.wholePath
    },
i = WebCADModelAPI.addMoldingV2(e.webCADDocument, o, t, this.options);
return !!(i  &&  i.moldingId  &&  i.isValid)  &&  (e.setWebCADDocumentQuietly(i.webCADDocument), this.options.moldingId = i.moldingId, this.options.relativeIndices = i.relativeIndices, !0)
}
getMaterialData() {

    const e = this.getUniqueParent();
    if (this.options.moldingId  &&  e) {

        const t = WebCADModelAPI.getMoldingMaterialData(e.webCADDocument, this.options.moldingId);
        if (t) return HSCore.Material.MaterialData.create(t)
    }
}
updateMetadata(e) {

    this.initByMeta(e);
    const t = this.getUniqueParent(),
    o = this.getProfileFullData();
    if (t) {

        if (t.setWebCADDocumentQuietly(WebCADModelAPI.editMolding(t.webCADDocument, this.moldingId, o, this.flip, this.flipVertical)), WebCADModelAPI.updateGraphicsDataByChild(t.webCADDocument, t._graphicsData, this.moldingId), o.materialData) {

            const e = HSCore.Material.MaterialData.create(o.materialData),
            i = this.getGraphicsData(),
            n = new Map;
            i.faces.forEach(((t, o) => {

                n.set(o, e)
            })),
        t.setMoldingMaterialData(n)
    }
this.dirtyGeometry(),
this.dirtyMaterial()
}
}
getParameters() {

    const e = this.getUniqueParent();
    return e ? WebCADModelAPI.getMoldingParameters(e.webCADDocument, this.moldingId) : {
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
t.CustomizedModelMolding = l,
r.Entity.registerClass(HSConstants.ModelClass.CustomizedModelMolding, l)
}
