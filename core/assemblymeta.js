/**
 * Module: AssemblyMeta
 * Original ID: 14672
 * Exports: AssemblyMeta, MetadataEnum, DocumentStatus, FloorplanVersion, FloorplanMeta, Metadata
 */

(e, t) => {

    "use strict";
    var o,
    i,
    n;
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AssemblyMeta = t.MetadataEnum = t.DocumentStatus = t.FloorplanVersion = t.FloorplanMeta = t.Metadata = void 0,
function (e) {

    e.designName = "name",
    e.description = "description",
    e.documentStatus = "status",
    e.attributes = "attributes",
    e.designId = "",
    e.threeDThumbnail = "",
    e.userId = "",
    e.meta = "",
    e.image3d = "image3d",
    e.image2d = "image2d",
    e.versionId = "",
    e.assetType = "assetType",
    e.mainAssetId = "mainAssetId",
    e.originalAccessoryAssetId = "originalAccessoryAssetId",
    e.newAccessoryAssetId = "newAccessoryAssetId",
    e.removedAccessoryAssetId = "removedAccessoryAssetId",
    e.designVersion = "designVersion",
    e.address = "address",
    e.basicAttributes = "basicAttributes",
    e.originApartmentId = "originApartmentId"
}(o  ||  (o = {
})),
t.MetadataEnum = o,
function (e) {

    e[e.Private = 0] = "Private",
    e[e.Public = 1] = "Public",
    e[e.Deleted = 2] = "Deleted",
    e[e.Readonly = 5] = "Readonly"
}(i  ||  (i = {
})),
t.DocumentStatus = i,
function (e) {

    e.magic = "u6tklt3u60yg",
    e.version = "1.11",
    e.unit = "meter",
    e.keywords = "Homestyler web designer editor",
    e.customizationVersion = "0.2"
}(n  ||  (n = {
})),
t.FloorplanMeta = n;
const r = {

    MIN: "0.1",
    MAX: n.version
};
var a;
t.FloorplanVersion = r,
Object.freeze(r),
function (e) {

    e.version = "0.1",
    e.origin = "Floorplan web editor",
    e.magic = "171bd2f43d70",
    e.unit = "cm"
}(a  ||  (a = {
})),
t.AssemblyMeta = a;
class s {

    constructor() {

        this._metadataMap = new Map,
        this._attributes = new Map,
        this._changedValues = new Map,
        this._changedAttributes = new Map,
        this._flushCallbacks = [],
        this.init()
    }
init() {

    this._metadataMap.clear(),
    this._attributes.clear(),
    this._changedValues.clear(),
    this._changedAttributes.clear(),
    this._flushCallbacks = [],
    this._metadataMap.set("designId", ""),
    this._metadataMap.set("designName", ""),
    this._metadataMap.set("threeDThumbnail", ""),
    this._metadataMap.set("description", ""),
    this._metadataMap.set("documentStatus", i.Private),
    this._metadataMap.set("userId", ""),
    this._metadataMap.set("versionId", ""),
    this._metadataMap.set("originApartmentId", ""),
    this.set("magic", n.magic),
    this.set("activeView", "svg"),
    this.set("cameraMode2d", "plane"),
    this.set("cameraMode3d", HSCore.Model.CameraTypeEnum.OrbitView)
}
reset() {

    this._metadataMap.clear(),
    this._attributes.clear(),
    this._changedValues.clear(),
    this._changedAttributes.clear(),
    this._flushCallbacks = [],
    this.set("designId", ""),
    this.set("designName", ""),
    this.set("threeDThumbnail", ""),
    this.set("description", ""),
    this.set("documentStatus", i.Private),
    this.set("magic", n.magic),
    this.set("userId", ""),
    this.set("versionId", ""),
    this.set("originApartmentId", ""),
    this.set("activeView", "svg"),
    this.set("cameraMode2sd", "plane"),
    this.set("cameraMode3d", HSCore.Model.CameraTypeEnum.OrbitView)
}
get(e) {

    if (!e) return;
    if ("attributes"   == =  e) {

        const e = {
        };
    return this._attributes.forEach(((t, o) => {

        e[o] = t
    })),
e
}
let t = this._metadataMap.get(e);
return void 0   == =  t  &&  (t = this._attributes.get(e)),
t
}
delete(e, t) {

    if (!e) return;
    let o = !1;
    if ("attributes"   == =  e  &&  t) o = this._attributes.delete(t),
    o  &&  this._changedAttributes.set(t, void 0);
    else {

        if (o = this._metadataMap.delete(e), o) return this._changedValues.set(e, void 0),
        o;
        if (o = this._attributes.delete(e), o) return this._changedAttributes.set(e, void 0),
        o
    }
return o
}
set(e, t) {

    if (!e) return;
    const i = this._metadataMap.get(e);
    i  &&  i   == =  t  ||  ("attributes"   == =  e ? Object.keys(t).forEach((e => {

        this.setAttribute(e, t[e])
    }), this) : void 0  ! ==   o[e] ? this.setValue(e, t) : this.setAttribute(e, t))
}
setValue(e, t) {

    e  &&  this._metadataMap.get(e)  ! ==   t  &&  (void 0   == =  t ? (this._metadataMap.delete(e), this._changedValues.set(e, void 0)) : (this._metadataMap.set(e, t), this._changedValues.set(e, t)))
}
setAttribute(e, t) {

    e  &&  this._attributes.get(e)  ! ==   t  &&  (void 0   == =  t ? (this._attributes.delete(e), this._changedAttributes.set(e, void 0)) : (this._attributes.set(e, t), this._changedAttributes.set(e, t)))
}
toObject() {

    const e = {
    },
t = {
};
return this._metadataMap.forEach(((t, o) => {

    e[o] = t
})),
this._attributes.forEach(((e, o) => {

    t[o] = e
})),
e.attributes = t,
e
}
fromObject(e) {

    const t = (e = e  ||  {
    }).attributes  ||  {
};
return Object.keys(e).forEach((t => {

    "attributes"  ! ==   t  &&  this.setValue(t, e[t])
}), this),
Object.keys(t).forEach((e => {

    this.setAttribute(e, t[e])
}), this),
this
}
load(e) {

    const t = s.getDesignMeta(void 0, e);
    return this.fromObject(t)
}
flush() {

    if (this._changedValues.size > 0  ||  this._changedAttributes.size > 0) {

        const e = {

            attributes: void 0
        };
    this._changedValues.forEach(((t, o) => {

        e[o] = t
    }));
const t = {
};
return this._changedAttributes.forEach(((e, o) => {

    t[o] = e
})),
e.attributes = t,
HSCore.Doc.getDocManager().signalMetadataChanged.dispatch(e),
this._changedValues.clear(),
this._changedAttributes.clear(),
this._flushCallbacks.length ? Promise.all(this._flushCallbacks) : Promise.resolve([])
}
return Promise.resolve([])
}
registerFlushCallback(e) {

    this._flushCallbacks.push(e)
}
unregisterFlushCallback(e) {

    this._flushCallbacks.xRemove(e)
}
static getDesignMeta(e, t) {

    const o = Object.assign({
    }, t),
i = {

    designId: e,
    designName: o.name,
    description: o.description,
    documentStatus: o.status,
    image3d: o.meta  &&  o.meta.image  &&  o.meta.image.url,
    userId: o.userId,
    designVersion: o.versionId,
    meta: {

        image2d: void 0,
        bom: void 0
    },
image2d: void 0,
newAccessoryAssetId: void 0,
originalAccessoryAssetId: void 0,
removedAccessoryAssetId: void 0,
attributes: void 0,
address: void 0,
basicAttributes: void 0,
originApartmentId: ""
};
t.meta  &&  (t.meta.image2d  &&  (i.meta.image2d = t.meta.image2d, i.image2d = t.meta.image2d.url), t.meta.bom  &&  (i.meta.bom = t.meta.bom)),
t.newAccessoryAssetId  &&  (i.newAccessoryAssetId = t.newAccessoryAssetId),
t.originalAccessoryAssetId  &&  (i.originalAccessoryAssetId = t.originalAccessoryAssetId),
t.removedAccessoryAssetId  &&  (i.removedAccessoryAssetId = t.removedAccessoryAssetId),
t.address  &&  (i.address = t.address),
t.basicAttributes  &&  (i.basicAttributes = t.basicAttributes),
t.originApartmentId  &&  (i.originApartmentId = t.originApartmentId);
try {

    t.attributes[0].free ? i.attributes = JSON.parse(t.attributes[0].free[0]) : i.attributes = JSON.parse(t.attributes)
} catch (e) {

}
return i
}
}
t.Metadata = s
}
