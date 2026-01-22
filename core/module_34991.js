/**
 * Module: module_34991
 * Original ID: 34991
 */

(e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.syncLightGroup = t.getDefaultSunlightForTemplate = t.getTemplateV3Property = t.isAppliedTemplateV3 = t.isTemplateV3 = t.isAppliedEmptyTemplate = t.isEmptyTemplate = t.getLightInfo = void 0;
const i = o(62615),
n = o(95810);

function r(e) {

    return !!(e  &&  e.objInfo  &&  e.objInfo.lights  &&  e.objInfo.lights.length > 0)  &&  function (e) {

        let t = 0,
        o = 0,
        i = 0,
        n = 0,
        r = 0,
        a = 0;
        const s = [],
        l = e.length;
        return e.forEach((e => {

            e.multiplier  &&  (a  +=  e.multiplier), e.temperature  &&  (r  +=  e.temperature), s.push(e.name), e.targetDir  &&  (t++, o  +=  e.targetDir.x, i  +=  e.targetDir.y, n  +=  e.targetDir.z)
        })),
    t > 0 ? {

        dirX: o / t,
        dirY: i / t,
        dirZ: n / t,
        temperature: r / l,
        intensity: a / l,
        name: s,
        spotLight: !0
    } : {

    temperature: r / l,
    intensity: a / l,
    name: s
}
}(e.objInfo.lights)
}

function a(e) {

    return HSConstants.Render.TEMPLATE_EMPTY_SET.has(e)
}

function s(e) {

    return HSCore.Model.LightGroupEmptyTemplateSet.has(e)
}

function l(e, t = !1) {

    return HSCore.Model.LightGroupTemplateV3Set.has(e)  &&  (!!t  ||  !s(e))
}

function c(e, t, o, i = !1) {

    const n = t.create(o);
    n.intensity = i ? HSCore.Model.MeshLight.defaultIntensity : 1500,
    n.contentID = e.ID;
    const r = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(e),
    a = new THREE.Vector3,
    s = new THREE.Quaternion,
    l = new THREE.Vector3(1, 1, 1);
    r.decompose(a, s, l);
    const {

        x: c,
        y: d,
        z: h
    } = a;
n.x = c,
n.y = d,
n.z = h,
n.content = e;
let u = HSCore.Util.Layer.getEntityLayer(e);
if (e instanceof HSCore.Model.CustomizedPMInstanceModel) {

    const t = e.getHostLayer();
    u = t.length ? t[0] : HSCore.Util.Layer.getActiveLayer(),
    n.z  -=  HSCore.Util.Layer.getAltitude(u)
}
return u  &&  u.addChild(n),
o  &&  Object.keys(o).forEach((e => {

    n[e] = o[e]
})),
n
}
t.getLightInfo = r,
t.isEmptyTemplate = a,
t.isAppliedEmptyTemplate = s,
t.isTemplateV3 = function (e, t = !1) {

    return HSConstants.Render.TEMPLATE_V3_SET.has(e)  &&  (!!t  ||  !a(e))
},
t.isAppliedTemplateV3 = l,
t.getTemplateV3Property = function (e) {

    const t = {

        isIntelligent: !1,
        appliedName: e
    };
if (HSConstants.Render.TEMPLATE_V3_SET.has(e)) {

    const o = "intelligent-" + e;
    HSCore.Model.LightGroupTemplateV3Set.has(o)  &&  (t.isIntelligent = !0, t.appliedName = o);
    const i = "normal-" + e;
    HSCore.Model.LightGroupTemplateV3Set.has(i)  &&  (t.isIntelligent = !1, t.appliedName = i)
}
return t
},
t.getDefaultSunlightForTemplate = function (e, t) {

    return n.SunlightUtil.getDefaultSunlight(e, t)
},
t.syncLightGroup = function (e, t) {

    const o = new Map,
    n = [],
    a = [],
    s = [],
    d = [],
    h = [];
    e.forEachContent((e => {

        let t = [e];
        const i = HSCore.Util.Entity.getChildLights(e);
        t = i.length > 0 ? i : t, t.forEach((e => {

            if (e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return;
            if (e instanceof HSCore.Model.DAssembly) return void h.push(e);
            if (!e.metadata) return;
            const t = e.metadata.extension;
            (e instanceof HSCore.Model.CustomizedModel  ||  e instanceof HSCore.Model.NCustomizedFeatureModel  ||  t  &&  t.objInfo  &&  t.objInfo.lights  &&  t.objInfo.lights.length > 0)  &&  o.set(e.ID, e)
        }))
}));
const u = new Map,
g = new Map,
p = (e, t, i) => {

    if (e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return;
    const n = e;
    if (n.metadata  &&  n.metadata.extension) {

        const e = n.metadata.extension;
        e  &&  e.objInfo  &&  e.objInfo.lights  &&  e.objInfo.lights.length > 0  &&  (o.set(n.ID, n), t.push(n.ID), g.set(n.ID, i))
    }
Object.values(n.children).forEach((e => {

    p(e, t, i)
}))
};
return h.forEach((e => {

    const t = [];
    u.set(e.ID, t), p(e, t, e.ID)
})),
e.scene.getCustomizedPms().forEach((e => {

    e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)  ||  e.getAllChildren().forEach((e => {

        o.set(e.ID, e)
    }))
})),
e.scene.getNCustomizedFeatureModels().forEach((e => {

    if (e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return;
    o.set(e.ID, e);
    const t = e => {

        e  &&  e.forEachChild((e => {

            (e instanceof HSCore.Model.NCPBackgroundWallSubpart  ||  e instanceof HSCore.Model.ParametricContentSubpart)  &&  e.isFlagOff(HSCore.Model.EntityFlagEnum.removed)  &&  (o.set(e.ID, e), t(e))
        }))
};
t(e)
})),
t.members = t.members.filter((e => {

    if (e instanceof HSCore.Model.MeshLight  ||  e instanceof HSCore.Model.PhysicalLight  ||  e instanceof HSCore.Model.SpotPhysicalLight) {

        if (e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return !1;
        if (!o.has(e.contentID)) return e.setFlagOn(HSCore.Model.EntityFlagEnum.removed), !1
    }
return !0
})),
o.forEach((e => {

    const o = t.members.find((t => t.contentID   == =  e.ID  &&  (t.content  ||  (t.content = e), !0)));
    if (o  &&  !(o instanceof HSCore.Model.MeshLight)) return o.x = e.x, o.y = e.y, void (o.z = e.z);
    if (e instanceof HSCore.Model.CustomizedModel  ||  e instanceof HSCore.Model.CustomizedPMInstanceModel  ||  e instanceof HSCore.Model.NCustomizedFeatureModel) {

        const o = e.getLightBandBottomProjection();
        if (o  &&  0  ! ==   o.length) {

            const i = t.members.filter((t => t.contentID   == =  e.ID  &&  (t.content  ||  (t.content = e), !0))),
            r = [];
            if (e instanceof HSCore.Model.NCustomizedParametricStairs) {

                const n = Math.max.call(null, o.length, i.length);
                for (let a = 0; a < n; a++) {

                    const n = a  >=  o.length,
                    s = a  >=  i.length;
                    if (s) {

                        const i = o[a],
                        n = c(e, HSCore.Model.MeshLight, void 0, !0);
                        n.paths = [i], n.bandIndex = a, n.temperature = t.temperature, void 0  ! ==   i.defaultIntensity  &&  (n.intensity = i.defaultIntensity), n.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), t.addMember(n), n.setHostId(n.contentID, !0), r.push(n)
                    } else n ? i[a].setRemoved() : s  ||  n  ||  (i[a].paths = [o[a]], r.push(i[a]))
            }
    } else if (1   == =  o.length)
if (0  ! ==   i.length) i[0].paths = o, i[0].bandIndex = o[0].eleId  ||  0, i.slice(1).forEach((e => e.setRemoved())), r.push(i[0]);
else {

    const i = c(e, HSCore.Model.MeshLight, void 0, !0);
    i.paths = o, i.bandIndex = o[0].eleId  ||  0, i.temperature = t.temperature, i.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), t.addMember(i), i.setHostId(i.contentID, !0), r.push(i)
}
else {

    const n = [];
    if (0  ! ==   i.length) {

        i.filter((e => e.paths  &&  1   == =  e.paths.length)).forEach((e => {

            void 0  ! ==   e.bandIndex  &&  n.findIndex((t => t   == =  e.bandIndex)) > -1 ? e.setRemoved() : (e.updateByPaths(o), -1  ! ==   e.bandIndex  &&  (n.push(e.bandIndex), r.push(e)))
        }));
    const a = i.filter((e => !e.paths  ||  1  ! ==   e.paths.length));
    if (0  ! ==   a.length) {

        const {

            intensity: i,
            temperature: s,
            IES: l
        } = a[0];
    o.forEach(((e, t) => {

        if (n.includes(t)) return;
        const o = a.find((e => !e.paths  ||  1  ! ==   e.paths.length));
        o  &&  (o.paths = [e], o.bandIndex = void 0  ! ==   e.eleId ? e.eleId : t, r.push(o), n.push(t))
    })), n.length < o.length  &&  o.forEach(((o, a) => {

    if (n.includes(a)) return;
    const d = c(e, HSCore.Model.MeshLight, void 0, !0);
    d.paths = [o], d.bandIndex = void 0  ! ==   o.eleId ? o.eleId : a, d.intensity = i, d.temperature = t.temperature  ||  s, d.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), d.IES = l, t.addMember(d), d.setHostId(d.contentID, !0), r.push(d), n.push(a)
}))
}
n.length < o.length  &&  o.forEach(((o, i) => {

    const a = void 0  ! ==   o.eleId ? o.eleId : i;
    if (n.includes(a)) return;
    const s = c(e, HSCore.Model.MeshLight, void 0, !0);
    s.paths = [o], s.bandIndex = a, s.temperature = t.temperature, s.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), t.addMember(s), s.setHostId(s.contentID, !0), r.push(s), n.push(a)
}))
} else o.forEach(((o, i) => {

const n = c(e, HSCore.Model.MeshLight, void 0, !0);
n.paths = [o], n.bandIndex = void 0  ! ==   o.eleId ? o.eleId : i, n.temperature = t.temperature, n.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), t.addMember(n), n.setHostId(n.contentID, !0), r.push(n)
}))
}
r.forEach((e => e.dirtyGeometry())), HSCore.Util.Content.isCeiling(e) ? n.push(...r) : a.push(...r)
}
} else {

const o = r(e.metadata.extension);
if (o) {

    l(t.appliedTemplate, !0)  &&  o.temperature  &&  o.temperature > 0  ||  (o.temperature = t.temperature);
    const i = e.getHost();
    let n = !o.spotLight  ||  i  &&  i instanceof HSCore.Model.PAssembly ? HSCore.Model.PhysicalLight : HSCore.Model.SpotPhysicalLight;
    g.has(e.ID)  &&  (n = HSCore.Model.AsmPhysicalLight);
    const r = c(e, n, o, !1);
    r.topView = e.topView, r.setDataInitStatus(), r.XRotation = e.XRotation, r.YRotation = e.YRotation, r.ZRotation = e.ZRotation, r.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), l(t.appliedTemplate, !0)  &&  (r.affectSpecular = !0), t.addMember(r)
}
}
})),
t.members.forEach((e => {

    if (e.type   == =  i.LightTypeEnum.PhysicalLight  &&  e.contentID  &&  g.has(e.contentID)) {

        const o = HSCore.Model.AsmPhysicalLight.createFromPhysicalLight(e);
        t.addMember(o, e.getUniqueParent()), e.group  &&  e.group.removeMember(e), t.removeMember(e), e.setFlagOn(HSCore.Model.EntityFlagEnum.hidden | HSCore.Model.EntityFlagEnum.removed)
    }
})),
t.members = t.members.filter((e => !e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)  &&  (!(e instanceof HSCore.Model.LightSubGroup)  ||  e.verify()))),
t.members.filter((e => e instanceof HSCore.Model.AsmLightSubGroup)).forEach((e => {

    const o = u.get(e.contentID);
    null  ==  o  ||  o.forEach((o => {

        const i = t.members.find((e => e.contentID   == =  o));
        i.isGroupChildOf(e)  ||  (i.group  &&  i.group.removeMember(i), e.addMember(i))
    })), u.delete(e.contentID)
})),
u.forEach(((e, o) => {

    if (e.length > 0) {

        const i = e.map((e => t.members.find((t => t.contentID   == =  e))));
        i.forEach((e => {

            e.group  &&  e.group.removeMember(e)
        }));
    const n = HSCore.Model.AsmLightSubGroup.createByAssembly(o, i);
    t.addMember(n, n.memberProxy.getUniqueParent())
}
})),
t.members.forEach((t => {

    t instanceof HSCore.Model.MeshLight  ||  !HSCore.Model.Light.isPhysicalLight(t)  ||  ((t => {

        let o = !1;
        return e.forEachContent((e => {

            if (e.ID   == =  t.contentID) {

                const t = e.contentType  ||  e.metadata.contentType;
                (t.isTypeOf(HSCatalog.ContentTypeEnum.ext_CeilingAttachedLighting)  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.ext_CeilingAttached))  &&  (o = !0)
            }
    })), o
})(t) ? s.push(t) : d.push(t))
})),
{

    ceilingLightBands: n,
    notCeilingLightBands: a,
    ceilingSnappedPhyLights: s,
    notCeilingSnappedPhyLights: d
}
}
}
