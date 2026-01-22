/**
 * Module: ParametricCustomizedCeilingLoopBuilder
 * Original ID: 81439
 * Exports: ParametricCustomizedCeilingLoopBuilder
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.isLightSlot = t.syncChildrenByWebCADDocument = t.createNCustomizedModelMolding = t.createCustomizedModelMolding = t.createNCustomizedModelLightSlot = t.createCustomizedModelLightSlot = t.createCustomizedModelLightBand = t.createNCustomizedModelLightBand = t.markParamType = t.findMaxAreaLoop = t.ParametricCustomizedCeilingLoopBuilder = void 0;
const i = o(55098);

function n(e, t) {

    const o = HSCore.Util.Collision.CleanPolygons([e], .01);
    let i = HSCore.Util.Collision.MorphologicalOpeningPolygon(o, t);
    if (i.length > 0) {

        i = HSCore.Util.Collision.CleanPolygons(i, .01);
        const e = i[0];
        let t = HSCore.Util.Math.getDistance(e[0], e[1]);
        const o = .5;
        let n = 0;
        const r = e.length;
        for (; t < o  &&  n++ < r;) {

            const o = e.shift();
            e.push(o),
            t = HSCore.Util.Math.getDistance(e[0], e[1])
        }
    return e
}
return []
}

function r(e) {

    if (!e) return;
    const t = new HSCore.Model.CustomizedModelLightSlot;
    return e = HSCore.Model.CustomizedModelLightSlot.constructMetaData(e.path, e.parameters, e.options),
    t.initByMeta(e),
    t
}

function a(e) {

    if (!e) return;
    const t = new HSCore.Model.CustomizedModelLightBand;
    return t.initByMeta(e),
    t
}

function s(e) {

    if (!e) return;
    const t = HSCore.Util.Molding.createFromType(HSCore.Model.MoldingTypeEnum.CustomizedModelMolding);
    return t.initByMeta(e),
    t
}
t.findMaxAreaLoop = function (e, t, o, i) {

    let r = [];
    if (e.length < 3) return r;
    if (r = HSCore.Util.Collision.OffsetPolygon([e.slice()], -1e-4)[0], t) {

        let e = .4;
        i  &&  (e = i),
        r = n(r, e)
    }
if (o  &&  r.length > 2) {

    const e = HSCore.Util.Math.simplifyPolygon(r).map(HSCore.Util.RoomInfo.extractToEdges),
    t = {

        wallIndex: 0,
        min: 0,
        max: 0,
        value: 0,
        area: 0
    };
e.forEach(((o, i) => {

    const n = HSCore.Util.RoomInfo.calculateEdgeRangeInformation(e, i),
    r = n.length;
    for (let e = 0; e < r; ++e)
    for (let o = e; o < r; ++o) {

        const r = n.slice(e, o + 1);
        let a = r[0].value;
        r.forEach((e => {

            e.value < a  &&  (a = e.value)
        }));
    const s = (n[o].max - n[e].min) * a;
    s > t.area  &&  (t.wallIndex = i, t.min = n[e].min, t.max = n[o].max, t.value = a, t.area = s)
}
})),
r = function (e, t, o) {

    const i = new HSCore.Util.Math.Vec2(e.y0 - e.y1, e.x1 - e.x0).normalize(),
    n = e.getSegmentLength();
    let r = t.min / n,
    a = t.max / n;
    r < 0  &&  (r = 0),
    a > 1  &&  (a = 1);
    const s = e.getInterpolatedPoint(r),
    l = e.getInterpolatedPoint(a);
    return [s,
        l,
        i.clone().scale(o).add(l),
        i.clone().scale(o).add(s)]
}(e[t.wallIndex], t, t.value)
}
return r
},
t.markParamType = function (e) {

    const t = e => {

        switch (!0) {

            case e instanceof THREE.Vector3:
            e.type = "Vector3";
            break;
            case e instanceof THREE.Vector2:
            e.type = "Vector2";
            break;
            case e instanceof THREE.Plane:
            e.type = "Plane"
        }
    for (const o in e) {

        const i = e[o];
        if ("object"  ==  typeof i) switch (!0) {

            case i instanceof THREE.Vector3:
            i.type = "Vector3";
            break;
            case i instanceof THREE.Vector2:
            i.type = "Vector2";
            break;
            case i instanceof THREE.Plane:
            i.type = "Plane",
            t(i);
            break;
            default:
            t(i)
        }
}
};
t(e)
},
t.createCustomizedModelLightSlot = r,
t.createNCustomizedModelLightSlot = function () {

    return new HSCore.Model.NCustomizedModelLightSlot
},
t.createNCustomizedModelLightBand = function () {

    return new HSCore.Model.NCustomizedModelLightBand
},
t.createCustomizedModelLightBand = a,
t.createCustomizedModelMolding = s,
t.createNCustomizedModelMolding = function () {

    return HSCore.Util.Molding.createFromType(HSCore.Model.MoldingTypeEnum.NCustomizedModelMolding)
},
t.syncChildrenByWebCADDocument = function (e) {

    const t = e.getChildrenByClass(HSCore.Model.CustomizedModelMolding),
    o = t.map((e => e.moldingId)),
    i = e.getChildrenByClass(HSCore.Model.CustomizedModelLightSlot),
    n = i.map((e => e.lightSlotId)),
    l = e.getChildrenByClass(HSCore.Model.CustomizedModelLightBand),
    c = l.map((e => e.lightBandId)),
    d = WebCADModelAPI.getAllMoldingsMetaData(e.webCADDocument),
    h = d.map((e => e.options ? e.options.moldingId : "")),
    u = WebCADModelAPI.getAllLightSlotsMetaData(e.webCADDocument),
    g = u.map((e => e.options ? e.options.lightSlotId : "")),
    p = WebCADModelAPI.getAllLightBandsMetaData(e.webCADDocument),
    f = p.map((e => e.options ? e.options.lightBandId : ""));
    t.forEach((t => {

        if (h.includes(t.moldingId)) {

            const e = t.getParameters();
            t.materialData = e.materialData, t.parameters.flip = !!e.flip, t.parameters.flipVertical = !!e.flipNormal, t.parameters.options.relativeIndices = e.relativeIndices
        } else e.removeChild(t)
})),
i.forEach((t => {

    if (g.includes(t.lightSlotId)) {

        const e = t.getParameters();
        Object.assign(t.parameters, e.parameters), t.parameters.path = e.path, Object.assign(t.parameters.options, e.options)
    } else e.removeChild(t)
})),
l.forEach((t => {

    if (f.includes(t.lightBandId)) {

        const e = t.getParameters();
        Object.assign(t.parameters, e.parameters), Object.assign(t.parameters.options, e.options)
    } else e.removeChild(t)
})),
d.forEach((t => {

    const i = t.options ? t.options.moldingId : "";
    if (i  &&  !o.includes(i)  &&  t.profile) {

        const o = s(t);
        e.addChild(o), e instanceof HSCore.Model.Obstacle  &&  o.setFlagOn(HSCore.Model.EntityFlagEnum.unselectable)
    }
})),
u.forEach((t => {

    const o = t.options ? t.options.lightSlotId : "";
    if (o  &&  !n.includes(o)) {

        const o = r(t);
        e.addChild(o)
    }
})),
p.forEach((t => {

    const o = t.options ? t.options.lightBandId : "";
    if (o  &&  !c.includes(o)) {

        const o = a(t);
        e.addChild(o)
    }
}))
},
t.isLightSlot = function (e, t) {

    const o = e.getGraphicsData().faces;
    if (!o) return !1;
    const i = o.get(t);
    return !!i  &&  i.sketchModelData.isLightSlot
},
t.ParametricCustomizedCeilingLoopBuilder = class {

    constructor(e, t, o = !1) {

        this.room = e,
        this.pos = t,
        this.useRoomDefaultPolygon = o
    }
shrinkOutlinePolygon() {

    const e = [HSCatalog.ContentTypeEnum.DoubleSlidingDoor,
        HSCatalog.ContentTypeEnum.FoldingDoor,
        HSCatalog.ContentTypeEnum.FoldingDoor22,
        HSCatalog.ContentTypeEnum.FoldingDoor33,
        HSCatalog.ContentTypeEnum.SlidingDoor,
        "door window"],
    t = [],
    o = HSCore.Doc.getDocManager().geometryManager;
    let i;
    (this.room instanceof HSCore.Model.Floor  ||  this.room instanceof HSCore.Model.Ceiling)  &&  (i = o.getGeometryObject(this.room.id).provider.getFacePath(this.room));
    const n = HSCore.Util.Math.simplifyPolygon(i),
    r = n.map(HSCore.Util.RoomInfo.extractToEdges),
    a = r.length;
    this.room.forEachWall((o => {

        o.openings  &&  Object.keys(o.openings).forEach((i => {

            const n = o.openings[i],
            a = HSCore.Util.RoomInfo.getOpeningHostEdgeInfo(r, n),
            s = a.index,
            l = r[s].getSegmentLength();
            let c = !1;
            const d = {

                edgeIndex: s,
                opening: n,
                type: "unknow",
                range: {

                    min: a.leftSpace,
                    max: l - a.rightSpace
                }
        };
    let h = n instanceof HSCore.Model.Window;
    const u = n.getUniqueParent();
    (u instanceof HSCore.Model.POrdinaryWindow  ||  u instanceof HSCore.Model.BayWindow)  &&  (h = !0), h ? (d.type = "window", t.push(d)) : (n instanceof HSCore.Model.Hole  ||  n instanceof HSCore.Model.Door)  &&  (c = !0, c  &&  n instanceof HSCore.Model.Hole ? (d.type = "hole", t.push(d)) : c  &&  n.contentType.isTypeOf(e)  &&  (d.type = "door", t.push(d)))
}))
}));
const s = function (e, t, o, i) {

    const n = HSCore.Util.RoomInfo.getLineAngle(r[t]);
    if (o) {

        const o = 0   == =  t ? a - 1 : t - 1,
        i = n - HSCore.Util.RoomInfo.getLineAngle(r[o]),
        s = Math.sin(i);
        assert(0  ! ==   s, "shrinkPrevious", "HSCore.Util");
        const l = .3 / s,
        c = o,
        d = t,
        h = new THREE.Vector2(e[c].x - e[d].x, e[c].y - e[d].y),
        u = new THREE.Vector2(e[d].x, e[d].y),
        g = h.clone().normalize().multiplyScalar(l).add(u);
        e[d] = {

            x: g.x,
            y: g.y
        }
}
if (i) {

    const o = t   == =  a - 1 ? 0 : t + 1,
    i = HSCore.Util.RoomInfo.getLineAngle(r[o]) - n,
    s = Math.sin(i);
    assert(0  ! ==   s, "shrinkNext", "HSCore.Util");
    const l = .3 / s,
    c = o,
    d = c   == =  a - 1 ? 0 : c + 1,
    h = new THREE.Vector2(e[d].x - e[c].x, e[d].y - e[c].y),
    u = new THREE.Vector2(e[c].x, e[c].y),
    g = h.clone().normalize().multiplyScalar(l).add(u);
    e[c] = {

        x: g.x,
        y: g.y
    }
}
},
l = [];
! function (e) {

    for (let o = 0; o < t.length; o++) {

        const i = t[o].edgeIndex;
        - 1   == =  e.findIndex((e => e.edgeIndex   == =  i))  &&  t.filter((e => e.edgeIndex   == =  i)).reduce(((e, t) => e + t.range.max - t.range.min), 0) / r[i].getSegmentLength() > .3  &&  e.push(t[o])
    }
}(l);
const c = n.slice(),
d = [];
! function (e, t) {

    for (let o = 0; o < l.length; o++) {

        const i = l[o].edgeIndex;
        if (-1  ! ==   e.findIndex((e => e   == =  i))) continue;
        const n = [];
        n.push(i);
        let c = (o + 1) % l.length,
        d = (i + 1) % a,
        h = l[c].edgeIndex;
        for (; d   == =  h  &&  c  ! ==   o;) n.push(d),
        c = (c + 1) % l.length,
        d = (d + 1) % a,
        h = l[c].edgeIndex;
        h = d,
        c = (o - 1 + l.length) % l.length,
        d = (i - 1 + a) % a;
        let u = l[c].edgeIndex;
        for (; d   == =  u  &&  c  ! ==   o;) n.push(d),
        c = (c - 1 + l.length) % l.length,
        d = (d - 1 + a) % a,
        u = l[c].edgeIndex;
        if (u = d, n.length > 2) {

            const o = r[h],
            i = r[u],
            l = {

                x: i.x0,
                y: i.y0
            },
        c = {

            x: o.x1,
            y: o.y1
        },
    d = new THREE.Vector2(c.x - l.x, c.y - l.y).normalize(),
    g = new THREE.Vector2(i.x1 - i.x0, i.y1 - i.y0).normalize(),
    p = new THREE.Vector2(o.x1 - o.x0, o.y1 - o.y0).normalize(),
    f = .001;
    if (Math.abs(d.x - g.x) < f  &&  Math.abs(d.y - g.y) < f  &&  Math.abs(d.x - p.x) < f  &&  Math.abs(d.y - p.y) < f) {

        s(t, u, !0, !1),
        s(t, h, !1, !0);
        const o = t[u],
        i = t[(h + 1) % a],
        r = new HSCore.Util.Math.Line(o.x, o.y, i.x, i.y),
        l = n.length + 2,
        c = 1 / l;
        for (let e = 1; e < l; ++e) {

            const o = e * c,
            i = r.getInterpolatedPoint(o);
            t[(u + e) % a] = i
        }
    e.xPushCollection(n)
}
}
}
}(d, c);
for (let e = 0; e < l.length; ++e) {

    const t = l[e].edgeIndex;
    - 1   == =  d.findIndex((e => e   == =  t))  &&  s(c, t, !0, !0)
}
return c
}
generateOutlinePolygon() {

    const e = 1.5;
    let t = [{

            x: 0,
            y: 0
        },
    {

        x: e,
        y: 0
    },
{

    x: e,
    y: e
},
{

    x: 0,
    y: e
}];
const o = this.room,
n = this.pos;
if (o  &&  n) {

    let e;
    const r = i.CeilingUtil.getDividedCeilingPath(o);
    if (o instanceof HSCore.Model.Floor  ||  o instanceof HSCore.Model.Ceiling)
    if (r  &&  r.length > 0) e = r.find((e => HSCore.Util.Math.isPointInPolygon(n, e, !0)));
    else {

        const t = HSCore.Doc.getDocManager().geometryManager.getGeometryObject(o.id);
        t  &&  (e = t.provider.getFacePath(this.room))
    }
if (e  &&  e.length > 2) {

    t = HSCore.Util.Geometry.getPoints(e);
    const o = t.slice();
    HSCore.Util.Math.isSamePoint(o[0], o[o.length - 1])  ||  o.push(o[0]),
    HSCore.Util.Math.isClockwise(o)  &&  t.reverse()
} !1   == =  this.useRoomDefaultPolygon  &&  (t = this.shrinkOutlinePolygon())
}
return t
}
generateLoop(e) {

    let t = this.generateOutlinePolygon();
    return t = function (e, t) {

        const o = [3.5,
            3.1,
            2.8];
        return n(e, [.35 * o[0] * .5, .65 * o[1] * .5, 1.05 * o[2] * .5][t - 1])
    }(t, e),
t
}
}
}
