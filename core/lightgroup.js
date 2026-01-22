/**
 * Module: LightGroup
 * Original ID: 79906
 * Exports: LightGroupEmptyTemplateSet, LightGroupEmptyTemplateEnum, LightGroupTemplateV3Set, LightGroupTemplateEnum, LightGroup_IO, LightGroup
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LightGroupEmptyTemplateSet = t.LightGroupEmptyTemplateEnum = t.LightGroupTemplateV3Set = t.LightGroupTemplateEnum = t.LightGroup_IO = t.LightGroup = void 0;
const i = o(24567),
n = o(3577),
r = o(14516),
a = o(43113),
s = o(5584),
l = o(41861),
c = o(71569),
d = {

    INTELLIGENT_NATURE_3: "intelligent-day-nature-3",
    INTELLIGENT_NIGHT: "intelligent-night",
    INTELLIGENT_DAY_CHILLY_3: "intelligent-day-chilly-3",
    INTELLIGENT_REALISTIC: "intelligent-day-realistic",
    INTELLIGENT_GENERAL: "intelligent-general",
    INTELLIGENT_ASSEMBLY: "intelligent-assembly",
    INTELLIGENT_VIFA: "intelligent-vifa",
    INTELLIGENT_VIFA_DUSK: "intelligent-vifa-dusk",
    INTELLIGENT_VIFA_NIGHT: "intelligent-vifa-night",
    INTELLIGENT_ACESCG: "intelligent-acescg",
    INTELLIGENT_DAY_REALISTIC_2: "intelligent-day-realistic-2",
    NORMAL_OUTDOOR: "normal-day-outdoor",
    NORMAL_SPECIAL_EMPTY_3: "normal-special-empty-3"
};
Object.freeze(d);
const h = Object.assign({

    NORMAL_NATURE: "normal-day-nature",
    NORMAL_WARM: "normal-day-warm",
    NORMAL_WARMWHITE: "normal-day-warm-white",
    NORMAL_CHILLY: "normal-day-chilly",
    NORMAL_NIGHT_WARM: "normal-night-warm",
    NORMAL_NIGHT_WARMWHITE: "normal-night-warm-white",
    NORMAL_NIGHT_CHILLY: "normal-night-chilly",
    NORMAL_NIGHT_COLD: "normal-night-cold",
    NORMAL_NATURE_2: "normal-day-nature-2",
    INTELLIGENT_NATURE: "intelligent-day-nature",
    INTELLIGENT_WARM: "intelligent-day-warm",
    INTELLIGENT_WARMWHITE: "intelligent-day-warm-white",
    INTELLIGENT_CHILLY: "intelligent-day-chilly",
    INTELLIGENT_NIGHT_WARM: "intelligent-night-warm",
    INTELLIGENT_NIGHT_WARMWHITE: "intelligent-night-warm-white",
    INTELLIGENT_NIGHT_CHILLY: "intelligent-night-chilly",
    INTELLIGENT_NIGHT_COLD: "intelligent-night-cold",
    INTELLIGENT_NATURE_2: "intelligent-day-nature-2"
}, d);
t.LightGroupTemplateEnum = h,
Object.freeze(h);
const u = Object.assign({

    NORMAL_EMPTY_3: "normal-empty-3"
}, d);
Object.freeze(u);
const g = new Set(Object.values(u));
t.LightGroupTemplateV3Set = g;
const p = {

    Default: "normal-empty",
    V3: u.NORMAL_EMPTY_3
};
t.LightGroupEmptyTemplateEnum = p,
Object.freeze(p);
const f = new Set(Object.values(p));
t.LightGroupEmptyTemplateSet = f;
class m extends i.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    let n = super.dump(e, void 0, o, i);
    const r = n[0];
    r.temperature = e.temperature,
    r.name = e.name,
    r.sunlightOptions = e.sunlightOptions,
    r.isSmart = !!e.isSmart,
    r.isAutoExposure = e.isAutoExposure,
    r.highlightBurn = e.highlightBurn,
    r.members = e.members.map((function (e) {

        return e.id
    })),
r.appliedTemplate = e.appliedTemplate,
r.volumeLightAttr = e.volumeLightConfig.dump();
const s = new Set,
l = HSCore.Doc.getDocManager().activeDocument,
c = [];
l.forEachContent((e => {

    let t = [e];
    const o = HSCore.Util.Entity.getChildLights(e);
    t = o.length > 0 ? o : t, t.forEach((e => {

        const t = e.metadata.extension;
        (e instanceof a.CustomizedModel  ||  t  &&  t.objInfo  &&  t.objInfo.lights  &&  t.objInfo.lights.length > 0)  &&  s.add(e.id)
    })), e instanceof HSCore.Model.DAssembly  &&  c.push(e)
}));
const d = e => {

    if (!e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) {

        if (e.metadata  &&  e.metadata.extension) {

            const t = e.metadata.extension;
            t  &&  t.objInfo  &&  t.objInfo.lights  &&  t.objInfo.lights.length > 0  &&  s.add(e.ID)
        }
    Object.values(e.children).forEach(d)
}
};
return c.forEach(d),
l.scene.getCustomizedPms().forEach((e => {

    e.getAllChildren().forEach((e => {

        s.add(e.ID)
    }))
})),
l.scene.getNCustomizedFeatureModels().forEach((e => {

    s.add(e.ID)
})),
e.members = e.members.filter((e => !(e instanceof HSCore.Model.MeshLight  ||  e instanceof HSCore.Model.PhysicalLight  ||  e instanceof HSCore.Model.SpotPhysicalLight)  ||  s.has(e.contentID))),
r.renderBindingType = e.renderBindingType,
o  &&  e.members.forEach((function (e) {

    n = n.concat(e.dump(t, o, i))
})),
t  &&  t(n, e),
n
}
load(e, t, o) {

    super.load(e, t, o),
    e.members.length = 0;
    let n = t.members;
    e.temperature = t.temperature,
    e.name = t.name  ||  "",
    t.sunlightOptions ? (e.sunlightOptions = t.sunlightOptions, t.sunlightOptions.sunlightTemperature  &&  !t.sunlightOptions.temperature  &&  (e.sunlightOptions.temperature = t.sunlightOptions.sunlightTemperature)) : e.sunlightOptions = new c.Params,
    e.isSmart = !!t.isSmart,
    t.hasOwnProperty("isAutoExposure")  &&  (e.isAutoExposure = t.isAutoExposure),
    t.hasOwnProperty("highlightBurn")  &&  (e.highlightBurn = t.highlightBurn),
    e.appliedTemplate = t.appliedTemplate  ||  h.NORMAL_NATURE,
    t.volumeLightAttr  &&  e.volumeLightConfig.load(t.volumeLightAttr),
    e.renderBindingType = t.renderBindingType  ||  HSConstants.Render.TemplateRenderBinding.Common,
    n = Array.from(new Set(n)),
    n.forEach((t => {

        const n = i.Entity.loadFromDumpById(t, o);
        n ? (e.members.push(n), n.owner = e) : assert(!1, "unknown group member: " + t, "HSCore.Model.Light")
    })),
e.members.forEach((e => {

    e._flag = HSCore.Util.Flag.setFlagOn(e._flag, HSCore.Model.EntityFlagEnum.unselectable), e._flag = HSCore.Util.Flag.setFlagOn(e._flag, HSCore.Model.EntityFlagEnum.hidden)
})),
e.updateFriendlyIndex()
}
postLoad(e, t) {

    if (super.postLoad(e, t), HSCore.Util.Version.isEarlierThan(t.version, "0.11")  &&  this._migrateVirtualLights(e), HSCore.Util.Version.isEarlierThan(t.version, "0.18")) {

        e.doc.lightgroups[e.id] = e;
        const t = e.getUniqueParent();
        t.removeChild(e),
        e.forEachMember((e => {

            t.addChild(e)
        }))
}
}
_migrateVirtualLights(e) {

    e.members.forEach((e => {

        if (e instanceof HSCore.Model.FlatLight  ||  e instanceof HSCore.Model.SpotLight) {

            const t = new THREE.Matrix4,
            o = new THREE.Matrix4;
            o.multiply(t.makeRotationZ(e.ZRotation)), t.identity(), o.multiply(t.makeRotationY(e.YRotation)), t.identity(), o.multiply(t.makeRotationX(e.XRotation));
            const i = new THREE.Vector3,
            n = new THREE.Quaternion,
            r = new THREE.Vector3;
            o.decompose(i, n, r);
            const a = (new THREE.Euler).setFromQuaternion(n, "XYZ");
            e.XRotation = THREE.Math.radToDeg(-a.x), e.YRotation = THREE.Math.radToDeg(a.y), e.ZRotation = THREE.Math.radToDeg(a.z)
        }
}))
}
}
t.LightGroup_IO = m;
class y extends i.Entity {

    constructor(e = "", t = void 0) {

        super(e, t),
        this._friendlyIndices = new Map,
        this.members = [],
        this.seekId = "",
        this.temperature = "",
        this.name = "",
        this.sunlightOptions = new c.Params,
        this.isSmart = !1,
        this.isAutoExposure = !0,
        this.highlightBurn = void 0,
        this.volumeLightConfig = new s.VolumeLightOption,
        this.appliedTemplate = h.NORMAL_NATURE,
        this.renderBindingType = HSConstants.Render.TemplateRenderBinding.Common,
        Object.values(n.LightTypeEnum).forEach((e => {

            this._friendlyIndices.set(e, new Map)
        }))
}
static create({

    isSmart: e
} = {
}) {

const t = new y;
return t.isSmart = !!e,
t
}
isBindingTo(e) {

    let t = !1;
    switch (this.renderBindingType) {

        case HSConstants.Render.TemplateRenderBinding.Common:
        t = [HSConstants.Render.RenderType.IMAGE,
            HSConstants.Render.RenderType.PANORAMA,
            HSConstants.Render.RenderType.VIDEO].includes(e);
        break;
        case HSConstants.Render.TemplateRenderBinding.AerialAndTopview:
        t = [HSConstants.Render.RenderType.AERIAL,
            HSConstants.Render.RenderType.TOPVIEW].includes(e);
        break;
        default:
        t = !0
    }
return t
}
findMember(e) {

    if (e) return e   == =  this.id ? this : this.members.find((t => e   == =  t.id))
}
hasMember(e) {

    return this.members.includes(e)
}
addMember(e, t, o) {

    this.members.includes(e)  ||  (t  &&  t.addChild(e, o), e  &&  e.getUniqueParent() ? (e.isFlagOff(HSCore.Model.EntityFlagEnum.removed)  &&  this.addFriendlyIndex(e), this.members.push(e), e.owner = this, this.onEntityDirty()) : DEBUG  &&  l.Logger.console.log("error: light is not in the scene"))
}
set(e) {

    for (const t in e) this.hasOwnProperty(t)  &&  (this[t] = e[t])
}
removeMember(e) {

    this.members.includes(e)  &&  (e.isFlagOff(HSCore.Model.EntityFlagEnum.removed)  &&  this.removeFriendlyIndex(e), this.members.xRemove(e), e.owner = null, e.remove(), this.onEntityDirty())
}
addFriendlyIndex(e) {

    if (e.type) {

        const t = this.getAvailableFriendlyIndex(e.type, e.getFriendlyIndexGroup());
        e.friendlyIndex = t,
        this._addLightFriendlyIndex(e)
    }
}
removeFriendlyIndex(e) {

    var t;
    if (e.type) {

        const o = null   == =  (t = this._friendlyIndices.get(e.type))  ||  void 0   == =  t ? void 0 : t.get(e.getFriendlyIndexGroup());
        o  &&  o.delete(e.friendlyIndex)
    }
}
forEachMember(e, t) {

    e  &&  this.members.slice().forEach((function (o) {

        e.call(t, o)
    }), this)
}
include(e) {

    this.members.includes(e)  &&  this.seekId  &&  e.onEntityDirty()
}
getIO() {

    return m.instance()
}
clone(e, t) {

    const o = y.create();
    return o.appliedTemplate = this.appliedTemplate,
    o.temperature = this.temperature,
    o.name = e  ||  this.name,
    t  &&  (o.sunlightOptions = t),
    o.seekId = this.seekId,
    o.isAutoExposure = this.isAutoExposure,
    o.highlightBurn = this.highlightBurn,
    o.renderBindingType = this.renderBindingType,
    o.volumeLightConfig = this.volumeLightConfig.clone(),
    this.forEachMember((e => {

        if (!e.group) {

            const t = e.clone();
            o.addMember(t, e.getUniqueParent()), t instanceof r.LightSubGroup  &&  t.toFlatMemberList().forEach((t => {

                o.addMember(t, e.getUniqueParent())
            }))
    }
})),
o.members = Array.from(new Set(o.members)),
o
}
removeAllMembers() {

    this.forEachMember((e => {

        this.removeMember(e)
    }))
}
updateFriendlyIndex() {

    this.members.forEach((e => {

        this._addLightFriendlyIndex(e)
    })),
this.members.forEach((e => {

    e.type  &&  e.friendlyIndex   == =  n.Light.INACTIVE_FRIENDLY_INDEX  &&  (e.friendlyIndex = this.getAvailableFriendlyIndex(e.type, e.getFriendlyIndexGroup()), this._addLightFriendlyIndex(e))
}))
}
changeFriendlyIndex(e, t) {

    var o;
    if (e.type) {

        const i = this._friendlyIndices.get(e.type);
        i  &&  (null   == =  (o = i.get(t))  ||  void 0   == =  o  ||  o.delete(e.friendlyIndex)),
        e.friendlyIndex = this.getAvailableFriendlyIndex(e.type, e.getFriendlyIndexGroup()),
        this._addLightFriendlyIndex(e)
    }
}
getAvailableFriendlyIndex(e, t) {

    const o = this._friendlyIndices.get(e);
    if (o) {

        let e = 1;
        const i = o.get(t);
        for (; i  &&  i.has(e);) ++e;
        return e
    }
return n.Light.INACTIVE_FRIENDLY_INDEX
}
_addLightFriendlyIndex(e) {

    if (e.type) {

        const t = this._friendlyIndices.get(e.type);
        if (t) {

            const o = t.get(e.getFriendlyIndexGroup());
            o ? o.add(e.friendlyIndex) : t.set(e.getFriendlyIndexGroup(), new Set([e.friendlyIndex]))
        }
}
}
}
t.LightGroup = y,
i.Entity.registerClass(HSConstants.ModelClass.NgLightGroup, y)
}
