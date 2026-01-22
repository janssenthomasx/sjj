/**
 * Module: CustomizedTileUtil
 * Original ID: 88644
 * Exports: CustomizedTileUtil
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedTileUtil = void 0;
const o = {

    System: "system",
    Custom: "custom",
    EditSize: "editsize"
};
Object.freeze(o);
const i = {

    isCustomizedTilesMaterial: e => HSCore.Util.PaintMaterial.isCustomizedTilesMaterial(e),
    textureIsRectangle(e) {

        const t = HSCore.Util.PaintMaterial.parseCustomizedTilePaintData(e);
        return t.type  ! ==   o.Custom  ||  t.isRectangle
    },
getTextureBoundary(e) {

    const t = HSCore.Util.PaintMaterial.parseCustomizedTilePaintData(e);
    return t.type   == =  o.Custom ? t.mPath : null
},
getDefaultOffset(e) {

    const t = HSCore.Util.PaintMaterial.parseCustomizedTilePaintData(e);
    return t.type  ! ==   o.Custom ? t.defaultOffset : null
}
};
t.CustomizedTileUtil = i
}
