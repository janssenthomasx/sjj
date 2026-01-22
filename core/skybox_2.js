/**
 * Module: Skybox
 * Original ID: 31238
 * Exports: CustomSkyboxFillMode, SkyboxMappingType, SkyboxTypeEnum, Skybox_IO, Skybox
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
t.CustomSkyboxFillMode = t.SkyboxMappingType = t.SkyboxTypeEnum = t.Skybox_IO = t.Skybox = void 0;
const n = o(24567),
r = o(55995),
a = o(97842),
s = o(41861);
var l,
c,
d;
! function (e) {

    e.Default = "default",
    e.Builtin = "builtin",
    e.Custom = "custom",
    e.Color = "color"
}(l  ||  (l = {
})),
t.SkyboxTypeEnum = l,
Object.freeze(l),
function (e) {

    e[e.Clamp = 0] = "Clamp",
    e[e.Repeat = 1] = "Repeat"
}(c  ||  (c = {
})),
t.CustomSkyboxFillMode = c,
Object.freeze(c),
function (e) {

    e[e.ERP = 0] = "ERP",
    e[e.CustomBox = 1] = "CustomBox"
}(d  ||  (d = {
})),
t.SkyboxMappingType = d,
Object.freeze(d);
const h = 15329769;
class u extends n.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return e.rotation  &&  (r.rotation = e.rotation),
    r.intensity = e.intensity,
    e.name  &&  (r.name = e.name),
    e.bgColor  &&  (r.bgColor = e.bgColor),
    e.type  &&  (r.type = e.type   == =  l.Custom ? e.type : l.Builtin),
    e.label  &&  (r.label = e.type   == =  l.Custom ? e.label : ""),
    e.mappingType  &&  (r.mappingType = e.mappingType),
    e.fillMode  &&  (r.fillMode = e.fillMode),
    e.imageWidth  &&  (r.imageWidth = e.imageWidth),
    e.imageHeight  &&  (r.imageHeight = e.imageHeight),
    e.uvScale  &&  (r.uvScale = e.uvScale),
    e.localOffsetY  &&  (r.localOffsetY = e.localOffsetY),
    e.texelSize  &&  (r.texelSize = e.texelSize),
    t  &&  t(n, e),
    n
}
load(e, t, o) {

    super.load(e, t, o);
    const i = e;
    i.__rotation = t.rotation  ||  0,
    i.__intensity = t.intensity,
    i.__name = t.name  ||  "",
    i.__type = t.type  ||  l.Builtin,
    i.__bgColor = t.bgColor  ||  h,
    i.__fillMode = t.fillMode  ||  c.Repeat,
    i.__imageWidth = t.imageWidth  ||  0,
    i.__imageHeight = t.imageHeight  ||  0,
    i.__label = t.label  ||  "",
    i.__uvScale = t.uvScale  ||  1,
    i.__localOffsetY = t.localOffsetY  ||  0,
    i.__texelSize = t.texelSize  ||  1024
}
}
t.Skybox_IO = u;
class g extends n.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.__enabled = !1,
        this.__type = l.Default,
        this.__mappingType = d.ERP,
        this.__name = "",
        this.__label = "",
        this.__url = "",
        this.__rotation = 0,
        this.__indensity = 1,
        this.__bgColor = h,
        this.__imageWidth = 0,
        this.__imageHeight = 0,
        this.__uvScale = 1,
        this.__localOffsetY = 0,
        this.__texelSize = 1024,
        this.__fillMode = c.Repeat,
        this.__gridEnable = !0,
        this.initialSet = !1,
        this.signalEnabledChanged = new r.Signal(this),
        this.reset()
    }
static create() {

    return new g
}
destroy() {

    this._disposed  ||  (this.signalEnabledChanged.dispose(), this.signalEnabledChanged = void 0, super.destroy())
}
reset() {

    this.type = l.Default,
    this.mappingType = d.ERP,
    this.name = "",
    this.label = "",
    this.url = "",
    this.rotation = 0,
    this.intensity = 1,
    this.bgColor = h,
    this.imageWidth = 0,
    this.imageHeight = 0,
    this.fillMode = c.Repeat,
    this.localOffsetY = 0,
    this.texelSize = 1024,
    this.uvScale = 1,
    this.enabled = !1,
    this.gridEnable = !0
}
set(e) {

    this.type = void 0  ! ==   e.type ? e.type : this.type,
    this.url = void 0  ! ==   e.url ? e.url : this.url,
    this.name = void 0  ! ==   e.name ? e.name : this.name,
    this.rotation = void 0  ! ==   e.rotation ? e.rotation : this.rotation,
    this.intensity = void 0  ! ==   e.intensity ? e.intensity : this.intensity,
    this.mappingType = void 0  ! ==   e.mappingType ? e.mappingType : this.type   == =  l.Custom ? d.CustomBox : d.ERP,
    this.bgColor = void 0  ! ==   e.bgColor ? e.bgColor : this.bgColor,
    this.uvScale = void 0  ! ==   e.uvScale ? e.uvScale : this.uvScale,
    this.fillMode = void 0  ! ==   e.fillMode ? e.fillMode : this.fillMode,
    this.imageWidth = void 0  ! ==   e.imageWidth ? e.imageWidth : this.imageWidth,
    this.imageHeight = void 0  ! ==   e.imageHeight ? e.imageHeight : this.imageHeight,
    this.localOffsetY = void 0  ! ==   e.localOffsetY ? e.localOffsetY : this.localOffsetY,
    this.label = void 0  ! ==   e.label ? e.label : this.label,
    this.texelSize = void 0  ! ==   e.texelSize ? e.texelSize : this.texelSize,
    this.enabled = void 0  ! ==   e.enabled ? e.enabled : this.enabled,
    this.gridEnable = void 0  ! ==   e.gridEnable ? e.gridEnable : this.gridEnable
}
setEnabled(e) {

    this.enabled = e
}
setImageSize(e, t) {

    this.imageWidth = e,
    this.imageHeight = t
}
getUVScale() {

    if (0   == =  this.imageWidth  ||  0   == =  this.imageHeight  ||  0   == =  this.uvScale) return new HSCore.Util.Math.Vec2(1, 1);
    const e = this.texelSize / this.imageWidth,
    t = this.texelSize / this.imageHeight,
    o = new HSCore.Util.Math.Vec2(1, 1),
    i = e < t ? e : t;
    return o.x = i,
    o.y = i * this.imageWidth / this.imageHeight,
    new HSCore.Util.Math.Vec2(o.x / this.uvScale, o.y / this.uvScale)
}
getUVOffset() {

    if (0   == =  this.imageWidth  ||  0   == =  this.imageHeight  ||  0   == =  this.uvScale) return new HSCore.Util.Math.Vec2(0, 0);
    const e = this.getUVScale(),
    t = this.localOffsetY / e.y;
    return new HSCore.Util.Math.Vec2((1 - 1 / e.x) / 2, (1 - 1 / e.y) / 2 + t)
}
getIO() {

    return u.instance()
}
verify() {

    return !0
}
static getSkyboxColor3FromRGB255(e) {

    const t = [233,
        233,
        233];
    return t[0] = e >> 16,
    t[1] = (e >> 8) - (t[0] << 8),
    t[2] = e - (t[0] << 16) - (t[1] << 8),
    t
}
getRenderParameters(e) {

    const t = g.getSkyboxColor3FromRGB255(this.bgColor);
    let o;
    switch (this.type) {

        case l.Default:
        o = {

            type: l.Default,
            name: e ? "nooutdoor_black" : "nooutdoor",
            intensity: 1,
            rotationY: 0
        };
    break;
    case l.Color:
    o = {

        type: l.Color,
        name: "nooutdoor",
        bgColor: t,
        intensity: 1,
        rotationY: 0
    };
break;
case l.Builtin:
o = {

    type: l.Builtin,
    name: this.name,
    intensity: this.intensity,
    rotationY: this.rotation,
    bgColor: t,
    mappingType: d.ERP
};
break;
case l.Custom:
const i = this.getUVScale(),
n = this.getUVOffset();
o = {

    type: l.Custom,
    name: this.name,
    label: this.label,
    intensity: this.intensity,
    rotationY: this.rotation,
    uvScale: this.uvScale,
    localOffsetY: this.localOffsetY,
    bgColor: t,
    fillMode: this.fillMode,
    texelSize: this.texelSize,
    mappingType: d.CustomBox,
    uvScaleX: i.x,
    uvScaleY: i.y,
    uvOffsetX: n.x,
    uvOffsetY: n.y
};
break;
default:
s.Logger.console.error("Unknown skybox type: " + this.type)
}
return o
}
}
i([(0, a.EntityField)()], g.prototype, "enabled", void 0),
i([(0, a.EntityField)()], g.prototype, "type", void 0),
i([(0, a.EntityField)()], g.prototype, "mappingType", void 0),
i([(0, a.EntityField)()], g.prototype, "name", void 0),
i([(0, a.EntityField)()], g.prototype, "label", void 0),
i([(0, a.EntityField)()], g.prototype, "url", void 0),
i([(0, a.EntityField)()], g.prototype, "rotation", void 0),
i([(0, a.EntityField)()], g.prototype, "intensity", void 0),
i([(0, a.EntityField)()], g.prototype, "bgColor", void 0),
i([(0, a.EntityField)()], g.prototype, "imageWidth", void 0),
i([(0, a.EntityField)()], g.prototype, "imageHeight", void 0),
i([(0, a.EntityField)()], g.prototype, "uvScale", void 0),
i([(0, a.EntityField)()], g.prototype, "localOffsetY", void 0),
i([(0, a.EntityField)()], g.prototype, "texelSize", void 0),
i([(0, a.EntityField)()], g.prototype, "fillMode", void 0),
i([(0, a.EntityField)()], g.prototype, "gridEnable", void 0),
t.Skybox = g,
n.Entity.registerClass(HSConstants.ModelClass.Skybox, g)
}
