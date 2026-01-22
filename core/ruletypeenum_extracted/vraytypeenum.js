/**
 * Module: VrayTypeEnum
 * Original ID: 54006
 * Exports: LightRoomIdVisitor, VrayLightFactory, VrayLightSphere, VrayLightDome, VrayLightEllipse, VrayLightRectangle, VrayLightVirtualArea, FurnitureSpotLight, FurnitureLight, VrayLightAceray, VrayLightIESMax, VraySunLight, VrayLightMesh, VrayLight, VrayTypeNameEnum, VrayTypeEnum
 */

(e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getContentRelateLight = t.LightRoomIdVisitor = t.VrayLightFactory = t.VrayLightSphere = t.VrayLightDome = t.VrayLightEllipse = t.VrayLightRectangle = t.VrayLightVirtualArea = t.FurnitureSpotLight = t.FurnitureLight = t.VrayLightAceray = t.VrayLightIESMax = t.VraySunLight = t.VrayLightMesh = t.VrayLight = t.VrayTypeNameEnum = t.VrayTypeEnum = void 0;
const i = o(53557);
var n,
r,
a;
! function (e) {

    e.VrayLightIESMax = "VrayLightIESMax",
    e.VraySunLight = "VraySunLight",
    e.VrayLightAceray = "VrayLightAceray",
    e.VrayLightRectangle = "VrayLightRectangle",
    e.VrayLightEllipse = "VrayLightEllipse",
    e.VrayLightSphere = "VrayLightSphere",
    e.VrayLightMesh = "VrayLightMesh",
    e.VrayLightDome = "VrayLightDome",
    e.FurnitureLight = "FurnitureLight",
    e.FurnitureSpotLight = "FurnitureSpotLight"
}(n = t.VrayTypeEnum  ||  (t.VrayTypeEnum = {
})),
function (e) {

    e.VrayLightIESMax = "VRayIES",
    e.VrayLightAceray = "AceraySpotLight",
    e.VraySunLight = "VraySun",
    e.VrayLightDome = "VrayLightDome",
    e.FurnitureLight = "FurnitureLight",
    e.FurnitureSpotLight = "FurnitureSpotLight",
    e.VrayLightRectangle = "VRayLight",
    e.VrayLightSphere = "VRayLight",
    e.VrayLightMesh = "VRayLight",
    e.VrayLightEllipse = "VRayLight"
}(r = t.VrayTypeNameEnum  ||  (t.VrayTypeNameEnum = {
})),
function (e) {

    e[e.AreaFlat = 0] = "AreaFlat",
    e[e.FORBID_FLAG = 1] = "FORBID_FLAG",
    e[e.Sphere = 2] = "Sphere",
    e[e.Mesh = 3] = "Mesh",
    e[e.AreaEllipse = 4] = "AreaEllipse"
}(a  ||  (a = {
}));
const s = "light type error",
l = e => [e[0],
    e[2],
    -e[1]],
c = [255,
    255,
    255,
    255],
d = [0,
    0,
    0],
h = [4330.105591,
    8660.266281,
    2499.994698],
u = [0,
    0,
    0],
g = [0,
    0,
    0,
    1],
p = [1,
    1,
    1],
f = "none";
class m {

    constructor(e, t, o) {

        this.nodeType = t,
        this.uid = `${
            e
        }/${
        m.DefaultLightIdType
    }`,
this.roomId = f,
this.volumeLight = !!o.volumeLight
}
getIndex() {

    return this.uid.split("/")[0]
}
toLightJson() {

    return {

        uid: this.uid,
        nodeType: this.nodeType,
        roomId: this.roomId,
        volumeLight: this.volumeLight
    }
}
}
t.VrayLight = m,
m.DefaultLightIdType = "light";
class y extends m {

    constructor(e, t) {

        super(e, r.VrayLightMesh, t);
        let o = Number.parseInt(t.temperature, 10);
        o = isNaN(o) ? 3500 : o;
        let i = Number.parseInt(t.intensity, 10);
        i = isNaN(i) ? 4e4 : i,
        this.color = o,
        this.intensity = i,
        this.meshRef = t.meshRef  ||  "",
        this.entityId = t.entityId  ||  "",
        this.close = t.close  ||  !1,
        this.rgb = t.rgb
    }
toLightJson() {

    const e = super.toLightJson();
    return Object.assign(e, {

        color_temperature: this.color,
        multiplier: this.intensity,
        ref: this.meshRef,
        entityId: this.entityId,
        pos: u,
        rot: g,
        scale: p,
        DoubleSided: !0,
        invisible: !1,
        type: a.Mesh,
        units: 1,
        enabled: !this.close,
        rgb: this.rgb
    })
}
}
t.VrayLightMesh = y;
class _ extends m {

    constructor(e, t = {
    }) {

    super(e, r.VraySunLight, t),
    this.filterColor = void 0  ! ==   t.filterColor ? t.filterColor : c;
    const o = Number.parseFloat(t.intensity);
    this.intensity = isNaN(o) ? .1 : o,
    this.position = l(t.position  ||  h),
    this.target = t.target  ||  d,
    this.sizeMultiplier = t.sizeMultiplier  ||  6
}
toLightJson() {

    const e = super.toLightJson();
    return Object.assign(e, {

        src_position: this.position,
        target_position: this.target,
        filter_Color: this.filterColor,
        intensity_multiplier: this.intensity,
        turbidity: 2,
        size_multiplier: this.sizeMultiplier,
        sky_model: 0,
        enabled: !0
    })
}
}
t.VraySunLight = _;
class C extends m {

    constructor(e, t, o = r.VrayLightIESMax) {

        super(e, o, t),
        this.sourceContentType = void 0,
        this.position = l([t.x, t.y, t.z]);
        const {

            XRotation: i,
            YRotation: n,
            ZRotation: a
        } = t;
    this.direction = l(t.rotationPoint(0, 0, -1, i, n, a)),
    this.upVector = l(t.rotationPoint(0, 1, 0, i, n, a)),
    this.color = Number.parseInt(t.temperature, 10),
    this.power = Number.parseFloat(t.intensity),
    this.ies_file = t.IES,
    this.iesUrl = t.iesUrl,
    this.isPublicIES = t.isPublicIES,
    this.rgb = t.rgb,
    this.affectSpecular = !!t.affectSpecular,
    this.intensity = Number.parseFloat(t.intensity),
    this.close = t.close,
    this.sourceContentType = t.sourceContentType
}
toLightJson() {

    var e;
    const t = super.toLightJson();
    return Object.assign(t, {

        src_position: this.position,
        direction: this.direction,
        up_vector: this.upVector,
        color_temperature: this.color,
        multiplier: this.intensity,
        ies_file: this.ies_file,
        iesUrl: this.iesUrl,
        isPublicIES: this.isPublicIES,
        power: this.power,
        enabled: !this.close,
        rgb: this.rgb,
        affectSpecular: this.affectSpecular,
        sourceContentType: null   == =  (e = this.sourceContentType)  ||  void 0   == =  e ? void 0 : e.getTypeString()
    })
}
}
t.VrayLightIESMax = C;
class S extends C {

    constructor(e, t) {

        super(e, t, r.VrayLightAceray),
        this.nearAttenuationStart = t.nearAttenuationStart,
        this.nearAttenuationEnd = t.nearAttenuationEnd,
        this.farAttenuationStart = t.farAttenuationStart,
        this.farAttenuationEnd = t.farAttenuationEnd,
        this.hotspotAngle = t.hotspotAngle,
        this.falloffAngle = t.falloffAngle
    }
toLightJson() {

    const e = super.toLightJson();
    return delete e.ies_file,
    delete e.iesUrl,
    delete e.isPublicIES,
    Object.assign(e, {

        nearAttenuationStart: this.nearAttenuationStart,
        nearAttenuationEnd: this.nearAttenuationEnd,
        farAttenuationStart: this.farAttenuationStart,
        farAttenuationEnd: this.farAttenuationEnd,
        hotspotAngle: this.hotspotAngle,
        falloffAngle: this.falloffAngle
    })
}
}
t.VrayLightAceray = S;
class P extends m {

    constructor(e, t) {

        super(e, r.FurnitureLight, t),
        this.temperature = Number.parseInt(t.temperature, 10),
        this.intensity = Number.parseFloat(t.intensity),
        this.entityId = t.entityId  ||  "",
        this.close = !!t.close,
        this.rgb = t.rgb,
        this.affectSpecular = !!t.affectSpecular,
        this.intensityScale = t.intensityScale,
        this.isAssembly = !!t.isAssembly
    }
toLightJson() {

    const e = super.toLightJson();
    return Object.assign(e, {

        temperature: this.temperature,
        intensity: this.intensity,
        instanceid: this.entityId,
        units: 1,
        rgb: this.rgb,
        enabled: !this.close,
        affectSpecular: this.affectSpecular,
        affectReflections: this.affectSpecular,
        intensityScale: this.intensityScale,
        isAssembly: this.isAssembly
    })
}
}
t.FurnitureLight = P;
class E extends m {

    constructor(e, t) {

        super(e, r.FurnitureSpotLight, t),
        this.temperature = Number.parseInt(t.temperature, 10),
        this.intensity = Number.parseFloat(t.intensity),
        this.entityId = t.entityId  ||  "",
        this.ies_file = t.IES  ||  "",
        this.iesUrl = t.iesUrl  ||  "",
        this.isPublicIES = t.isPublicIES,
        this.close = !!t.close,
        this.rgb = t.rgb,
        this.affectSpecular = !!t.affectSpecular,
        this.intensityScale = t.intensityScale,
        this.iesRotations = t.iesRotations
    }
toLightJson() {

    const e = super.toLightJson();
    return Object.assign(e, {

        temperature: this.temperature,
        intensity: this.intensity,
        instanceid: this.entityId,
        ies_file: this.ies_file,
        iesUrl: this.iesUrl,
        isPublicIES: this.isPublicIES,
        units: 1,
        enabled: !this.close,
        rgb: this.rgb,
        affectSpecular: this.affectSpecular,
        affectReflections: this.affectSpecular,
        intensityScale: this.intensityScale,
        direction: this.iesRotations  &&  this.iesRotations.length > 0 ? this.iesRotations[0].targetDir : void 0
    })
}
}
t.FurnitureSpotLight = E;
class M extends m {

    constructor(e, t, o, i) {

        super(e, o, i),
        this.sourceContentType = void 0,
        this.vrayType = t;
        const n = Number.parseInt(i.temperature, 10);
        this.color = isNaN(n) ? 8700 : n;
        const r = Number.parseFloat(i.intensity);
        this.intensity = isNaN(r) ? 8e4 : r,
        this.position = l([i.x, i.y, i.z]);
        const {

            XRotation: a,
            YRotation: s,
            ZRotation: c
        } = i;
    this.direction = l(i.rotationPoint(0, 0, -1, a, s, c)),
    this.upVector = l(i.rotationPoint(0, 1, 0, a, s, c)),
    this.doubleSided = i.double_flat  ||  !1,
    this.u_size = i.width,
    this.v_size = i.height,
    this.skylightPortal = !!i.skylightPortal,
    this.rgb = i.rgb,
    this.affectSpecular = !!i.affectSpecular,
    this.close = i.close,
    this.sourceContentType = i.sourceContentType,
    this.renderVisible = !!i.renderVisible
}
toLightJson() {

    var e;
    const t = super.toLightJson();
    return Object.assign(t, {

        src_position: this.position,
        direction: this.direction,
        up_vector: this.upVector,
        color_temperature: this.color,
        multiplier: this.intensity,
        DoubleSided: this.doubleSided,
        skylightPortal: this.skylightPortal,
        size0: this.u_size,
        size1: this.v_size,
        type: this.vrayType,
        enabled: !this.close,
        units: 1,
        rgb: this.rgb,
        affectSpecular: this.affectSpecular,
        affectReflections: !1,
        sourceContentType: null   == =  (e = this.sourceContentType)  ||  void 0   == =  e ? void 0 : e.getTypeString(),
        renderVisible: this.renderVisible
    })
}
}
t.VrayLightVirtualArea = M;
class v extends M {

    constructor(e, t) {

        super(e, a.AreaFlat, r.VrayLightRectangle, t)
    }
}
t.VrayLightRectangle = v;
class b extends M {

    constructor(e, t) {

        super(e, a.AreaEllipse, r.VrayLightEllipse, t)
    }
}
t.VrayLightEllipse = b;
class T extends m {

    constructor(e, t) {

        super(e, r.VrayLightDome, t),
        this.intensity = t.intensity,
        this.textureTemperature = t.textureTemperature,
        this.affectSpecular = !!t.affectSpecular,
        this.affectDiffuse = !!t.affectDiffuse,
        this.close = t.close,
        this.textureType = t.textureType,
        this.castShadow = t.castShadow
    }
toLightJson() {

    const e = super.toLightJson();
    return Object.assign(e, {

        textureTemperature: this.textureTemperature,
        multiplier: this.intensity,
        enabled: !this.close,
        units: 0,
        affectSpecular: this.affectSpecular,
        affectDiffuse: this.affectDiffuse,
        textureType: this.textureType,
        castShadow: this.castShadow
    })
}
}
t.VrayLightDome = T;
class x extends m {

    constructor(e, t) {

        super(e, r.VrayLightSphere, t),
        this.sourceContentType = void 0,
        this.position = l([t.x, t.y, t.z]),
        this.color = Number.parseInt(t.temperature, 10),
        this.intensity = Number.parseFloat(t.intensity),
        this.radius = t.radius,
        this.rgb = t.rgb,
        this.affectSpecular = !!t.affectSpecular,
        this.close = t.close,
        this.sourceContentType = t.sourceContentType
    }
toLightJson() {

    var e;
    const t = super.toLightJson();
    return Object.assign(t, {

        position: this.position,
        color_temperature: this.color,
        multiplier: this.intensity,
        size0: this.radius,
        units: 1,
        type: a.Sphere,
        invisible: !0,
        rgb: this.rgb,
        affectSpecular: this.affectSpecular,
        affectReflections: this.affectSpecular,
        enabled: !this.close,
        sourceContentType: null   == =  (e = this.sourceContentType)  ||  void 0   == =  e ? void 0 : e.getTypeString()
    })
}
}
t.VrayLightSphere = x,
t.VrayLightFactory = class {

    constructor() {

        this.index = 1e5
    }
build(e, t) {

    let o = null;
    switch (e) {

        case n.VrayLightRectangle:
        o = new v(this.index, t);
        break;
        case n.VrayLightEllipse:
        o = new b(this.index, t);
        break;
        case n.VraySunLight:
        o = new _(this.index, t);
        break;
        case n.VrayLightMesh:
        o = new y(this.index, t);
        break;
        case n.VrayLightSphere:
        o = new x(this.index, t);
        break;
        case n.VrayLightIESMax:
        o = new C(this.index, t);
        break;
        case n.VrayLightAceray:
        o = new S(this.index, t);
        break;
        case n.FurnitureLight:
        o = new P(this.index, t);
        break;
        case n.FurnitureSpotLight:
        o = new E(this.index, t);
        break;
        case n.VrayLightDome:
        o = new T(this.index, t);
        break;
        default:
        throw new Error(s)
    }
return ++this.index,
o
}
resetIndex(e = 1e5) {

    this.index = e
}
};
class I {

    static visit(e, t, o) {

        if (e instanceof _) e.roomId = f;
        else if (e instanceof x) e.roomId = I.getRoomIdOfPoint(new THREE.Vector2(e.position[0], -e.position[2]), o);
        else if (e instanceof y  ||  e instanceof P  ||  e instanceof E) e.roomId = t  ||  f;
        else if (e instanceof C) e.roomId = I.getRoomIdOfPoint(new THREE.Vector2(e.position[0], -e.position[2]), o);
        else {

            if (!(e instanceof M)) throw new Error(s);
            e.skylightPortal ? e.roomId = t ? `${
                t.roomType  ||  f
            }-${
            t.ID
        }` : f : e.roomId = I.getRoomIdOfPoint(new THREE.Vector2(e.position[0], -e.position[2]), o)
}
}
static getRoomIdOfPoint(e, t) {

    let o;
    return t.forEachRoom((n => {

        if (o) return;
        const r = (0, i.roomPolygon)(n, t);
        HSCore.Util.Math.isPointInPolygon(e, r)  &&  (o = `${
            n.roomType  ||  f
        }-${
        n.ID
    }`)
})),
o  ||  f
}
}
t.LightRoomIdVisitor = I,
t.getContentRelateLight = function (e, t, o) {

    const i = t ? o.lightgroups[t] : void 0;
    return i ? i.members.filter((t => e   == =  t.contentID)) : []
}
}
