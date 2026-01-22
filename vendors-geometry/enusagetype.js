/**
 * Module: EnUsageType
 * Original ID: 627432
 * Exports: DecorationUtil, EnUsageType
 */

function(e, t, n) {

    "use strict";
    var o = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.DecorationUtil = t.EnUsageType = void 0;
const r = n(635589),
a = n(858965),
i = n(929129),
s = n(815362),
c = n(169522),
l = n(391466),
d = n(881102),
u = n(668740),
h = n(501824),
f = n(223644),
g = o(n(177384));
var p,
y;
! function(e) {

    e.Material = "Material",
    e.Opening = "Opening"
}(p  ||  (t.EnUsageType = p = {
})),
function(e) {

    e.Entry = "entry",
    e.Sliding = "sliding",
    e.Bathroom = "bathroom",
    e.Normal = "normal"
}(y  ||  (y = {
}));
class m {

    static getCeilingByFloor(e) {

        return (0, c.getCeilingByFloor)(e)
    }
static getStructureFaces(e) {

    return (0, c.getStructureFaces)(e)
}
static _getTypeMatListByFloor(e) {

    const t = e.roomType,
    n = [];
    return f.RoomTypeUtil.bedrooms.includes(t) ? n.push({

        types: i.TypeConfigs.bed,
        weight: 310
    }, {

    types: i.TypeConfigs.tv,
    weight: 309
}, {

types: [...i.ArmoireConfigs.armoireGeneric, ...i.ArmoireConfigs.armoireSide, ...i.ArmoireConfigs.armoireCorner, ...i.ArmoireConfigs.armoireUnClassified],
weight: 308
}, {

types: i.TypeConfigs.table,
weight: 307
}) : f.RoomTypeUtil.livingrooms.includes(t) ? n.push({

types: (0, i.createEntityTypes)([{

        category: "81780f40-fa53-41c3-8579-65706f4ad50d"
    }, {

    category: "60bfe515-9648-4ed1-873f-0b5243b55dff"
}, {

category: "8af2ca69-29dd-48b7-bece-8550ce5cc20d"
}]),
weight: 210
}, {

types: i.SofaConfigs.sofaLShape,
weight: 209
}, {

types: (0, i.createEntityTypes)([{

        category: "d2a64592-caa7-4ab1-877e-561323315774"
    }]),
weight: 208
}, {

types: (0, i.createEntityTypes)([{

        category: "a5af8349-bd50-46aa-b97a-2940125aafae"
    }]),
weight: 207
}, {

types: (0, i.createEntityTypes)([{

        category: "9161c9e8-49e8-48bd-9ee8-0c75dd267413"
    }]),
weight: 206
}, {

types: i.TypeConfigs.tv,
weight: 205
}) : f.RoomTypeUtil.bathrooms.includes(t)  &&  n.push({

types: i.TypeConfigs.basin,
weight: 110
}, {

types: i.TypeConfigs.toilet,
weight: 109
}, {

types: i.ShowerConfigs.showerHead,
weight: 108
}),
n
}
static fixMatJsonIds(e) {

    const {

        entryId: t,
        data: n
    } = e,
o = new Map;
n.forEach((e => {

    if (e.id) {

        const t = r.HSCore.Util.IDGenerator.generate("", r.HSCore.Util.IDGeneratorType.Entity);
        o.set(e.id, t)
    }
})),
o.get(t)  &&  (e.entryId = o.get(t)),
n.forEach((e => {

    e.id  &&  o.get(e.id)  &&  (e.id = o.get(e.id)), e.mixpaint  &&  o.get(e.mixpaint)  &&  (e.mixpaint = o.get(e.mixpaint)), e.c  &&  e.c.forEach  &&  e.c.forEach(((t, n) => {

        t  &&  o.get(t)  &&  (e.c[n] = o.get(t))
    })), e.p  &&  e.p.forEach  &&  e.p.forEach(((t, n) => {

    t  &&  o.get(t)  &&  (e.p[n] = o.get(t))
}))
}))
}
static _createMaterial(e, t) {

    m.fixMatJsonIds(e);
    const n = r.HSCore.Material.Material.create(void 0),
    o = {

        ...e,
        products: e.products ? .map((e => t[e]))
    };
o.products.some((e => !e))  &&  g.default.log("没有匹配到meta，请检查");
const a = n.jsonToDumpData(o);
return n.load(a.dumps[0], a.context),
n
}
static matchWallFaceMaterials(e, t, n, o, c = !1) {

    const l = [];
    if (n.floor  &&  l.push({

        faces: [e],
        material: this._createMaterial(n.floor, o)
    }), n.ceiling) {

    const t = m.getCeilingByFloor(e);
    t  &&  l.push({

        faces: [t],
        material: this._createMaterial(n.ceiling, o)
    })
}
const d = m.getStructureFaces(e);
let u;
if (d  &&  d.length > 0  &&  n.wallFaces  &&  n.wallFaces.length > 0)
if (1   == =  n.wallFaces.length  &&  n.wallFaces[0].matJson) l.push({

    faces: d,
    material: this._createMaterial(n.wallFaces[0].matJson, o)
});
else {

    const h = n.wallFaces.reduce(((e, t) => e + t.area), 0),
    f = n.wallFaces.filter((e => e.matJson  &&  e.area / h > .08));
    if (0   == =  f.length) {

        const e = n.wallFaces.find((e => !!e.matJson));
        e  &&  l.push({

            faces: d,
            material: this._createMaterial(e.matJson, o)
        })
} else if (1   == =  f.length) l.push({

faces: d,
material: this._createMaterial(f[0].matJson, o)
});
else if (u = f[0], c) l.push({

    faces: d,
    material: this._createMaterial(u.matJson, o)
});
else {

    const n = d.map((e => ({

        face: e,
        edge: e.faceInfo.curve
    }))).filter((e => e.edge)),
c = n.filter((e => e.edge.getLength()  >=  a.MIN_EDGE_LENGTH));
if (c.length  <=  1) l.push({

    faces: d,
    material: this._createMaterial(f[0].matJson, o)
});
else {

    const d = this._getTypeMatListByFloor(e),
    h = new Map,
    p = d.map((e => e.weight)),
    y = new Map;
    f.forEach((e => {

        const t = {
        };
    p.forEach((e => {

        t[e] = 0
    })), e.elementTypes.forEach((e => {

    const n = d.find((t => t.types.some((t => t.isSame(new i.EntityType(e.categories, e.contentType))))));
    n  &&  (t[n.weight]  +=  1)
})), y.set(e, t)
})),
p.forEach((e => {

    let t = [];
    y.forEach(((n, o) => {

        n[e] > 0  &&  (0   == =  t.length  ||  t[0].count < n[e] ? t = [{

                count: n[e],
                weight: e,
                info: o
            }] : 0  ! ==   t.length  &&  t[0].count   == =  n[e]  &&  t.push({

        count: n[e],
        weight: e,
        info: o
    }))
})), t.sort(((e, t) => t.weight - e.weight)), t.length > 0  &&  h.set(t[0].weight, t[0].info)
}));
const m = t.map((e => {

    const t = d.find((t => t.types.some((t => t.isSame(new i.EntityType(e.metadata ? .categories, e.contentType ? .getTypeString()))))));
    if (!t) return;
    const n = {

        x: 0,
        y: 0
    },
o = r.HSCore.Util.Math.rotatePointCW(n, {

    x: -e.XSize / 2,
    y: e.YSize / 2
}, e.rotation).add(e),
a = r.HSCore.Util.Math.rotatePointCW(n, {

    x: e.XSize / 2,
    y: e.YSize / 2
}, e.rotation).add(e);
return {

    line: new s.Line2d(new s.Vector2(o), new s.Vector2(a)),
    c: e,
    weight: t.weight
}
})).filter((e => !!e)),
b = [],
v = [];
c.forEach((e => {

    const t = e.edge;
    let n = [];
    if (t.isLine2d()) {

        const o = [];
        m.map((n => {

            if (n.line.getDirection().isSameDirection(t.getDirection())) {

                const r = s.MathAlg.CalculateProject.line1ToLine2(n.line, t),
                i = t.getRange().intersected(r)[0];
                if (i  &&  i.getLength() > a.MIN_INTERSECTED_LENGTH) {

                    s.MathAlg.CalculateDistance.curve2dToCurve2d(n.line, t)  <=  a.MAX_LINE_DISTANCE  &&  (o.push({

                        interLength: i.getLength(),
                        weight: n.weight
                    }), n.face = e.face)
            }
    }
})), o.forEach((e => {

const t = n.find((t => t.weight   == =  e.weight));
t ? t.count  +=  1 : n.push({

    weight: e.weight,
    count: 1
})
})), n.length > 0  &&  (n.sort(((e, t) => t.count - e.count)), n = n.filter((e => e.count   == =  n[0].count)), n.sort(((e, t) => t.weight - e.weight)))
}
n.length > 0 ? b.push({

    face: e.face,
    weight: n[0].weight
}) : v.push(e.face)
}));
const T = new Map,
_ = [];
b.forEach((e => {

    const t = h.get(e.weight);
    if (t) {

        const n = T.get(t);
        n ? n.push(e.face) : T.set(t, [e.face])
    } else {

    const t = T.get(u);
    t ? t.push(e.face) : T.set(u, [e.face]), _.includes(u)  ||  _.push(u)
}
t  &&  !_.includes(t)  &&  _.push(t)
}));
const C = f.filter((e => !_.includes(e))).sort(((e, t) => t.area - e.area));
v.sort(((e, t) => t.getArea() - e.getArea())),
v.forEach(((e, t) => {

    const n = C[t]  ||  u,
    o = T.get(n);
    o ? o.push(e) : T.set(n, [e])
}));
const E = new Map;
T.forEach(((e, t) => {

    e.forEach((e => {

        const n = c.find((t => e   == =  t.face));
        if (!n) throw new Error("长边没有匹配到材质，请检查");
        E.set(n.face, t)
    }))
}));
let x = n.filter((e => e.edge.getLength() < a.MIN_EDGE_LENGTH));
for (; x.length > 0;) {

    const e = x[0],
    t = n.indexOf(e);
    if (-1   == =  t) throw new Error("匹配短边时没有找到对应的边，请检查");
    let o = t;
    do {

        0   == =  o ? o = n.length - 1 : o  -=  1
    } while (o  ! ==   t  &&  !c.includes(n[o]));
if (o   == =  t) {

    g.default.log("短边成环，检查是否是对的");
    const e = T.get(u);
    e ? e.push(...x.map((e => e.face))) : T.set(u, [...x.map((e => e.face))]);
    break
}
const r = E.get(n[o].face);
let a = [];
if (o < t)
for (let e = o + 1; e  <=  t; e++) a.push(e);
else {

    for (let e = 0; e  <=  t; e++) a.push(e);
    for (let e = o + 1; e  <=  n.length - 1; e++) a.push(e)
}
let i = t;
do {

    i   == =  n.length - 1 ? i = 0 : i  +=  1
} while (!c.includes(n[i]));
const s = E.get(n[i].face);
if (i > t)
for (let e = t; e < i; e++) a.push(e);
else {

    for (let e = i; e < x.length; e++) a.push(e);
    for (let e = 0; e < i; e++) a.push(e)
}
a = Array.from(new Set(a));
const l = n.filter(((e, t) => a.includes(t))).map((e => e.face)),
d = r.area > s.area ? r : s,
h = T.get(d);
h ? h.push(...l) : T.set(d, l),
x = x.filter((e => !l.includes(e.face)))
}
const S = [];
T.forEach(((e, t) => {

    S.push({

        faces: e,
        info: t,
        isMain: t   == =  u
    })
}));
const I = m.filter((e => !!e.face));
S.forEach((e => {

    if (!e.isMain  &&  e.faces.length > 1) {

        let t = [],
        n = [];
        const o = d.map((e => e.weight)).sort(((e, t) => t - e));
        for (let r = 0; r < o.length; r++) {

            const a = o[r];
            if (e.faces.forEach((e => {

                I.filter((t => t.face   == =  e)).some((e => e.weight   == =  a)) ? t.push(e) : n.push(e)
            })), t.length > 0) break;
        t = [], n = []
    }
if (t.length > 0) {

    e.faces = t;
    const o = S.find((e => e.isMain));
    o  &&  (o.faces = [...o.faces, ...n])
}
}
})),
S.forEach((e => {

    l.push({

        faces: e.faces,
        material: this._createMaterial(e.info.matJson, o)
    })
}))
}
}
}
const h = l.reduce(((e, t) => e.concat(t.faces)), []);
h.some((e => h.filter((t => e   == =  t)).length > 1))  &&  g.default.log("匹配出现重复，请检查");
const f = d.filter((e => !h.some((t => t   == =  e))));
return f.length > 0  &&  (g.default.log("存在没有匹配到的边，请检查"), u  &&  l.push({

    faces: f,
    material: this._createMaterial(u, o)
})),
l
}
static getMatchedOpening(e, t = []) {

    const n = e instanceof r.HSCore.Model.Hole  ||  e instanceof r.HSCore.Model.Door  ||  ["ordinary window",
        "floor-based window",
        "special-shaped bay window",
        "curved bay window"].some((t => e.contentType.isTypeOf(t)));
    return t.filter((t => {

        const {

            XSize: o,
            YSize: a,
            ZSize: i,
            archHeight: s
        } = t;
    if (!n) {

        const t = e.YSize;
        if (!(a  <=  1.3 * t  &&  a  >=  .7 * t)) return !1
    }
const c = e.XSize;
if (!(o  <=  1.3 * c  &&  o  >=  .7 * c)) return !1;
const l = e.ZSize;
if (!(i  <=  1.3 * l  &&  i  >=  .7 * l)) return !1;
if (e instanceof r.HSCore.Model.Door  ||  e instanceof r.HSCore.Model.Window  ||  e instanceof r.HSCore.Model.Hole) {

    const t = e.archHeight;
    if (void 0  ! ==   t  &&  void 0  ! ==   s  &&  !(s  <=  1.3 * t  &&  s  >=  .7 * t)) return !1
}
return !0
})).map((t => {

let o = 0;
const {

    XSize: r,
    YSize: a,
    ZSize: i,
    archHeight: s
} = t;
return n  ||  (o  +=  Math.abs(e.YSize - a)), o  +=  Math.abs(e.XSize - r) + Math.abs(e.ZSize - i), {

    info: t,
    diff: o
}
})).sort(((e, t) => e.diff - t.diff))[0] ? .info
}
static getMatchedOpenings(e, t) {

    const n = new c.OpeningDumpsExtractor(e).extractEntityInfos("exculdeDoor"),
    o = [];
    return Object.entries(n).forEach((e => {

        const n = e[0],
        r = e[1];
        Object.entries(r).forEach((e => {

            const r = e[0];
            e[1].forEach((e => {

                const a = m.getMatchedOpening(e, t[n] ? .[r]);
                a  &&  o.push({

                    target: e,
                    info: a
                })
        }))
}))
})),
o
}
static getAllOpenings(e) {

    return new c.OpeningDumpsExtractor(e).getAllOpenings()
}
static getMatchFloorData(e, t, n = p.Material, o = !0, r = "") {

    let a;
    const i = f.RoomTypeUtil.bedrooms,
    s = f.RoomTypeUtil.livingrooms,
    c = f.RoomTypeUtil.bathrooms,
    u = [...f.RoomTypeUtil.aisles],
    h = [...f.RoomTypeUtil.cloakrooms,
        ...f.RoomTypeUtil.kidsrooms],
    g = f.RoomTypeUtil.balconies,
    y = f.RoomTypeUtil.kitchens;
    if (n   == =  p.Material  &&  y.includes(e.roomType)) return {

        origin: {

            roomType: e.roomType,
            materials: d.KitchenData.getDefaultMaterials(r)
        },
    useMainMaterial: !1
};
const m = [...i,
    ...s],
b = (e = "", t, n) => {

    if (""   == =  e  ||  t.includes(e)) {

        const e = n.filter((e => t.includes(e.roomType)));
        if (e.length > 0) return e.map((e => ({

            origin: e,
            index: t.indexOf(e.roomType)
        }))).sort(((e, t) => e.index - t.index))[0].origin
}
},
v = t.filter((e => !!e.roomType));
if (e.roomType) {

    if (a = v.find((t => t.roomType   == =  e.roomType)), a) return {

        origin: a,
        useMainMaterial: !1
    };
const t = [i,
    s,
    c];
for (let n = 0; n < t.length; n++) {

    const o = t[n];
    if (a = b(e.roomType, o, v), a) return {

        origin: a,
        useMainMaterial: !1
    }
}
if (n   == =  p.Material) {

    if (u.includes(e.roomType)  &&  (a = b("LivingRoom", s, v), a)) return {

        origin: a,
        useMainMaterial: !0
    };
if (h.includes(e.roomType)  &&  (a = b("MasterBedroom", i, v), a)) return {

    origin: a,
    useMainMaterial: !0
};
if (g.includes(e.roomType)) return o ? {

    origin: {

        roomType: e.roomType,
        materials: l.BalconyData.getDefaultMaterials()
    },
useMainMaterial: !1
} : void 0;
if (y.includes(e.roomType)) return o ? {

    origin: {

        roomType: e.roomType,
        materials: d.KitchenData.getDefaultMaterials()
    },
useMainMaterial: !1
} : void 0
}
}
return a = b("", m, v),
a ? {

    origin: a,
    useMainMaterial: !0
} : void 0
}
static _isEntryDoor(e) {

    return /entry/.test(e)
}
static _isSlidingDoor(e) {

    return /sliding/.test(e)
}
static _isSwingDoor(e) {

    return /swing/.test(e)
}
static getMainDoorDataFromOrigins(e) {

    const t = [],
    n = [],
    o = [],
    r = [];
    e.forEach((e => {

        const a = e.roomType,
        i = f.RoomTypeUtil.bathrooms.includes(a),
        s = !i;
        Object.entries(e.openings.door).forEach((e => {

            const a = e[0],
            c = [];
            e[1] ? .forEach((e => {

                const t = (e => e.dump.map((e => e.seekId  ||  "")).join()  ||  "")(e),
                n = c.find((e => e.name   == =  t));
                n ? (n.count  +=  1, !n.isBathroomDoor  &&  i ? n.isBathroomDoor = i : !n.isNormalDoor  &&  s  &&  (n.isNormalDoor = s)) : c.push({

                    info: e,
                    name: t,
                    count: 1,
                    isBathroomDoor: i,
                    isNormalDoor: s
                })
        }));
    let l = r;
    m._isEntryDoor(a) ? l = t : m._isSlidingDoor(a) ? l = n : m._isSwingDoor(a)  &&  (l = o), c.forEach((e => {

        const t = l.find((t => t.name   == =  e.name));
        t ? (t.count  +=  1, !t.isBathroomDoor  &&  e.isBathroomDoor ? t.isBathroomDoor = e.isBathroomDoor : !t.isNormalDoor  &&  e.isNormalDoor  &&  (t.isNormalDoor = e.isNormalDoor)) : l.push(e)
    }))
}))
}));
const a = t.filter((e => e.isNormalDoor)).sort(((e, t) => t.count - e.count))[0] ? .info,
i = n.filter((e => e.isNormalDoor)).sort(((e, t) => t.count - e.count))[0] ? .info,
s = o.filter((e => e.isNormalDoor)).sort(((e, t) => t.count - e.count))[0] ? .info  ||  r.filter((e => e.isNormalDoor)).sort(((e, t) => t.count - e.count))[0] ? .info,
c = n.filter((e => e.isBathroomDoor)),
l = c[0] ? .info,
d = [...o,
    ...t,
    ...r].filter((e => e.isBathroomDoor)).sort(((e, t) => t.count - e.count)),
u = d[0] ? .info;
return {

    mainEntryDoor: a,
    mainSlidingDoor: i,
    mainSwingDoor: s,
    mainBathroomSlidingDoor: l,
    mainBathroomOtherDoor: u
}
}
static getMatchDoors(e, t) {

    const n = [],
    o = f.RoomTypeUtil.bathrooms.includes(e.roomType);
    return e.structureFaces.forEach((a => {

        a.openings.forEach((a => {

            if (a instanceof r.HSCore.Model.Door  &&  n.every((e => e.target  ! ==   a))  &&  (0, c.isOpeningUniqueFloor)(a, e, (0, c.getStructureFaces)(e))) {

                const e = (e => {

                    const n = e.contentType ? .getTypeString();
                    return o ? m._isSlidingDoor(n) ? t.mainBathroomSlidingDoor  ||  t.mainSlidingDoor : t.mainBathroomOtherDoor  ||  t.mainSwingDoor : m._isEntryDoor(n) ? t.mainEntryDoor : m._isSlidingDoor(n) ? t.mainSlidingDoor : t.mainSwingDoor
                })(a);
            e  &&  n.push({

                target: a,
                info: e
            })
    }
}))
})),
n
}
static async getDefaultCorniceMeta() {

    const e = "c53afd8f-6b30-4d1b-8454-0138ff5d7147",
    t = "744b1e43-bb77-450d-be16-cd9afb5f2206",
    n = await r.HSCatalog.Manager.instance().getProductsBySeekIds([e, t]);
    return {

        material: n[e],
        profile: n[t]
    }
}
static async getDefaultBaseboardMeta() {

    const e = "4aff4479-f62a-4640-99e8-06a5e859a141",
    t = "96956bc6-349e-4524-85da-2004a02a5996",
    n = await r.HSCatalog.Manager.instance().getProductsBySeekIds([e, t]);
    return {

        material: n[e],
        profile: n[t]
    }
}
static isValidReplaceMoldingRoomType(e) {

    const t = f.RoomTypeUtil.balconies,
    n = f.RoomTypeUtil.bathrooms;
    return !f.RoomTypeUtil.kitchens.includes(e)  &&  !n.includes(e)  &&  !t.includes(e)
}
static async getDefaultCurtainFakeContents() {

    const e = [],
    t = u.CurtainData.getDefaultCurtains(),
    n = await r.HSCatalog.Manager.instance().getProductsBySeekIds(t.map((e => e.id)));
    for (let o = 0; o < t.length; o++) {

        const r = n[t[o].id];
        r  &&  e.push(h.FakeContent.fromContentMeta(r))
    }
return e
}
static getOpeningBoundPts(e) {

    return (0, c.getOpeningBoundPts)(e)
}
static getCorniceHeightByTargetFloor(e) {

    const t = m.getCeilingByFloor(e);
    if (t) {

        const e = Object.values(t.contents);
        for (let t = 0; t < e.length; t++) {

            const n = e[t];
            if (n instanceof r.HSCore.Model.NCustomizedCeilingModel) {

                const e = n.getMoldingEntities();
                for (let t = 0; t < e.length; t++) {

                    const n = e[t];
                    if (n.profileHeight > 0) return n.profileHeight
                }
        }
}
}
const n = m.getStructureFaces(e);
for (let e = 0; e < n.length; e++) {

    const t = Object.values(n[e].children);
    for (let e = 0; e < t.length; e++) {

        const n = t[e];
        if (n instanceof r.HSCore.Model.Cornice  &&  n.height > 0) return n.height
    }
}
return 0
}
static getBaseboardHeightByTargetFloor(e) {

    const t = m.getStructureFaces(e);
    for (let e = 0; e < t.length; e++) {

        const n = Object.values(t[e].children);
        for (let e = 0; e < n.length; e++) {

            const t = n[e];
            if (t instanceof r.HSCore.Model.Baseboard  &&  t.height > 0) return t.height
        }
}
return 0
}
}
t.DecorationUtil = m
}
