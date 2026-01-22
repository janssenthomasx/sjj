/**
 * Module: Util
 * Original ID: 9318
 * Exports: Util
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Util = void 0;
const i = o(55995),
n = o(82387),
r = o(25981),
a = new RegExp("/i/[0-9a-f]{
    8
}(-[0-9a-f]{
4
}){
3
}-[0-9a-f]{
12
}/wallfloor(?=.jpg)", "i"),
s = {
};
s[HSConstants.Position.Top] = [HSConstants.Position.Top,
    HSConstants.Position.Right],
s[HSConstants.Position.Bottom] = [HSConstants.Position.Bottom,
    HSConstants.Position.Left],
s[HSConstants.Position.Left] = [HSConstants.Position.Left,
    HSConstants.Position.Bottom],
s[HSConstants.Position.Right] = [HSConstants.Position.Right,
    HSConstants.Position.Top],
s[HSConstants.Position.Center] = [HSConstants.Position.Center,
    HSConstants.Position.Middle],
s[HSConstants.Position.Middle] = [HSConstants.Position.Middle,
    HSConstants.Position.Center];
const l = {

    isSeamFillerSupported: void 0,
    getFaceType(e, t) {

        let o;
        return e instanceof HSCore.Model.Wall ? o = t  &&  t.face ? t.face : HSCore.Model.WallSurfaceTypeEnum.inner : e instanceof HSCore.Model.Face  &&  (o = t  &&  t.face ? t.face : HSCore.Util.Face.getFaceType(e)),
        o
    },
getEntityMaterial: (e, t) => e instanceof HSCore.Model.Wall  ||  e instanceof HSCore.Model.Slab ? e.getMaterial(t) : e instanceof HSCore.Model.Face ? e.material : e instanceof HSCore.Model.CustomizedModel  ||  e instanceof HSCore.Model.NCustomizedFeatureModel  ||  e instanceof HSCore.Model.NCustomizedModelLightSlot  ||  e instanceof HSCore.Model.CustomizedPMModel ? e.getFaceMaterial(t) : void 0,
getProfileDistance(e, t, o) {

    let i = 0;
    if (!e  ||  0  ==  e.length) return i;
    const n = t  ||  1,
    r = o  ||  1;
    for (let t = 0, o = e.length - 1; t < o; t++) {

        const o = e[t],
        a = e[t + 1];
        i  +=  Math.hypot((a.y - o.y) * r, (a.x - o.x) * n)
    }
return i
},
convertColorToString: e => (e |= 0, new THREE.Color(e).getHexString()),
convertColorToNumber: e => null  ==  e ? 16777215 : "number"  ==  typeof e ? e : ("string"  ==  typeof e  &&  ((e = e.trim()).startsWith("#")  ||  (e = "#" + e)), new THREE.Color(e).getHex()),
getSeamMaterialData(e) {

    if (!e) return new HSCore.Material.MaterialData;
    let t = HSCore.Material.ColorModeEnum.texture;
    const o = [HSCatalog.ContentTypeEnum.SeamFiller];
    e  &&  e.contentType  &&  e.contentType.isTypeOf(o)  &&  (t = HSCore.Material.ColorModeEnum.color);
    const i = new HSCore.Material.MaterialData;
    return i.metadata = e,
    i.tileSize_x = .01,
    i.tileSize_y = 1,
    i.colorMode = t,
    i.seekId = e.seekId,
    i
},
getMaterialData(e) {

    const t = {
    };
if (e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedTiles)  &&  e.templateData  &&  (t.pinhua = JSON.stringify(e.templateData)), e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_MaterialWithSeam)  &&  this.isSeamFillerSupported  &&  (e.seamFillerSupported = !0), e.userFreeData) {

    const o = e.userFreeData.data;
    o  &&  o.type  &&  "editsize"   == =  o.type  &&  (t.pinhua = JSON.parse(o.userDefined))
}
let o = e.colorMode;
e  &&  e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Paint)  &&  (o = HSCore.Material.ColorModeEnum.color);
const i = new HSCore.Material.MaterialData;
return i.metadata = e,
i.setMaterialData({

    seekId: e.id,
    textureURI: e.textureUrl,
    iconSmallURI: e.iconSmallURI,
    tileSize_x: e.tileSize_x,
    tileSize_y: e.tileSize_y,
    rotation: e.rotation  ||  0,
    color: e.color,
    paintData: t,
    userDefined: {
    },
normalTexture: e.normalTexture,
normalTileSize_x: e.normalTileSize_x,
normalTileSize_y: e.normalTileSize_y,
seamFillerSupported: e.seamFillerSupported,
seamWidth: e.seamWidth,
seamColor: e.seamColor,
colorMode: o,
seamMaterial: e.seamMaterial  ||  {
},
categoryId: e.categories  &&  e.categories[0],
offsetX: e.offsetX  ||  0,
offsetY: e.offsetY  ||  0
}),
i
},
setMaterialData(e, t) {

    e.setMaterialData(t)
},
isSameMaterialData: (e, t) => e.color   == =  t.color  &&  e.defaultTextureURI   == =  t.defaultTextureURI  &&  e.offsetX   == =  t.offsetX  &&  e.offsetY   == =  t.offsetY  &&  e.rotation   == =  t.rotation  &&  e.seamColor   == =  t.seamColor  &&  e.seamFillerSupported   == =  t.seamFillerSupported  &&  e.seamWidth   == =  t.seamWidth  &&  e.seekId   == =  t.seekId  &&  e.textureURI   == =  t.textureURI  &&  e.tileSize_x   == =  t.tileSize_x  &&  e.tileSize_y   == =  t.tileSize_y,
getMaterialDataFromCatalogMeta: e => l.getMaterialDataObjectFromCatalogMeta(e).toJson(),
getMaterialDataObjectFromCatalogMeta(e) {

    let t = !1;
    e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedMaterial)  &&  (t = !0);
    const o = this.getDefaultCustomizedModelMaterialData();
    return o.metadata = e,
    o.seekId = e.seekId,
    o.textureURI = e.textureUrl,
    o.tileSize_x = e.tileSize_x  ||  1,
    o.tileSize_y = e.tileSize_y  ||  1,
    o.flipX = e.flipX  ||  !1,
    o.flipY = e.flipY  ||  !1,
    o.iconSmallURI = e.iconSmallURI,
    o.rotation = e.rotation  ||  0,
    o.color = e.color,
    o.colorMode = e.colorMode,
    o.userDefined = e.userDefined  ||  null,
    o.seamFillerSupported = e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_MaterialWithSeam)  &&  this.isSeamFillerSupported,
    e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_stoneMaterial) ? o.seamWidth = 0 : e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.KitchenCeiling)  &&  (o.seamWidth = 2, o.seamColor = "3b3b3b"),
    o.isCustomized = t,
    o
},
getDIYMaterialDataFromMaterialEntity(e) {

    const t = e.getMaterialData();
    return t ? t.toJson() : void 0
},
getDefaultCustomizedModelMaterialData: () => HSCore.Material.MaterialData.create({

    seekId: "",
    textureURI: "",
    tileSize_x: 1,
    tileSize_y: 1,
    offsetX: 0,
    offsetY: 0,
    flipX: !1,
    flipY: !1,
    rotation: 0,
    color: HSConstants.Constants.CUSTOMIZEDMODEL_FACE_DEFAULT_COLOR,
    seamColor: "FFFFFF",
    seamWidth: 2,
    isCustomized: !1,
    seamFillerSupported: !1,
    userDefined: null
}),
quickAlignMaterial(e, t, o) {

    const i = [HSConstants.Position.Top,
        HSConstants.Position.Left,
        HSConstants.Position.Bottom,
        HSConstants.Position.Right,
        HSConstants.Position.Center,
        HSConstants.Position.Middle,
        HSConstants.Position.TopLeft,
        HSConstants.Position.TopRight,
        HSConstants.Position.BottomLeft,
        HSConstants.Position.BottomRight,
        HSConstants.Position.TopCenter,
        HSConstants.Position.BottomCenter,
        HSConstants.Position.LeftMiddle,
        HSConstants.Position.CenterMiddle,
        HSConstants.Position.RightMiddle].indexOf(o);
    if (i  <=  5) return this.quickAlignMaterialBase(e, t, o);
    switch (i) {

        case 6:
        e = this.quickAlignMaterialBase(e, t, HSConstants.Position.Top),
        e = this.quickAlignMaterialBase(e, t, HSConstants.Position.Left);
        break;
        case 7:
        e = this.quickAlignMaterialBase(e, t, HSConstants.Position.Top),
        e = this.quickAlignMaterialBase(e, t, HSConstants.Position.Right);
        break;
        case 8:
        e = this.quickAlignMaterialBase(e, t, HSConstants.Position.Bottom),
        e = this.quickAlignMaterialBase(e, t, HSConstants.Position.Left);
        break;
        case 9:
        e = this.quickAlignMaterialBase(e, t, HSConstants.Position.Bottom),
        e = this.quickAlignMaterialBase(e, t, HSConstants.Position.Right);
        break;
        case 10:
        e = this.quickAlignMaterialBase(e, t, HSConstants.Position.Top),
        e = this.quickAlignMaterialBase(e, t, HSConstants.Position.Center);
        break;
        case 11:
        e = this.quickAlignMaterialBase(e, t, HSConstants.Position.Bottom),
        e = this.quickAlignMaterialBase(e, t, HSConstants.Position.Center);
        break;
        case 12:
        e = this.quickAlignMaterialBase(e, t, HSConstants.Position.Left),
        e = this.quickAlignMaterialBase(e, t, HSConstants.Position.Middle);
        break;
        case 13:
        e = this.quickAlignMaterialBase(e, t, HSConstants.Position.Center),
        e = this.quickAlignMaterialBase(e, t, HSConstants.Position.Middle);
        break;
        case 14:
        e = this.quickAlignMaterialBase(e, t, HSConstants.Position.Right),
        e = this.quickAlignMaterialBase(e, t, HSConstants.Position.Middle)
    }
return e
},
quickAlignMaterialBase(e, t, o) {

    let i = t.max.x - t.min.x,
    n = t.max.y - t.min.y,
    r = 0,
    a = 0;
    const s = Math.round(e.rotation / 90  ||  0),
    l = [HSConstants.Position.Top,
        HSConstants.Position.Left,
        HSConstants.Position.Bottom,
        HSConstants.Position.Right,
        HSConstants.Position.Center,
        HSConstants.Position.Middle],
    c = l.indexOf(o);
    return c  >=  4 ? o = l[(s % 2 + c) % 2 + 4] : c  >=  0  &&  (o = l[(s + c) % 4]),
    s % 2  &&  (i = t.max.y - t.min.y, n = t.max.x - t.min.x, r = (i - n) / 2 % e.tileSize_x / e.tileSize_x, a = (i - n) / 2 % e.tileSize_y / e.tileSize_y),
    o  ==  HSConstants.Position.Left ? e.offsetX = r : o  ==  HSConstants.Position.Center ? e.offsetX = r + 1 - 100 * i % (100 * e.tileSize_x) / 2 / e.tileSize_x / 100 : o  ==  HSConstants.Position.Right ? e.offsetX = r + 1 - 100 * i % (100 * e.tileSize_x) / e.tileSize_x / 100 : o  ==  HSConstants.Position.Top ? e.offsetY = a : o  ==  HSConstants.Position.Middle ? e.offsetY = a + 100 * n % (100 * e.tileSize_y) / 2 / e.tileSize_y / 100 : o  ==  HSConstants.Position.Bottom  &&  (e.offsetY = a + 100 * n % (100 * e.tileSize_y) / e.tileSize_y / 100),
    e
},
normalizeOffset: e => (e.offsetX  -=  Math.floor(e.offsetX), e.offsetY  -=  Math.floor(e.offsetY), e),
isCatalogMaterial(e) {

    return Object.keys(HSCore.Material.MaterialIdEnum).map((function (e) {

        return HSCore.Material.MaterialIdEnum[e]
    })).every((function (t) {

    return e  ! ==   t
}), this)
},
switchMaterialTextureURI(e) {

    if (this.isSeamFillerSupported  &&  e  &&  e.textureURI  &&  !e.textureURIDefault  &&  this.isCatalogMaterial(e.seekId)) {

        const t = e.textureURI.replace(a, (function (e) {

            return e + "_bak"
        }));
    e.textureURIDefault = e.textureURI,
    e.textureURI = t
}
},
quickAlignMaterialForDiy(e, t, o) {

    if (null  !=  s[o]) {

        const i = this.quickAlignMaterialForDiyBase(e, t, o);
        return e.offsetX = i.offsetX,
        void (e.offsetY = i.offsetY)
    }
let i,
n;
switch (o) {

    case HSConstants.Position.TopLeft:
    i = HSConstants.Position.Top,
    n = HSConstants.Position.Left;
    break;
    case HSConstants.Position.TopRight:
    i = HSConstants.Position.Top,
    n = HSConstants.Position.Right;
    break;
    case HSConstants.Position.BottomLeft:
    i = HSConstants.Position.Bottom,
    n = HSConstants.Position.Left;
    break;
    case HSConstants.Position.BottomRight:
    i = HSConstants.Position.Bottom,
    n = HSConstants.Position.Right;
    break;
    case HSConstants.Position.TopCenter:
    i = HSConstants.Position.Top,
    n = HSConstants.Position.Center;
    break;
    case HSConstants.Position.BottomCenter:
    i = HSConstants.Position.Bottom,
    n = HSConstants.Position.Center;
    break;
    case HSConstants.Position.LeftMiddle:
    i = HSConstants.Position.Left,
    n = HSConstants.Position.Middle;
    break;
    case HSConstants.Position.CenterMiddle:
    i = HSConstants.Position.Center,
    n = HSConstants.Position.Middle;
    break;
    case HSConstants.Position.RightMiddle:
    i = HSConstants.Position.Right,
    n = HSConstants.Position.Middle
}
if (i  &&  n) {

    let o = this.quickAlignMaterialForDiyBase(e, t, i);
    e.offsetX = o.offsetX,
    e.offsetY = o.offsetY,
    o = this.quickAlignMaterialForDiyBase(e, t, n),
    e.offsetX = o.offsetX,
    e.offsetY = o.offsetY
}
},
quickAlignMaterialForDiyBase(e, t, o) {

    const i = t.max.x - t.min.x,
    n = t.max.y - t.min.y,
    r = Math.round(e.rotation / 90  ||  0),
    a = r * Math.PI / 2,
    l = i * Math.cos(a) - n * Math.sin(a),
    c = i * Math.sin(a) + n * Math.cos(a),
    d = {

        offsetX: e.offsetX,
        offsetY: e.offsetY
    };
switch (s[o][r % 2]) {

    case HSConstants.Position.Left:
    d.offsetX = l / e.tileSize_x;
    break;
    case HSConstants.Position.Center:
    d.offsetX = l / e.tileSize_x % 1 / 2;
    break;
    case HSConstants.Position.Right:
    d.offsetX = 0;
    break;
    case HSConstants.Position.Top:
    d.offsetY = 0;
    break;
    case HSConstants.Position.Middle:
    d.offsetY = c / e.tileSize_y % 1 / 2;
    break;
    case HSConstants.Position.Bottom:
    d.offsetY = c / e.tileSize_y
}
return this.normalizeOffset(d)
},
getPinhuaRotation(e) {

    let t,
    o;
    switch (e) {

        case HSConstants.Position.BottomLeft:
        case HSConstants.Position.BottomCenter:
        case HSConstants.Position.LeftMiddle:
        case HSConstants.Position.TopLeft:
        t = 0,
        o = 0;
        break;
        case HSConstants.Position.TopCenter:
        case HSConstants.Position.TopRight:
        t = 2,
        o = 0;
        break;
        case HSConstants.Position.RightMiddle:
        case HSConstants.Position.BottomRight:
        t = 3,
        o = 0;
        break;
        case HSConstants.Position.CenterMiddle:
        t = 0,
        o = 0
    }
return {

    major: t,
    minor: o
}
},
getIconSmallURI(e) {

    if (!e) return;
    const t = n.Manager.instance();
    if ("customized"   == =  e.seekId  &&  e.paintData  &&  e.paintData.pinhua) {

        const o = JSON.parse(e.paintData.pinhua),
        i = t.getMetaData(o.originMaterial);
        if (i  &&  i.thumbnail) return i.thumbnail
    }
const o = t.getMetaData(e.seekId);
return o  &&  o.thumbnail ? HSCore.Material.Util.getIconURI(o.thumbnail) : !e.textureURI  ||  e.textureURI.includes("data:image") ? e.textureURI : e.textureURI.indexOf("?") > 0 ? e.textureURI + "&type=icon" : e.textureURI + "?type=icon"
},
getIconLargeURI: e => !e.textureURI  ||  e.textureURI.includes("data:image") ? e.textureURI : e.textureURI.indexOf("?") > 0 ? e.textureURI + "&type=icon" : e.textureURI + "?type=icon",
getIconURI: e => e + (e.indexOf("?") > 0 ? "&type=icon" : "?type=icon"),
isWallPanelMaterial: e => !!e  &&  !(e._types[0]  ! ==   HSCatalog.ContentTypeEnum.AdvMaterial  ||  !e.isTypeOf(HSCatalog.ContentTypeEnum.ext_WallPanelMaterial)),
getStyleType(e) {

    let t = !1,
    o = !1;
    if (!e) return {

        doAlignment: t,
        doPosition: o
    };
const i = n.Manager.instance().getMetaData(e.seekId);
if (i) {

    if (i.contentType.isTypeOf(HSCatalog.ContentTypeEnum.KitchenCeiling)  ||  l.isWallPanelMaterial(i.contentType)) return {

        doAlignment: !0,
        doPosition: !0
    };
if (i.contentType.getTypeString()   == =  HSCatalog.ContentTypeEnum.ModelDefaultMaterial) return {

    doAlignment: !1,
    doPosition: !0
};
const e = i.contentType._types[1];
e   == =  HSCatalog.ContentTypeEnum.Paint ? (t = !1, o = !1) : HSCatalog.ContentTypeEnum.ext_not2DMaterialTexture.includes(e) ? e   == =  HSCatalog.ContentTypeEnum.Wallwrap  ||  e   == =  HSCatalog.ContentTypeEnum.CustomizedMaterial  ||  e   == =  HSCatalog.ContentTypeEnum.CustomizedTiles ? (t = !1, o = !0) : e  ! ==   HSCatalog.ContentTypeEnum.AntiqueTiles  &&  e  ! ==   HSCatalog.ContentTypeEnum.Boundary  &&  e  ! ==   HSCatalog.ContentTypeEnum.BoundaryBrick  &&  e  ! ==   HSCatalog.ContentTypeEnum.MattTiles  &&  e  ! ==   HSCatalog.ContentTypeEnum.PorcelainTiles  &&  e  ! ==   HSCatalog.ContentTypeEnum.Tiles  &&  e  ! ==   HSCatalog.ContentTypeEnum.WoodGrainTiles  &&  e  ! ==   HSCatalog.ContentTypeEnum.MarbleTiles  &&  e  ! ==   HSCatalog.ContentTypeEnum.ArtStone  &&  e  ! ==   HSCatalog.ContentTypeEnum.Quartz  &&  e  ! ==   HSCatalog.ContentTypeEnum.ArtificalStone  &&  e  ! ==   HSCatalog.ContentTypeEnum.PaintHighGloss  &&  e  ! ==   HSCatalog.ContentTypeEnum.GlassMosaic  &&  e  ! ==   HSCatalog.ContentTypeEnum.CeramicMosic  ||  (t = !0, o = !0) : (t = !1, o = !0)
}
return {

    doAlignment: t,
    doPosition: o
}
},
getSafeMaterialData(e) {

    const t = e  ||  {
    };
if (!Object.values(t).find((e => e instanceof i.Signal))) return t;
const o = new HSCore.Material.MaterialData;
return o.metadata = t.metadata,
o.categoryId = t.categoryId,
o.color = t.color,
o.blendColor = t.blendColor,
o.colorMode = t.colorMode,
o.normalTexture = t.normalTexture,
o.normalTileSize_x = t.normalTileSize_x,
o.normalTileSize_y = t.normalTileSize_y,
o.offsetX = t.offsetX,
o.offsetY = t.offsetY,
o.paintData = e.paintData  ||  {
},
o.rotation = t.rotation,
o.seamColor = t.seamColor,
o.seamFillerSupported = t.seamFillerSupported,
o.seamWidth = t.seamWidth,
o.seekId = t.seekId,
o.textureURI = t.textureURI,
o.textureURIDefault = t.textureURIDefault,
o.tileSize_x = t.tileSize_x,
o.tileSize_y = t.tileSize_y,
o.userDefined = t.userDefined  ||  {
},
o
},
isUseColorOfMaterial: e => e  &&  e.colorMode   == =  r.ColorModeEnum.color,
isUseTextureOfMaterial: e => e  &&  e.colorMode   == =  r.ColorModeEnum.texture,
isUseBlendOfMaterial: e => e  &&  e.colorMode   == =  r.ColorModeEnum.blend
};
t.Util = l
}
