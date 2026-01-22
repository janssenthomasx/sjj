/**
 * Module: NCParametricModelFGIDecorator
 * Original ID: 7584
 * Exports: NCParametricModelFGIDecorator
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCParametricModelFGIDecorator = void 0;
const i = o(20198),
n = o(92291);
t.NCParametricModelFGIDecorator = class {

    constructor(e) {

        this._model = e
    }
getFGIMaterialData(e) {

    var t;
    return {

        color: void 0  ! ==   e.color ? e.color : 16777215,
        opacity: 1,
        colorMode: null  ! ==   (t = e.colorMode)  &&  void 0  ! ==   t ? t : HSCore.Material.ColorModeEnum.color,
        seekId: e.seekId,
        texture: e.textureURI,
        normalTexture: e.normalTexture
    }
}
getUvTransform(e, t) {

    return this._getUvTransformV1(e, t)
}
_getUvTransformV1(e, t) {

    const o = e.srcUvBox,
    n = o.max.x - o.min.x,
    r = o.max.y - o.min.y,
    a = this._getMaterialObj(t),
    {

        rotation: s,
        tileSize_x: l,
        tileSize_y: c,
        fit: d
    } = a,
h = new i.MaterialObjDecorator(a);
return a.rotation = -s,
d  &&  (a.scaleX = n / l, a.scaleY = r / c),
h.getLocalToWorldUVTransformRTS()
}
_getMaterialObj(e) {

    return new n.MaterialDataObjDecorator(e).toMaterialObj()
}
}
}
