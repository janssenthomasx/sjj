/**
 * Module: RoomUtil
 * Original ID: 92910
 * Exports: RoomUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoomUtil = void 0;
const i = o(47264),
n = o(41464),
r = o(8013),
a = o(55256),
s = o(93611),
l = o(93932),
c = o(42622),
d = o(41861),
h = o(64144),
u = {

    getSpaceLevel(e) {

        const t = new Map,
        o = new Map;
        return e.layerInfo.getSpaceInfos().forEach((e => {

            const t = e.getBelongSlab();
            t  &&  (o.has(t) ? o.get(t).push(e) : o.set(t, [e]))
        })),
    o.forEach(((o, i) => {

        const n = u._getRootSpace(e, i, o);
        let r = -1,
        a = o.slice();
        if (n) {

            let e = [n];
            do {

                r++, a = a.filter((t => !e.includes(t)));
                const o = [];
                e.forEach((e => {

                    t.set(e, r);
                    const i = u.getRelatedSpaces(e, a);
                    i.forEach((e => o.push(e))), a = a.filter((e => !i.includes(e)))
                })), e = o
        } while (e.length)
}
a.length  &&  (r++, a.forEach((e => t.set(e, r))))
})),
t
},
_getRootSpace(e, t, o) {

    var i;
    let r;
    const a = null   == =  (i = t.path)  ||  void 0   == =  i ? void 0 : i.outer;
    if (!a) return r;
    const s = [];
    Object.values(e.openings).forEach((e => {

        HSCore.Util.Content.isDoorOpening(e)  &&  e.host instanceof n.Wall  &&  e.getBottomFaces().some((e => l.TgUtil.isCurvesOverLap(e.worldRawPath2d.outer, a)))  &&  s.push(e)
    })),
Object.values(e.parametricOpenings).forEach((e => {

    HSCore.Util.Content.isParametricDoor(e)  &&  e.relatedWalls.length  &&  e.getBottomFaces().some((e => l.TgUtil.isCurvesOverLap(e.worldRawPath2d.outer, a)))  &&  s.push(e)
}));
const d = u._getBestDoor(s, o);
return d ? r = o.find((e => d.getBottomFaces().some((t => l.TgUtil.isCurvesOverLap(t.worldRawPath2d.outer, e.path.outer))))) : [c.RoomTypeEnum.Hallway,
    c.RoomTypeEnum.LivingDiningRoom,
    c.RoomTypeEnum.LivingRoom,
    c.RoomTypeEnum.DiningRoom,
    c.RoomTypeEnum.Bedroom].find((e => o.some((t => !!t.floors.some((t => t.roomType   == =  e))  &&  (r = t, !0))))),
r
},
_getBestDoor(e, t) {

    if (e.length > 1) {

        const o = t.find((e => e.floors.some((e => e.roomType   == =  c.RoomTypeEnum.LivingDiningRoom))));
        if (o) {

            const t = l.TgUtil.getBBoxCenter(o.path.outer);
            return e.sort(((e, o) => t.distanceTo(e) - t.distanceTo(o)))[0]
        }
}
return e[0]
},
getRelatedSpaces(e, t) {

    const o = [],
    i = e.allFaces[0];
    if (!i) return o;
    const n = i.getUniqueParent();
    if (!(n instanceof s.Layer)) return o;
    const r = [].concat(e.path.outer, ...e.path.holes),
    a = [];
    return Object.values(n.openings).concat(Object.values(n.parametricOpenings)).forEach((e => {

        if (HSCore.Util.Content.isDoorOpening(e)  ||  HSCore.Util.Content.isParametricDoor(e)) {

            const t = e.getBottomFaces().map((e => e.worldRawPath2d.outer));
            t.some((e => l.TgUtil.isCurvesOverLap(e, r)))  &&  a.push(t)
        }
})),
(t  ||  n.layerInfo.getSpaceInfos()).forEach((t => {

    t  ! ==   e  &&  (l.TgUtil.isCurvesOverLap(t.path.outer, r)  ||  a.some((e => e.some((e => l.TgUtil.isCurvesOverLap(e, t.path.outer))))))  &&  o.push(t)
})),
o
},
getRelatedRooms(e) {

    const t = HSCore.Doc.getDocManager().activeDocument.getEntityById(e);
    if (!(t instanceof i.Floor)) return [];
    const o = t.spaceInfos;
    if (1   == =  o.length) {

        const e = u.getRelatedSpaces(o[0]).reduce(((e, t) => (t.floors.forEach((t => e.add(t))), e)), new Set);
        return Array.from(e).map((e => e.id))
    }
return []
},
autoFitCornicesInRoom(e) {

    const t = HSCore.Doc.getDocManager().geometryManager.getFaceRoomInfo(e);
    t  &&  t.wallFaces  &&  t.wallFaces.faces  &&  t.wallFaces.faces.forEach((e => {

        const t = e  &&  e.moldings  &&  e.moldings.cornice;
        t  &&  t.length > 0  &&  t.forEach((e => e.dirtyGeometry()))
    }))
},
getBoundWallsOfRoom(e, t = !1) {

    const o = [];
    e.forEachWall((e => {

        o.push(e)
    }));
let i = [];
if (i.xPushCollection(o), !t) {

    const e = {
    };
i.reduce(((e, t) => (e[t] = t, e)), e),
i = [],
HSCore.Doc.getDocManager().activeDocument.forEachWall((t => {

    e[t.ID]  &&  i.push(t)
}))
}
return i
},
findInteriorWallsInRoom(e, t = !1) {

    const o = HSCore.Util.Floor.findInteriorWallsInFloor(e);
    return t ? o.map((e => e.ID)) : o
},
getArea(e) {

    let t = 0;
    const o = HSCore.Doc.getDocManager().geometryManager.getGeometry(e);
    if (o  &&  o.length > 0) {

        o.push(o[0]);
        const e = r.GeometryUtil.getMassProperties(o);
        t = Math.abs(e[0])
    }
return t
},
getRoomWalls(e) {

    if (!e) return [];
    const t = [];
    return e.roomInfos.forEach((e => {

        e.structures.forEach((e => {

            e instanceof n.Wall  &&  !t.includes(e)  &&  t.push(e)
        }))
})),
t
},
getRoomOpenings(e) {

    const t = [];
    return e.roomInfos.forEach((e => {

        e.faces.forEach((e => {

            e.openings.concat(e.parametricOpenings).forEach((e => {

                t.includes(e)  ||  t.push(e)
            }))
    }))
})),
t
},
getRoomTransparentOpenings(e) {

    const t = [];
    return e.roomInfos.forEach((e => {

        e.faces.forEach((e => {

            e.openings.concat(e.parametricOpenings).forEach((e => {

                e instanceof HSCore.Model.Door ? (e.isOpened  ||  HSCore.Util.Opening.isTransparentDoor(e))  &&  (t.includes(e)  ||  t.push(e)) : t.includes(e)  ||  t.push(e)
            }))
    }))
})),
t
},
getProperCenterPosition(e) {

    if (!e  ||  0   == =  e.length) return d.Logger.console.error("invalid floor geometry"),
    {

        x: 0,
        y: 0
    };
const t = e,
o = t.slice(0);
o.push(t[0]);
const i = HSCore.Util.Geometry.getMassProperties(o),
n = HSCore.Util.Math;
if (!Number.isFinite(i[0])  ||  n.isZero(i[0])) return {

    x: t[0].x,
    y: t[0].y
};
const r = n.isPointInPolygon,
a = n.getCentralLineOfLineSegment,
s = n.isParallel,
l = n.lineLineIntersection;
let c = {

    x: i[1],
    y: i[2]
};
if (!r(c, t))
for (let e = 1, o = t.length - 1; e < o; e++) {

    const o = a(t[e - 1], t[e]),
    i = a(t[e], t[e + 1]);
    if (!s(o.from, o.to, i.from, i.to)) {

        const e = l(o.from, o.to, i.from, i.to);
        if (r(e, t)) {

            c = e;
            break
        }
}
}
return c
},
getProperCenterPositionWithHoles(e) {

    var t;
    const {

        outer: o,
        holes: i
    } = e,
n = new a.Box2(o),
r = n.getSize(),
s = 30,
l = (e, t) => ({

    x: n.min.x + r.x / s * (e + .5),
    y: n.min.y + r.y / s * (t + .5)
}),
c = [...Array(s)].map((e => [...Array(s)])),
d = new Set;
for (let e = 0; e < s; e++)
for (let t = 0; t < s; t++) {

    const n = l(t, e);
    HSCore.Util.Math.isPointInPolygon(n, o)  &&  i.every((e => !HSCore.Util.Math.isPointInPolygon(n, e))) ? c[e][t] = 1 : (c[e][t] = 0, d.add(e * s + t))
}
const h = [
    [0,
        1],
    [0,
        -1],
    [1,
        0],
    [-1,
        0]
].map((e => ({

dx: e[0],
dy: e[1]
})));
let u = [];
for (let e = 0; e < s; e++)
for (let o = 0; o < s; o++)(null   == =  (t = c[e])  ||  void 0   == =  t ? void 0 : t[o])  &&  h.some((t => {

    var i;
    return !(null   == =  (i = c[e + t.dy])  ||  void 0   == =  i ? void 0 : i[o + t.dx])
}))  &&  (u.push({

x: o,
y: e
}), d.add(e * s + o));
let g = 1,
p = [];
for (; u.length;) {

    const e = [];
    g++,
    u.forEach((t => h.forEach((o => {

        var i;
        const [n, r] = [t.x + o.dx, t.y + o.dy];
        void 0   == =  (null   == =  (i = c[r])  ||  void 0   == =  i ? void 0 : i[n])  ||  d.has(r * s + n)  ||  (c[r][n] = g, d.add(r * s + n), e.push({

            x: n,
            y: r
        }))
})))),
p = u.slice(0),
u = e
}
g--;
let f = {

    x: 0,
    y: 0
};
for (; p.length;) f = p[0],
p = p.reduce(((e, t) => ([
    [
        [1, 0],
        [-1, 0]
    ],
[
    [0, 1],
    [0, -1]
]
].some((e => e.every((e => p.some((o => o.x   == =  t.x + e[0]  &&  o.y   == =  t.y + e[1]))))))  &&  e.push(t), e)), []);
return l(f.x, f.y)
},
getRoomAreaIncludeLoopWall(e) {

    let t = 0;
    if (e.length < 3) return t;
    e.push(e[0]);
    const o = r.GeometryUtil.getMassProperties(e);
    return t = Math.abs(o[0]),
    t
},
getRoomLoopWallsPaths(e) {

    const t = this.getRoomWalls(e)  ||  [],
    o = HSCore.Doc.getDocManager().geometryManager,
    i = [];
    return t.forEach((e => {

        const t = o.getWallBorderGeometry(e);
        t  &&  i.push(t)
    })),
i
},
unionWallPaths(e) {

    if (e.length  <=  1) return e;
    const t = {

        operation: HSCore.Util.Collision.ClipType.union
    };
return HSCore.Util.Collision.ClipPolygon([e[0]], e.slice(1), t)[0]  ||  []
},
isRoomPathsInPaths(e, t) {

    if (t.length  <=  0) return !1;
    const o = new a.Loop(e),
    i = new a.Loop(t),
    n = a.MathAlg.PositionJudge.loopToLoop(o, i);
    return n   == =  a.MathAlg.LoopLoopPositonType.IN  ||  n   == =  a.MathAlg.LoopLoopPositonType.CONTAIN
},
getContentRoomType(e) {

    let t,
    o = "none";
    const i = HSCore.Util.Layer.getActiveLayer();
    if (t = e.hasParent(i) ? i : e.getUniqueParent()  ||  e.getFirstParent(), t instanceof HSCore.Model.Layer  &&  e instanceof HSCore.Model.Content) {

        const i = h.ContentUtil.getFloorContentIn(e, t);
        i  &&  (o = i.roomType ? `${
            i.roomType
        }-${
        i.id
    }` : `${
    o
}-${
i.id
}`)
}
if ("none"   == =  o  &&  (e instanceof HSCore.Model.Door  ||  e instanceof HSCore.Model.Window)) {

    const t = e.getHost();
    if (t instanceof HSCore.Model.Wall) {

        const e = HSCore.Doc.getDocManager().geometryManager.getWallRoomsInfo(t)[0];
        e  &&  e.floor  &&  (o = e.floor.roomType ? `${
            e.floor.roomType
        }-${
        e.floor.id
    }` : `${
    o
}-${
e.floor.id
}`)
}
}
return o
}
};
t.RoomUtil = u
}
