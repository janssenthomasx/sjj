/**
 * Module: MaterialData
 * Original ID: 47195
 * Exports: MaterialData
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MaterialData = void 0;
const i = o(25981),
n = o(55995),
r = o(59145),
a = o(20198),
s = o(92291),
l = log.logger("MaterialData");

function c(e) {

    return null  !=  e
}

function d(e) {

    return c(e)  &&  ""  ! ==   e
}

function h(e) {

    return 0   == =  Object.keys(e).length
}

function u(e, t) {

    return "number"  ==  typeof e  &&  "number"  ==  typeof t ? (0, r.nearlyEquals)(e, t, 1e-6) : e   == =  t
}
class g {

    constructor(e = "") {

        this._suppressSignal = !1,
        this._disposed = !1,
        this.id = HSCore.Util.IDGenerator.generate(e, HSCore.Util.IDGeneratorType.Material),
        this.signalValueChanging = new n.Signal(this),
        this.signalValueChanged = new n.Signal(this),
        this._signalHook = new n.SignalHook
    }
static create(e) {

    const t = new g;
    return t.setMaterialData(e),
    t
}
get metadata() {

    return this.__metadata  ||  HSCatalog.Manager.instance().getBuildingProductMeta(this.seekId)
}
set metadata(e) {

    this.__metadata = e
}
get seekId() {

    return this.__seekId
}
set seekId(e) {

    if (this.seekId   == =  e) return;
    if (this.__seekId = e, this.__metadata  &&  this.__metadata.id   == =  e) return;
    const t = HSCore.Material.Manager.instance();
    this.__metadata = t.getMetaData(e)
}
get name() {

    return d(this.__name) ? this.__name : this.__metadata  &&  this.__metadata.name ? this.__metadata.name : this.__name
}
set name(e) {

    this._updateField("name", this.name, e)
}
get categoryId() {

    return d(this.__categoryId) ? this.__categoryId : this.metadata  &&  this.metadata.categories  &&  this.metadata.categories.length > 0 ? this.metadata.categories[0] : this.__categoryId
}
set categoryId(e) {

    this._updateField("categoryId", this.categoryId, e)
}
get contentType() {

    if (this.metadata) return this.metadata.contentType
}
get textureURI() {

    return d(this.__textureURI) ? this.__textureURI : this.__metadata  &&  this.__metadata.textureUrl ? this.__metadata.textureUrl : this.__textureURI
}
set textureURI(e) {

    this._updateField("textureURI", this.textureURI, e)
}
get textureURIDefault() {

    return d(this.__textureURIDefault) ? this.__textureURIDefault : this.__metadata  &&  this.__metadata.textureUrl ? this.__metadata.textureUrl : this.__textureURIDefault
}
set textureURIDefault(e) {

    this._updateField("textureURIDefault", this.textureURIDefault, e)
}
get color() {

    return c(this.__color) ? this.__color : this.__metadata  &&  void 0  ! ==   this.__metadata.color ? this.__metadata.color : this.__color
}
set color(e) {

    const t = void 0  ! ==   e ? HSCore.Material.Util.convertColorToNumber(e) : void 0;
    this._updateField("color", this.color, t)
}
get blendColor() {

    return this.__blendColor
}
set blendColor(e) {

    this._updateField("blendColor", this.blendColor, e)
}
get colorMode() {

    return this.__colorMode
}
set colorMode(e) {

    this._updateField("colorMode", this.colorMode, e),
    e   == =  i.ColorModeEnum.blend  &&  void 0   == =  this.blendColor  &&  (this.blendColor = 16777215)
}
get tileSize_x() {

    return c(this.__tileSize_x) ? this.__tileSize_x : void 0  ! ==   this.__metadata ? this.__metadata.tileSize_x : this.__tileSize_x
}
set tileSize_x(e) {

    this._updateField("tileSize_x", this.tileSize_x, e)
}
get tileSize_y() {

    return c(this.__tileSize_y) ? this.__tileSize_y : void 0  ! ==   this.__metadata ? this.__metadata.tileSize_y : this.__tileSize_y
}
set tileSize_y(e) {

    this._updateField("tileSize_y", this.tileSize_y, e)
}
get initTileSize_x() {

    return c(this.__initTileSize_x) ? this.__initTileSize_x : void 0  ! ==   this.__metadata ? this.__metadata.tileSize_x : this.__initTileSize_x
}
set initTileSize_x(e) {

    this._updateField("initTileSize_x", this.initTileSize_x, e)
}
get initTileSize_y() {

    return c(this.__initTileSize_y) ? this.__initTileSize_y : void 0  ! ==   this.__metadata ? this.__metadata.tileSize_y : this.__initTileSize_y
}
set initTileSize_y(e) {

    this._updateField("initTileSize_y", this.initTileSize_y, e)
}
get offsetX() {

    return this.__offsetX
}
set offsetX(e) {

    this._updateField("offsetX", this.offsetX, e)
}
get offsetY() {

    return this.__offsetY
}
set offsetY(e) {

    this._updateField("offsetY", this.offsetY, e)
}
get rotation() {

    return this.__rotation
}
set rotation(e) {

    this._updateField("rotation", this.rotation, e)
}
get textureRotation() {

    return this.__textureRotation
}
set textureRotation(e) {

    this._updateField("textureRotation", this.textureRotation, e)
}
get normalTexture() {

    return d(this.__normalTexture) ? this.__normalTexture : this.__metadata  &&  this.__metadata.normalTexture ? this.__metadata.normalTexture : this.__normalTexture
}
set normalTexture(e) {

    this._updateField("normalTexture", this.normalTexture, e)
}
get normalTileSize_x() {

    return c(this.__normalTileSize_x) ? this.__normalTileSize_x : this.__metadata  &&  this.__metadata.normalTileSize_x ? this.__metadata.normalTileSize_x : this.__normalTileSize_x
}
set normalTileSize_x(e) {

    this._updateField("normalTileSize_x", this.normalTileSize_x, e)
}
get normalTileSize_y() {

    return c(this.__normalTileSize_y) ? this.__normalTileSize_y : this.__metadata  &&  this.__metadata.normalTileSize_y ? this.__metadata.normalTileSize_y : this.__normalTileSize_y
}
set normalTileSize_y(e) {

    this._updateField("normalTileSize_y", this.normalTileSize_y, e)
}
get flipX() {

    return this.__flipX
}
set flipX(e) {

    this._updateField("flipX", this.flipX, e)
}
get flipY() {

    return this.__flipY
}
set flipY(e) {

    this._updateField("flipY", this.flipY, e)
}
get seamFillerSupported() {

    return this.__seamFillerSupported
}
set seamFillerSupported(e) {

    this._updateField("seamFillerSupported", this.seamFillerSupported, e)
}
get seamColor() {

    return this.__seamColor
}
set seamColor(e) {

    const t = void 0  ! ==   e ? HSCore.Material.Util.convertColorToNumber(e) : void 0;
    this._updateField("seamColor", this.seamColor, t)
}
get seamWidth() {

    return this.__seamWidth
}
set seamWidth(e) {

    this._updateField("seamWidth", this.seamWidth, e)
}
get defaultoffsetX() {

    return this.__defaultoffsetX
}
set defaultoffsetX(e) {

    this._updateField("defaultoffsetX", this.defaultoffsetX, e)
}
get defaultoffsetY() {

    return this.__defaultoffsetY
}
set defaultoffsetY(e) {

    this._updateField("defaultoffsetY", this.defaultoffsetY, e)
}
get seamMaterial() {

    return this.__seamMaterial
}
set seamMaterial(e) {

    if (!e) return;
    this.__seamMaterial  &&  this._unbindChildMaterial(this.__seamMaterial);
    const t = this.__seamMaterial,
    o = t ? t.clone() : new g;
    o.setMaterialData(e),
    this._dispatchValueChanging("seamMaterial", t, o),
    this.__seamMaterial = o,
    this.__seamMaterial  &&  this._bindChildMaterial(this.__seamMaterial, "seamMaterial"),
    this._dispatchValueChanged("seamMaterial", t, o)
}
get refSeekId() {

    return this.__refSeekId
}
set refSeekId(e) {

    this._updateField("refSeekId", this.refSeekId, e)
}
get parentSeekId() {

    return this.__parentSeekId
}
set parentSeekId(e) {

    this._updateField("parentSeekId", this.parentSeekId, e)
}
get paintData() {

    return this.__paintData
}
set paintData(e) {

    this._updateField("paintData", this.paintData, e)
}
get userDefined() {

    return this.__userDefined
}
set userDefined(e) {

    this._updateField("userDefined", this.userDefined, e)
}
get isCustomized() {

    return this.__isCustomized
}
set isCustomized(e) {

    this._updateField("isCustomized", this.isCustomized, e)
}
get customizedTextureURI() {

    return this.__customizedTextureURI
}
set customizedTextureURI(e) {

    this._updateField("customizedTextureURI", this.customizedTextureURI, e)
}
get iconSmallURI() {

    return d(this.__iconSmallURI) ? this.__iconSmallURI : this.__metadata ? this.__metadata.iconSmallURI : ""
}
set iconSmallURI(e) {

    this._updateField("iconSmallURI", this.iconSmallURI, e)
}
get isTransparent() {

    var e;
    return !!(null   == =  (e = this.metadata)  ||  void 0   == =  e ? void 0 : e.isTransparent)
}
_setMetadata(e) {

    if (e)
    if (!this.__metadata  &&  e) {

        const t = HSCore.Material.Manager.instance();
        this.__metadata = t.getMetaData(e)
    } else if (this.__metadata.seekId  ! ==   e) {

    const t = HSCore.Material.Manager.instance().getMetaData(e);
    t  &&  (this.__metadata = t)
}
}
suppressSignal() {

    this._suppressSignal = !0
}
unsuppressSignal() {

    this._suppressSignal = !1
}
_updateField(e, t, o, i = u, n = "__") {

    const r = n + e;
    i(t, o)  ||  (this._dispatchValueChanging(e, t, o), this[r] = o, this._dispatchValueChanged(e, t, o))
}
_dispatchValueChanging(e, t, o, i) {

    !this._suppressSignal  &&  this.signalValueChanging.dispatch({

        object: i,
        fieldName: e,
        oldValue: t,
        newValue: o
    })
}
_dispatchValueChanged(e, t, o, i) {

    !this._suppressSignal  &&  this.signalValueChanged.dispatch({

        object: i,
        fieldName: e,
        oldValue: t,
        newValue: o
    })
}
_bindChildMaterial(e, t) {

    e  &&  e.bindOwnerObject(this, (o => {

        if (this._suppressSignal) return;
        const i = o  &&  o.data  ||  {
        };
    this._dispatchValueChanging(t, i.data, i.data, e)
}), (o => {

if (this._suppressSignal) return;
const i = o  &&  o.data  ||  {
};
this._dispatchValueChanged(t, i.data, i.data, e)
}))
}
_unbindChildMaterial(e) {

    e  &&  e.unbindOwnerObject(this)
}
bindOwnerObject(e, t, o) {

    this._signalHook.listen(this.signalValueChanging, t.bind(e), e),
    this._signalHook.listen(this.signalValueChanged, o.bind(e), e)
}
unbindOwnerObject(e) {

    this._signalHook.unlistenGroup(e)
}
setMaterialData(e) {

    e  &&  (this.reset(), this.copyFrom(e))
}
copyFrom(e) {

    if (!e) return;
    this._dispatchValueChanging();
    const t = this._suppressSignal;
    this._suppressSignal = !0,
    e instanceof g ? (e.__metadata  &&  (this.__metadata = e.__metadata), d(e.__seekId)  &&  (this.__seekId = e.__seekId), d(e.__textureURI)  &&  (this.textureURI = e.__textureURI), d(e.__textureURIDefault)  &&  (this.textureURIDefault = e.__textureURIDefault), c(e.__color)  &&  (this.color = e.__color), d(e.__name)  &&  (this.name = e.__name), c(e.__categoryId)  &&  (this.__categoryId = e.__categoryId), c(e.__tileSize_x)  &&  (this.__tileSize_x = e.__tileSize_x), c(e.__tileSize_y)  &&  (this.__tileSize_y = e.__tileSize_y), c(e.__initTileSize_x)  &&  (this.initTileSize_x = e.__initTileSize_x), c(e.__initTileSize_y)  &&  (this.initTileSize_y = e.__initTileSize_y), c(e.__offsetX)  &&  (this.__offsetX = e.__offsetX), c(e.__offsetY)  &&  (this.__offsetY = e.__offsetY), c(e.__rotation)  &&  (this.__rotation = e.__rotation), c(e.__textureRotation)  &&  (this.__textureRotation = e.__textureRotation), d(e.__normalTexture)  &&  (this.__normalTexture = e.__normalTexture), c(e.__normalTileSize_x)  &&  (this.__normalTileSize_x = e.__normalTileSize_x), c(e.__normalTileSize_y)  &&  (this.__normalTileSize_y = e.__normalTileSize_y), c(e.__flipX)  &&  (this.__flipX = e.__flipX), c(e.__flipY)  &&  (this.__flipY = e.__flipY), c(e.__seamFillerSupported)  &&  (this.__seamFillerSupported = e.__seamFillerSupported), c(e.__seamColor)  &&  (this.__seamColor = e.__seamColor), c(e.__seamWidth)  &&  (this.__seamWidth = e.__seamWidth), c(e.__blendColor)  &&  (this.__blendColor = e.__blendColor), c(e.__colorMode)  &&  (this.__colorMode = e.__colorMode), c(e.__defaultoffsetX)  &&  (this.__defaultoffsetX = e.__defaultoffsetX), c(e.__defaultoffsetY)  &&  (this.__defaultoffsetY = e.__defaultoffsetY), d(e.__refSeekId)  &&  (this.__refSeekId = e.__refSeekId), d(e.__parentSeekId)  &&  (this.__parentSeekId = e.__parentSeekId), c(e.__paintData)  &&  (this.__paintData = e.__paintData), c(e.__userDefined)  &&  (this.__userDefined = e.__userDefined), d(e.__iconSmallURI)  &&  (this.__iconSmallURI = e.__iconSmallURI), e.__seamMaterial  &&  !h(e.__seamMaterial) ? (this.__seamMaterial  ||  (this.__seamMaterial = new g), this.__seamMaterial.copyFrom(e.__seamMaterial)) : this.__seamMaterial = void 0, c(e.__isCustomized)  &&  (this.__isCustomized = e.__isCustomized), d(e.__customizedTextureURI)  &&  (this.__customizedTextureURI = e.__customizedTextureURI)) : (this._setMetadata(e.seekId), d(e.seekId)  &&  (this.seekId = e.seekId), d(e.textureURI)  &&  (this.textureURI = e.textureURI), d(e.textureURIDefault)  &&  (this.textureURIDefault = e.textureURIDefault), c(e.color)  &&  (this.color = HSCore.Material.Util.convertColorToNumber(e.color)), d(e.name)  &&  (this.name = e.name), c(e.categoryId)  &&  (this.__categoryId = e.categoryId), c(e.tileSize_x)  &&  (this.tileSize_x = e.tileSize_x), c(e.tileSize_y)  &&  (this.tileSize_y = e.tileSize_y), c(e.initTileSize_x)  &&  (this.initTileSize_x = e.initTileSize_x), c(e.initTileSize_y)  &&  (this.initTileSize_y = e.initTileSize_y), c(e.offsetX)  &&  (this.__offsetX = e.offsetX), c(e.offsetY)  &&  (this.__offsetY = e.offsetY), c(e.rotation)  &&  (this.__rotation = e.rotation), c(e.textureRotation)  &&  (this.__textureRotation = e.textureRotation), d(e.normalTexture)  &&  (this.__normalTexture = e.normalTexture), c(e.normalTileSize_x)  &&  (this.__normalTileSize_x = e.normalTileSize_x), c(e.normalTileSize_y)  &&  (this.__normalTileSize_y = e.normalTileSize_y), c(e.flipX)  &&  (this.__flipX = e.flipX), c(e.flipY)  &&  (this.__flipY = e.flipY), c(e.seamFillerSupported)  &&  (this.__seamFillerSupported = e.seamFillerSupported), c(e.seamColor)  &&  (this.__seamColor = HSCore.Material.Util.convertColorToNumber(e.seamColor)), c(e.seamWidth)  &&  (this.__seamWidth = e.seamWidth), c(e.blendColor)  &&  (this.__blendColor = e.blendColor), c(e.colorMode)  &&  (this.__colorMode = e.colorMode), c(e.defaultoffsetX)  &&  (this.__defaultoffsetX = e.defaultoffsetX), c(e.defaultoffsetY)  &&  (this.__defaultoffsetY = e.defaultoffsetY), d(e.refSeekId)  &&  (this.__refSeekId = e.refSeekId), d(e.parentSeekId)  &&  (this.__parentSeekId = e.parentSeekId), c(e.paintData)  &&  (this.__paintData = e.paintData), c(e.userDefined)  &&  (this.__userDefined = e.userDefined), d(e.iconSmallURI)  &&  (this.iconSmallURI = e.iconSmallURI), c(e.seamMaterial)  &&  !h(e.seamMaterial) ? (this.__seamMaterial  ||  (this.__seamMaterial = new g), this.__seamMaterial.copyFrom(e.seamMaterial)) : this.__seamMaterial  &&  (this.__seamMaterial = void 0), c(e.isCustomized)  &&  (this.__isCustomized = e.isCustomized), d(e.customizedTextureURI)  &&  (this.__customizedTextureURI = e.customizedTextureURI)),
    this.__colorMode  ||  (this.__colorMode = this.textureURI ? i.ColorModeEnum.texture : i.ColorModeEnum.color),
    this._suppressSignal  ||  this._dispatchValueChanged(),
    this._suppressSignal = t
}
reset() {

    this.__metadata = void 0,
    this.__seekId = void 0,
    this.__name = void 0,
    this.__categoryId = void 0,
    this.__textureURI = void 0,
    this.__textureURIDefault = void 0,
    this.__color = void 0,
    this.__blendColor = void 0,
    this.__colorMode = void 0,
    this.__tileSize_x = void 0,
    this.__tileSize_y = void 0,
    this.__initTileSize_x = void 0,
    this.__initTileSize_y = void 0,
    this.__offsetX = void 0,
    this.__offsetY = void 0,
    this.__rotation = void 0,
    this.__textureRotation = void 0,
    this.__normalTexture = void 0,
    this.__normalTileSize_x = void 0,
    this.__normalTileSize_y = void 0,
    this.__flipX = void 0,
    this.__flipY = void 0,
    this.__seamFillerSupported = void 0,
    this.__seamColor = void 0,
    this.__seamWidth = void 0,
    this.__defaultoffsetX = void 0,
    this.__defaultoffsetY = void 0,
    this.__refSeekId = void 0,
    this.__parentSeekId = void 0,
    this.__paintData = void 0,
    this.__userDefined = void 0,
    this.__iconSmallURI = void 0,
    this.__seamMaterial = void 0,
    this.__isCustomized = void 0,
    this.__customizedTextureURI = void 0,
    this._suppressSignal = !1
}
toMaterialObj() {

    return new s.MaterialDataObjDecorator(this).toMaterialObj()
}
static fromMaterialObj(e) {

    const t = new g;
    return t.seekId = e.seekId,
    t.initTileSize_x = e.tileSize_x,
    t.initTileSize_y = e.tileSize_y,
    t.colorMode = e.colorMode,
    t.color = e.color,
    t.blendColor = e.blendColor,
    t.textureURI = e.textureUrl,
    t.offsetX = e.offsetX  ||  0,
    t.offsetY = e.offsetY  ||  0,
    t.rotation = e.rotation  ||  0,
    t.flipX = e.flipX,
    t.flipY = e.flipY,
    t.tileSize_x = e.tileSize_x * e.scaleX,
    t.tileSize_y = e.tileSize_y * e.scaleY,
    e.normalParams  &&  e.normalParams.length  &&  (t.normalTexture = e.normalParams[0].textureUrl, t.normalTileSize_x = e.normalParams[0].tileSize_x, t.normalTileSize_y = e.normalParams[0].tileSize_y),
    e.fit  &&  (t.userDefined  ||  (t.userDefined = {
    }), t.userDefined.notExtendImageToFitFace = !1),
t
}
toJSON() {

    return l.info(`stringfy materialdata of seekId: ${
        this.seekId
    }`, !0),
this.toJson()
}
toJson() {

    const e = {
    };
return d(this.seekId)  &&  (e.seekId = this.seekId),
d(this.textureURI)  &&  (e.textureURI = this.textureURI),
d(this.textureURIDefault)  &&  (e.textureURIDefault = this.textureURIDefault),
c(this.color)  &&  (e.color = this.color),
d(this.name)  &&  (e.name = this.name),
c(this.categoryId)  &&  (e.categoryId = this.categoryId),
c(this.tileSize_x)  &&  (e.tileSize_x = this.tileSize_x),
c(this.tileSize_y)  &&  (e.tileSize_y = this.tileSize_y),
c(this.initTileSize_x)  &&  (e.initTileSize_x = this.initTileSize_x),
c(this.initTileSize_y)  &&  (e.initTileSize_y = this.initTileSize_y),
c(this.offsetX)  &&  (e.offsetX = this.offsetX),
c(this.offsetY)  &&  (e.offsetY = this.offsetY),
c(this.rotation)  &&  (e.rotation = this.rotation),
c(this.textureRotation)  &&  (e.textureRotation = this.textureRotation),
d(this.normalTexture)  &&  (e.normalTexture = this.normalTexture),
c(this.normalTileSize_x)  &&  (e.normalTileSize_x = this.normalTileSize_x),
c(this.normalTileSize_y)  &&  (e.normalTileSize_y = this.normalTileSize_y),
c(this.flipX)  &&  (e.flipX = this.flipX),
c(this.flipY)  &&  (e.flipY = this.flipY),
c(this.seamFillerSupported)  &&  (e.seamFillerSupported = this.seamFillerSupported),
c(this.seamColor)  &&  (e.seamColor = this.seamColor),
c(this.seamWidth)  &&  (e.seamWidth = this.seamWidth),
c(this.colorMode)  &&  (e.colorMode = this.colorMode, e.colorMode   == =  i.ColorModeEnum.blend  &&  (e.color = this.blendColor)),
c(this.blendColor)  &&  (e.blendColor = this.blendColor),
c(this.defaultoffsetX)  &&  (e.defaultoffsetX = this.defaultoffsetX),
c(this.defaultoffsetY)  &&  (e.defaultoffsetY = this.defaultoffsetY),
d(this.refSeekId)  &&  (e.refSeekId = this.refSeekId),
d(this.parentSeekId)  &&  (e.parentSeekId = this.parentSeekId),
d(this.iconSmallURI)  &&  (e.iconSmallURI = this.iconSmallURI),
c(this.seamMaterial)  &&  !h(this.seamMaterial)  &&  (e.seamMaterial = this.seamMaterial.toJson()),
c(this.paintData)  &&  (e.paintData = this.paintData),
c(this.userDefined)  &&  (e.userDefined = this.userDefined),
c(this.isCustomized)  &&  (e.isCustomized = this.isCustomized),
d(this.customizedTextureURI)  &&  (e.customizedTextureURI = this.customizedTextureURI),
e.isTransparent = this.isTransparent,
e
}
clone(e) {

    const t = new g;
    return t.copyFrom(this),
    e  &&  t.copyFrom(e),
    t
}
equals(e) {

    var t;
    return !(!e  ||  this  ! ==   e  &&  (this.seekId  ! ==   e.seekId  ||  this.textureURI  ! ==   e.textureURI  ||  this.textureURIDefault  ! ==   e.textureURIDefault  ||  this.color  ! ==   e.color  ||  this.name  ! ==   e.name  ||  this.categoryId  ! ==   e.categoryId  ||  c(this.tileSize_x)  &&  c(e.tileSize_x)  &&  !HSCore.Util.Math.nearlyEquals(this.tileSize_x, e.tileSize_x)  ||  this.tileSize_x  ! ==   e.tileSize_x  ||  c(this.tileSize_y)  &&  c(e.tileSize_y)  &&  !HSCore.Util.Math.nearlyEquals(this.tileSize_y, e.tileSize_y)  ||  this.tileSize_y  ! ==   e.tileSize_y  ||  c(this.initTileSize_x)  &&  c(e.initTileSize_x)  &&  !HSCore.Util.Math.nearlyEquals(this.initTileSize_x, e.initTileSize_x)  ||  this.initTileSize_x  ! ==   e.initTileSize_x  ||  c(this.initTileSize_y)  &&  c(e.initTileSize_y)  &&  !HSCore.Util.Math.nearlyEquals(this.initTileSize_y, e.initTileSize_y)  ||  this.initTileSize_y  ! ==   e.initTileSize_y  ||  c(this.offsetX)  &&  c(e.offsetX)  &&  !HSCore.Util.Math.nearlyEquals(this.offsetX, e.offsetX)  ||  this.offsetX  ! ==   e.offsetX  ||  c(this.offsetY)  &&  c(e.offsetY)  &&  !HSCore.Util.Math.nearlyEquals(this.offsetY, e.offsetY)  ||  this.offsetY  ! ==   e.offsetY  ||  c(this.rotation)  &&  c(e.rotation)  &&  !HSCore.Util.Math.nearlyEquals(this.rotation, e.rotation)  ||  this.rotation  ! ==   e.rotation  ||  c(this.textureRotation)  &&  c(e.textureRotation)  &&  !HSCore.Util.Math.nearlyEquals(this.textureRotation, e.textureRotation)  ||  this.textureRotation  ! ==   e.textureRotation  ||  this.normalTexture  ! ==   e.normalTexture  ||  c(this.normalTileSize_x)  &&  c(e.normalTileSize_x)  &&  !HSCore.Util.Math.nearlyEquals(this.normalTileSize_x, e.normalTileSize_x)  ||  this.normalTileSize_x  ! ==   e.normalTileSize_x  ||  c(this.normalTileSize_y)  &&  c(e.normalTileSize_y)  &&  !HSCore.Util.Math.nearlyEquals(this.normalTileSize_y, e.normalTileSize_y)  ||  this.normalTileSize_y  ! ==   e.normalTileSize_y  ||  this.flipX  ! ==   e.flipX  ||  this.flipY  ! ==   e.flipY  ||  this.seamFillerSupported  ! ==   e.seamFillerSupported  ||  this.seamColor  ! ==   e.seamColor  ||  this.seamWidth  ! ==   e.seamWidth  ||  this.colorMode  ! ==   e.colorMode  ||  this.colorMode   == =  i.ColorModeEnum.blend  &&  this.blendColor  ! ==   e.blendColor  ||  c(this.defaultoffsetX)  &&  c(e.defaultoffsetX)  &&  !HSCore.Util.Math.nearlyEquals(this.defaultoffsetX, e.defaultoffsetX)  ||  this.defaultoffsetX  ! ==   e.defaultoffsetX  ||  c(this.defaultoffsetY)  &&  c(e.defaultoffsetY)  &&  !HSCore.Util.Math.nearlyEquals(this.defaultoffsetY, e.defaultoffsetY)  ||  this.defaultoffsetY  ! ==   e.defaultoffsetY  ||  this.refSeekId  ! ==   e.refSeekId  ||  this.parentSeekId  ! ==   e.parentSeekId  ||  c(this.paintData)  &&  c(e.paintData)  &&  JSON.stringify(this.paintData)  ! ==   JSON.stringify(e.paintData)  ||  this.paintData  ! ==   e.paintData  ||  c(this.userDefined)  &&  c(e.userDefined)  &&  JSON.stringify(this.userDefined)  ! ==   JSON.stringify(e.userDefined)  ||  this.userDefined  ! ==   e.userDefined  ||  this.iconSmallURI  ! ==   e.iconSmallURI  ||  this.isCustomized  ! ==   e.isCustomized  ||  this.customizedTextureURI  ! ==   e.customizedTextureURI  ||  c(this.seamMaterial)  &&  c(e.seamMaterial)  &&  !(null   == =  (t = this.seamMaterial)  ||  void 0   == =  t ? void 0 : t.equals(e.seamMaterial))  ||  this.seamMaterial  ! ==   e.seamMaterial))
}
destroy() {

    if (this._disposed) return;
    this.seamMaterial  &&  this._unbindChildMaterial(this.seamMaterial),
    this.reset();
    const e = this;
    e._signalHook.dispose(),
    e._signalHook = void 0,
    e.signalValueChanging.dispose(),
    e.signalValueChanging = void 0,
    e.signalValueChanged.dispose(),
    e.signalValueChanged = void 0,
    this._disposed = !0
}
dump(e = {
}) {

var t;
const o = {

    l: HSConstants.ClassLNameToSName.get(this.constructor.Class),
    id: this.id
};
return d(this.__seekId)  &&  (o.seekId = this.__seekId),
d(this.__textureURI)  &&  (o.textureURI = this.__textureURI),
d(this.__textureURIDefault)  &&  (o.textureURIDefault = this.__textureURIDefault),
c(this.__color)  &&  (o.color = this.__color),
d(this.__name)  &&  (o.name = this.__name),
c(this.__categoryId)  &&  (o.categoryId = this.__categoryId),
c(this.__tileSize_x)  &&  (o.tileSize_x = this.__tileSize_x),
c(this.__tileSize_y)  &&  (o.tileSize_y = this.__tileSize_y),
c(this.__initTileSize_x)  &&  (o.initTileSize_x = this.__initTileSize_x),
c(this.__initTileSize_y)  &&  (o.initTileSize_y = this.__initTileSize_y),
c(this.__offsetX)  &&  this.__offsetX  &&  (o.offsetX = this.__offsetX),
c(this.__offsetY)  &&  this.__offsetY  &&  (o.offsetY = this.__offsetY),
c(this.__rotation)  &&  this.__rotation  &&  (o.rotation = this.__rotation),
c(this.__textureRotation)  &&  this.__textureRotation  &&  (o.textureRotation = this.__textureRotation),
d(this.__normalTexture)  &&  (o.normalTexture = this.__normalTexture),
c(this.__normalTileSize_x)  &&  (o.normalTileSize_x = this.__normalTileSize_x),
c(this.__normalTileSize_y)  &&  (o.normalTileSize_y = this.__normalTileSize_y),
c(this.__flipX)  &&  (o.flipX = this.__flipX),
c(this.__flipY)  &&  (o.flipY = this.__flipY),
c(this.__seamFillerSupported)  &&  this.__seamFillerSupported  &&  (o.seamFillerSupported = this.__seamFillerSupported),
c(this.__seamColor)  &&  (o.seamColor = this.__seamColor),
c(this.__seamWidth)  &&  (o.seamWidth = this.__seamWidth),
c(this.__colorMode)  &&  (o.colorMode = this.__colorMode),
c(this.__blendColor)  &&  (o.blendColor = this.__blendColor),
c(this.__defaultoffsetX)  &&  (o.defaultoffsetX = this.__defaultoffsetX),
c(this.__defaultoffsetY)  &&  (o.defaultoffsetY = this.__defaultoffsetY),
d(this.__refSeekId)  &&  (o.refSeekId = this.__refSeekId),
d(this.__parentSeekId)  &&  (o.parentSeekId = this.__parentSeekId),
c(this.__paintData)  &&  "{
}"  ! ==   JSON.stringify(this.__paintData)  &&  (o.paintData = this.__paintData),
c(this.__userDefined)  &&  "{
}"  ! ==   JSON.stringify(this.__userDefined)  &&  (o.userDefined = this.__userDefined),
c(this.seamMaterial)  &&  (o.seamMatId = null   == =  (t = this.seamMaterial)  ||  void 0   == =  t ? void 0 : t.id, g.dumpMaterialData(this.seamMaterial, e)),
c(this.metadata)  &&  (o.metadata = this.metadata.id),
c(this.__isCustomized)  &&  (o.isCustomized = this.__isCustomized),
d(this.__customizedTextureURI)  &&  (o.customizedTextureURI = this.__customizedTextureURI),
o
}
load(e, t) {

    var o;
    e  &&  (c(e.metadata)  &&  (this.__metadata = null   == =  (o = t.productsMap)  ||  void 0   == =  o ? void 0 : o.get(e.metadata)), d(e.seekId)  &&  (this.__seekId = e.seekId), d(e.textureURI)  &&  (this.__textureURI = e.textureURI), d(e.textureURIDefault)  &&  (this.__textureURIDefault = e.textureURIDefault), c(e.color)  &&  (this.__color = e.color), d(e.name)  &&  (this.__name = e.name), c(e.categoryId)  &&  (this.__categoryId = e.categoryId), c(e.tileSize_x)  &&  (this.__tileSize_x = e.tileSize_x), c(e.tileSize_y)  &&  (this.__tileSize_y = e.tileSize_y), c(e.initTileSize_x)  &&  (this.__initTileSize_x = e.initTileSize_x), c(e.initTileSize_y)  &&  (this.__initTileSize_y = e.initTileSize_y), c(e.offsetX) ? this.__offsetX = e.offsetX : this.__offsetX = 0, c(e.offsetY) ? this.__offsetY = e.offsetY : this.__offsetY = 0, c(e.rotation) ? this.__rotation = e.rotation : this.__rotation = 0, c(e.textureRotation) ? this.__textureRotation = e.textureRotation : this.__textureRotation = 0, d(e.normalTexture)  &&  (this.__normalTexture = e.normalTexture), c(e.normalTileSize_x)  &&  (this.__normalTileSize_x = e.normalTileSize_x), c(e.normalTileSize_y)  &&  (this.__normalTileSize_y = e.normalTileSize_y), c(e.flipX)  &&  (this.__flipX = e.flipX), c(e.flipY)  &&  (this.__flipY = e.flipY), c(e.seamFillerSupported) ? this.__seamFillerSupported = e.seamFillerSupported : this.__seamFillerSupported = !1, c(e.seamColor)  &&  (this.__seamColor = e.seamColor), c(e.seamWidth)  &&  (this.__seamWidth = e.seamWidth), c(e.useColor)  &&  (this.__colorMode = e.useColor ? HSCore.Material.ColorModeEnum.color : HSCore.Material.ColorModeEnum.texture), c(e.colorMode)  &&  (this.__colorMode = e.colorMode), c(e.blendColor)  &&  (this.__blendColor = e.blendColor), c(e.defaultoffsetX)  &&  (this.__defaultoffsetX = e.defaultoffsetX), c(e.defaultoffsetY)  &&  (this.__defaultoffsetY = e.defaultoffsetY), d(e.refSeekId)  &&  (this.__refSeekId = e.refSeekId), d(e.parentSeekId)  &&  (this.__parentSeekId = e.parentSeekId), c(e.paintData)  &&  (this.__paintData = e.paintData), c(e.userDefined)  &&  (this.__userDefined = e.userDefined), e.seamMatId  &&  (this.__seamMaterial = g.loadFromDumpById(e.seamMatId, t)), c(e.isCustomized)  &&  (this.__isCustomized = e.isCustomized), d(e.customizedTextureURI)  &&  (this.__customizedTextureURI = e.customizedTextureURI), void 0   == =  this.__colorMode  &&  (this.__colorMode = this.textureURI ? i.ColorModeEnum.texture : i.ColorModeEnum.color), HSCore.Util.Version.isEarlierThan(t.version, "0.19")  &&  (void 0   == =  this.color  ||  this.textureURI  ||  this.__colorMode  ! ==   i.ColorModeEnum.texture  ||  (this.__colorMode = i.ColorModeEnum.color)))
}
static dumpMaterialData(e, t = {
}) {

var o;
let i = t.materialsData  &&  t.materialsData.get(e.id);
if (i) return i;
if (i = e.dump(t), e.metadata  &&  t.productsMap) {

    const i = (null   == =  (o = e.seekId)  ||  void 0   == =  o ? void 0 : o.includes(a.PaveMetaPrefix))  ||  !t.shallowSaveMeta  ||  HSCore.Util.Entity.deepSaveMeta(e) ? e.metadata : {

        id: e.metadata.id,
        seekId: e.metadata.seekId
    };
t.productsMap.set(e.metadata.id, i)
}
return t.materialsData  &&  t.materialsData.set(e.id, i),
i
}
static createFromDump(e, t = {
}) {

if (!e) return;
let o,
i = e.id;
return t.materialIdGenerator  &&  (i = t.materialIdGenerator.generate(i)),
i  &&  t.materials  &&  (o = t.materials.get(i), o)  ||  (o = new g(i), t.materials  &&  t.materials.set(o.id, o), o.load(e, t)),
o
}
static loadFromDump(e, t = {
}, o = !1) {

if (!e) return;
const i = g.getExistingMaterialData(e.id, t);
return i ? (o  &&  i.load(e, t), i) : g.createFromDump(e, t)
}
static loadFromDumpById(e, t = {
}, o = !1) {

if (!e) return;
const i = g.getExistingMaterialData(e, t),
n = t.materialsData  &&  t.materialsData.get(e);
return i ? (o  &&  n  &&  i.load(n, t), i) : n ? g.createFromDump(n, t) : void 0
}
static getExistingMaterialData(e, t = {
}) {

if (!e) return;
let o = e;
return o  &&  t.materialIdGenerator  &&  t.materialIdGenerator.getNewId  &&  (o = t.materialIdGenerator.getNewId(e)),
o ? t.getMaterialById ? t.getMaterialById(o) : t.materials  &&  t.materials.get(o) : void 0
}
}
t.MaterialData = g,
g.Class = HSConstants.ModelClass.MaterialData
}
