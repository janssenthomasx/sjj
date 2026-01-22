/**
 * Module: NCParametricModelMaterialDataUtil
 * Original ID: 28775
 * Exports: NCParametricModelMaterialDataUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCParametricModelMaterialDataUtil = void 0;
const i = o(47195);
t.NCParametricModelMaterialDataUtil = class {

    static toMaterialDataWithVersion(e) {

        if (!e  ||  e.regions) return i.MaterialData.create();
        const t = e;
        if (!t.version) return i.MaterialData.create(t);
        let o;
        return t.version,
        o = this._toMaterialDataV1(t),
        o
    }
static isOldVersion(e) {

    return !(!e  ||  e.regions  ||  e.version)
}
static _toMaterialDataV1(e) {

    const t = {

        seekId: e.seekId,
        colorMode: e.colorMode,
        color: e.color,
        textureURI: e.textureURI,
        offsetX: e.offsetX,
        offsetY: e.offsetY,
        rotation: e.rotation,
        normalTexture: e.normalTexture,
        isTransparent: e.isTransparent
    };
"stretch"   == =  e.paveMethod  &&  (t.userDefined = {

    notExtendImageToFitFace: !1
});
const o = i.MaterialData.create(t);
return void 0  ! ==   e.scaleX  &&  1  ! ==   e.scaleX  &&  void 0  ! ==   o.initTileSize_x  &&  (o.tileSize_x = e.scaleX * o.initTileSize_x),
void 0  ! ==   e.scaleY  &&  1  ! ==   e.scaleY  &&  void 0  ! ==   o.initTileSize_y  &&  (o.tileSize_y = e.scaleY * o.initTileSize_y),
o
}
}
}
