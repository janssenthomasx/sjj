/**
 * Module: IntelligentLightsUtil
 * Original ID: 95223
 * Exports: IntelligentLightsUtil
 */

(e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.IntelligentLightsUtil = void 0;
const i = o(22777),
n = o(3442),
r = o(96366),
a = o(17113),
s = o(34991);
var l = HSCore.Logger;
const c = [HSCatalog.ContentTypeEnum.DoubleSeatSofa,
    HSCatalog.ContentTypeEnum.LeftCornerSofa,
    HSCatalog.ContentTypeEnum.MultiSeatSofa,
    HSCatalog.ContentTypeEnum.RightCornerSofa,
    HSCatalog.ContentTypeEnum.SingleSeatSofa,
    HSCatalog.ContentTypeEnum.Sofa],
d = [HSCatalog.ContentTypeEnum.BathroomHeaterWithLight,
    HSCatalog.ContentTypeEnum.PendantLight,
    HSCatalog.ContentTypeEnum.LightMolding,
    HSCatalog.ContentTypeEnum.CeilingLight,
    HSCatalog.ContentTypeEnum.SingleSpotlightCeilingAttached,
    HSCatalog.ContentTypeEnum.TrackMountedSpotlightCeilingAttached,
    HSCatalog.ContentTypeEnum.Skylight,
    HSCatalog.ContentTypeEnum.Downlight,
    HSCatalog.ContentTypeEnum.SpotLight,
    HSCatalog.ContentTypeEnum.Lighting];
class h {

    constructor(e) {

        this._interiorEdges = [],
        this._contents = [],
        this._groups = [],
        this._area = 0,
        this._roomType = "",
        this._roomID = void 0,
        this._innerPolygon = [],
        this._outerPolygon = [],
        this._height = 0,
        this._lightContents = [],
        this._physicalLights = [],
        this._ceilings = [],
        this._subPolygons = [],
        this._openings = [],
        this._isCeilingFaceHidden = !1,
        this._holePolygons = [],
        this._polygon = e;
        const t = e.length;
        this._edges = e.map(((e, o, i) => {

            const n = (o + 1) % t;
            return {

                p0: new THREE.Vector2(e.x, e.y),
                p1: new THREE.Vector2(i[n].x, i[n].y),
                doors: [],
                windows: [],
                holes: [],
                wallIds: []
            }
    }))
}
getLightContents() {

    return this._lightContents
}
setLightContents(e) {

    this._lightContents = e
}
setCeilings(e) {

    this._ceilings = e
}
getPhysicalLights() {

    return this._physicalLights
}
setPhysicalLights(e) {

    this._physicalLights = e
}
getOuterPolygon() {

    return this._outerPolygon.slice()
}
setOuterPolygon(e) {

    this._outerPolygon = e
}
getHolePolygons() {

    return this._holePolygons
}
setHolePolygons(e) {

    this._holePolygons = e
}
getGeometry() {

    return this._polygon
}
setContents(e) {

    this._contents = e
}
getContents() {

    return this._contents
}
setGroups(e) {

    this._groups = e
}
getGroups() {

    return this._groups
}
getInteriorEdges() {

    return this._interiorEdges
}
getEdges() {

    return this._edges
}
getArea() {

    return this._area
}
setArea(e) {

    this._area = e
}
setRoomType(e) {

    this._roomType = e
}
getRoomType() {

    return this._roomType
}
setRoomID(e) {

    this._roomID = e
}
getRoomID() {

    return this._roomID
}
getInnerPolygon() {

    return this._innerPolygon
}
setInnerPolygon(e) {

    this._innerPolygon = e.slice()
}
getRoomHeight() {

    return this._height
}
setRoomHeight(e) {

    this._height = e
}
getCeilingHeight() {

    let e = this._height;
    return this._ceilings  &&  0  ! ==   this._ceilings.length  &&  this._ceilings.forEach((t => {

        !isNaN(t.z)  &&  e > t.z  &&  (e = t.z)
    })),
e
}
getSubPolygons() {

    return this._subPolygons
}
setSubPolygons(e) {

    this._subPolygons = e
}
getRoomOpenings() {

    return this._openings
}
setRoomOpenings(e) {

    this._openings = e
}
isCeilingFaceHidden() {

    return this._isCeilingFaceHidden
}
setIsCeilingFaceHidden(e) {

    this._isCeilingFaceHidden = e
}
getLayer() {

    return this._layer
}
setLayer(e) {

    this._layer = e
}
}

function u(e, t) {

    return HSCore.Util.Math.isPointInPolygon({

        x: t.x,
        y: t.y
    }, e, !0, .1)
}
class g {

    static getFloorplanInfo(e, t, o) {

        const r = function (e) {

            const t = {
            },
        {

            scene: o
        } = e,
    i = [];
    o.forEachLayer((o => {

        var n;
        if (!o.isValid()) return;
        let r = [];
        if (o.forEachFloorSlab((e => {

            const t = e.getFaces(HSCore.Model.SlabFaceType.top),
            o = Object.values(t).filter((e => e instanceof HSCore.Model.Floor));
            o  &&  0  ! ==   o.length  &&  (r = r.concat(o))
        })), 0  ! ==   r.length) {

        r.forEach((o => {

            if (!HSCore.Util.Room.isSmallRoom(o)) try {

                const i = function (e, t) {

                    const {

                        geometryManager: o
                    } = t, i = o.getFaceRoomInfo(e);
                if (!i) return null;
                const n = o.getGeometry(e, {

                    includeHoles: !0
                });
            let r, a;
            n ? (r = n.outer, a = n.holes) : (r = e.getOuterLoopPolygon(), a = []);
            const s = HSCore.Util.Math.simplifyPolygon(r.map((e => new HSCore.Util.Math.Vec2(e.x, e.y)))),
            c = [];
            a.forEach((e => {

                c.push(HSCore.Util.Math.simplifyPolygon(e.map((e => new HSCore.Util.Math.Vec2(e.x, e.y)))))
            }));
        const d = new h(s);
        try {

            let e = HSCore.Util.Math.splitConcavePolygon(s);
            if (e  &&  e.length > 1) {

                const t = 1;
                e = e.filter((e => Math.abs(GeLib.PolygonUtils.getArea(e)) > t)), d.setSubPolygons(e)
            }
    } catch (e) {

    l.console.log(e)
}
const g = d.getSubPolygons();
g  &&  0  ! ==   g.length  ||  d.setSubPolygons([d.getGeometry()]), d.setHolePolygons(c), d.setRoomType(e.roomType), d.setRoomID(e.ID);
const p = HSCore.Util.Room.getArea(e);
d.setArea(p);
let f = r;
if (d.setInnerPolygon(r), i.floor  &&  i.floor.outerLoop) {

    const e = i.floor.getOuterLoopPolygon();
    e  &&  0  ! ==   e.length  &&  (d.setOuterPolygon(e), f = d.getOuterPolygon())
}
const m = e.getMaster().getBaseLayer();
d.setRoomHeight(m.height), d.setLayer(m.id);
const y = Object.values(i.floor.contents);
if (i.wallFaces) {

    const {

        faces: e,
        walls: t
    } = i.wallFaces, o = d.getEdges();
t.forEach((e => {

    Object.values(e.contents).forEach((e => {

        (e instanceof HSCore.Model.Door  ||  u(f, e))  &&  y.push(e)
    }))
})), e.forEach((e => {

const t = Object.values(e.contents);
y.push(...t)
}));
const n = e => e.sort(((e, t) => e.range.min - t.range.min));
o.forEach((e => {

    n(e.doors), n(e.windows), n(e.holes)
}))
}
if (d.setIsCeilingFaceHidden(!1), i.ceilingFace) {

    Object.values(i.ceilingFace.contents).forEach((e => {

        u(f, e)  &&  y.push(e)
    }));
const e = !i.ceilingFace.isFlagOff(HSCore.Model.EntityFlagEnum.hidden);
d.setIsCeilingFaceHidden(e)
} else d.setIsCeilingFaceHidden(!0);
const _ = HSCore.Util.Room.findInteriorWallsInRoom(e);
if (_  &&  0  ! ==   _.length) {

    const e = d.getInteriorEdges();
    _.forEach((t => {

        const o = {

            ID: t.ID,
            width: t.width,
            wallType: t.wallType,
            p0: new THREE.Vector3(t.from.x, t.from.y, t.from.z),
            p1: new THREE.Vector3(t.to.x, t.to.y, t.to.z)
        };
    o.contents = Object.keys(t.contents), e.push(o);
    const i = Object.values(t.contents);
    y.push(...i)
}))
}
d.setContents(y);
const C = HSCore.Util.Room.getRoomTransparentOpenings(e);
return d.setRoomOpenings(C), d
}(o, e);
i  &&  (t[o.ID] = i)
} catch (e) {

e instanceof Error  &&  l.console.log(`Extract room (${
    o.roomType
}, roomId: ${
o.ID
}) information failed.\n${
e.stack
}`)
}
}));
try {

    const r = Object.values(t);
    let a = r.map((e => e.getContents())).flat();
    a = Array.from(new Set(a));
    let s = [];
    o.contents  &&  (s = Object.values(o.contents));
    const l = s.filter((e => e instanceof HSCore.Model.Group));
    o.groups  &&  l.push(...Object.values(o.groups)), l.forEach((e => {

        const t = r.find((t => u(t.getGeometry(), e)));
        t  &&  t.getContents().push(e)
    }));
const c = s.filter((e => !a.includes(e))),
d = null   == =  (n = e.scene.getCustomizedPms()[0])  ||  void 0   == =  n ? void 0 : n.getAllChildren().filter((e => {

    var t;
    return !!(null   == =  (t = e.contentType)  ||  void 0   == =  t ? void 0 : t.isTypeOf([HSCatalog.ContentTypeEnum.CustomizedPMInstanceCeiling]))
}));
d  &&  c.push(...d), c.forEach((e => {

    const t = r.find((t => t.getLayer()   == =  e.parent.id  &&  u(t.getGeometry(), e)));
    t ? t.getContents().push(e) : i.push(e)
}))
} catch (e) {

e instanceof Error  &&  l.console.log(`Extract remaining contents information failed.\n${
    e.stack
}`)
}
}
}));
const n = Object.values(t);
try {

    let t = n.map((e => e.getContents())).flat();
    t.push(...i),
    t = Array.from(new Set(t));
    const o = [];
    e.forEachContent((e => {

        o.push(e)
    })),
o.filter((e => !t.includes(e))).forEach((e => {

    const t = n.find((t => u(t.getGeometry(), e)));
    t  &&  t.getContents().push(e)
}))
} catch (e) {

e instanceof Error  &&  l.console.log(`Extract remaining contents information failed.\n${
    e.stack
}`)
}
return n.forEach((e => {

    const t = Array.from(new Set(e.getContents())).filter((e => !e.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  &&  !e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)));
    e.setContents(t)
})),
t
}(e),
a = Object.values(r);
if (0   == =  a.length) return r;
try {

    ! function (e, t, o) {

        if (!o) return;
        const r = ["6260c70b-3149-4830-8626-7ae97706faf5",
            "62bc9ca0-497d-4c5e-b274-74a60fe7c9c8"],
        a = ["86ac041a-26e3-4843-bc21-26d91b13c6a3"],
        l = [],
        c = [];
        o.members.forEach((e => {

            if (e instanceof HSCore.Model.SpotPhysicalLight  &&  !e.close) {

                const t = function (e) {

                    let t;
                    return !!(e.metadata  &&  e.metadata.categories  &&  Array.isArray(e.metadata.categories)  &&  0  ! ==   e.metadata.categories.length)  &&  (t = e.metadata.categories.slice(), t[0])
                }(e.content);
            t  &&  r.includes(t)  &&  l.push(e), t  &&  a.includes(t)  &&  c.push(e)
        }
})),
t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (l.forEach((e => {

    e.intensity = 760
})), c.forEach((e => {

e.intensity = 760
}))),
t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.NATURE_3  &&  t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.CHILLY_3  ||  (l.forEach((e => {

    e.intensity = 1500
})), c.forEach((e => {

e.intensity = 1500
}))),
t.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.NIGHT  &&  o.members.forEach((e => {

    const t = e.content  &&  e.content.contentType;
    t  &&  (t.isTypeOf(HSCatalog.ContentTypeEnum.WallLamp) ? e.intensity < 1e3 ? e.intensity = 1e3 : e.intensity > 1500  &&  (e.intensity = 1500) : t.isTypeOf(HSCatalog.ContentTypeEnum.FloorLamp) ? e.intensity < 1500 ? e.intensity = 1500 : e.intensity > 2e3  &&  (e.intensity = 2e3) : t.isTypeOf(i.RuleConfig.downLight.contentTypes)  &&  (e.temperature = 5500))
}));
const h = o.members.filter((e => (e instanceof HSCore.Model.MeshLight  ||  e instanceof HSCore.Model.PhysicalLight  ||  e instanceof HSCore.Model.SpotPhysicalLight)  &&  !e.close)),
u = [];
if (h.forEach((e => {

    e.content  &&  u.push(e.content)
})), !u  ||  0   == =  u.length) return;
e.forEach((e => {

    const t = e.getContents().filter((e => !(!e.contentType  ||  !e.contentType.isTypeOf(d))  &&  u.includes(e))).map((e => new n.LightContent(e, void 0)));
    e.setPhysicalLights(t)
}));
const g = ["2374eec6-a564-4f13-ba49-df54fe5b01f5",
    "e7a0801e-7abd-4634-b3bc-8777342d124e",
    "07df1dad-f651-457d-9595-130131ac3906"];
e.forEach((e => {

    if ((0, s.isTemplateV3)(t.templateKey)) return;
    const i = e.getPhysicalLights().filter((e => {

        const t = e.getCategories();
        return !(!t  ||  0   == =  t.length)  &&  t.some((e => g.includes(e)))
    }));
if (0   == =  i.length) return;
const n = new Map;
i.forEach((e => {

    const t = e.getContents()[0],
    i = o.members.find((e => e.contentID   == =  t.ID));
    i  &&  !i.close  &&  n.set(e, i)
}));
const r = Array.from(n.keys());
if (0   == =  r.length) return;
const a = e.getSubPolygons().filter((e => {

    const t = r.filter((t => HSCore.Util.Math.isPointInPolygon(t.getPosition(), e, !0, .1)));
    if (0   == =  t.length) return !0;
    const o = Math.abs(GeLib.PolygonUtils.getArea(e));
    let i = 400 * Math.round(o);
    i  /=  t.length, t.forEach((e => {

        const t = n.get(e);
        t  &&  t.intensity < i  &&  (t.intensity = i)
    }));
const a = HSCore.Util.Room.getProperCenterPosition(e),
s = new THREE.Vector2(a.x, a.y);
return !r.some((e => {

    const t = e.getPosition();
    return s.clone().sub(t).length() < 1.5
}))
}));
(0, s.isTemplateV3)(t.templateKey)  ||  e.setSubPolygons(a)
}))
}(a, t, o)
} catch (e) {

e instanceof Error  &&  l.console.log(`Compute physical light intensity failed.\n${
    e.stack
}`)
}
try {

    ! function (e, t) {

        const o = Object.values(i.RuleConfig).map((e => e.contentTypes)).flat();
        e.forEach((e => {

            const i = e.getContents(),
            r = i.filter((e => e instanceof HSCore.Model.Group));
            let a = r.filter((e => e.contentType  &&  e.contentType.isTypeOf(o)));
            a = a.filter((e => !e.members.some((e => e.contentType  &&  e.contentType.isTypeOf(c))))), e.setGroups(a);
            const s = [];
            r.forEach((e => {

                a.includes(e)  ||  s.push(...e.members)
            }));
        let l = i.filter((e => !(e instanceof HSCore.Model.Group  ||  t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.NIGHT  &&  t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  &&  a.some((t => t.members.includes(e))))));
        s.forEach((e => {

            l.includes(e)  ||  l.push(e)
        })), l = l.filter((e => e.contentType  &&  e.contentType.isTypeOf(o))), l = l.filter((e => !(e.metadata  &&  e.metadata.categories  &&  Array.isArray(e.metadata.categories)  &&  e.metadata.categories.includes("5b4dc4ea-d84e-4b21-8cec-f2d090c61275")))), e.setContents(l);
    const d = [];
    l.forEach((e => {

        d.push(new n.LightContent(e, void 0))
    })), t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.NIGHT  &&  t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  &&  a.forEach((e => {

    if (!e.members  ||  0   == =  e.members.length) return;
    const t = e.members.filter((e => !e.isFlagOn(HSCore.Model.EntityFlagEnum.removed))).map((e => new n.LightContent(e, void 0)));
    t  &&  0  ! ==   t.length  &&  d.push(new n.LightContentGroup(e, t, e.contentType))
})), e.setLightContents(d);
const h = i.filter((e => e instanceof HSCore.Model.NCustomizedParametricCeiling  ||  e instanceof HSCore.Model.CustomizedCeilingModel  ||  e instanceof HSCore.Model.NCustomizedCeilingModel  ||  !(!e.contentType  ||  !e.contentType.isTypeOf([HSCatalog.ContentTypeEnum.CustomizedCeiling, HSCatalog.ContentTypeEnum.CustomizedPMInstanceCeiling, HSCatalog.ContentTypeEnum.SmartCustomizedCeiling, HSCatalog.ContentTypeEnum.ExtrusionCustomizedCeilingModel, HSCatalog.ContentTypeEnum.GypsumCeiling, HSCatalog.ContentTypeEnum.CeilingMolding]))));
e.setCeilings(h)
}))
}(a, t)
} catch (e) {

e instanceof Error  &&  l.console.log(`Build light contents failed.\n${
    e.stack
}`)
}
if (t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.NIGHT  &&  t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  t.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL) try {

    ! function (e) {

        e.forEach((e => {

            const t = e.getLightContents(),
            o = t.filter((e => !(e instanceof n.LightContentGroup))),
            i = [HSCatalog.ContentTypeEnum.DiningTable, HSCatalog.ContentTypeEnum.DiningTableRound, HSCatalog.ContentTypeEnum.DiningTableSet, HSCatalog.ContentTypeEnum.DiningTableSquare],
            r = t.filter((e => {

                const t = e.contentType();
                return t  &&  t.isTypeOf(i)
            }));
        if (0  ! ==   r.length) {

            const i = [HSCatalog.ContentTypeEnum.Chair],
            a = function (e, t, o, i) {

                const r = [];
                let a = t.slice();
                return e.forEach((e => {

                    let t = e.getOutline();
                    if (Math.abs(.6) > .01) {

                        const e = HSCore.Util.Collision.OffsetPolygon([t], .6);
                        t = e[0]
                    }
                const o = a.filter((e => {

                    {

                        const o = e.getPosition();
                        if (HSCore.Util.Math.isPointInPolygon(o, t, !0, .001)) return !0
                    }
                return !1
            }));
        0  ! ==   o.length  &&  (e instanceof n.LightContentGroup ? (e.getChildren().push(...o), r.push(e)) : (o.unshift(e), r.push(new n.LightContentGroup(e.getContents()[0], o, void 0))), a = a.filter((e => !o.includes(e))))
    })), r
}(r, o.filter((e => {

const t = e.contentType();
return t  &&  t.isTypeOf(i)
})));
if (0  ! ==   a.length) {

    const o = t.filter((e => !a.includes(e)  &&  !a.some((t => t.getChildren().includes(e)))));
    o.push(...a), e.setLightContents(o)
}
}
}))
}(a)
} catch (e) {

e instanceof Error  &&  l.console.log(`Build contents group failed.\n${
    e.stack
}`)
}
return r
}
static getIntelligentLights(e, t, o) {

    let i;
    try {

        const n = g.getFloorplanInfo(t, e, o);
        i = Object.values(n)
    } catch (e) {

    e instanceof Error  &&  l.console.log(`Extract room information failed.\n${
        e.stack
    }`)
}
if (!i  ||  !Array.isArray(i)  ||  0   == =  i.length) return l.console.log("get floor plan information failed, do check current design is valid or not!"),
[];
const n = {
},
s = {

    openingLightMap: new Map
};
try {

    const o = new r.LightingRuleManager(e).getRules();
    i.forEach((i => {

        const r = a.default.createLayoutByType(i.getRoomType()),
        l = t.getEntityById(i.getRoomID()),
        c = HSCore.Util.Layer.getEntityLayer(l);
        let d;
        const h = {

            message: `Get intelligent lighting information for room ${
                i.getRoomType()
            } failed.`,
        stack: void 0
    };
try {

    if (r.init(i, e), d = r.layout(o, s, e), !d) return;
    n[i.getRoomID()] = {

        lights: d,
        layer: c
    }
} catch (e) {

e instanceof Error  &&  (h.stack = `${
    e.stack
}`)
}
d  ||  (n[i.getRoomID()] = {

    lights: [],
    layer: c,
    errMsg: h
})
}))
} catch (e) {

e instanceof Error  &&  l.console.log(`Get intelligent lighting information failed.\n${
    e.stack
}`)
}
const c = [];
try {

    Object.values(n).forEach((e => {

        e.lights.forEach((t => {

            const o = function (e) {

                const {

                    type: t,
                    intensity: o,
                    position: i,
                    height: n,
                    size: r,
                    ies: a,
                    double_flat: s,
                    temperature: l,
                    sourceContentType: c
                } = e, {

                radius: d,
                width: h,
                length: u
            } = r  ||  {
        };
    let g;
    t   == =  HSCore.Model.LightTypeEnum.SpotLight ? (g = HSCore.Model.SpotLight.create(), g.reset(), g.intensity = o, g.IES = a) : t   == =  HSCore.Model.LightTypeEnum.FlatLight ? (g = HSCore.Model.FlatLight.create(), g.reset(), g.intensity = o, g.width = h  ||  1, g.height = u  ||  1) : (g = HSCore.Model.PointLight.create(), g.radius = d  ||  .2, g.intensity = o), g.x = i.x, g.y = i.y, g.z = n, g.double_flat = s, g.temperature = l, g.sourceContentType = c;
    const {

        XRotation: p,
        YRotation: f,
        ZRotation: m
    } = e;
return p  &&  (g.XRotation = p), f  &&  (g.YRotation = f), m  &&  (g.ZRotation = m), g
}(t);
o  &&  (e.layer  &&  e.layer.addChild(o), c.push(o))
}))
}))
} catch (e) {

e instanceof Error  &&  l.console.log(`Create new virtual lights failed.\n${
    e.stack
}`)
}
return c
}
}
t.IntelligentLightsUtil = g
}
