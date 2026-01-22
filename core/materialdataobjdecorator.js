/**
 * Module: MaterialDataObjDecorator
 * Original ID: 92291
 * Exports: MaterialDataObjDecorator
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MaterialDataObjDecorator = void 0;
const i = o(20198),
n = o(95896);
t.MaterialDataObjDecorator = class {

    constructor(e) {

        this._materialDataObj = e
    }
toMaterialObj() {

    var e,
    t,
    o,
    r;
    const a = this._materialDataObj,
    s = n.MaterialConvertor.getTileSizeScale(a);
    let l;
    return a.normalTexture  &&  (l = {

        textureUrl: a.normalTexture,
        tileSize_x: a.normalTileSize_x,
        tileSize_y: a.normalTileSize_y
    }),
{

    seekId: null  ! ==   (e = a.seekId)  &&  void 0  ! ==   e ? e : "",
    tileSize_x: a.initTileSize_x  ||  1,
    tileSize_y: a.initTileSize_y  ||  1,
    colorMode: null  ! ==   (t = a.colorMode)  &&  void 0  ! ==   t ? t : i.ColorMode.Color,
    color: a.color,
    blendColor: a.blendColor,
    textureUrl: null  ! ==   (o = a.textureURI)  &&  void 0  ! ==   o ? o : "",
    offsetX: a.offsetX  ||  0,
    offsetY: a.offsetY  ||  0,
    rotation: a.rotation  ||  0,
    flipX: a.flipX,
    flipY: a.flipY,
    scaleX: s[0],
    scaleY: s[1],
    normalParams: l ? [l] : void 0,
    fit: !1   == =  (null   == =  (r = a.userDefined)  ||  void 0   == =  r ? void 0 : r.notExtendImageToFitFace)  ||  void 0,
    isTransparent: !!a.isTransparent
}
}
}
}
