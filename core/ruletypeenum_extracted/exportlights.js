/**
 * Module: ExportLights
 * Original ID: 86918
 * Exports: ExportLights
 */

(e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExportLights = void 0;
const i = o(8130),
n = o(43988),
r = o(54006),
a = o(95223),
s = o(53557),
l = o(34991),
c = o(95810),
d = o(62615);
var h = HSCore.Logger;
const u = "6500",
g = new r.VrayLightFactory;
t.ExportLights = {

    getWindows(e, t, o) {

        const i = [];
        for (let t = 0; t < e.length; ++t) {

            const o = e[t];
            if (o instanceof HSCore.Model.Opening  ||  o instanceof HSCore.Model.Parametrization.WindowHole) {

                if (o instanceof HSCore.Model.Door  &&  !HSCore.Util.Opening.isTransparentDoor(o)) continue;
                i.push(e[t])
            }
    }
let n;
const r = [];
if (!o.active_camera) return i;
for (let e = 0; e < i.length; ++e) {

    let t;
    n = i[e];
    const o = n.getHost();
    o instanceof HSCore.Model.Wall  &&  (t = o),
    t  &&  r.push(n)
}
return r
},
getAngle(e, t) {

    const o = t.x - e.x,
    i = t.y - e.y;
    if (0   == =  o) return i > 0 ? 90 : 270;
    let n = 180 * Math.atan(i / o) / Math.PI;
    return o < 0  &&  i > 0  ||  o < 0  &&  i < 0 ? n  +=  180 : o > 0  &&  i < 0  &&  (n  +=  360),
    n
},
isOpening: e => e instanceof HSCore.Model.Window  ||  e instanceof HSCore.Model.Door  ||  e instanceof HSCore.Model.Hole,
forEachDesignRooms(e, t) {

    Object.values(e.scene.layers).forEach((e => {

        Object.values(e.floorSlabs).forEach((e => {

            Object.values(e.faces.top).forEach((e => {

                t  &&  t(e)
            }))
    }))
}))
},
addSkyLight(e, t) {

    const o = (e, t, o, i, n, r) => {

        i = THREE.Math.degToRad(i),
        n = THREE.Math.degToRad(n),
        r = THREE.Math.degToRad(r);
        const a = new THREE.Vector3(e, t, o),
        s = new THREE.Matrix4,
        l = new THREE.Matrix4;
        return l.multiply(s.makeRotationZ(r)),
        s.identity(),
        l.multiply(s.makeRotationY(n)),
        s.identity(),
        l.multiply(s.makeRotationX(i)),
        a.applyMatrix4(l),
        [a.x,
            a.y,
            a.z].map((e => parseFloat(e.toFixed(5))))
    },
i = [],
n = {
};
t.forEachRoom((e => {

    i.push(e.getOuterLoopPolygon()), e.forEachWall((t => {

        Object.keys(t.openings).forEach((o => {

            const i = t.openings[o];
            i  &&  i.getHost  &&  i.getHost() instanceof HSCore.Model.Wall  &&  (n[o] = {

                open: i,
                room: e
            })
    }))
}))
})),
Object.keys(n).forEach((a => {

    const {

        open: s,
        room: l
    } = n[a], c = s.getHost();
if (!c.verify()) return;
const d = HSCore.Util.Math.rotatePointCW({

    x: 0,
    y: 0
}, c.direction, 90);
d.normalize();
let h = 270 - HSCore.Util.Math.getAngleHorizontaleCCW(c.from, c.to);
const u = {

    x: s.x + -.2 * d.x,
    y: s.y + -.2 * d.y,
    z: s.z + .5 * s.ZSize
};
HSCore.Util.Math.isPointInPolygon(u, l.getOuterLoopPolygon())  &&  (u.x = s.x + .2 * d.x, u.y = s.y + .2 * d.y, h  +=  180, h  >=  360  &&  (h  -=  360));
let p = !1;
for (let e = 0; e < i.length; e++)
if (HSCore.Util.Math.isPointInPolygon(u, i[e])) {

    p = !0;
    break
}
if (!p) {

    const i = g.build(r.VrayTypeEnum.VrayLightRectangle, {

        x: u.x,
        y: u.y,
        z: u.z,
        XRotation: h,
        YRotation: 90,
        ZRotation: 0,
        width: s.ZSize,
        height: s.XSize,
        skylightPortal: !0,
        rotationPoint: o
    });
r.LightRoomIdVisitor.visit(i, l, t);
const n = i.toLightJson();
n.hostInstanceId = s.id, e.push(n)
}
}))
},
addSunLight(e, o, i, a, l, c) {

    if (!o) return;
    let d = e.active_camera;
    if (!d  ||  d.type  ! ==   HSCore.Model.CameraTypeEnum.FirstPerson)
    for (const t of Object.values(e.cameras)) t.type   == =  HSCore.Model.CameraTypeEnum.FirstPerson  &&  (d = t);
    if (!d) return;
    if (!o.sunlight) return;
    const u = o,
    g = !l  &&  u.autoPosition,
    p = (0, s.findRoomByCamera)(d, e),
    f = (o, i) => {

        if (g) {

            let e = new THREE.Vector2(i.x - i.target_x, i.y - i.target_y);
            e = HSCore.Util.Math.rotatePointCW({

                x: 0,
                y: 0
            }, e, 45),
        e.normalize();
        const t = {

            Class: r.VrayTypeEnum.VraySunLight,
            x: 100 * e.x,
            y: 100 * e.y,
            z: 100 / 7 * 4,
            temperature: o.temperature,
            intensity: o.intensity,
            targetX: 0,
            targetY: 0,
            targetZ: 0
        };
    a.push(t)
} else {

const i = t.ExportLights.calculateSunPos(e, o),
n = {

    Class: r.VrayTypeEnum.VraySunLight,
    x: 100 * i.x,
    y: 100 * i.y,
    z: 100 * i.z,
    temperature: o.temperature,
    intensity: o.intensity,
    targetX: 0,
    targetY: 0,
    targetZ: 0
};
a.push(n)
}
};
if (p)
if ((p.roomInfo ? p.roomInfo.faces : []).find((e => e.openings.length > 0  ||  e.parametricOpenings.length > 0)))
if (g)
if (i) {

    const o = (0, n.getAutoSunLightAngles)(d, e, c, i)  ||  {
    },
s = t.ExportLights.calculateSunPos(e, Object.assign(Object.assign({
}, u), o));
if (c   == =  HSConstants.Render.TEMPLATE_NAME_V3.VIFA) {

    const e = {

        Class: r.VrayTypeEnum.VraySunLight,
        x: 100 * s.x,
        y: 100 * s.y,
        z: 100 * s.z,
        temperature: u.temperature,
        intensity: u.intensity,
        targetX: d.target_x,
        targetY: d.target_y,
        targetZ: 0
    };
a.push(e)
} else {

const e = {

    Class: r.VrayTypeEnum.VraySunLight,
    x: d.target_x + 100 * s.x,
    y: d.target_y + 100 * s.y,
    z: 100 * s.z,
    temperature: u.temperature,
    intensity: u.intensity,
    targetX: d.target_x,
    targetY: d.target_y,
    targetZ: 0
};
a.push(e)
}
} else {

const o = HSCore.Util.Room.getRoomOpenings(p),
i = t.ExportLights.getWindows(o, p, e);
try {

    const o = t.ExportLights._autoSunlightV1(d, i, u, e);
    a.push(o)
} catch (e) {

h.console.log("export auto sun light error")
}
}
else {

    const o = t.ExportLights.calculateSunPos(e, u),
    i = {

        Class: r.VrayTypeEnum.VraySunLight,
        x: d.target_x + 100 * o.x,
        y: d.target_y + 100 * o.y,
        z: 100 * o.z,
        temperature: u.temperature,
        intensity: u.intensity,
        targetX: d.target_x,
        targetY: d.target_y,
        targetZ: 0
    };
a.push(i)
} else f(u, d);
else f(u, d)
},
addBandLight(e, t, o, i, n) {

    const a = ["LightBand",
        "Cabinet/LightBand"];
    t.filter((e => a.includes(e.type))).forEach((t => {

        const a = e.lightGroupId;
        let s = (0, r.getContentRelateLight)(t.constructid, a, n);
        s.length < 1  &&  (s = (e => {

            const t = [];
            let o = n.getEntityById(e);
            if (o  ||  n.scene.getCustomizedPms().forEach((t => {

                for (const i of t.getAllChildren())
                if (i.id   == =  e) return void (o = i)
            })), o instanceof HSCore.Model.CustomizedModel  ||  o instanceof HSCore.Model.CustomizedPMInstanceModel  ||  o instanceof HSCore.Model.NCustomizedFeatureModel) {

            const e = o.getLightBandBottomProjection();
            null  ==  e  ||  e.forEach(((e, i) => {

                const n = ((e, t, o, i = !1) => {

                    const n = t.create(o);
                    n.intensity = i ? HSCore.Model.MeshLight.defaultIntensity : 1500, n.contentID = e.ID;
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
                return n.x = c, n.y = d, n.z = h, n.content = e, o  &&  Object.keys(o).forEach((e => {

                    n[e] = o[e]
                })), n
        })(o, HSCore.Model.MeshLight, void 0, !0);
    n.paths = [e], n.bandIndex = void 0  ! ==   e.eleId ? e.eleId : i, t.push(n)
}))
}
return t
})(t.constructid));
let l = s.find((e => e.bandIndex   == =  t.lightBandIndex  ||  -1   == =  e.bandIndex));
if (l  &&  l.close) return;
let c = l ? l.rgb : void 0;
if ("Cabinet/LightBand"   == =  t.type) {

    const e = a ? n.lightgroups[a] : void 0,
    o = n.getEntityById(t.constructid);
    if (e  &&  e.members  &&  e.members.length > 0  &&  o  &&  o.parents) {

        const t = Object.keys(o.parents),
        i = o.parents[t[0]];
        l = e.members.find((e => i.id   == =  e.contentID)), c = l ? l.rgb : c
    }
}
if (l  &&  l.close) return;
let d, h = l ? l.temperature : void 0;
if (!h) {

    const t = a ? n.lightgroups[a] : void 0;
    h = t ? t.temperature : e.options ? e.options.temperature : 4e3
}
l instanceof HSCore.Model.PhysicalLight ? d = Math.round(l.intensity) : l  &&  (d = Math.round(l.intensity * l.getLength())), l  ||  "Cabinet/LightBand"  ! ==   t.type  ||  (d = 500), l  &&  "LightBand"   == =  t.type  &&  0   == =  d  &&  (d = 500), "LightBand"   == =  t.type  &&  void 0   == =  d  &&  (d = 5e3);
const u = g.build(r.VrayTypeEnum.VrayLightMesh, {

    meshRef: t.uid,
    entityId: t.constructid,
    temperature: h,
    rgb: c,
    intensity: d
});
if (e.hiddenList  &&  e.hiddenList.includes(t.constructid)) {

    const t = u.getIndex();
    e.hiddenList.push(t)
}
r.LightRoomIdVisitor.visit(u, o.get(t.uid), n), i.push(u.toLightJson())
}))
},
_autoSunlightV1(e, o, i, n) {

    const a = new THREE.Vector2(e.target_x, e.target_y);
    let s,
    l = 360,
    c = null,
    d = 135;
    const h = function (e, t, o) {

        let i = Math.abs(HSCore.Util.Math.lineLineAngleCCW({

            x: 0,
            y: 0
        }, e, t, o));
    for (; i > 360;) i  -=  360;
    return i = Math.min(i, 360 - i),
    i
};
let u;
for (let t = 0; t < o.length; ++t) {

    const i = o[t];
    let n;
    const r = i.getHost();
    if (r instanceof HSCore.Model.Wall  &&  (n = r), void 0   == =  n) continue;
    u = HSCore.Util.Math.rotatePointCW({

        x: 0,
        y: 0
    }, n.direction, -90),
u.normalize();
let g = h(u, e, a);
g = 180 - g,
g  <=  l  &&  (l = g, c = u, d = g, s = i, HSCore.Util.Math.getDistance(i, n.from) < HSCore.Util.Math.getDistance(i, n.to)  &&  (d = -d))
}
Math.abs(d) > 90  &&  (d > 90  &&  (d = 180 - d), d < -90  &&  (d = -180 - d)),
Math.abs(d) > 45  &&  (d > 45  &&  (d = 45), d < -45  &&  (d = -45));
let g = {

    x: s.x + s.XSize / 2,
    y: s.y
};
g = HSCore.Util.Math.rotatePointCW(s, g, s.rotation);
let p = {

    x: s.x - s.XSize / 2,
    y: s.y
};
p = HSCore.Util.Math.rotatePointCW(s, p, s.rotation);
let f = HSCore.Util.Math.rotatePointCW({

    x: 0,
    y: 0
}, c, d);
f.normalize();
let m = {

    start: {

        x: p.x - 100 * f.x,
        y: p.y - 100 * f.y
    },
to: p
},
y = {

    start: {

        x: g.x - 100 * f.x,
        y: g.y - 100 * f.y
    },
to: g
},
_ = -1e6,
C = -1e6,
S = 1e6,
P = 1e6;
const E = function (e, t, o, i) {

    [e,
        t,
        o,
        i].forEach((e => {

        e.x > _  &&  (_ = e.x), e.y > C  &&  (C = e.y), e.x < S  &&  (S = e.x), e.y < P  &&  (P = e.y)
    }))
};
E(m.start, m.to, y.start, y.to);
const M = function (e, t, o) {

    if (void 0  ! ==   e  &&  e.x  >=  S  &&  e.x  <=  _  &&  e.y  >=  P  &&  e.y  <=  C) {

        const e = h(u, t.from, o),
        i = h(u, t.to, o),
        n = Math.abs(e) > Math.abs(i) ? i : e;
        if (Math.abs(n) > Math.abs(d)) return;
        d = n,
        f = HSCore.Util.Math.rotatePointCW({

            x: 0,
            y: 0
        }, c, d),
    f.normalize(),
    m = {

        start: {

            x: p.x - 100 * f.x,
            y: p.y - 100 * f.y
        },
    to: p
},
y = {

    start: {

        x: g.x - 100 * f.x,
        y: g.y - 100 * f.y
    },
to: g
},
E(m.start, m.to, y.start, y.to)
}
},
v = function (e) {

    return Math.abs(e) < 1e-5
};
return t.ExportLights.forEachDesignRooms(n, (e => {

    void 0  ! ==   e  &&  "Balcony"  ! ==   e.roomType  &&  "Hallway"  ! ==   e.roomType  &&  HSCore.Util.Room.getRoomWalls(e).forEach((e => {

        const t = n.global_wall_height3d * e.length / 3;
        let o = 0;
        if (Object.keys(e.openings).forEach((t => {

            const i = e.openings[t];
            o  +=  i.XSize * i.ZSize
        })), e.height3d < n.global_wall_height3d  &&  (o  +=  e.length * (n.global_wall_height3d - e.height3d)), o > t / 3) return;
    const i = HSCore.Util.Math.rotatePointCW({

        x: 0,
        y: 0
    }, e.direction, -90);
v(i.x - c.x)  &&  v(i.x)  ||  v(i.y - c.y)  &&  v(i.y)  ||  v(i.y / c.y - i.x / c.x)  ||  (M(HSCore.Util.Math.raySegmentIntersection(m.start, m.to, e.from, e.to), e, p), M(HSCore.Util.Math.raySegmentIntersection(y.start, y.to, e.from, e.to), e, g))
}))
})),
{

    Class: r.VrayTypeEnum.VraySunLight,
    x: e.target_x - 100 * f.x,
    y: e.target_y - 100 * f.y,
    z: 100,
    temperature: i.temperature,
    intensity: i.intensity,
    targetX: e.target_x,
    targetY: e.target_y,
    targetZ: 0
}
},
calculateSunPos(e, t) {

    let o = new THREE.Vector2(Math.cos(2 * Math.PI - t.horizontalAngle), Math.sin(2 * Math.PI - t.horizontalAngle));
    return o.normalize(),
    o = new THREE.Vector3(o.x, o.y, Math.tan(t.heightAngle)),
    o.normalize(),
    o
},
getSunlightOptions(e, t) {

    let o = {

        sunlight: !1
    };
const i = e.renderOptions,
n = i.isTemplateEnabled,
r = i.templateIsNight,
a = i.currentGroup;
if (n) o = c.SunlightUtil.getDefaultSunlight(t.templateKey, t.hdr),
o.sunlight = !r;
else if (a) {

    const {

        lightgroups: t
    } = e,
i = t[a];
i  &&  i.sunlightOptions  &&  Object.keys(i.sunlightOptions).length > 0  &&  (o = Object.assign(Object.assign({
}, o), i.sunlightOptions))
}
return o
},
exportAliRenderParameters(e, o, n, s) {

    g.resetIndex();
    const p = [];
    let {

        lightGroupId: f
    } = o;
const {

    viewportOption: m
} = o;
if (!f  &&  (f = o.lightGroupId = e.renderOptions.currentGroup, !o.sunlightOptions)) {

    const {

        lightgroups: t
    } = e,
i = t[f];
i  &&  (o.sunlightOptions = i.sunlightOptions, o.sunlight = !!o.sunlightOptions.sunlight)
}
try {

    const y = [],
    _ = o.options  ||  {
    };
if (o.exportLight) {

    let t = !1;
    const i = o.lightGroupId ? e.lightgroups[o.lightGroupId] : void 0;
    if (i  &&  i.appliedTemplate   == =  d.LightGroupEmptyTemplateEnum.Default  &&  (t = !0), i  &&  (0, l.isAppliedTemplateV3)(i.appliedTemplate, !0)  ||  (0, l.isTemplateV3)(_.templateKey)) {

        t = !0;
        const o = e.renderOptions.domeLightData.getVrayLightOption().map((e => g.build(r.VrayTypeEnum.VrayLightDome, e).toLightJson()));
        y.push(...o)
    }
t  ||  this.addSkyLight(y, e),
this.addBandLight(o, n, s, y, e)
}
let C = u,
S = !1;
S = o.lightGroupId  &&  e.lightgroups[o.lightGroupId] ? e.lightgroups[o.lightGroupId].appliedTemplate   == =  d.LightGroupTemplateEnum.NORMAL_OUTDOOR : _.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.OUTDOOR;
const P = c.SunlightUtil.getSunlightOptionInExportFormat(o.sunlightOptions  ||  this.getSunlightOptions(e, _));
let E = _.templateKey;
const M = o.lightGroupId ? e.lightgroups[o.lightGroupId] : void 0;
if (M) switch (M.appliedTemplate) {

    case d.LightGroupTemplateEnum.INTELLIGENT_VIFA:
    E = HSConstants.Render.TEMPLATE_NAME_V3.VIFA;
    break;
    case d.LightGroupTemplateEnum.INTELLIGENT_VIFA_DUSK:
    E = HSConstants.Render.TEMPLATE_NAME_V3.VIFA_DUSK
}
t.ExportLights.addSunLight(e, P, m, p, S, E);
const v = p.find((e => e.Class   == =  r.VrayTypeEnum.VraySunLight));
if (v) {

    const t = P,
    o = g.build(r.VrayTypeEnum.VraySunLight, {

        intensity: v.intensity,
        filterColor: (0, i.nearestTemperature)(v.temperature),
        position: [100 * v.x, 100 * v.y, 100 * v.z],
        target: [100 * v.targetX, 100 * v.targetY, 100 * v.targetZ],
        sizeMultiplier: t.sizeMultiplier,
        volumeLight: t.volumeLight
    });
r.LightRoomIdVisitor.visit(o, void 0, e),
y.push(o.toLightJson())
}
let b;
const {

    lightgroups: T,
    renderOptions: x
} = e,
I = f  &&  T[f];
let w;
if (I) I.members  &&  I.members.length > 0  &&  (b = I.members),
I.temperature  &&  (C = I.temperature + ""  ||  u);
else {

    const t = _.templateKey;
    if ((0, l.isTemplateV3)(t)) {

        C = _.temperature;
        const o = x.currentTemplateCache,
        i = (0, l.getTemplateV3Property)(t);
        if (o  &&  o.appliedTemplate   == =  i.appliedName) b = o.members;
        else {

            h.console.warn("Deprecated! RenderSDK not including: " + t);
            const o = (0, l.getTemplateV3Property)(t);
            w = HSCore.Model.LightGroup.create(o.isIntelligent),
            w.name = "from_template",
            w.appliedTemplate = o.appliedName;
            const i = c.SunlightUtil.getDefaultSunlight(_.templateKey, _.hdr);
            if (i.sunlight = !0, w.sunlightOptions = i, w.temperature = C, o.isIntelligent) {

                let o = [];
                _  &&  _.presetVirtualLights ? o = _.presetVirtualLights  ||  [] : ((0, l.syncLightGroup)(e, w), o = a.IntelligentLightsUtil.getIntelligentLights({

                    temperature: C,
                    templateKey: t
                }, e, w)),
            o.forEach((e => {

                w.addMember(e)
            }))
    }
b = w.members
}
}
}
return b  &&  b.forEach((t => {

    let i = null;
    switch (t.type) {

        case d.LightTypeEnum.PointLight:
        i = r.VrayTypeEnum.VrayLightSphere;
        break;
        case d.LightTypeEnum.FlatLight:
        i = r.VrayTypeEnum.VrayLightRectangle;
        break;
        case d.LightTypeEnum.EllipseLight:
        i = r.VrayTypeEnum.VrayLightEllipse;
        break;
        case d.LightTypeEnum.SpotLight:
        i = r.VrayTypeEnum.VrayLightIESMax;
        break;
        case d.LightTypeEnum.AttenuatedSpotLight:
        i = r.VrayTypeEnum.VrayLightAceray;
        break;
        case d.LightTypeEnum.SpotPhysicalLight:
        i = r.VrayTypeEnum.FurnitureSpotLight;
        break;
        case d.LightTypeEnum.PhysicalLight:
        case d.LightTypeEnum.AsmPhysicalLight:
        i = r.VrayTypeEnum.FurnitureLight;
        break;
        case d.LightTypeEnum.MeshLight:
        i = r.VrayTypeEnum.VrayLightMesh;
        break;
        case d.LightTypeEnum.SubGroup:
        case d.LightTypeEnum.AsmSubGroup:
        break;
        default:
        h.console.log("Unknown light type in export: " + t.type)
    }
let n = t.isFlagOff(HSCore.Model.EntityFlagEnum.removed);
if (d.Light.isPhysicalAndMeshLight(t)  &&  (t.attachRealLight(), t.content  &&  t.content.isFlagOn(HSCore.Model.EntityFlagEnum.removed | HSCore.Model.EntityFlagEnum.hidden)  &&  (n = !1)), i  &&  n) {

    const n = _.templateKey,
    a = _.type,
    s = t.getRenderParameters(),
    c = o.lightGroupId ? e.lightgroups[o.lightGroupId] : void 0;
    (c  &&  (0, l.isAppliedTemplateV3)(c.appliedTemplate, !0)  ||  (0, l.isTemplateV3)(n))  &&  ["aerial", "topview"].includes(a)  &&  (s.affectSpecular = !1);
    const d = g.build(i, s);
    r.LightRoomIdVisitor.visit(d, void 0, e), y.push(d.toLightJson())
}
})),
w  &&  w.removeAllMembers(),
x.clearTemplateCache(),
{

    allLights: y,
    temperature: Number.parseInt(C, 10)
}
} catch (e) {

throw e
}
}
}
}
