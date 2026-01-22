/**
 * Module: Seam
 * Original ID: 68910
 * Exports: Seam
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Seam = void 0;
const i = o(25981),
n = o(47195),
r = o(59145),
a = o(9318);
class s {

    constructor(e) {

        this._material = new n.MaterialData,
        this._setFrom(e)
    }
static create(e) {

    const t = new s;
    return e  &&  (t._width = e.width, t._material = n.MaterialData.create(e.material)),
    t
}
dump() {

    return {

        width: this.width,
        material: {

            blendColor: this.blendColor,
            color: this.color,
            normalTexture: this.normalTexture,
            textureURI: this.textureURI,
            seekId: this.seekId,
            colorMode: this.colorMode
        }
}
}
get width() {

    return this._width  ||  0
}
get blendColor() {

    return this._material.blendColor
}
get color() {

    return this._material.color
}
get normalTexture() {

    return this._material.normalTexture
}
get textureURI() {

    return this._material.textureURI
}
get seekId() {

    return this._material.seekId
}
get colorMode() {

    return this._material.colorMode  ||  i.ColorModeEnum.texture
}
get colorString() {

    return a.Util.convertColorToString(this.color)
}
get useColor() {

    return this.colorMode   == =  i.ColorModeEnum.color
}
get useTexture() {

    return this.colorMode   == =  i.ColorModeEnum.texture
}
get useBlend() {

    return this.colorMode   == =  i.ColorModeEnum.blend
}
get material() {

    return this._material
}
getArgs() {

    return this.dump()
}
clone(e) {

    const t = new s(this);
    return e  &&  t._setFrom(e),
    t
}
equals(e) {

    if (!(0, r.nearlyEquals)(this.width, e.width)) return !1;
    const t = n.MaterialData.create(e.material);
    return !!this._material.equals(t)
}
hashKey() {

    return JSON.stringify(this.dump())
}
getSeamForFGI() {

    return {

        seekId: this.seekId,
        seamWidth: this.width,
        normalTexture: this.normalTexture,
        textureURI: this.textureURI,
        color: this.color,
        colorMode: this.colorMode,
        tileSize_x: this.width / 2,
        tileSize_y: 1,
        normalTileSize_x: this.width / 2,
        normalTileSize_y: this.width / 2,
        hashKey: this.hashKey()
    }
}
imageSrc() {

    const {

        colorMode: e
    } = this;
switch (e) {

    case i.ColorModeEnum.texture:
    return this.textureURI;
    case i.ColorModeEnum.color:
    return this.colorString ? `#${
        this.colorString
    }` : void 0;
default:
return
}
}
isEmpty() {

    const {

        colorMode: e
    } = this;
switch (e) {

    case i.ColorModeEnum.texture:
    return void 0   == =  this.textureURI;
    case i.ColorModeEnum.color:
    return void 0   == =  this.color;
    case i.ColorModeEnum.blend:
    return void 0   == =  this.blendColor;
    default:
    return !0
}
}
_setFrom(e) {

    e  &&  (void 0  ! ==   e.width  &&  (this._width = e.width), void 0  ! ==   e.material  &&  (this._material = n.MaterialData.create(e.material)))
}
}
t.Seam = s
}
