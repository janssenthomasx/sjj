/**
 * Module: Content
 * Original ID: 20551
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
const n = o(55256),
r = o(67171),
a = o(24567),
s = o(40193),
l = o(55995),
c = o(97842),
d = o(61439),
h = o(62266),
u = o(41861),
g = {

    castShadow_obsoleted: 256,
    scalable_obsoleted: 512,
    ProportionsLocked: 1024,
    transparent: 2048,
    replace: 4096,
    LengthWidthLocked: 8192,
    dragOn: 16384,
    uepointflag: 32768
};
var p;
t.ContentFlagEnum = g,
Object.freeze(g),
function (e) {

    e[e.Above = 0] = "Above",
    e[e.Embed = 1] = "Embed",
    e[e.Under = 2] = "Under"
}(p  ||  (p = {
}));
class f extends a.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    var n;
    let r = super.dump(e, void 0, o, i);
    const a = r[0],
    s = e,
    l = s.metadata;
    if (i.productsMap  &&  l  &&  l.id) {

        let e = l;
        i.shallowSaveMeta  &&  !HSCore.Util.Entity.deepSaveMeta(s)  &&  (e = {

            id: l.id,
            seekId: l.seekId  ||  l.id
        }),
    i.productsMap.set(e.id, e)
}
a.seekId = s.seekId,
s.assemblySeekId  &&  (a.assemblySeekId = s.assemblySeekId),
s.variationId  &&  s.variationId  ! ==   s.seekId  &&  (a.variationId = s.variationId),
s.parentSeekId  &&  (a.parentSeekId = s.parentSeekId),
a.x = s.__x,
a.y = s.__y,
a.z = s.__z,
s.__XRotation  &&  (a.XRotation = s.__XRotation),
s.__YRotation  &&  (a.YRotation = s.__YRotation),
s.__ZRotation  &&  (a.ZRotation = s.__ZRotation),
1  ! ==   s.__XScale  &&  (a.XScale = s.__XScale),
1  ! ==   s.__YScale  &&  (a.YScale = s.__YScale),
1  ! ==   s.__ZScale  &&  (a.ZScale = s.__ZScale),
s.__isScalable  &&  (a.isScalable = s.__isScalable),
s.__flip  &&  (a.flip = s.__flip),
a.XLength = s.__XLength,
a.YLength = s.__YLength,
a.ZLength = s.__ZLength,
a.followParentAnimation = s.__followParentAnimation,
a.topView = s.topView,
a.modelTexture = s.modelTexture,
a.model3d = s.model3d,
a.displayName = s.displayName,
a.installType = s.installType,
s._host  &&  (a.host = s._host.id);
const c = {
};
return s._materialByComponent.forEach(((e, o) => {

    if (e) {

        if (i.productsMap  &&  e.metadata) {

            const t = !i.shallowSaveMeta  ||  HSCore.Util.Entity.deepSaveMeta(e) ? e.metadata : {

                id: e.metadata.id,
                seekId: e.metadata.seekId
            };
        i.productsMap.set(e.seekId, t)
    }
r = r.concat(e.dump(t)), c[s.getComponentStorageKey(o)] = e.id
}
})),
Object.keys(c).length > 0  &&  (a.materials = c),
s.__poseData  &&  (a.poseData = s.__poseData),
a.skeletonSegs = null   == =  (n = s.__skeletonSegs)  ||  void 0   == =  n ? void 0 : n.map((e => e.dump())),
t  &&  t(r, s),
r
}
load(e, t, o) {

    var i;
    super.load(e, t, o);
    const r = e.migrateMetadata(t, o);
    e.initByMeta(r, void 0, !0);
    const s = e;
    s.seekId = t.seekId  ||  s.seekId,
    s.__assemblySeekId = t.assemblySeekId  ||  s.assemblySeekId,
    s.__variationId = t.variationId  ||  s.seekId,
    s.__x = t.x,
    s.__y = t.y,
    s.__z = t.z,
    s.__XRotation = t.XRotation  ||  0,
    s.__YRotation = t.YRotation  ||  0,
    s.__ZRotation = t.ZRotation  ||  0,
    s.__XScale = t.XScale  ||  1,
    s.__YScale = t.YScale  ||  1,
    s.__ZScale = t.ZScale  ||  1,
    s.__isScalable = !!t.isScalable,
    s.__flip = t.flip  ||  0,
    s.__displayName = t.displayName  ||  (null   == =  (i = s.metadata)  ||  void 0   == =  i ? void 0 : i.name),
    s.__followParentAnimation = t.followParentAnimation,
    isFinite(t.XLength)  &&  (s.__XLength = t.XLength),
    isFinite(t.YLength)  &&  (s.__YLength = t.YLength),
    isFinite(t.ZLength)  &&  (s.__ZLength = t.ZLength),
    s.topView = t.topView  ||  s.topView,
    s.modelTexture = t.modelTexture  ||  s.modelTexture,
    s.model3d = t.model3d  ||  s.model3d,
    t.materials  &&  Object.entries(t.materials).forEach((([e, t]) => {

        const i = a.Entity.loadFromDumpById(t, o);
        if (!i) return;
        const n = s.getComponentByStorageKey(e);
        if (i) {

            const e = o.productsMap ? o.productsMap.get(i.seekId) : void 0;
            e  &&  (i.metadata = e, HSCore.Material.Manager.instance().setMetaData(e)), HSCore.Util.Version.isEarlierThan(o.version, "0.21")  &&  (i.initTileSize_x = 1, i.initTileSize_y = 1), s._materialByComponent.set(n, i)
        } else s._materialByComponent.delete(n)
})),
t.poseData  &&  (s.poseData = t.poseData),
t.skeletonSegs  &&  (s.__skeletonSegs = t.skeletonSegs.map((e => e.type   == =  n.EN_GEO_ELEMENT_TYPE.EN_ARC_2D ? (new n.Arc2d).load(e) : (new n.Line2d).load(e)))),
t.installType  &&  (s.__installType = t.installType),
(s.Class   == =  HSConstants.ModelClass.NgContent  ||  s instanceof HSCore.Model.Opening  &&  !s.supportPM())  &&  s.verifyAndUpdateContentSize()
}
migrateLoad(e, t, o) {

    super.migrateLoad(e, t, o);
    const i = e;
    t.materials  &&  Object.entries(t.materials).forEach((([e, t]) => {

        const n = a.Entity.loadFromDumpById(t, o);
        if (!n) return;
        const r = i.getComponentByStorageKey(e);
        if (n) {

            const e = o.productsMap ? o.productsMap.get(n.seekId) : void 0;
            e  &&  (n.metadata = e, HSCore.Material.Manager.instance().setMetaData(e)), HSCore.Util.Version.isEarlierThan(o.version, "0.21")  &&  (n.initTileSize_x = 1, n.initTileSize_y = 1), i._materialByComponent.set(r, n)
        } else i._materialByComponent.delete(r)
})),
t.poseData  &&  (i.poseData = t.poseData),
t.skeletonSegs  &&  (i.__skeletonSegs = t.skeletonSegs.map((e => e.type   == =  n.EN_GEO_ELEMENT_TYPE.EN_ARC_2D ? (new n.Arc2d).load(e) : (new n.Line2d).load(e)))),
(i.Class   == =  HSConstants.ModelClass.NgContent  ||  i instanceof HSCore.Model.Opening  &&  !i.supportPM())  &&  i.verifyAndUpdateContentSize()
}
}
t.Content_IO = f;
class m extends a.Entity {

    constructor(e = "", t) {

        super(e, t),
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
        this.__group = null,
        this.__displayName = "",
        this._host = null,
        this.__contents = {
        },
    this.__followParentAnimation = void 0,
    this.__variationId = "",
    this.topView = "",
    this.model3d = "",
    this.modelTexture = "",
    this.outline = [],
    this.signalMaterialChanged = new l.Signal(this),
    this.signalHostChanged = new l.Signal(this),
    this._meshMaterials = void 0,
    this.defineField("isOpened", !1)
}
static create(e) {

    if (!e  ||  !e.contentType) return log.error(`Content.create: invalid input metadata '${
        JSON.stringify(e)
    }'.`, "HSCore.CreateEntity.Error"),
null;
const t = new m;
return t.initByMeta(e, void 0, !1, !0),
t
}
get contentType() {

    return this.metadata ? this.metadata.contentType  ||  u.Logger.console.assert(!1, `${
        this.tag
    }: undefined contentType!`) : u.Logger.console.assert(!1, `${
    this.tag
}: undefined metadata!`),
this.metadata  &&  this.metadata.contentType  ||  new r.ContentType("")
}
get zIndex() {

    return this.metadata  &&  void 0  ! ==   this.metadata.zIndex ? parseInt(this.metadata.zIndex) : void 0
}
get parentSeekId() {

    if (!this.group) return "";
    const e = this.group.seekId;
    return "none"  ! ==   e ? e : ""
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

    return !!this.metadata  &&  ((0, c.isNumber)(this.XLength)  &&  (0, c.isNumber)(this.YLength)  &&  (0, c.isNumber)(this.ZLength) ? ((0, c.isNumber)(this.__x)  ||  (this.__x = 0), (0, c.isNumber)(this.__y)  ||  (this.__y = 0), (0, c.isNumber)(this.__z)  ||  (this.__z = 0), (0, c.isNumber)(this.__XRotation)  ||  (this.__XRotation = 0), (0, c.isNumber)(this.__YRotation)  ||  (this.__YRotation = 0), (0, c.isNumber)(this.__ZRotation)  ||  (this.__ZRotation = 0), (0, c.isNumber)(this.__XScale)  ||  (this.__XScale = 1), (0, c.isNumber)(this.__YScale)  ||  (this.__YScale = 1), (0, c.isNumber)(this.__ZScale)  ||  (this.__ZScale = 1), this._host  &&  this.hasContent(this._host)  &&  this.assignTo(null), super.verify()) : (log.error(`${
        this.tag
    }: invalid size.`, "HSCore.Verify.Error", !0), !1))
}
verifyAndUpdateContentSize() {

    if (!this.metadata) return;
    const e = this.XLength * this.XScale,
    t = this.YLength * this.YScale,
    o = this.ZLength * this.ZScale;
    void 0   == =  this.metadata.XLength  ||  HSCore.Util.Math.nearlyEquals(this.metadata.XLength, this.XLength)  ||  (this.__XLength = this.metadata.XLength, this.__XScale = e / this.XLength),
    void 0   == =  this.metadata.YLength  ||  HSCore.Util.Math.nearlyEquals(this.metadata.YLength, this.YLength)  ||  (this.__YLength = this.metadata.YLength, this.__YScale = t / this.YLength),
    void 0   == =  this.metadata.ZLength  ||  HSCore.Util.Math.nearlyEquals(this.metadata.ZLength, this.ZLength)  ||  (this.__ZLength = this.metadata.ZLength, this.__ZScale = o / this.ZLength)
}
destroy() {

    this._disposed  ||  (this._host = null, this.__contents = {
    }, this._materialByComponent.clear(), this.signalMaterialChanged.dispose(), this.signalMaterialChanged = void 0, super.destroy())
}
migrateContentMetaData(e) {

    this.updateContentMetaData(e)
}
updateContentMetaData(e) {

    e ? (this.__XLength = e.XLength, this.__YLength = e.YLength, null  ! ==   e.ZLength  &&  (this.__ZLength = e.ZLength), this.__isScalable = e.isScalable, this.topView = e.top, this.model3d = e.model3d, this.modelTexture = e.modelTexture, this.metadata = e) : assert(!1, `${
        this.tag
    } undefined metadata.`, "HSCore.Model.Update")
}
initByMeta(e, t, o = !1, i = !1) {

    this.updateContentMetaData(e),
    this.__variationId = e.variationId  ||  this.seekId,
    e.defaultHeight  &&  (this.__z = e.defaultHeight),
    e.name  &&  (this.__displayName = e.name);
    const n = r.Util.getAttributeById(e, "attr-basin-default-install-type", "array", []);
    n.length > 0  &&  (this.__installType = this._convertIdToBasinType(n[0].id)),
    i  &&  this.setDefaultMaterial()
}
_convertIdToBasinType(e) {

    switch (e) {

        case "default-install-type-above":
        return p.Above;
        case "default-install-type-middle":
        return p.Embed;
        case "default-install-type-under":
        return p.Under;
        default:
        return
    }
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
setMaterial(e, t) {

    const o = this._materialByComponent.get(e);
    if (t  &&  !(t instanceof HSCore.Material.Material)) {

        const e = new HSCore.Material.Material;
        if (e.set(t), !e.metadata) {

            const t = HSCore.Material.Manager.instance().getMetaData(e.seekId);
            t  &&  (e.metadata = t)
        }
    t = e
}
if (t   == =  o) return;
const i = new Map(this._materialByComponent);
t ? i.set(e, t) : i.delete(e),
this.materialsMap = i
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
onFieldChanged(e, t, o) {

    if (["x", "y", "z"].includes(e)) this.moveAttachedContents(e, t, void 0, o - t),
    this.dirtyPosition(),
    this.verifyFaceMoldingAffect();
    else if ("ZRotation"  ! ==   e  ||  this.contentType.isTypeOf(r.ContentTypeEnum.BayWindow)  &&  this.contentType.isTypeOf(r.ContentTypeEnum.POrdinaryWindow)) ["XRotation",
        "YRotation",
        "ZRotation",
        "flip"].includes(e) ? (this.dirtyPosition(), this.verifyFaceMoldingAffect()) : ["XLength",
        "XLength",
        "XLength"].includes(e) ? (this.dirtyGeometry(), this.verifyFaceMoldingAffect()) : ["XScale",
        "YScale",
        "ZScale"].includes(e) ? ("ZScale"   == =  e  &&  this.moveAttachedContents("z", (t - o) * this.ZLength + this.z), this.dirtyGeometry(), this.verifyFaceMoldingAffect()) : this.dirty();
    else {

        const e = this.getHost();
        let i = {

            x: this.x,
            y: this.y
        };
    this.isFlagOff(HSCore.Model.EntityFlagEnum.selected)  &&  e instanceof m  &&  (i = {

        x: e.x,
        y: e.y
    }),
this.rotateAttachedContents(o - t, i),
this.dirtyPosition(),
this.verifyFaceMoldingAffect()
}
super.onFieldChanged(e, t, o)
}
flipSelf() {

    this.flip = 0   == =  this.flip ? 1 : 0
}
mirror(e) {

    const t = e.transLen;
    e.type   == =  d.MirrorType.Horizontal ? (this.ZRotation = -this.ZRotation, this.x = t - this.x) : (this.ZRotation = 180 - this.ZRotation, this.y = t - this.y),
    this.flipSelf(),
    this.dirtyPosition()
}
translate(e) {

    this.x  +=  e.x,
    this.y  +=  e.y,
    this.z  +=  e.z,
    this.dirtyPosition()
}
moveAttachedContents(e, t = 0, o, i) {

    const n = this[e] - t;
    HSCore.Util.Math.isZero(n)  ||  this.forEachContent((function (t) {

        t.moveAlongAxis(e, n)
    }), this)
}
rotateAttachedContents(e, t) {

    if (HSCore.Util.Math.isZero(e)) return;
    const o = t  ||  {

        x: this.x,
        y: this.y
    };
this.forEachContent((t => {

    t.rotateAround(o, e)
}))
}
moveAlongAxis(e, t) {

    let o = this[e];
    o  +=  t,
    this[e] = o
}
rotateAround(e, t) {

    const o = HSCore.Util.Math.rotatePointCW(e, this, t);
    this.rotation = (this.rotation + t) % 360,
    this.x = o.x,
    this.y = o.y
}
getIO() {

    return f.instance()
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
}'.`, "HSCore.Load.Error"),
null;
let o = this.dealMeta(e.seekId, t);
if (o) return o;
let i = r.ContentTypeEnum.Unknown;
switch (e.type) {

    case "flooring":
    i = r.ContentTypeEnum.GeneralRug;
    break;
    case "seating":
    i = r.ContentTypeEnum.GeneralOnTheFloor;
    break;
    case "surface":
    i = r.ContentTypeEnum.GeneralOnTopOfOthers;
    break;
    case "wall_attachment":
    i = r.ContentTypeEnum.GeneralAttachToWall;
    break;
    case "ceiling_attachment":
    i = r.ContentTypeEnum.GeneralAttachToCeiling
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
return o = r.Manager.instance().getProductBySeekIdSync(e.seekId, {

    data: n
}),
t.productsMap  &&  t.productsMap.set(o.id, o),
o
}
assignTo(e) {

    this.host = e,
    this.verifyFaceMoldingAffect()
}
verifyFaceMoldingAffect() {

    this.host instanceof HSCore.Model.Face  &&  HSCore.Util.Molding.isAffectBaseboardContent(this)  &&  h.BaseboardTopoPather.faceDirty(this.host)
}
getHost() {

    return this.host
}
_getHost() {

    return this._host
}
_setHost(e) {

    const t = this._host;
    t  &&  t.removeContent  &&  t.removeContent(this.id);
    const o = e;
    o  &&  o.addContent  &&  o.addContent(this),
    this._host = e,
    this.signalHostChanged.dispatch()
}
isValidHost(e) {

    return !(this   == =  e  ||  e  &&  e.getHost  &&  e.getHost()   == =  this  ||  this.hasContent(e))
}
getParentRoom() {

    let e = this.getHost();
    e instanceof HSCore.Model.Wall  &&  (e = HSCore.Util.Face.getHostFaceFromWall(e, this));
    const t = HSCore.Doc.getDocManager().geometryManager.getFaceRoomInfo(e);
    if (t) return t.floor
}
setContents(e) {

    this.contents = e
}
addContent(e) {

    if (!e) return !1;
    const t = this.__contents[e.id];
    if (t) return t   == =  e  ||  (u.Logger.console.assert(!1, "different content object with the same id."), !1);
    if (!this.canAddContent(e)) return !1;
    const o = Object.assign({
    }, this.__contents);
return o[e.id] = e,
this.contents = o,
!0
}
canAddContent(e) {

    return !!(e  &&  e instanceof m)  &&  e.contentType.isTypeOf([r.ContentTypeEnum.ext_SnapedToOthers, r.ContentTypeEnum.ext_OnTopCenterOfContent, r.ContentTypeEnum.WaterHeaterGas])
}
removeContent(e) {

    if ("string"  ==  typeof e  &&  (e = this.__contents[e]), !e) return !1;
    const t = this.__contents[e.id];
    if (!t) return !0;
    t  ! ==   e  &&  u.Logger.console.assert(!1, "different content object with the same id.");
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
    })) : u.Logger.console.assert(!1, "undefined callback")
}
refreshBoundInternal() {

    const e = {

        x: 0,
        y: 0
    },
t = this.boundInternal;
t.reset();
const o = HSCore.Util.Math.Vec2.fromCoordinate(this),
i = HSCore.Util.Math.rotatePointCW(e, {

    x: -this.XSize / 2,
    y: this.YSize / 2
}, this.rotation).add(this),
n = HSCore.Util.Math.rotatePointCW(e, {

    x: this.XSize / 2,
    y: this.YSize / 2
}, this.rotation).add(this);
this.outline[3] = i,
this.outline[2] = n,
this.outline[1] = {

    x: 2 * o.x - i.x,
    y: 2 * o.y - i.y
},
this.outline[0] = {

    x: 2 * o.x - n.x,
    y: 2 * o.y - n.y
};
for (let e = 0; e < 4; ++e) t.appendPoint(this.outline[e])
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
resize(e, t, o) {

    this.XScale = e / this.XLength,
    this.YScale = t / this.YLength,
    this.ZScale = o / this.ZLength
}
getRotateQuaternion() {

    const e = new THREE.Euler;
    e.set(THREE.Math.degToRad(-this.XRotation), THREE.Math.degToRad(-this.YRotation), THREE.Math.degToRad(-this.ZRotation), "ZYX");
    const t = new THREE.Quaternion;
    return t.setFromEuler(e),
    t
}
getLocalToWorldMatrix() {

    const e = this.getRotateQuaternion(),
    t = new THREE.Vector3(this.x, this.y, this.z),
    o = new THREE.Vector3(this.XScale, this.YScale, this.ZScale),
    i = new THREE.Matrix4;
    return i.compose(t, e, o),
    i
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
isContentInLoop(e, t = !1) {

    if (!HSCore.Util.Layer.isInSameLayer(e, this)) return !1;
    const o = HSCore.Doc.getDocManager().geometryManager.getFaceRoomInfo(e),
    i = o  &&  o.loop,
    n = i  &&  i.loopPath;
    return !!n  &&  HSCore.Util.Math.isPointInPolygon({

        x: this.x,
        y: this.y
    }, n, t)
}
isContentInRoom(e, t = !1) {

    var o;
    if (!e) return !1;
    if (!(e instanceof HSCore.Model.Face)) return assert(!1, `invalid arg ${
        e.tag
    }.`, "HSCore.Model"),
!1;
if (!HSCore.Util.Layer.isInSameLayer(e, this)) return !1;
if ((this.contentType.isTypeOf(r.ContentTypeEnum.Wainscot)  ||  this.contentType.isTypeOf(r.ContentTypeEnum.CustomizedWainscot))  &&  this.host  &&  this.host instanceof HSCore.Model.Face  &&  1   == =  this.host.roomInfos.length  &&  1   == =  this.host.roomInfos[0].floors.length  &&  this.host.roomInfos[0].floors[0]   == =  e) return !0;
const i = null   == =  (o = e.getOuterLoop())  ||  void 0   == =  o ? void 0 : o.toDiscretePolygon();
if (!i) return !1;
const n = HSCore.Util.Content.getContentPosSize(this),
a = {

    x: n.x,
    y: n.y
};
return HSCore.Util.Math.isValidPoint(a)  &&  HSCore.Util.Math.isPointInPolygon(a, i, t)
}
modelSpaceToLocalSpace(e) {

    const t = e.x  ||  0,
    o = e.y  ||  0,
    i = e.z  ||  0,
    n = t - this.x,
    r = o - this.y,
    a = i - this.z,
    s = HSCore.Util.Math.rotatePointCW({

        x: 0,
        y: 0
    }, {

    x: n,
    y: r
}, -this.rotation);
return {

    x: s.x,
    y: s.y,
    z: a
}
}
localSpaceToModelSpace(e) {

    const t = e.x  ||  0,
    o = e.y  ||  0,
    i = e.z  ||  0,
    n = HSCore.Util.Math.rotatePointCW({

        x: 0,
        y: 0
    }, {

    x: t,
    y: o
}, this.rotation);
return {

    x: this.x + n.x,
    y: this.y + n.y,
    z: this.z + i
}
}
getObjectNames() {

    const e = this.metadata.extension.objInfo,
    t = this.metadata.scaleRule  &&  this.metadata.scaleRule.data;
    if (t) {

        const e = [];
        if (!t.meshes) return e;
        const o = Object.values(t.meshes).find((e => "cbnt_body"   == =  e.ovrd_mtl));
        return o  &&  e.push(o.ovrd_mtl),
        e
    }
if (e.bounding) {

    const t = Object.values(e.bounding);
    if (t.length > 0  &&  t[0].obj_name) return [t[0].obj_name]
}
return e.objectNames
}
setDefaultMaterial() {

    var e;
    const t = null   == =  (e = this.metadata)  ||  void 0   == =  e ? void 0 : e.extension;
    if (!t) return;
    const o = t.references,
    i = t.objInfo;
    if (!o  ||  !i) return;
    const n = this.getObjectNames(),
    r = n  &&  n[0];
    if (!r) return;
    const a = o.find((e => !!e.product  &&  !!e.tags  &&  "default_material"   == =  e.tags[0]));
    if (!a) return;
    const s = HSCore.Material.Material.create(a.product);
    this.setMaterial(r, s)
}
static getAnimationByType(e, t) {

    return null  ==  e ? void 0 : e.find((e => e.type   == =  t))
}
equals(e) {

    if (DEBUG  &&  u.Logger.console.assert(!1, "Content.equals is not properly implemented!"), !(e instanceof HSCore.Model.Vertex)) return !1;
    const t = HSConstants.Constants.TOLERANCE;
    return Math.abs(this.x - e.x) < t  &&  Math.abs(this.y - e.y) < t  &&  Math.abs(this.z - e.z) < t
}
onDirty(e) {

    this._boundDirty = !0
}
_snapToContentOnDirection(e, t, o, i) {

    const n = .001,
    r = this.outline.map((e => GeLib.VectorUtils.toTHREEVector3(e))),
    a = i ? r[1].clone().sub(r[0]).normalize() : r[2].clone().sub(r[1]).normalize(),
    s = e.outline.map((e => GeLib.VectorUtils.toTHREEVector3(e))),
    l = i ? s[1].clone().sub(s[0]).normalize() : s[2].clone().sub(s[1]).normalize(),
    c = GeLib.VectorUtils.isNormalParallel(a, l, n),
    d = GeLib.VectorUtils.isNormalPerpendicular(a, l, n);
    if (!c  &&  !d) return;
    let h = !1;
    c  &&  GeLib.VectorUtils.isNormalSameDirection(a, l, n)  &&  (h = !0);
    let u = !1;
    d  &&  GeLib.VectorUtils.isOnLeft(l, a)  &&  (u = !0);
    const g = new THREE.Vector3(e.x, e.y, 0),
    p = new THREE.Vector3(this.x, this.y, 0),
    f = g.clone().sub(p).normalize().dot(a);
    let m,
    y,
    _ = !0;
    GeLib.MathUtils.smaller(f, 0)  &&  (_ = !1),
    i ? (m = _ ? [r[1], r[2]] : [r[3], r[0]], y = h ? _ ? [s[3], s[0]] : [s[1], s[2]] : c ? _ ? [s[1], s[2]] : [s[3], s[0]] : u ? _ ? [s[2], s[3]] : [s[0], s[1]] : _ ? [s[0], s[1]] : [s[2], s[3]]) : (m = _ ? [r[2], r[3]] : [r[0], r[1]], y = h ? _ ? [s[0], s[1]] : [s[2], s[3]] : c ? _ ? [s[2], s[3]] : [s[0], s[1]] : u ? _ ? [s[3], s[0]] : [s[1], s[2]] : _ ? [s[1], s[2]] : [s[3], s[0]]);
    const C = y[0].clone().sub(m[0]).dot(a);
    if (t(Math.abs(C))) {

        const e = a.clone().multiplyScalar(C);
        o ? o([e.x, e.y]) : (this.x  +=  e.x, this.y  +=  e.y)
    }
}
snapTo(e, t) {

    const o = (e, t) => {

        t = t  ||  .1;
        const o = Math.abs(e);
        return o > 0  &&  o < t
    };
{

    let i = .3;
    this.contentType  &&  this.contentType.isTypeOf([r.ContentTypeEnum.Switch, r.ContentTypeEnum.Socket]) ? i = .02 : this.contentType  &&  (this.contentType.isTypeOf(r.ContentTypeEnum.CustomizedCabinet)  ||  this.contentType.isTypeOf(r.ContentTypeEnum.ext_Wainscot))  &&  (i = .01);
    let n = !1,
    a = !1,
    s = !1;
    const l = this.outline.map((e => GeLib.VectorUtils.toTHREEVector3(e)));
    if (l.length < 1) return !1;
    l[1].clone().sub(l[0]).length() < i  &&  (n = !0),
    l[2].clone().sub(l[1]).length() < i  &&  (a = !0);
    for (let i = 0, r = e.length; i < r; i++) {

        const r = e[i],
        l = r.c,
        c = r.x,
        d = r.y;
        if (!c  &&  !d) continue;
        const h = l.outline.map((e => GeLib.VectorUtils.toTHREEVector3(e))),
        u = h[1].clone().sub(h[0]).normalize(),
        g = .1,
        p = new THREE.Vector3(0, 0, 1),
        f = new THREE.Vector3(0, 0, -1),
        m = Math.abs(u.angleTo(p)) < g,
        y = Math.abs(u.angleTo(f)) < g;
        if (l.contents  &&  this.contents) {

            const e = Object.values(l.contents).find((e => e.id   == =  this.id)),
            t = Object.values(this.contents).find((e => e.id   == =  l.id));
            if (e  ||  t) continue
        }
    if (c  &&  !a  &&  (this._snapToContentOnDirection(l, o, t, !1), a = !0), d  &&  !n  &&  (this._snapToContentOnDirection(l, o, t, !0), n = !0), !s  &&  y) {

        const e = l.z - this.z;
        o(e)  &&  (t ? t([0, 0, e]) : this.z  +=  e, s = !0)
    }
if (!s  &&  m) {

    const e = l.z + l.ZSize - (this.z + this.ZSize);
    o(e, Math.min(Math.min(.1, l.ZSize / 2), this.ZSize / 2))  &&  (t ? t([0, 0, e]) : this.z  +=  e, s = !0)
}
}
return !0
}
}
get meshMaterials() {

    if (!this.metadata  ||  !this.metadata.extension  ||  !this.metadata.extension.objInfo) return new Map;
    if (!this._meshMaterials) {

        const e = this.metadata.extension.objInfo;
        if (this._meshMaterials = new Map, !e.bounding  ||  !e.bounding.length) return this._meshMaterials;
        for (let t = 0; t < e.bounding.length; t++) {

            const o = e.bounding[t];
            if ("boolean"  !=  typeof o.materialUnCopyable  ||  o.materialUnCopyable) continue;
            const i = {
            };
        i.id = this.metadata.seekId + "-" + o.obj_name + "-" + HSCore.Material.MaterialIdEnum.modelMaterial,
        i.seekId = i.id,
        o.texture  &&  (i.textureURI = o.texture),
        void 0   == =  o.colorValue  &&  null   == =  o.colorValue  ||  (i.color = HSCore.Material.Util.convertColorToNumber(o.colorValue)),
        void 0   == =  o.uSize  &&  null   == =  o.uSize  ||  (i.tileSize_x = o.uSize),
        void 0   == =  o.vSize  &&  null   == =  o.vSize  ||  (i.tileSize_y = o.vSize),
        i.name = this.metadata.seekId + "-" + o.obj_name,
        i.contentType = r.ContentTypeEnum.ModelDefaultMaterial,
        i.textureURI ? i.colorMode = HSCore.Material.ColorModeEnum.texture : i.colorMode = HSCore.Material.ColorModeEnum.color,
        i.productType = HSCatalog.ProductTypeEnum.Material;
        const n = r.Manager.instance().getProductBySeekIdSync(i.id, {

            data: i
        });
    HSCore.Material.Manager.instance().setMetaData(n);
    const a = HSCore.Material.Material.create(n);
    this._meshMaterials.set(o.obj_name, a)
}
}
return this._meshMaterials
}
getMaterialByMeshName(e) {

    return this.meshMaterials.get(e)
}
getInfoForSkeleton() {

    if (!this.skeletonSegs) return;
    let e = 0;
    this.skeletonSegs.forEach((t => {

        e  +=  t.getLength()
    }));
const t = 3   == =  this.skeletonSegs.length ? this.skeletonSegs[1].getLength() / e * 20 : 20,
o = Math.ceil(t),
i = n.MathUtil.isNearlyEqual(t, o - 1, .001) ? o - 1 : o;
let r = i % 2  ==  0 ? i : i + 1;
return r < 6  &&  (r = 6),
{

    boneCount: 20,
    extraXScale: t / r,
    lineBoneNum: 20 - r,
    arcBoneNum: r
}
}
getCorniceCutterInfo(e) {

    const t = {

        cutPath: [],
        replaceSweepCurves: void 0
    };
if (this.host  ! ==   e) return t;
if (HSCore.Util.Molding.isAffectCorniceContent(this)  &&  e.surfaceObj.surface.isPlane()) {

    const o = new n.Vector3(this),
    i = e.surfaceObj.getVector2(o).add({

        x: this.XSize / 2,
        y: 0
    }),
r = i.added({

    x: 0,
    y: this.ZSize
}),
a = r.added({

    x: -this.XSize,
    y: 0
}),
s = a.added({

    x: 0,
    y: -this.ZSize
}),
l = new n.Loop([i, r, a, s]);
t.cutPath = e.surfaceObj.getCurve3ds(l.getAllCurves())
}
return t
}
getBaseboardCutterInfo(e) {

    const t = [];
    if (this.host  ! ==   e) return t;
    if (HSCore.Util.Molding.isAffectBaseboardContent(this)) {

        const o = new n.Vector3(this),
        i = e.surfaceObj.getNormal().normalized().multiply(this.YSize / 2),
        r = i.multiplied(2),
        a = new n.Vector3({

            x: i.y,
            y: -i.x,
            z: 0
        }).normalize().multiply(this.XSize / 2),
    s = a.multiplied(2),
    l = o.add(i).add(a),
    c = l.subtracted(r),
    d = c.subtracted(s),
    h = d.added(r),
    u = new n.Line3d(l, c),
    g = new n.Line3d(c, d),
    p = new n.Line3d(d, h),
    f = new n.Line3d(h, l);
    t.push({

        cutPath: [u, g, p, f],
        patchLines: []
    })
}
return t
}
}
i([(0, c.EntityField)({

        get() {

            return this._seekId  ||  (this.metadata ? this.metadata.id : "")
        },
    partialSet(e) {

        u.Logger.console.assert(!e  ||  !this.metadata  ||  !this.metadata.id  ||  e   == =  this.metadata.id, "seekId should be consistent with metadata!"), this._seekId = e
    }
})], m.prototype, "seekId", void 0),
i([(0, c.EntityField)({

        fieldValueType: s.FieldValueType.Metadata,
        get() {

            return this._metadata
        },
    partialSet(e) {

        this._metadata = e, this._seekId = ""
    }
})], m.prototype, "metadata", void 0),
i([(0, c.EntityField)()], m.prototype, "x", void 0),
i([(0, c.EntityField)()], m.prototype, "y", void 0),
i([(0, c.EntityField)()], m.prototype, "z", void 0),
i([(0, c.EntityField)()], m.prototype, "XLength", void 0),
i([(0, c.EntityField)()], m.prototype, "YLength", void 0),
i([(0, c.EntityField)()], m.prototype, "ZLength", void 0),
i([(0, c.EntityField)()], m.prototype, "isScalable", void 0),
i([(0, c.EntityField)()], m.prototype, "XScale", void 0),
i([(0, c.EntityField)()], m.prototype, "YScale", void 0),
i([(0, c.EntityField)()], m.prototype, "ZScale", void 0),
i([(0, c.EntityField)()], m.prototype, "XRotation", void 0),
i([(0, c.EntityField)()], m.prototype, "YRotation", void 0),
i([(0, c.EntityField)()], m.prototype, "ZRotation", void 0),
i([(0, c.EntityField)()], m.prototype, "flip", void 0),
i([(0, c.EntityField)()], m.prototype, "poseData", void 0),
i([(0, c.EntityField)()], m.prototype, "skeletonSegs", void 0),
i([(0, c.EntityField)({

        get() {

            return this._materialByComponent
        },
    partialSet(e) {

        this._setMaterialsMap(e)
    }
})], m.prototype, "materialsMap", void 0),
i([(0, c.EntityField)()], m.prototype, "group", void 0),
i([(0, c.EntityField)()], m.prototype, "displayName", void 0),
i([(0, c.EntityField)()], m.prototype, "installType", void 0),
i([(0, c.EntityField)({

        prefix: "_",
        get() {

            return this._getHost()
        },
    partialSet(e) {

        this._setHost(e)
    },
validate(e) {

    return !e  ||  this.isValidHost(e)
},
fieldValueType: s.FieldValueType.Entity
})], m.prototype, "host", void 0),
i([(0, c.EntityMapField)({

        partialSet(e) {

            this._setContents(e)
        },
    noTransaction: !0,
    noEvent: !0
})], m.prototype, "contents", void 0),
i([(0, c.EntityField)({

        noTransaction: !0,
        noEvent: !0
    })], m.prototype, "assemblySeekId", void 0),
i([(0, c.EntityField)()], m.prototype, "followParentAnimation", void 0),
t.Content = m,
a.Entity.registerClass(HSConstants.ModelClass.NgContent, m)
}
