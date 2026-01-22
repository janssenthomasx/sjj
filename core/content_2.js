/**
 * Module: Content
 * Original ID: 72132
 * Exports: Content_IO, ContentFlagEnum, Content
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__decorate  ||  function (e, t, o, i) {

        var n,
        r = arguments.length,
        a = r < 3 ? t : null   == =  i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
        if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) a = Reflect.decorate(e, t, o, i);
        else
        for (var s = e.length - 1; s  >=  0; s--)(n = e[s])  &&  (a = (r < 3 ? n(a) : r > 3 ? n(t, o, a) : n(t, o))  ||  a);
        return r > 3  &&  a  &&  Object.defineProperty(t, o, a),
        a
    };
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Content_IO = t.ContentFlagEnum = t.Content = void 0;
const n = o(99338),
r = o(40193),
a = o(55995),
s = o(97842),
l = o(41861),
c = {

    castShadow_obsoleted: 256,
    scalable_obsoleted: 512,
    ProportionsLocked: 1024,
    transparent: 2048,
    replace: 4096,
    LengthWidthLocked: 8192
};
t.ContentFlagEnum = c,
Object.freeze(c);
class d extends n.Entity_IO {

    load(e, t, o) {

        super.load(e, t, o);
        const i = e.migrateMetadata(t, o);
        e.initByMeta(i, void 0, !0);
        const n = e;
        n.seekId = t.seekId  ||  n.seekId,
        n.__variationId = t.variationId  ||  n.seekId,
        n.__x = t.x,
        n.__y = t.y,
        n.__z = t.z,
        n.__XRotation = t.XRotation  ||  0,
        n.__YRotation = t.YRotation  ||  0,
        n.__ZRotation = t.ZRotation  ||  0,
        n.__XScale = t.XScale  ||  1,
        n.__YScale = t.YScale  ||  1,
        n.__ZScale = t.ZScale  ||  1,
        n.__isScalable = !!t.isScalable,
        n.__flip = t.flip  ||  0,
        isFinite(t.XLength)  &&  (n.__XLength = t.XLength),
        isFinite(t.YLength)  &&  (n.__YLength = t.YLength),
        isFinite(t.ZLength)  &&  (n.__ZLength = t.ZLength),
        n.topView = t.topView  ||  n.topView,
        n.modelTexture = t.modelTexture  ||  n.modelTexture,
        n.model3d = t.model3d  ||  n.model3d,
        t.poseData  &&  (n.poseData = t.poseData)
    }
}
t.Content_IO = d;
class h extends n.Entity {

    constructor(e = "") {

        super(e),
        this._seekId = "",
        this._metadata = null,
        this.__x = 0,
        this.__y = 0,
        this.__z = 0,
        this.__XLength = 1,
        this.__YLength = 1,
        this.__ZLength = 1,
        this.__isScalable = !1,
        this.__XScale = 1,
        this.__YScale = 1,
        this.__ZScale = 1,
        this.__XRotation = 0,
        this.__YRotation = 0,
        this.__ZRotation = 0,
        this.__flip = 0,
        this._materialByComponent = new Map,
        this._host = null,
        this.__contents = {
        },
    this.__variationId = "",
    this.topView = "",
    this.model3d = "",
    this.modelTexture = "",
    this.outline = [],
    this.signalMaterialChanged = new a.Signal(this),
    this._meshMaterials = void 0,
    this.defineField("isOpened", !1)
}
get contentType() {

    return this.metadata ? this.metadata.contentType  ||  l.Logger.console.assert(!1, `${
        this.tag
    }: undefined contentType!`) : l.Logger.console.assert(!1, `${
    this.tag
}: undefined metadata!`),
this.metadata  &&  this.metadata.contentType  ||  new HSCatalog.ContentType("")
}
get zIndex() {

    return this.metadata  &&  void 0  ! ==   this.metadata.zIndex ? parseInt(this.metadata.zIndex) : void 0
}
get XSize() {

    return this.XLength * this.XScale
}
get YSize() {

    return this.YLength * this.YScale
}
get ZSize() {

    return this.ZLength * this.ZScale
}
get rotation() {

    return this.ZRotation
}
set rotation(e) {

    this.ZRotation = e
}
get variationId() {

    return this.__variationId
}
set variationId(e) {

    this.__variationId = e
}
verify() {

    return !!this.metadata  &&  ((0, s.isNumber)(this.XLength)  &&  (0, s.isNumber)(this.YLength)  &&  (0, s.isNumber)(this.ZLength) ? ((0, s.isNumber)(this.__x)  ||  (this.__x = 0), (0, s.isNumber)(this.__y)  ||  (this.__y = 0), (0, s.isNumber)(this.__z)  ||  (this.__z = 0), (0, s.isNumber)(this.__XRotation)  ||  (this.__XRotation = 0), (0, s.isNumber)(this.__YRotation)  ||  (this.__YRotation = 0), (0, s.isNumber)(this.__ZRotation)  ||  (this.__ZRotation = 0), (0, s.isNumber)(this.__XScale)  ||  (this.__XScale = 1), (0, s.isNumber)(this.__YScale)  ||  (this.__YScale = 1), (0, s.isNumber)(this.__ZScale)  ||  (this.__ZScale = 1), this._host  &&  this.hasContent(this._host)  &&  this.assignTo(null), super.verify()) : (log.error(`${
        this.tag
    }: invalid size.`, "Verify.Error", !0), !1))
}
destroy() {

    this._disposed  ||  (this._host = null, this.__contents = {
    }, this._materialByComponent.clear(), this.signalMaterialChanged.dispose(), this.signalMaterialChanged = void 0, super.destroy())
}
migrateContentMetaData(e) {

    this.updateContentMetaData(e)
}
updateContentMetaData(e) {

    e ? (this.__XLength = e.XLength, this.__YLength = e.YLength, null  !=  e.ZLength  &&  (this.__ZLength = e.ZLength), this.__isScalable = e.isScalable, this.topView = e.top, this.model3d = e.model3d, this.modelTexture = e.modelTexture, this.metadata = e) : assert(!1, `${
        this.tag
    } undefined metadata.`, "HSCore.Verify.Error")
}
initByMeta(e, t, o = !1, i = !1) {

    this.updateContentMetaData(e),
    this.__variationId = e.variationId  ||  this.seekId,
    e.defaultHeight  &&  (this.__z = e.defaultHeight)
}
getMetadataFilterKeys() {

    return new Set(["id", "contentType", "unit", "defaultHeight", "top", "model", "model3d", "modelTexture", "extension", "scaleRule", "components", "userFreeData"])
}
isComponentAvailable(e) {

    return !(!this.metadata  ||  !this.metadata.components)  &&  this.metadata.components.some((function (t) {

        return t.includes(e)
    }))
}
getNormalizedComponentName(e) {

    return e
}
getComponentStorageKey(e) {

    return e
}
getComponentByStorageKey(e) {

    return e
}
getMaterial(e) {

    return this._materialByComponent.get(e)
}
_setMaterialsMap(e) {

    const t = Array.from(this._materialByComponent.keys()),
    o = Array.from(e.keys()),
    i = t.filter((e => !o.includes(e))),
    n = [];
    i.forEach((e => {

        n.push({

            component: e,
            oldMaterial: this._materialByComponent.get(e)
        }), this._materialByComponent.delete(e)
})),
o.forEach((t => {

    const o = this._materialByComponent.get(t),
    i = e.get(t);
    o  ! ==   i  &&  n.push({

        component: t,
        oldMaterial: o,
        newMaterial: i
    }), this._materialByComponent.set(t, i)
}));
for (let e = 0, t = n.length; e < t; e++) this.signalMaterialChanged.dispatch(n[e])
}
getMaterialList() {

    return Array.from(this._materialByComponent.entries())
}
flipSelf() {

    (0, s.updateField)(this, "flip", 0  ==  this.flip ? 1 : 0)
}
getIO() {

    return d.instance()
}
dealMeta(e, t) {

    let o;
    if (t.productsMap) {

        if (o = t.productsMap.get(e), !o) {

            const i = (e, t) => {

                if (!t) return null;
                if (e.id   == =  t) return e;
                if (e.productDataById)
                for (const o in e.productDataById) {

                    const n = i(e.productDataById[o], t);
                    if (n) return n
                }
            return null
        };
    t.productsMap.forEach((t => {

        const n = i(t, e);
        n  &&  (o = n)
    }))
}
if (o) return o
}
}
migrateMetadata(e, t) {

    if (!e.seekId) return log.error(`${
        this.tag
    } migrateMetadata: no seedId found in dump data '${
    JSON.stringify(e)
}'.`, "Load.Error"),
null;
let o = this.dealMeta(e.seekId, t);
if (o) return o;
let i = HSCatalog.ContentTypeEnum.Unknown;
switch (e.type) {

    case "flooring":
    i = HSCatalog.ContentTypeEnum.GeneralRug;
    break;
    case "seating":
    i = HSCatalog.ContentTypeEnum.GeneralOnTheFloor;
    break;
    case "surface":
    i = HSCatalog.ContentTypeEnum.GeneralOnTopOfOthers;
    break;
    case "wall_attachment":
    i = HSCatalog.ContentTypeEnum.GeneralAttachToWall;
    break;
    case "ceiling_attachment":
    i = HSCatalog.ContentTypeEnum.GeneralAttachToCeiling
}
const n = {

    id: e.seekId,
    seekId: e.seekId,
    contentType: i,
    unit: e.unit,
    XLength: e.XLength,
    YLength: e.YLength,
    ZLength: e.ZLength,
    isScalable: e.isScalable,
    modelTexture: e.modelTexture,
    model3d: e.model3d,
    top: e.topView
};
return o = HSCatalog.Manager.instance().getProductBySeekIdSync(e.seekId, {

    data: n
}),
t.productsMap  &&  t.productsMap.set(o.id, o),
o
}
assignTo(e) {

    this.host = e
}
getHost() {

    return this._host
}
_setHost(e) {

    const t = this._host;
    t  &&  t.removeContent  &&  t.removeContent(this.id);
    const o = e;
    o  &&  o.addContent  &&  o.addContent(this),
    this._host = e
}
isValidHost(e) {

    return !(this   == =  e  ||  e  &&  e.getHost  &&  e.getHost()   == =  this  ||  this.hasContent(e))
}
addContent(e) {

    if (!e) return !1;
    const t = this.__contents[e.id];
    if (t) return t   == =  e  ||  (l.Logger.console.assert(!1, "different content object with the same id."), !1);
    if (!this.canAddContent(e)) return !1;
    const o = Object.assign({
    }, this.__contents);
return o[e.id] = e,
this.contents = o,
!0
}
canAddContent(e) {

    return !!(e  &&  e instanceof h)  &&  e.contentType.isTypeOf([HSCatalog.ContentTypeEnum.ext_SnapedToOthers, HSCatalog.ContentTypeEnum.ext_OnTopCenterOfContent, HSCatalog.ContentTypeEnum.WaterHeaterGas])
}
removeContent(e) {

    if ("string"  ==  typeof e  &&  (e = this.__contents[e]), !e) return !1;
    const t = this.__contents[e.id];
    if (!t) return !0;
    t  ! ==   e  &&  l.Logger.console.assert(!1, "different content object with the same id.");
    const o = Object.assign({
    }, this.__contents);
return delete o[e.id],
this.contents = o,
!0
}
hasContent(e, t = !0) {

    return !!e  &&  (!!this.__contents[e.id]  ||  t  &&  Object.values(this.__contents).some((o => o.hasContent  &&  o.hasContent(e, t))))
}
_setContents(e) {

    const t = Object.values(this.__contents),
    o = Object.values(e),
    i = t.filter((e => !o.includes(e))),
    n = o.filter((e => !t.includes(e)));
    i.forEach((e => {

        this._removeContent(e)
    })),
n.forEach((e => {

    this._addContent(e)
}))
}
_addContent(e) {

    return !!this.canAddContent(e)  &&  (this.__contents[e.id]  ||  (this.__contents[e.id] = e), !0)
}
_removeContent(e) {

    return !(!e  ||  !this.__contents[e.id]  ||  (delete this.__contents[e.id], 0))
}
forEachContent(e, t) {

    e ? Object.values(this.__contents).forEach((o => {

        e.call(t, o)
    })) : l.Logger.console.assert(!1, "undefined callback")
}
modelBoundLine(e) {

    const t = this.outline.slice(0);
    let o;
    switch (e) {

        case 0:
        o = (e, t) => e.x - t.x;
        break;
        case 1:
        o = (e, t) => t.x - e.x;
        break;
        case 2:
        o = (e, t) => e.y - t.y;
        break;
        case 3:
        o = (e, t) => t.y - e.y;
        break;
        default:
        this.logger.error("modelBoundLine - incorrect parameter: " + e)
    }
return t.sort(o),
[t[0],
    t[1]]
}
forEachMaterial(e, t) {

    e  &&  (this._materialByComponent.forEach((function (o) {

        e.call(t, o)
    })), Object.keys(this.contents).forEach((o => {

    this.contents[o].forEachMaterial(e, t)
}), this))
}
isContentValid() {

    return !this.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  &&  !this.isFlagOn(HSCore.Model.EntityFlagEnum.removed)
}
static getAnimationByType(e, t) {

    return null  ==  e ? void 0 : e.find((e => e.type   == =  t))
}
}
i([(0, s.EntityField)({

        get() {

            return this._seekId  ||  (this.metadata ? this.metadata.id : "")
        },
    partialSet(e) {

        l.Logger.console.assert(!e  ||  !this.metadata  ||  !this.metadata.id  ||  e   == =  this.metadata.id, "seekId should be consistent with metadata!"), this._seekId = e
    }
})], h.prototype, "seekId", void 0),
i([(0, s.EntityField)({

        fieldValueType: r.FieldValueType.Metadata,
        get() {

            return this._metadata
        },
    partialSet(e) {

        this._metadata = e, this._seekId = ""
    }
})], h.prototype, "metadata", void 0),
i([(0, s.EntityField)()], h.prototype, "x", void 0),
i([(0, s.EntityField)()], h.prototype, "y", void 0),
i([(0, s.EntityField)()], h.prototype, "z", void 0),
i([(0, s.EntityField)()], h.prototype, "XLength", void 0),
i([(0, s.EntityField)()], h.prototype, "YLength", void 0),
i([(0, s.EntityField)()], h.prototype, "ZLength", void 0),
i([(0, s.EntityField)()], h.prototype, "isScalable", void 0),
i([(0, s.EntityField)()], h.prototype, "XScale", void 0),
i([(0, s.EntityField)()], h.prototype, "YScale", void 0),
i([(0, s.EntityField)()], h.prototype, "ZScale", void 0),
i([(0, s.EntityField)()], h.prototype, "XRotation", void 0),
i([(0, s.EntityField)()], h.prototype, "YRotation", void 0),
i([(0, s.EntityField)()], h.prototype, "ZRotation", void 0),
i([(0, s.EntityField)()], h.prototype, "flip", void 0),
i([(0, s.EntityField)()], h.prototype, "poseData", void 0),
i([(0, s.EntityField)({

        get() {

            return this._materialByComponent
        },
    partialSet(e) {

        this._setMaterialsMap(e)
    }
})], h.prototype, "materialsMap", void 0),
i([(0, s.EntityField)({

        prefix: "_",
        partialSet(e) {

            this._setHost(e)
        },
    validate(e) {

        return !e  ||  this.isValidHost(e)
    }
})], h.prototype, "host", void 0),
i([(0, s.EntityMapField)({

        partialSet(e) {

            this._setContents(e)
        },
    noTransaction: !0,
    noEvent: !0
})], h.prototype, "contents", void 0),
t.Content = h
}
