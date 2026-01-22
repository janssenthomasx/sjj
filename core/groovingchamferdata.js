/**
 * Module: GroovingChamferData
 * Original ID: 73367
 * Exports: Block, GroovingChamferData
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
t.Block = t.GroovingChamferData = void 0;
const n = o(24567),
r = o(18439),
a = o(97842),
s = o(55995),
l = o(41861);
class c extends n.Entity_IO {

    static instance() {

        return c._Block_IO_instance  ||  (c._Block_IO_instance = new c),
        c._Block_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

let n = super.dump(e, void 0, o, i);
const r = e,
a = n[0];
if (a.XLength = r.__XLength.id, a.YLength = r.__YLength.id, a.Rotation = r.__Rotation.id, r.Outline  &&  (a.Outline = r.__Outline.map((e => e.id))), r.Origin  &&  (a.Origin = r.__Origin.map((e => e.id))), r.material  &&  (a.material = r.material.id, n = n.concat(r.material.dump(t, o, i))), r.brickPatternOption  &&  (a.brickPatternOption = r.brickPatternOption), a.propertiesInfos = r.propertiesInfos, a.localId = r.localId, a.groupId = r.groupId, a.groupInfo = r.groupInfo, a.materialSmall4Rot = r.materialSmall4Rot, r.groovingChamferData  &&  r.groovingChamferData.isValid()) {

    a.groovingChamferData = r.groovingChamferData,
    a.customizedTextureURIs = {
    };
for (const [e, t] of r.customizedTextureURIMap) a.customizedTextureURIs[e] = t
}
return t  &&  t(n, r),
n
}
load(e, t, o = {
}) {

super.load(e, t, o);
const i = e;
if (i.__XLength = r.State.loadFromDumpById(t.XLength, o), i.__YLength = r.State.loadFromDumpById(t.YLength, o), i.__Rotation = r.State.loadFromDumpById(t.Rotation, o), !i.__XLength  ||  !i.__YLength  ||  !i.__Rotation) return log.error(`${
    i.tag
} undefined state values.`, "HSCore.Load.Error"),
void (o.invalidIds  &&  o.invalidIds.push(i.id));
if (t.Outline.forEach((e => {

    const t = r.State.loadFromDumpById(e, o);
    t ? (t.bindObjectFieldChanged(i, "Outline"), i.__Outline.push(t)) : l.Logger.console.assert(!1, `state ${
        e
    } data lost!`)
})), t.Origin.forEach((e => {

const t = r.State.loadFromDumpById(e, o);
t ? (t.bindObjectFieldChanged(i, "Origin"), i.__Origin.push(t)) : l.Logger.console.assert(!1, `state ${
    e
} data lost!`)
})), t.material) {

const e = n.Entity.loadFromDumpById(t.material, o);
i.material = e,
e  &&  o.productsMap.has(e.seekId)  &&  (i.material.metadata = o.productsMap.get(e.seekId))
}
if (t.brickPatternOption  &&  (i.brickPatternOption = t.brickPatternOption), i.propertiesInfos = t.propertiesInfos, i.addProperties(i.propertiesInfos), i.localId = t.localId, i.groupId = t.groupId, i.groupInfo = t.groupInfo, i.materialSmall4Rot = t.materialSmall4Rot, t.groovingChamferData  &&  i.groovingChamferData.populate(t.groovingChamferData), 0   == =  i.groovingChamferData.edgesChamferInfo.length) {

    const e = i.__Outline[0] ? i.__Outline[0].children.length : 0;
    i.groovingChamferData.edgesChamferInfo = new Array(e).fill(1)
}
if (t.customizedTextureURIs)
for (const e of Object.keys(t.customizedTextureURIs)) {

    const o = t.customizedTextureURIs[e];
    i.customizedTextureURIMap.set(e, o)
}
if (HSCore.Util.Version.isEarlierThan(o.version, "0.15")) {

    const e = i.__Rotation  &&  i.__Rotation.value;
    e  &&  e % 180  !=  0  &&  (i.__Rotation.setValueSilent(180 - e), i.brickPatternOption  &&  (i.brickPatternOption.digest = void 0))
}
HSCore.Util.Version.isEarlierThan(o.version, "0.19")  &&  (i.material.offsetX = -i.material.offsetX  ||  0)
}
}
var d,
h;
! function (e) {

    e.Line = "Line",
    e.Arch = "Arch"
}(d  ||  (d = {
})),
function (e) {

    e.VType = "v_Type",
    e.UType = "u_type"
}(h  ||  (h = {
}));
class u {

    constructor() {

        this.chamferPath = [],
        this.edgesChamferInfo = [],
        this.chamferWidth = 0,
        this.chamferType = d.Line,
        this.vGroovingCount = 0,
        this.hGroovingCount = 0,
        this.groovingWidth = .01,
        this.vGroovingAngle = 0,
        this.hGroovingAngle = 90,
        this.groovingType = h.VType,
        this.customizedTextureURI = ""
    }
populate(e) {

    this.chamferPath = e.chamferPath,
    this.edgesChamferInfo = e.edgesChamferInfo,
    this.chamferWidth = e.chamferWidth,
    this.chamferType = e.chamferType,
    this.vGroovingCount = e.vGroovingCount,
    this.hGroovingCount = e.hGroovingCount,
    this.groovingWidth = e.groovingWidth,
    this.vGroovingAngle = e.vGroovingAngle,
    this.hGroovingAngle = e.hGroovingAngle,
    this.groovingType = e.groovingType,
    this.customizedTextureURI = e.customizedTextureURI
}
reset(e) {

    const t = e.length;
    this.chamferPath = e.slice(),
    this.edgesChamferInfo = new Array(t).fill(1),
    this.chamferWidth = 0,
    this.chamferType = d.Line,
    this.vGroovingCount = 0,
    this.hGroovingCount = 0,
    this.groovingWidth = .01,
    this.vGroovingAngle = 0,
    this.hGroovingAngle = 90,
    this.groovingType = h.VType,
    this.customizedTextureURI = ""
}
isSame(e) {

    return this.equals(e)
}
equals(e) {

    if (this   == =  e) return !0;
    if (this.vGroovingCount  ! ==   e.vGroovingCount  ||  this.hGroovingCount  ! ==   e.hGroovingCount) return !1;
    if (!HSCore.Util.Math.nearlyEquals(this.groovingWidth, e.groovingWidth)) return !1;
    if (!HSCore.Util.Math.nearlyEquals(this.vGroovingAngle, e.vGroovingAngle)  ||  !HSCore.Util.Math.nearlyEquals(this.hGroovingAngle, e.hGroovingAngle)) return !1;
    if (!HSCore.Util.Math.nearlyEquals(this.chamferWidth, e.chamferWidth)  ||  this.chamferType  ! ==   e.chamferType) return !1;
    if (!HSCore.Util.Math.isSamePolygonEx(this.chamferPath, e.chamferPath)) return !1;
    if (!this.edgesChamferInfo  ||  !e.edgesChamferInfo  ||  this.edgesChamferInfo.length  ! ==   e.edgesChamferInfo.length) return !1;
    for (let t = 0; t < this.edgesChamferInfo.length; t++)
    if (this.edgesChamferInfo[t]  ! ==   e.edgesChamferInfo[t]) return !1;
    return !0
}
isValid() {

    return !!(this.edgesChamferInfo  &&  this.edgesChamferInfo.some((e => !!e))  &&  this.chamferWidth > 0)  ||  (this.vGroovingCount > 0  ||  this.hGroovingCount > 0)  &&  this.groovingWidth > 0
}
getHashCode() {

    let e = "";
    return this.isValid() ? (this.chamferPath.forEach((t => {

        e = e.concat(t.x.toFixed(4), t.y.toFixed(4))
    })), this.edgesChamferInfo.forEach((t => {

    e = e.concat(t)
})), e = e.concat(this.chamferWidth.toFixed(4)), e = e.concat(this.vGroovingCount.toFixed(0), this.hGroovingCount.toFixed(0), this.groovingWidth.toFixed(4), this.vGroovingAngle.toFixed(2), this.hGroovingAngle.toFixed(2)), HSCore.Util.String.getHashCode(e)) : e
}
}
t.GroovingChamferData = u;
class g extends n.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.__Outline = [],
        this.__Origin = [],
        HSCore.Util.Object.defineStateField(this, "XLength", 0),
        HSCore.Util.Object.defineStateField(this, "YLength", 0),
        HSCore.Util.Object.defineStateField(this, "Rotation", 0),
        this.signalFieldChanged = new s.Signal(this),
        this.localId = "",
        this.groupId = "",
        this.groupInfo = [],
        this._material = null,
        this._groovingChamferData = null,
        this._customizedTextureURIMap = new Map,
        this.materialSmall4Rot = !1,
        this.name = ""
    }
static create(e, t) {

    const o = new g;
    o.localId = e.localId,
    o.name = e.name,
    t[e.material] ? o.material = HSCore.Material.Material.create(t[e.material]) : l.Logger.console.assert(!1, "paint brick material is invalid.");
    const i = e.parameters;
    return i  &&  (["Outline", "Origin"].forEach((e => {

        i[e]  &&  Array.isArray(i[e])  &&  (o[`__${
                e
            }`] = i[e])
})), o.__XLength.__value = i.XLength ? i.XLength : 0, o.__YLength.__value = i.YLength ? i.YLength : 0, o.__Rotation.__value = i.Rotation ? i.Rotation : 0),
o
}
get metadata() {

    return l.Logger.console.assert(this._material  &&  this._material.metadata, "undefined material metadata"),
    this._material  &&  this._material.metadata
}
get material() {

    return this._material
}
set material(e) {

    this._material = e
}
get materialSmall() {

    return this.materialSmall4Rot
}
set materialSmall(e) {

    this.materialSmall4Rot = e
}
get groovingChamferData() {

    return this._groovingChamferData  ||  (this._groovingChamferData = new u, this.resetGroovingChamfer()),
    this._groovingChamferData
}
set groovingChamferData(e) {

    this._groovingChamferData  &&  this._groovingChamferData.equals(e)  ||  (this._groovingChamferData = e)
}
get customizedTextureURI() {

    return this.isGroovingChamferValid() ? this.groovingChamferData.customizedTextureURI : ""
}
set customizedTextureURI(e) {

    this.groovingChamferData.customizedTextureURI = e
}
get customizedTextureURIMap() {

    return this._customizedTextureURIMap
}
set customizedTextureURIMap(e) {

    this._customizedTextureURIMap = e
}
_setOutline(e) {

    this.__Outline = p(e)
}
_setOrigin(e) {

    this.__Origin = p(e)
}
generateHashString() {

    return HSCore.Paint.MaterialUtil.getPatternBlockHashKey(this)
}
getIO() {

    return c.instance()
}
addProperties(e) {

    e  &&  Array.isArray(e)  &&  (this.propertiesInfos = e, this.properties = {
    }, e.forEach((e => {

    const {

        id: t
    } = e;
Object.defineProperty(this.properties, t, {

    get: () => {

        const t = super.getUniqueParent();
        if (!t) return {
        };
    const o = t.states[e.state],
    i = e.line;
    return o  &&  Array.isArray(i)  &&  l.Logger.console.assert(t.states[i[0]]  &&  t.states[i[1]], "line state should exist in parent pattern"), {

        state: o,
        from: t.states[i[0]],
        to: t.states[i[1]]
    }
},
enumerable: !0
})
})))
}
addGroups(e, t) {

    e  &&  t  &&  (this.groupId = e, this.groupInfo = t[this.groupId])
}
getOutline() {

    return this._getClosedPath(this.Outline)
}
getPaintOutline() {

    return this._getPaintPath(this.Outline)[0]
}
getOrigin() {

    return this._getClosedPath(this.Origin)
}
_getClosedPath(e) {

    return e.map((e => {

        const t = e.toArray();
        return t.push(t[0]), t
    }))
}
_getPaintPath(e) {

    return e.map((e => {

        const t = e.toArray();
        return t.reverse(), t
    }))
}
bounding() {

    let e = Number.MAX_VALUE,
    t = -Number.MAX_VALUE,
    o = Number.MAX_VALUE,
    i = -Number.MAX_VALUE;
    this.getPaintOutline().forEach((n => {

        e = Math.min(e, n.x), t = Math.max(t, n.x), o = Math.min(o, n.y), i = Math.max(i, n.y)
    }));
const n = Math.abs(t - e),
r = Math.abs(i - o);
return {

    x: e,
    x2: t,
    y: o,
    y2: i,
    w: n,
    h: r
}
}
updateMaterial(e) {

    if (e) {

        if (e instanceof HSCore.Material.Material) {

            this.material = e;
            const t = HSCatalog.Util.createMetaFromMaterial(e);
            this.material.metadata = t
        } else {

        const t = HSCore.Material.Material.create(e);
        this.material = t,
        this.material.metadata = e
    }
super.dirtyMaterial()
}
}
getMaterial() {

    return this.material
}
getImageUrl() {

    return HSCore.Paint.PaintImageManager.instance().activeProvider.getBrickImageUrl(this)
}
resetGroovingChamfer(e = !1) {

    if (this._groovingChamferData) {

        const e = this.getPaintOutline();
        this._groovingChamferData.reset(e)
    }
this._customizedTextureURIMap  &&  this._customizedTextureURIMap.clear(),
e  &&  this._material  &&  this._material.normalTexture  &&  this._material.normalTexture  &&  (this._material.normalTexture = "")
}
getRefCustomizedTextureURI(e) {

    return this._customizedTextureURIMap.get(e)
}
setRefCustomizedTextureURI(e, t) {

    this._customizedTextureURIMap.set(e, t)
}
isGroovingChamferValid() {

    return this._groovingChamferData  &&  this._groovingChamferData.isValid()
}
isUvTransformd() {

    return l.Logger.console.error("use isUvTransformed instead."),
    this.isUvTransformed()
}
isUvTransformed() {

    return !!this._material  &&  this._material.isUvTransformed()
}
setUvTransform(e) {

    return this._material  &&  this._material.setUvTransform(e)
}
resetUvTransform() {

    this._material  &&  this._material.resetUvTransform()
}
isSameUvTransform(e) {

    return !this._material  &&  !e  ||  this._material  &&  this._material.isSameUvTransform(e)
}
getBlockData() {

    return {

        localId: this.localId,
        materialSmall: this.materialSmall
    }
}
getGroovingChamferHashCode() {

    return this.isGroovingChamferValid() ? this.groovingChamferData.getHashCode() : 0
}
copyTileProcessData(e) {

    const t = this.isSameUvTransform(e.material);
    t  ||  this.setUvTransform(e.material),
    t  &&  this._groovingChamferData  &&  this._groovingChamferData.equals(e.groovingChamferData)  ||  this._groovingChamferData  &&  (this._groovingChamferData.populate(e.groovingChamferData), this._groovingChamferData.customizedTextureURI = "")
}
onFieldChanged(e, t, o) {

    ["Outline",
        "Origin",
        "XLength",
        "YLength",
        "Rotation"].includes(e)  &&  this.dirty(),
    super.onFieldChanged(e, t, o)
}
}

function p(e) {

    if (function (e) {

        return e.reduce(((e, t) => e  &&  t instanceof HSCore.State.ArrayState), !0)
    }(e)) return e;
if (t = e, Array.isArray(t)  &&  t.reduce(((e, t) => e  &&  Array.isArray(t)), !0)) {

    if (function (e) {

        return e.reduce(((e, t) => e  &&  t.reduce(((e, t) => e  &&  (t instanceof HSCore.State.Point2DState  ||  t instanceof HSCore.State.Arc2DState)), !0)), !0)
    }(e)) return e.map((e => {

    const t = new HSCore.State.ArrayState;
    return e.forEach((e => {

        t.addPoint(e)
    })), t
}));
if (function (e) {

    return e.reduce(((e, t) => e  &&  t.reduce(((e, t) => e  &&  function (e) {

        return ["x", "y"].reduce(((t, o) => t  &&  void 0  ! ==   e[o]), !0)
    }(t)), !0)), !0)
}(e)) return HSCore.Util.State.pathsToArrayStates(e);
throw new Error("invalid" + e)
}
throw new Error("invalid" + e);
var t
}
i([(0, a.EntityField)({

        partialSet(e) {

            this._setOutline(e)
        }
})], g.prototype, "Outline", void 0),
i([(0, a.EntityField)({

        partialSet(e) {

            this._setOrigin(e)
        }
})], g.prototype, "Origin", void 0),
t.Block = g,
n.Entity.registerClass(HSConstants.ModelClass.NgBlock, g)
}
