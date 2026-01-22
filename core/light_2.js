/**
 * Module: Light
 * Original ID: 3577
 * Exports: LightEditFlagEnum, Light_IO, LightTypeEnum, Light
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
t.LightEditFlagEnum = t.Light_IO = t.LightTypeEnum = t.Light = void 0;
const n = o(24567),
r = o(97842),
a = o(67171),
s = o(41861);
var l,
c;
! function (e) {

    e.PointLight = "pointlight",
    e.FlatLight = "flatlight",
    e.EllipseLight = "ellipselight",
    e.SpotLight = "spotlight",
    e.AttenuatedSpotLight = "attenuatedspotlight",
    e.MeshLight = "meshlight",
    e.PhysicalLight = "physicallight",
    e.SpotPhysicalLight = "spotphysicallight",
    e.SubGroup = "subgroup",
    e.AsmPhysicalLight = "asmphysicallight",
    e.AsmSubGroup = "asmsubgroup"
}(l  ||  (l = {
})),
t.LightTypeEnum = l,
Object.freeze(l),
function (e) {

    e[e.multiAction = 1] = "multiAction"
}(c  ||  (c = {
})),
t.LightEditFlagEnum = c;
class d extends n.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return null  ! ==   e.temperature  &&  (r.temperature = e.temperature),
    r.intensity = e.intensity,
    r.x = e.x,
    r.y = e.y,
    r.z = e.z,
    null  ! ==   e.rgb  &&  (r.rgb = e.rgb),
    e.affectSpecular  &&  (r.affectSpecular = e.affectSpecular),
    e.close  &&  (r.close = !!e.close),
    r.volumeLight = e.volumeLight,
    r.friendlyIndex = e.friendlyIndex,
    e.type  &&  (r.type = e.type),
    e.sourceContentType  &&  (r.sourceContentType = e.sourceContentType.getTypeString()),
    r.group = e.group ? e.group.id : void 0,
    t  &&  t(n, e),
    n
}
load(e, t, o = {
}) {

e.XSize = e.YSize = e.ZSize = h.DEFAULT_SIZE,
e.contentType = new HSCatalog.ContentType("virtual light"),
super.load(e, t, o);
const i = e;
i.__intensity = t.intensity,
i.__x = t.x,
i.__y = t.y,
i.__z = t.z,
i.__close = !!t.close,
i.__temperature = t.temperature,
i.__rgb = t.rgb,
i.__affectSpecular = !!t.affectSpecular,
i.__volumeLight = !!t.volumeLight,
i.__friendlyIndex = t.friendlyIndex  ||  h.INACTIVE_FRIENDLY_INDEX,
t.sourceContentType  &&  (i.__sourceContentType = new HSCatalog.ContentType(t.sourceContentType)),
t.type  &&  (e.type = t.type),
t.group  &&  (i.group = n.Entity.loadFromDumpById(t.group, o)),
i.__dataChanged = !0
}
}
t.Light_IO = d;
class h extends n.Entity {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.owner = null,
        this.__group = null,
        this.lightEditFlag = 0,
        this.contentType = new a.ContentType("virtual light"),
        this.intensity = 1,
        this.x = 0,
        this.y = 0,
        this.z = 0,
        this.rotation = 0,
        this.close = !1,
        this.IES = "",
        this.iesUrl = "",
        this.isPublicIES = !0,
        this.affectSpecular = !1,
        this.volumeLight = !1,
        this.outline = [],
        this.friendlyIndex = h.INACTIVE_FRIENDLY_INDEX,
        this._signalHook = new HSCore.Util.SignalHook(this),
        this._signalHook.listen(this.signalFlagChanged, this.onFlagChanged)
    }
_getLightGroupTemperature() {

    const e = this.owner;
    if (e  &&  e instanceof HSCore.Model.LightGroup) return e.temperature
}
get isLightGroupTemperature() {

    const e = this.temperature;
    return void 0   == =  e  ||  isNaN(e)  ||  !Number.isFinite("string"  ==  typeof e ? parseFloat(e) : e)
}
getFriendlyIndexGroup() {

    return "default"
}
getTemperature() {

    let e = this.temperature;
    return this.isLightGroupTemperature  &&  (e = this._getLightGroupTemperature()),
    e  ||  4800
}
hasAreaSize() {

    return !1
}
isVirtual() {

    return !0
}
getInitialIntensity() {

    if (this.attachRealLight(), !this.content) return 0;
    const e = (0, r.getValueByPaths)(["metadata", "extension", "objInfo", "lights"], this.content);
    if (!e) return 0;
    const t = e.length;
    if (!t) return 0;
    let o = 0;
    return e.forEach((e => {

        e.multiplier  &&  (o  +=  e.multiplier)
    })),
o / t  ||  0
}
reset() {

    this.temperature = void 0,
    this.intensity = 1,
    this.x = 0,
    this.y = 0,
    this.z = 0,
    this.rotation = 0,
    this.close = !1,
    this.XSize = this.YSize = this.ZSize = .1,
    this.rgb = void 0,
    this.affectSpecular = !1,
    this.contentType = new HSCatalog.ContentType("virtual light"),
    this.sourceContentType = void 0,
    this.lightEditFlag = 0
}
static isPhysicalLight(e) {

    return [HSCore.Model.PhysicalLight,
        HSCore.Model.SpotPhysicalLight].some((t => e instanceof t))
}
static isPhysicalAndMeshLight(e) {

    return [HSCore.Model.PhysicalLight,
        HSCore.Model.SpotPhysicalLight,
        HSCore.Model.MeshLight].some((t => e instanceof t))
}
static isAreaSourceLight(e) {

    let t = !1;
    if (!e) return t;
    switch (e.type) {

        case l.SubGroup:
        case l.FlatLight:
        case l.EllipseLight:
        case l.MeshLight:
        case l.PhysicalLight:
        case l.SpotPhysicalLight:
        t = !0
    }
return t
}
getIO() {

    return d.instance()
}
clone() {

    const e = n.Entity.getClass(this.Class);
    if (!e) return;
    const t = e.create();
    return t.load(this.dump()[0]),
    t
}
getHost() {

    return null
}
isContentInRoom() {

    return !1
}
isDataChanged() {

    return this.__dataChanged
}
isDateChanged() {

    return s.Logger.console.error("deprecated, use isDataChanged instead!"),
    this.isDataChanged()
}
setDataInitStatus() {

    this.__dataChanged = !1
}
attachRealLight() {

    if (this.content  ||  !this.contentID) return;
    const e = HSCore.Doc.getDocManager().activeDocument;
    this.content = e.getEntityById(this.contentID)
}
refreshBoundInternal() {

    const e = {

        x: 0,
        y: 0
    },
t = this.boundInternal;
t.reset();
const o = HSCore.Util.Math.Vec2.fromCoordinate(this),
i = HSCore.Util.Math.rotatePointCW(e, {

    x: -.05,
    y: .05
}, 0).add(this),
n = HSCore.Util.Math.rotatePointCW(e, {

    x: .05,
    y: .05
}, 0).add(this);
this.outline[0] = i,
this.outline[1] = n,
this.outline[2] = {

    x: 2 * o.x - i.x,
    y: 2 * o.y - i.y
},
this.outline[3] = {

    x: 2 * o.x - n.x,
    y: 2 * o.y - n.y
};
for (let e = 0; e < 4; ++e) t.appendPoint(this.outline[e])
}
closeLight(e) {

    this.close = e
}
onFieldChanged(e, t, o) {

    this._invalidateSubgraph(),
    this.__dataChanged = !0,
    ["x",
        "y",
        "z"].includes(e)  &&  this.dirtyPosition(),
    super.onFieldChanged(e, t, o)
}
isFlagOn(e, t = !0, o = !1) {

    let i = !1;
    return this.group  &&  o  &&  (i = this.group.isFlagOn(e, t, o)),
    i  ||  super.isFlagOn(e, t)
}
isFlagOff(e, t = !0, o = !1) {

    let i = !1;
    return this.group  &&  o  &&  (i = this.group.isFlagOff(e, t, o)),
    i  ||  super.isFlagOff(e, t)
}
onEntityDirty() {

    super.onEntityDirty(),
    this._boundDirty = !0
}
mirror(e, t) {

    t ? HSCore.Util.Object.updateField(this, "x", e - this.x) : HSCore.Util.Object.updateField(this, "y", e - this.y),
    this.onEntityDirty()
}
getRenderParameters() {

    return {

        rotationPoint: (e, t, o, i, n, r) => {

            i = THREE.Math.degToRad(i),
            n = THREE.Math.degToRad(n),
            r = THREE.Math.degToRad(r);
            const a = new THREE.Vector3(e, t, o),
            s = new THREE.Matrix4,
            l = new THREE.Matrix4;
            return l.multiply(s.makeRotationX(-i)),
            s.identity(),
            l.multiply(s.makeRotationY(-n)),
            s.identity(),
            l.multiply(s.makeRotationZ(-r)),
            a.applyMatrix4(l),
            [a.x,
                a.y,
                a.z].map((e => parseFloat(e.toFixed(5))))
        },
    volumeLight: this.volumeLight
}
}
isGroupChildOf(e) {

    let t = !1;
    if (!e) return t;
    let o = this.group;
    for (; o;) {

        if (o   == =  e) {

            t = !0;
            break
        }
    o = o.group
}
return t
}
setLightEditFlag(e, t) {

    this.lightEditFlag = t ? HSCore.Util.Flag.setFlagOn(this.lightEditFlag, e) : HSCore.Util.Flag.setFlagOff(this.lightEditFlag, e)
}
onFlagChanged(e) {

    this.owner  &&  e.data.flag & n.EntityFlagEnum.removed  &&  (this.isFlagOn(n.EntityFlagEnum.removed) ? this.owner.removeFriendlyIndex(this) : this.owner.addFriendlyIndex(this))
}
getBoundingData() {

    const {

        x: e,
        y: t,
        z: o
    } = this;
return {

    x: e,
    y: t,
    z: o,
    rotation: {

        XRotation: 0,
        YRotation: 0,
        ZRotation: 0
    }
}
}
}
h.INACTIVE_FRIENDLY_INDEX = 0,
h.DEFAULT_SIZE = .1,
i([(0, r.EntityField)()], h.prototype, "temperature", void 0),
i([(0, r.EntityField)()], h.prototype, "intensity", void 0),
i([(0, r.EntityField)()], h.prototype, "x", void 0),
i([(0, r.EntityField)()], h.prototype, "y", void 0),
i([(0, r.EntityField)()], h.prototype, "z", void 0),
i([(0, r.EntityField)()], h.prototype, "rotation", void 0),
i([(0, r.EntityField)()], h.prototype, "close", void 0),
i([(0, r.EntityField)()], h.prototype, "IES", void 0),
i([(0, r.EntityField)()], h.prototype, "iesUrl", void 0),
i([(0, r.EntityField)()], h.prototype, "isPublicIES", void 0),
i([(0, r.EntityField)()], h.prototype, "rgb", void 0),
i([(0, r.EntityField)()], h.prototype, "affectSpecular", void 0),
i([(0, r.EntityField)()], h.prototype, "sourceContentType", void 0),
i([(0, r.EntityField)()], h.prototype, "friendlyIndex", void 0),
i([(0, r.EntityField)()], h.prototype, "contentID", void 0),
i([(0, r.EntityField)()], h.prototype, "volumeLight", void 0),
i([(0, r.EntityField)()], h.prototype, "group", void 0),
i([(0, r.EntityField)()], h.prototype, "lightEditFlag", void 0),
t.Light = h,
n.Entity.registerClass(HSConstants.ModelClass.NgLight, h)
}
