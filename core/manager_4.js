/**
 * Module: Manager
 * Original ID: 82387
 * Exports: Manager
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Manager = void 0;
const i = o(41861);
class n {

    constructor() {

        this.MaterialTypeEnum = {

            spreadCustomTiles: "spread_custom_tiles",
            dwgCustomTiles: "dwg_custom_tiles"
        },
    this._materialProcess = {
    },
this._materialSeamedImageProcess = {
},
this._materialBoundaryPathProcess = {
},
this._materialInnerPathsProcess = {
},
this._materialIsRectangle = {
},
this._materialNeedToChangeDataURL = {
},
this._materialTypeName = {
},
this._materialInnerPaths = {
},
this._materialAreaSeek = {
},
this._productsMap = new Map,
this._materialPostProcess = {
},
this._materialDefaultOffset = {
},
this._handlers = new Map,
this._normalMapMaterialData = new Map,
this._defaultMaterialData = new Map,
this._patternMaterialData = new Map,
this.registerDefaultMaterialData("DEFAULT_WALL_MATERIAL", HSConstants.Constants.DEFAULT_WALL_MATERIAL),
this.registerDefaultMaterialData("DEFAULT_FLOOR_MATERIAL", HSConstants.Constants.DEFAULT_FLOOR_MATERIAL),
this.registerDefaultMaterialData("DEFAULT_WALL_WHITE_PAINT", HSConstants.Constants.DEFAULT_WALL_WHITE_PAINT),
this.registerDefaultMaterialData("DEFAULT_WALL_INNER_MATERIAL", HSConstants.Constants.DEFAULT_WALL_INNER_MATERIAL),
this.registerDefaultMaterialData("DEFAULT_CEILING_MATERIAL", HSConstants.Constants.DEFAULT_CEILING_MATERIAL),
this.registerCustomizedTileService()
}
registerCustomizedTileService() {

    const e = "hsw.plugin.customizedtiles";
    this.registerMaterialIsRectangleProcess(e, {

        check: HSCore.Util.CustomizedTile.isCustomizedTilesMaterial,
        do: HSCore.Util.CustomizedTile.textureIsRectangle
    }),
this.registerMaterialBoundaryProcess(e, {

    check: HSCore.Util.CustomizedTile.isCustomizedTilesMaterial,
    do: HSCore.Util.CustomizedTile.getTextureBoundary
}),
this.registerMaterialGetDefaultOffsetProcess(e, {

    check: HSCore.Util.CustomizedTile.isCustomizedTilesMaterial,
    do: HSCore.Util.CustomizedTile.getDefaultOffset
})
}
getMetaData(e) {

    let t = this._productsMap.get(e);
    return t  ||  (t = HSCatalog.Manager.instance().getBuildingProductMeta(e)),
    t
}
setMetaData(e) {

    e.productType   == =  HSCatalog.ProductTypeEnum.Material  &&  this._productsMap.set(e.seekId, e)
}
getPatternMaterialData(e) {

    return this._patternMaterialData.get(e)
}
setPatternMaterialData(e, t) {

    this._patternMaterialData.set(e, t)
}
getMaterials() {

    return this._productsMap
}
getImageFromMaterialData(e) {

    if (!e.textureURI) return Promise.resolve("");
    if ("string"  ==  typeof e.textureURI  &&  ""  ! ==   e.textureURI) return Promise.resolve(e.textureURI);
    for (const t in this._materialProcess)
    if (this._materialProcess[t].checkMaterial(e)) return this._materialProcess[t].generateImage(e);
    return Promise.resolve("")
}
getSeamedImageFromMaterialData(e) {

    if (!e.textureURI) return Promise.resolve("");
    if (e.textureURIDefault  &&  "string"  ==  typeof e.textureURI  &&  ""  ! ==   e.textureURI) return Promise.resolve(e.textureURI);
    for (const t in this._materialSeamedImageProcess)
    if (this._materialSeamedImageProcess[t].checkMaterial(e)) return this._materialSeamedImageProcess[t].generateImage(e);
    return Promise.resolve("")
}
getBoundaryFromMaterialData(e) {

    for (const t in this._materialBoundaryPathProcess)
    if (this._materialBoundaryPathProcess[t].checkMaterial(e)) return this._materialBoundaryPathProcess[t].getBoundary(e);
    return null
}
getInnerPathsFromMaterialData(e) {

    for (const t in this._materialInnerPathsProcess)
    if (this._materialInnerPathsProcess[t].checkMaterial(e)) return this._materialInnerPathsProcess[t].getInnerPaths(e);
    return null
}
getIsRectangleFromMaterialData(e) {

    for (const t in this._materialIsRectangle)
    if (this._materialIsRectangle[t].checkMaterial(e)) return this._materialIsRectangle[t].isRectangle(e);
    return !0
}
isMaterialNeedToChangeDataURL(e) {

    for (const t in this._materialNeedToChangeDataURL)
    if (this._materialNeedToChangeDataURL[t].checkMaterial(e)  &&  "string"  ==  typeof e.textureURI  &&  (""   == =  e.textureURI  ||  HSCore.Util.Url.isDataUrl(e.textureURI))) return !0;
    return !1
}
registerMaterialDataProcess(e, t) {

    this._materialProcess[e] = this._materialProcess[e]  ||  {
    },
this._materialProcess[e].checkMaterial = t.check,
this._materialProcess[e].generateImage = t.do
}
registerSeamedImageProcess(e, t) {

    this._materialSeamedImageProcess[e] = this._materialSeamedImageProcess[e]  ||  {
    },
this._materialSeamedImageProcess[e].checkMaterial = t.check,
this._materialSeamedImageProcess[e].generateImage = t.do
}
registerMaterialBoundaryProcess(e, t) {

    this._materialBoundaryPathProcess[e] = this._materialBoundaryPathProcess[e]  ||  {
    },
this._materialBoundaryPathProcess[e].checkMaterial = t.check,
this._materialBoundaryPathProcess[e].getBoundary = t.do
}
registerMaterialInnerPathsProcess(e, t) {

    this._materialInnerPathsProcess[e] = this._materialInnerPathsProcess[e]  ||  {
    },
this._materialInnerPathsProcess[e].checkMaterial = t.check,
this._materialInnerPathsProcess[e].getInnerPaths = t.do
}
registerMaterialIsRectangleProcess(e, t) {

    this._materialIsRectangle[e] = this._materialIsRectangle[e]  ||  {
    },
this._materialIsRectangle[e].checkMaterial = t.check,
this._materialIsRectangle[e].isRectangle = t.do
}
registerMaterialNeedToChangeDataURL(e, t) {

    this._materialNeedToChangeDataURL[e] = this._materialNeedToChangeDataURL[e]  ||  {
    },
this._materialNeedToChangeDataURL[e].checkMaterial = t.check
}
registerMaterialTypeName(e, t) {

    this._materialTypeName[e] = this._materialTypeName[e]  ||  {
    },
this._materialTypeName[e].checkMaterial = t.check
}
registerMaterialInternalPaths(e, t) {

    this._materialInnerPaths[e] = this._materialInnerPaths[e]  ||  {
    },
this._materialInnerPaths[e].checkMaterial = t.check,
this._materialInnerPaths[e].getInnerPaths = t.do
}
registerPostProcessMaterialProcess(e, t) {

    this._materialPostProcess[e] = this._materialPostProcess[e]  ||  {
    },
this._materialPostProcess[e].checkMaterial = t.check,
this._materialPostProcess[e].postProcessMaterial = t.do
}
registerMaterialGetDefaultOffsetProcess(e, t) {

    this._materialDefaultOffset[e] = this._materialPostProcess[e]  ||  {
    },
this._materialDefaultOffset[e].checkMaterial = t.check,
this._materialDefaultOffset[e].getDefaultOffset = t.do
}
getCutomizedMaterialDefaultOffset(e) {

    return i.Logger.console.error("deprecated, use getCustomizedMaterialDefaultOffset instead!"),
    this.getCustomizedMaterialDefaultOffset(e)
}
getCustomizedMaterialDefaultOffset(e) {

    for (const t in this._materialDefaultOffset)
    if (this._materialDefaultOffset[t].checkMaterial(e)) return this._materialDefaultOffset[t].getDefaultOffset(e)
}
getMaterialTypeName(e) {

    for (const t in this._materialTypeName)
    if (this._materialTypeName[t].checkMaterial) {

        const o = this._materialTypeName[t].checkMaterial(e);
        if (null  ! ==   o) return o
    }
return null
}
getMaterialInternalPaths(e) {

    for (const t in this._materialInnerPaths)
    if (this._materialInnerPaths[t].checkMaterial(e)) return this._materialInnerPaths[t].getInnerPaths(e);
    return null
}
registerMaterialAreaAndSeekId(e, t) {

    this._materialAreaSeek[e] = this._materialAreaSeek[e]  ||  {
    },
this._materialAreaSeek[e].checkMaterial = t.check,
this._materialAreaSeek[e].getAreaAndSeekId = t.do
}
getMaterialAreaSeekId(e) {

    for (const t in this._materialAreaSeek)
    if (this._materialAreaSeek[t].checkMaterial(e)) return this._materialAreaSeek[t].getAreaAndSeekId(e);
    return null
}
getMaterialMainSeekId(e) {

    let t,
    o = null,
    i = -1;
    for (const n in this._materialAreaSeek)
    if (this._materialAreaSeek[n].checkMaterial(e)) {

        t = this._materialAreaSeek[n].getAreaAndSeekId(e);
        for (const e in t) t.hasOwnProperty(e)  &&  t[e] > i  &&  (o = e, i = t[e]);
        return o
    }
return e.seekId
}
postProcessMaterial(e) {

    for (const t in this._materialPostProcess) this._materialPostProcess[t].checkMaterial(e)  &&  this._materialPostProcess[t].postProcessMaterial(e)
}
getNormalMaterialData(e) {

    return this._normalMapMaterialData.get(e)
}
setNormalMaterialData(e, t) {

    this._normalMapMaterialData.set(e, t)
}
getDefaultMaterialData(e) {

    return HSCore.Material.MaterialData.create(this._defaultMaterialData.get(e))
}
registerDefaultMaterialData(e, t) {

    this._defaultMaterialData.set(e, t)
}
registerHandler(e, t) {

    this._handlers.set(e, t)
}
static instance() {

    return n._instance = n._instance  ||  new n,
    n._instance
}
}
t.Manager = n
}
