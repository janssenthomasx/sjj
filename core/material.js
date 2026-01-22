/**
 * Module: Material
 * Original ID: 40747
 * Exports: TexturePaveTypeEnum, Material_IO, MaterialIdEnum, Material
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
t.TexturePaveTypeEnum = t.Material_IO = t.MaterialIdEnum = t.Material = void 0;
const n = o(24567),
r = o(33167),
a = o(30522),
s = o(47195),
l = o(25981),
c = o(9318),
d = o(39078),
h = o(14672),
u = o(55995),
g = o(97842),
p = o(41861);
var f,
m;
! function (e) {

    e.local = "local",
    e.generated = "generated",
    e.customized = "customized",
    e.modelMaterial = "modelMaterial"
}(f  ||  (f = {
})),
t.MaterialIdEnum = f,
function (e) {

    e.stretch = "stretch",
    e.tile = "tile",
    e.mirror = "mirror",
    e.random = "random",
    e.notSpecify = "notSpecify"
}(m  ||  (m = {
})),
t.TexturePaveTypeEnum = m;
class y extends n.Entity_IO {

    static instance() {

        return y._Material_IO_instance  ||  (y._Material_IO_instance = new y),
        y._Material_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

let n = super.dump(e, void 0, o, i);
const r = n[0],
a = e.seekId;
if (r.seekId = e.seekId, r.name = e.name, r.categoryId = e.categoryId, i.productsMap  &&  a) {

    const e = HSCore.Util.Entity.getMetaToDump(a, i);
    e  &&  i.productsMap.set(a, e)
}
return e.textureURI  &&  (r.textureURI = e.textureURI),
e.textureURIDefault  &&  (r.textureURIDefault = e.textureURIDefault),
e.iconSmallURI  &&  (r.iconSmallURI = e.iconSmallURI),
e.iconLargeURI  &&  (r.iconLargeURI = e.iconLargeURI),
16777215  !=  e.color  &&  (r.color = e.color),
void 0  ! ==   e.colorMode  &&  (r.colorMode = e.colorMode),
null  !=  e.blendColor  &&  (r.blendColor = e.blendColor),
1  ! ==   e.tileSize_x  &&  (r.tileSize_x = e.tileSize_x),
1  ! ==   e.tileSize_y  &&  (r.tileSize_y = e.tileSize_y),
e.initTileSize_x  !=  e.tileSize_x  &&  (r.initTileSize_x = e.initTileSize_x),
e.initTileSize_y  !=  e.tileSize_y  &&  (r.initTileSize_y = e.initTileSize_y),
e.rotation  &&  (r.rotation = e.rotation),
e.textureRotation  &&  (r.textureRotation = e.textureRotation),
e.offsetX  &&  (r.offsetX = e.offsetX),
e.offsetY  &&  (r.offsetY = e.offsetY),
e.flipX  &&  (r.flipX = e.flipX),
e.flipY  &&  (r.flipY = e.flipY),
e.normalTexture  &&  (r.normalTexture = e.normalTexture),
1  ! ==   e.normalTileSize_x  &&  (r.normalTileSize_x = e.normalTileSize_x),
1  ! ==   e.normalTileSize_y  &&  (r.normalTileSize_y = e.normalTileSize_y),
e.seamFillerSupported  &&  (r.seamFillerSupported = e.seamFillerSupported),
e.seamWidth  &&  (r.seamWidth = e.seamWidth),
e.seamColor  &&  (r.seamColor = e.seamColor),
e.isTransparent = r.isTransparent,
e.seamMaterial  &&  (r.seamMaterial = e.seamMaterial.id, s.MaterialData.dumpMaterialData(e.seamMaterial, i)),
r.alignType = e.alignType,
r.textureURI  &&  -1   == =  r.textureURI.indexOf("data:image")  &&  (r.iconSmallURI  &&  0   == =  r.iconSmallURI.indexOf("data:image")  &&  (r.iconSmallURI = r.textureURI), r.iconLargeURI  &&  0   == =  r.iconLargeURI.indexOf("data:image")  &&  (r.iconLargeURI = r.textureURI)),
e.mixpaint  &&  (r.mixpaint = e.mixpaint.id, n = n.concat(e.mixpaint.dump(t, o, i))),
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

super.load(e, t, o);
const i = e;
i._seekId = t.seekId,
HSCore.Util.Version.isEarlierThan(o.version, "0.29")  &&  i.seekId   == =  f.generated  &&  (i.seekId = HSConstants.Constants.DEFAULT_WALL_WHITE_PAINT.seekId),
i.name = t.name,
i.categoryId = t.categoryId,
i.__textureURI = t.textureURI  ||  "",
i.__textureURIDefault = t.textureURIDefault  ||  "",
i.__iconSmallURI = t.iconSmallURI  ||  c.Util.getIconSmallURI(i),
i.__iconLargeURI = t.iconLargeURI  ||  c.Util.getIconLargeURI(i),
i.__color = null  ==  t.color ? 16777215 : t.color,
i.isTransparent = t.isTransparent,
t.colorMode ? i.__colorMode = t.colorMode : void 0  ! ==   t.useColor ? i.__colorMode = t.useColor ? l.ColorModeEnum.color : l.ColorModeEnum.texture : i.__colorMode = i.__textureURI ? l.ColorModeEnum.texture : l.ColorModeEnum.color,
i.__blendColor = null  !=  t.blendColor ? t.blendColor : void 0,
i.__tileSize_x = null  ==  t.tileSize_x ? 1 : t.tileSize_x,
i.__tileSize_y = null  ==  t.tileSize_y ? 1 : t.tileSize_y;
const r = t.initTileSize_x  ||  t.__initTileSize_x  ||  i.__tileSize_x;
i.__initTileSize_x = null  ==  r ? 1 : r;
const a = t.initTileSize_y  ||  t.__initTileSize_y  ||  i.__tileSize_y;
i.__initTileSize_y = null  ==  a ? 1 : a,
i.__rotation = t.rotation  ||  0,
i.__offsetX = t.offsetX  ||  0,
i.__offsetY = t.offsetY  ||  0,
i.flipX = !!t.flipX,
i.flipY = !!t.flipY,
i.__normalTexture = t.normalTexture  ||  "",
i.__normalTileSize_x = null  ==  t.normalTileSize_x ? 1 : t.normalTileSize_x,
i.__normalTileSize_y = null  ==  t.normalTileSize_y ? 1 : t.normalTileSize_y,
i.__seamFillerSupported = !!t.seamFillerSupported,
null  ==  t.seamColor  &&  null  ==  t.seamColor  ||  (i.__seamColor = HSCore.Material.Util.convertColorToNumber(t.seamColor)),
i.__seamWidth = t.seamWidth  ||  0,
t.seamMaterial  &&  (HSCore.Util.Version.isEarlierThan(o.version, "0.14") ? (t.seamMaterial.useColor  &&  (t.seamMaterial.colorMode = HSCore.Material.ColorModeEnum.color, t.seamMaterial.useColor = void 0), i.__seamMaterial = s.MaterialData.create(t.seamMaterial)) : i.__seamMaterial = s.MaterialData.loadFromDumpById(t.seamMaterial, o)),
i.alignType = t.alignType,
HSCore.Util.Version.isEarlierThan(o.version, "0.19")  &&  (!i.__color  ||  i.__textureURI  ||  i.__colorMode  &&  i.__colorMode  ! ==   l.ColorModeEnum.texture  ||  (i.__colorMode = l.ColorModeEnum.color)),
o ? i.paintData = t.paintData  ||  {
} : t.paintData  &&  p.Logger.console.assert(!1, "skip paint data loading, please use mixpaint object to get paint data"),
t.mixpaint ? i.mixpaint = n.Entity.loadFromDumpById(t.mixpaint, o) : i.mixpaint = void 0,
i._refPatterns = {
},
o  &&  Array.isArray(t.patterns)  &&  t.patterns.forEach((e => {

    const t = n.Entity.loadFromDumpById(e, o);
    t  &&  (i._refPatterns[t.id] = t)
})),
i.__materialData = void 0
}
fixPaintDataForLoading(e) {

    const t = e;
    if (!t  ||  !t.paintData) return;
    const o = "mixpaint";
    t.paintData[o]  &&  t.paintData[o].data  &&  t.paintData[o].data.paints  &&  t.paintData[o].data.paints.find((e => !e.material))  &&  (log.error(`${
        t.tag
    }'s mixpaint data ${
    JSON.stringify(t.paintData)
} is invalid.`, "HSCore.Verify.Error", !0), t.paintData = {
})
}
}
t.Material_IO = y;
class C extends n.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.__isTransparent = !1,
        this.seekId = f.local,
        this.__textureURI = "",
        this.__textureURIDefault = "",
        this.__color = 16777215,
        this.__normalTexture = "",
        this.__normalTileSize_x = 1,
        this.__normalTileSize_y = 1,
        this.__tileSize_x = 1,
        this.__tileSize_y = 1,
        this.__offsetX = 0,
        this.__offsetY = 0,
        this.__rotation = 0,
        this.__seamFillerSupported = !1,
        this.__seamWidth = 0,
        this.__seamColor = void 0,
        this.__colorMode = l.ColorModeEnum.texture,
        this.__blendColor = void 0,
        this.__seamMaterial = void 0,
        this.__iconSmallURI = void 0,
        this.__iconLargeURI = void 0,
        this.name = void 0,
        this.categoryId = void 0,
        this.__scalingTileSize_x = 1,
        this.__scalingTileSize_y = 1,
        this.__percentOffsetX = 0,
        this.__percentOffsetY = 0,
        this.paintData = {
        },
    this.userDefined = {
    },
this._refPatterns = {
},
this.signalDirtyForUpdate = new u.Signal(this),
this.__version = 1,
this.__versionOfMatDataCreated = 0
}
getUniquePolygon() {

    if (this.mixpaint  &&  1   == =  this.mixpaint.polygons.length) return this.mixpaint.polygons[0];
    p.Logger.console.assert(!1, "只有明确polygons只有1个的场景 才可能调用 getUniquePolygon!!!")
}
createUniquePolygon(e, t, o) {

    if (d.MaterialUtil.isMixPaintMaterial(this)) return void p.Logger.console.assert(!1, "只有明确没有polygons的场景 才可能调用 createUniquePolygon!!!");
    e.outer.length  ||  p.Logger.console.warn("path is empty，attention please"),
    this.mixpaint  ||  (this.mixpaint = new r.MixPaint);
    const i = s.MaterialData.create(this).clone({

        rotation: 0,
        offsetX: 0,
        offsetY: 0
    });
if (!HSCore.Util.Entity.isValidSeekId(i.seekId)) {

    const e = HSCore.Util.Meta.createPaveMetaFromGeneratedMaterial(i);
    i.seekId = e.seekId
}
this.mixpaint.backgroundMaterial = i,
this.mixpaint.updateBackgroundPolygon(e),
this.mixpaint.mixPave ? (this.mixpaint.faceEntity = t, this.mixpaint.faceId = o, this.rotation = 0, this.offsetX = 0, this.offsetY = 0) : p.Logger.console.assert(!1, "没有生成正确的mixPave!!!")
}
destroy() {

    this.signalDirtyForUpdate.dispose(),
    this.signalDirtyForUpdate = void 0,
    super.destroy()
}
dirtyForUpdate(e) {

    e = e  ||  {

        type: a.EntityEventType.Display
    },
this.signalDirtyForUpdate.dispatch(e)
}
_setMixpaint(e) {

    this._updateVersion(),
    this._mixpaint = e,
    this._mixpaint  &&  this.dirtyGussetSurface()
}
get textureURI() {

    return this.__textureURI
}
set textureURI(e) {

    this.__textureURI  ! ==   e  &&  (this.transact(), this._updateVersion(), this.__textureURI = e)
}
get textureURIDefault() {

    return this.__textureURIDefault
}
set textureURIDefault(e) {

    this.__textureURIDefault  ! ==   e  &&  (this.transact(), this._updateVersion(), this.__textureURIDefault = e)
}
get color() {

    return this.__color
}
set color(e) {

    this.__color  ! ==   e  &&  (this.transact(), this._updateVersion(), this.__color = e)
}
get normalTexture() {

    return this.__normalTexture
}
set normalTexture(e) {

    this.__normalTexture  ! ==   e  &&  (this.transact(), this._updateVersion(), this.__normalTexture = e)
}
get normalTileSize_x() {

    return this.__normalTileSize_x
}
set normalTileSize_x(e) {

    this.__normalTileSize_x  ! ==   e  &&  (this.transact(), this._updateVersion(), this.__normalTileSize_x = e)
}
get normalTileSize_y() {

    return this.__normalTileSize_y
}
set normalTileSize_y(e) {

    this.__normalTileSize_y  ! ==   e  &&  (this.transact(), this._updateVersion(), this.__normalTileSize_y = e)
}
get initTileSize_x() {

    return this.__initTileSize_x
}
set initTileSize_x(e) {

    this.__initTileSize_x  ! ==   e  &&  (this.transact(), this._updateVersion(), this.__initTileSize_x = e)
}
get initTileSize_y() {

    return this.__initTileSize_y
}
set initTileSize_y(e) {

    this.__initTileSize_y  ! ==   e  &&  (this.transact(), this._updateVersion(), this.__initTileSize_y = e)
}
get tileSize_x() {

    return this.__tileSize_x
}
set tileSize_x(e) {

    this.__tileSize_x  ! ==   e  &&  (this.transact(), this._updateVersion(), this.__tileSize_x = e)
}
get tileSize_y() {

    return this.__tileSize_y
}
set tileSize_y(e) {

    this.__tileSize_y  ! ==   e  &&  (this.transact(), this._updateVersion(), this.__tileSize_y = e)
}
get offsetX() {

    return this.__offsetX
}
set offsetX(e) {

    this.__offsetX  ! ==   e  &&  (this.transact(), this._updateVersion(), this.__offsetX = e)
}
get offsetY() {

    return this.__offsetY
}
set offsetY(e) {

    this.__offsetY  ! ==   e  &&  (this.transact(), this._updateVersion(), this.__offsetY = e)
}
get rotation() {

    return this.__rotation
}
set rotation(e) {

    this.__rotation  ! ==   e  &&  (this.transact(), this._updateVersion(), this.__rotation = e)
}
get seamFillerSupported() {

    return this.__seamFillerSupported
}
set seamFillerSupported(e) {

    this.__seamFillerSupported  ! ==   e  &&  (this.transact(), this._updateVersion(), this.__seamFillerSupported = e)
}
get seamWidth() {

    return this.__seamWidth
}
set seamWidth(e) {

    this.__seamWidth  ! ==   e  &&  (this.transact(), this._updateVersion(), this.__seamWidth = e)
}
get seamColor() {

    return this.__seamColor  ||  "FFFFFF"
}
set seamColor(e) {

    this.__seamColor  ! ==   e  &&  (this.transact(), this._updateVersion(), this.__seamColor = e)
}
get colorMode() {

    return this.__colorMode
}
set colorMode(e) {

    this.__colorMode  ! ==   e  &&  (this.transact(), this._updateVersion(), this.__colorMode = e, e   == =  l.ColorModeEnum.blend  &&  void 0   == =  this.blendColor  &&  (this.blendColor = 16777215))
}
get blendColor() {

    return this.__blendColor
}
set blendColor(e) {

    this.__blendColor  ! ==   e  &&  (this.transact(), this._updateVersion(), this.__blendColor = e)
}
get seamMaterial() {

    return this.__seamMaterial
}
set seamMaterial(e) {

    this.__seamMaterial  ! ==   e  &&  (this.transact(), this._updateVersion(), e  &&  !Object.keys(e).length  &&  (e = void 0), !e  ||  e instanceof s.MaterialData ? this.__seamMaterial = e : this.__seamMaterial = s.MaterialData.create(e))
}
get iconSmallURI() {

    return this.__iconSmallURI
}
set iconSmallURI(e) {

    this.__iconSmallURI  ! ==   e  &&  (this.transact(), this._updateVersion(), this.__iconSmallURI = e)
}
get iconLargeURI() {

    return this.__iconLargeURI
}
set iconLargeURI(e) {

    this.__iconLargeURI  ! ==   e  &&  (this.transact(), this._updateVersion(), this.__iconLargeURI = e)
}
set scalingTileSize_x(e) {

    this._updateVersion(),
    this.tileSize_x = this.initTileSize_x * e
}
get scalingTileSize_x() {

    return this.tileSize_x / this.initTileSize_x
}
set scalingTileSize_y(e) {

    this._updateVersion(),
    this.tileSize_y = this.initTileSize_y * e
}
get scalingTileSize_y() {

    return this.tileSize_y / this.initTileSize_y
}
set percentOffsetX(e) {

    this._updateVersion(),
    this.offsetX = e / 100
}
get percentOffsetX() {

    return 100 * this.offsetX
}
set percentOffsetY(e) {

    this._updateVersion(),
    this.offsetY = e / 100
}
get percentOffsetY() {

    return 100 * this.offsetY
}
get patterns() {

    return {
    }
}
set patterns(e) {

    p.Logger.console.assert(!1, "patterns in material are references now, shape in mixpaint stores actual pattern!")
}
set isTransparent(e) {

    this.__isTransparent = e
}
get isTransparent() {

    var e;
    return !(!this.__isTransparent  &&  !(null   == =  (e = this.metadata)  ||  void 0   == =  e ? void 0 : e.isTransparent))
}
static create(e) {

    const t = new C;
    return e  &&  t.initByMeta(e),
    t
}
verify() {

    return super.verify(),
    !this.mixpaint  ||  this.mixpaint.verify()
}
initByMeta(e) {

    this.set(e),
    e instanceof HSCatalog.Meta  &&  (this.metadata = e)
}
getDumpData(e) {

    const t = new Map,
    o = new Map,
    i = {

        materialsData: t,
        productsMap: o,
        shallowSaveMeta: null  ==  e ? void 0 : e.shallowSaveMeta
    },
n = this.dump(void 0, !0, i),
r = {

    data: {
    },
materialsData: t,
entities: {
},
materials: new Map,
states: {
},
constraints: {
},
productsMap: o,
shallowSaveMeta: null  ==  e ? void 0 : e.shallowSaveMeta
};
n.forEach((e => {

    r.data[e.id] = e
})),
Object.values(this.patterns).forEach((e => {

    HSCore.Util.State.collectStates(e, (e => {

        r.states[e.id] = e
    })), HSCore.Util.Constraint.collectConstraints(e, (e => {

    r.constraints[e.id] = e
})), e.metadata  &&  r.productsMap.set(e.metadata.id, e.metadata), e.forEachChild((e => {

e.material.metadata  &&  r.productsMap.set(e.material.metadata.id, e.material.metadata)
}))
})),
this.mixpaint  &&  this.mixpaint.faceEntity  &&  (r.entities[this.mixpaint.faceEntity.id] = this.mixpaint.faceEntity);
const a = this.seekId;
if (r.productsMap  &&  a) {

    const e = HSCore.Util.Entity.getMetaToDump(a, r);
    e  &&  r.productsMap.set(a, e)
}
return {

    dumps: n,
    context: r
}
}
copyFrom(e) {

    var t,
    o;
    this.__metadata = e.metadata,
    this._seekId = e.seekId,
    this.name = e.name,
    this.categoryId = e.categoryId,
    this.__textureURI = e.textureURI,
    this.__textureURIDefault = e.textureURIDefault,
    this.__iconSmallURI = e.iconSmallURI,
    this.__iconLargeURI = e.iconLargeURI,
    this.__color = e.color,
    this.__colorMode = e.colorMode,
    this.__blendColor = e.blendColor,
    this.__tileSize_x = e.tileSize_x,
    this.__tileSize_y = e.tileSize_y,
    this.__initTileSize_x = e.initTileSize_x,
    this.__initTileSize_y = e.initTileSize_y,
    this.__rotation = e.rotation,
    this.textureRotation = e.textureRotation,
    this.__offsetX = e.offsetX,
    this.__offsetY = e.offsetY,
    this.flipX = e.flipX,
    this.flipY = e.flipY,
    this.__normalTexture = e.normalTexture,
    this.__normalTileSize_x = e.normalTileSize_x,
    this.__normalTileSize_y = e.normalTileSize_y,
    this.__seamFillerSupported = e.seamFillerSupported,
    this.__seamWidth = e.seamWidth,
    this.__seamColor = e.seamColor,
    this.__seamMaterial = null   == =  (t = e.seamMaterial)  ||  void 0   == =  t ? void 0 : t.clone(),
    this.alignType = e.alignType,
    this.mixpaint = null   == =  (o = e.mixpaint)  ||  void 0   == =  o ? void 0 : o.clone()
}
clone() {

    const e = new C;
    return e.copyFrom(this),
    e
}
cloneDeep() {

    return this.clone()
}
isSame(e) {

    if (this   == =  e) return !0;
    if (!this.isCatalogMaterial()) return !1;
    if (this.seekId  ! ==   e.seekId) return !1;
    const t = e.textureURI  ||  e.textureUrl  ||  "";
    if (this.textureURI  ! ==   t) return !1;
    const o = e.textureURIDefault  ||  "";
    if (this.textureURIDefault  ! ==   o) return !1;
    const i = e.iconSmallURI  ||  "";
    if (this.iconSmallURI  ! ==   i) return !1;
    const n = e.iconLargeURI  ||  "";
    if (this.iconLargeURI  ! ==   n) return !1;
    const r = void 0  ! ==   e.color ? e.color : 16777215;
    if (this.color  ! ==   r) return !1;
    const a = e.tileSize_x  ||  e.tileSize  ||  1,
    s = e.tileSize_y  ||  e.tileSize  ||  1,
    c = e.scalingTileSize_x  ||  1,
    d = e.scalingTileSize_y  ||  1;
    if (this.tileSize_x  ! ==   a  ||  this.scalingTileSize_x  ! ==   c  ||  this.tileSize_y  ! ==   s  ||  this.scalingTileSize_y  ! ==   d) return !1;
    const h = e.normalTexture  ||  "";
    if (this.normalTexture  ! ==   h) return !1;
    const u = e.normalTileSize_x ? e.normalTileSize_x : 1,
    g = e.normalTileSize_y ? e.normalTileSize_y : 1;
    if (this.normalTileSize_x  ! ==   u  ||  this.normalTileSize_y  ! ==   g) return !1;
    const p = e.offsetX  ||  0,
    f = e.offsetY  ||  0;
    if (this.offsetX  ! ==   p  ||  this.offsetY  ! ==   f) return !1;
    const m = e.rotation  ||  0;
    if (this.rotation  ! ==   m) return !1;
    const y = e.seamWidth  ||  0,
    _ = null  !=  e.seamColor ? HSCore.Material.Util.convertColorToNumber(e.seamColor) : 16777215;
    if (this.seamWidth  ! ==   y  ||  this.seamColor  ! ==   _) return !1;
    const C = e.colorMode  ||  l.ColorModeEnum.texture;
    return this.colorMode   == =  C  &&  this.blendColor   == =  e.blendColor
}
isCatalogMaterial() {

    return !this.mixpaint  &&  c.Util.isCatalogMaterial(this.seekId)
}
isUvTransformd() {

    return DEBUG  &&  p.Logger.console.error("use isUvTransformed instead."),
    this.isUvTransformed()
}
isUvTransformed() {

    return 0  ! ==   this.offsetX  ||  0  ! ==   this.offsetY  ||  0  ! ==   this.rotation
}
setUvTransform(e) {

    this._updateVersion(),
    this.offsetX = e.offsetX,
    this.offsetY = e.offsetY,
    this.rotation = e.rotation
}
resetUvTransform() {

    this._updateVersion(),
    this.offsetX = 0,
    this.offsetY = 0,
    this.rotation = 0
}
isSameUvTransform(e) {

    return !!(HSCore.Util.Math.nearlyEquals(this.offsetX, e.offsetX)  &&  HSCore.Util.Math.nearlyEquals(this.offsetY, e.offsetY)  &&  HSCore.Util.Math.nearlyEquals(this.rotation, e.rotation))
}
updateData(e) {

    this.set(e)
}
set(e, t) {

    const o = this.__version;
    this._seekId = e.seekId  ||  f.local,
    this.textureURI = e.textureUrl  ||  e.textureURI  ||  "",
    this.textureURIDefault = e.textureURIDefault  ||  e.defaultTextureURI  ||  "",
    this.color = null  !=  e.color ? e.color : 16777215,
    this.colorMode = e.colorMode ? e.colorMode : l.ColorModeEnum.texture,
    this.blendColor = null  !=  e.blendColor ? e.blendColor : void 0,
    this.name = e.name,
    this.categoryId = e.categoryId,
    this.iconSmallURI = e.iconSmallURI  ||  "",
    this.iconLargeURI = e.iconLargeURI  ||  "";
    const i = e.tileSize_x  ||  e.tileSize  ||  1,
    n = e.tileSize_y  ||  e.tileSize  ||  1;
    if (this.tileSize_x = i, this.tileSize_y = n, this.initTileSize_x = e.initTileSize_x  ||  e.__initTileSize_x  ||  this.tileSize_x, this.initTileSize_y = e.initTileSize_y  ||  e.__initTileSize_y  ||  this.tileSize_y, this.offsetX = e.offsetX  ||  0, this.offsetY = e.offsetY  ||  0, this.flipX = !!e.flipX, this.flipY = !!e.flipY, this.rotation = e.rotation  ||  0, this.normalTexture = e.normalTexture  ||  "", this.normalTileSize_x = e.normalTileSize_x ? e.normalTileSize_x : 1, this.normalTileSize_y = e.normalTileSize_y ? e.normalTileSize_y : 1, this.__isTransparent = e.isTransparent, e  &&  e.userDefined  &&  "object"  ==  typeof e.userDefined  &&  Object.assign(this.userDefined, e.userDefined), this.mixpaint  &&  this.seekId  ! ==   f.generated) {

        const e = this.mixpaint.faceEntity,
        t = this.mixpaint.faceId,
        o = this.mixpaint.getBackgroundPath();
        o  &&  (this.mixpaint = void 0, this.createUniquePolygon(o, e, t))
    }
let a = e ? e.paintData : null;
if ("object"  ==  typeof a  &&  Object.keys(a).length > 0)
if (a.mixpaint)
if (a = a.mixpaint.data, a  &&  "normal"  ! ==   a.type) {

    this.mixpaint ? this.mixpaint.removeAllChildren() : this.mixpaint = new r.MixPaint;
    const e = {
    };
a.paints  &&  a.paints.forEach((o => {

    o.pattern  &&  ("string"  ==  typeof o.pattern  &&  t ? t[o.pattern]  &&  (e[t[o.pattern].id] = t[o.pattern]) : e[o.pattern.id] = o.pattern)
})),
this.mixpaint.loadMigrationData(a, e)
} else this.paintData = {
};
else a.pinhua  &&  (this.paintData = a);
else this.paintData = {
};
this.__version = o + 1,
this.dirty()
}
getRawMaterialData() {

    return {

        seekId: this.seekId,
        textureURI: this.textureURI,
        textureURIDefault: this.textureURIDefault,
        iconSmallURI: this.iconSmallURI,
        iconLargeURI: this.iconLargeURI,
        color: this.color,
        name: this.name,
        categoryId: this.categoryId,
        tileSize_x: this.tileSize_x,
        tileSize_y: this.tileSize_y,
        initTileSize_x: this.initTileSize_x,
        initTileSize_y: this.initTileSize_y,
        offsetX: this.offsetX,
        offsetY: this.offsetY,
        rotation: this.rotation,
        textureRotation: this.textureRotation,
        normalTexture: this.normalTexture,
        normalTileSize_x: this.normalTileSize_x,
        normalTileSize_y: this.normalTileSize_y,
        flipX: this.flipX,
        flipY: this.flipY,
        seamFillerSupported: this.seamFillerSupported,
        seamColor: this.seamColor,
        seamWidth: this.seamWidth,
        colorMode: this.colorMode,
        blendColor: this.blendColor,
        seamMaterial: this.__seamMaterial  &&  this.__seamMaterial.toJson()  ||  {
        },
    paintData: _.cloneDeep(this.paintData)  ||  {
    },
userDefined: _.cloneDeep(this.userDefined),
isTransparent: this.isTransparent
}
}
getMaterialData() {

    if (this.__version  !=  this.__versionOfMatDataCreated  ||  !this.__materialData) {

        const e = new s.MaterialData;
        return e.metadata = this.metadata,
        e.setMaterialData(this.getRawMaterialData()),
        this.__versionOfMatDataCreated = this.__version,
        this.__materialData = e,
        e
    }
return this.__materialData
}
getMaterialDataForFGI() {

    let e;
    const t = this.mixpaint;
    t  &&  (e = {

        data: t.getPaintData(!0),
        id: t.id,
        faceGroupId: t.faceGroupId,
        dataVersion: t.dataVersion,
        meta: {

            version: "0.4",
            type: "mix"
        }
});
const o = {
},
i = this.patterns;
for (const e of Object.keys(i)) {

    const t = i[e];
    o[e] = t.getPatternDataForFGI()
}
return {

    seekId: this.seekId,
    textureURI: this.textureURI,
    textureURIDefault: this.textureURIDefault,
    color: this.colorMode   == =  l.ColorModeEnum.blend ? this.blendColor : this.color,
    name: this.name,
    categoryId: this.categoryId,
    tileSize_x: this.tileSize_x,
    tileSize_y: this.tileSize_y,
    initTileSize_x: this.initTileSize_x,
    initTileSize_y: this.initTileSize_y,
    offsetX: this.offsetX,
    offsetY: this.offsetY,
    rotation: this.rotation,
    textureRotation: this.textureRotation,
    normalTexture: this.normalTexture,
    normalTileSize_x: this.normalTileSize_x,
    normalTileSize_y: this.normalTileSize_y,
    seamFillerSupported: this.seamFillerSupported,
    alignType: this.alignType,
    defaultoffsetX: this.defaultoffsetX,
    defaultoffsetY: this.defaultoffsetY,
    flipX: this.flipX,
    flipY: this.flipY,
    seamColor: this.seamColor,
    seamWidth: this.seamWidth,
    colorMode: this.colorMode,
    seamMaterial: this.__seamMaterial  &&  this.__seamMaterial.toJson()  ||  {
    },
mixData: e,
paintData: this.paintData,
patterns: o,
refSeekId: "",
parentSeekId: "",
userDefined: void 0,
isTransparent: this.isTransparent
}
}
getIO() {

    return y.instance()
}
isRoot() {

    return !0
}
refreshBoundInternal() {

}
onMixPaintPatternChanged(e) {

    this.dirty()
}
dirtyGussetSurface() {

    this._mixpaint  &&  HSCore.Model.GussetGroup.dirtyGussetSurface(this._mixpaint)
}
_updateVersion() {

    this.__version  +=  1
}
saveToJSON(e = {

    shallowSaveMeta: !1
}) {

const t = this.getDumpData(e);
return {

    meta: h.FloorplanMeta,
    entryId: this.id,
    data: Object.values(t.context.data),
    materials: Array.from(t.context.materialsData.values()),
    products: Array.from(t.context.productsMap.values())
}
}
jsonToDumpData(e) {

    const t = {
    },
o = new Map,
i = new Map;
e.data.forEach((e => {

    t[e.id] = e
})),
e.materials.forEach((e => {

    o.set(e.id, e)
})),
e.products.forEach((e => i.set(e.id, e)));
const n = {

    data: t,
    materialsData: o,
    entities: {
    },
materials: new Map,
productsMap: i
};
return {

    dumps: e.data,
    context: n
}
}
canTransactField() {

    return !1
}
}
i([(0, g.EntityField)({

        prefix: "_"
    })], C.prototype, "seekId", void 0),
i([(0, g.EntityField)()], C.prototype, "metadata", void 0),
i([(0, g.EntityField)({

        prefix: "_",
        partialSet(e) {

            this._setMixpaint(e)
        }
})], C.prototype, "mixpaint", void 0),
t.Material = C,
n.Entity.registerClass(HSConstants.ModelClass.NgMaterial, C)
}
