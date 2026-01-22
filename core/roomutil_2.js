/**
 * Module: RoomUtil
 * Original ID: 94562
 * Exports: RoomUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoomUtil = void 0;
const i = o(55256),
n = o(41464),
r = o(47264),
a = o(20551),
s = o(93611),
l = o(86866),
c = o(73858),
d = o(80300),
h = o(14502),
u = o(41861),
g = {

    _retrievePointsInLine(e, t, o) {

        let i = [e,
            t];
        const n = 2 * -HSCore.Util.Math.defaultTolerance;
        return i = i.concat(o.filter((o => HSCore.Util.Math.isPointInLineSegment(o, e, t, n)))),
        i.sort(((o, i) => HSCore.Util.Math.getLerpNumber(e, t, o) - HSCore.Util.Math.getLerpNumber(e, t, i))),
        i
    },
tryAssignRoomProperties(e, t, o) {

    t.forEach((t => {

        const i = (t => {

            if (o  &&  e.includes(o)) return o;
            if (!t.toPolygon()) return;
            const i = [],
            n = t.getRoomPoints();
            return e.forEach((e => {

                let t = !0;
                const o = e.toPolygon();
                for (let e = 0; e < n.length; e++) {

                    const i = n[e];
                    if (!HSCore.Util.Math.isPointOnPolygon(i, o)) {

                        t = !1;
                        break
                    }
            }
        t  &&  i.push(e)
    })), i.length > 0 ? i[0] : void 0
})(t);
i  &&  (t.floorMaterial = i.floorMaterial.clone(), t.ceilingMaterial = i.ceilingMaterial.clone(), t.roomType = i.roomType, t.roomTypeDisplayName = i.roomTypeDisplayName)
}));
const i = [],
n = [],
r = [],
a = (e, t) => {

    e.forEach((e => {

        e.forEachWall((e => {

            t.push(e)
        }))
}))
};
a(e, i),
a(t, n),
o  &&  a([o], r),
this.tryAssignRoomContents(e, t),
HSCore.Util.Wall.tryAssignWallContents(i, n),
HSCore.Util.Wall.tryAssignWallProperties(i, n, r)
},
tryAssignRoomContents(e, t) {

    const o = [];
    e.forEach((e => {

        e.forEachContent((e => {

            o.push(e)
        }))
})),
o.forEach((e => {

    for (let o = 0; o < t.length; o++) {

        const i = t[o],
        n = i.toPolygon();
        if (HSCore.Util.Math.isPointInPolygon(e, n)) return void e.assignTo(i)
    }
}))
},
getAllWallFacesInRoom: e => e.structureFaces,
getRoomPoints(e) {

    const t = [];
    return HSCore.Util.Room.getBoundWallsOfRoom(e, !1).forEach((e => {

        t.push(e.from)
    })),
t
},
getAllRoomPoints(e) {

    const t = {
    };
return e ? e.forEach((e => {

    e.forEachWall((e => {

        t[e.from.id] = e.from, t[e.to.id] = e.to
    }))
})) : HSCore.Doc.getDocManager().activeDocument.scene.activeLayer.forEachWall((e => {

t[e.from.id] = e.from, t[e.to.id] = e.to
})),
Object.values(t)
},
findInteriorWallsConnectedToRoom(e, t) {

    const o = e.toDiscretePolygon();
    if (!o) return [];
    const i = [];
    return HSCore.Util.Floor.findInteriorWallsInFloor(e).forEach((e => {

        t  &&  !t(e)  ||  (HSCore.Util.Math.isPointOnPolygonEdge(e.from, o)  ||  HSCore.Util.Math.isPointOnPolygonEdge(e.to, o))  &&  i.push(e)
    })),
i
},
mergeRooms(e, t) {

},
getRoomsContentIn(e, t, o = !1) {

    var n,
    l,
    u;
    if (!e) return [];
    const g = [];
    let p = t;
    !(p instanceof s.Layer)  &&  e.parent instanceof s.Layer  &&  (p = e.parent),
    p instanceof s.Layer  ||  (p = HSCore.Doc.getDocManager().activeDocument.scene.activeLayer),
    p.forEachFloor((e => {

        g.includes(e)  ||  g.push(e)
    }));
const f = g.filter((t => e instanceof h.Molding ? this.isContentInRoomModing(e, t) : e instanceof d.NCustomizedBeam  ||  e instanceof c.NCustomizedStructure ? e.isContentInRoom(t) : e instanceof a.Content  &&  this.isContentInRoom(e, t, o)));
if (f.length > 0) return f;
if (!(e instanceof h.Molding)) {

    const t = null   == =  (n = e.getHost)  ||  void 0   == =  n ? void 0 : n.call(e);
    if (t instanceof r.Floor) return [t];
    if ((null  ==  t ? void 0 : t.roomInfos)  &&  t.roomInfos.forEach((e => {

        (null  ==  e ? void 0 : e.floors)  &&  e.floors.length > 0  &&  e.floors.forEach((e => {

            e instanceof r.Floor  &&  f.push(e)
        }))
})), f.length > 0) return f;
const o = null   == =  (l = HSCore.Doc.getDocManager().activeDocument.getLayerInfo(p))  ||  void 0   == =  l ? void 0 : l.roomInfos;
if (!o  ||  !o.length) return [];
if (o.filter((t => t.structures.includes(e))).forEach((e => {

    var t;
    null   == =  (t = null  ==  e ? void 0 : e.floors)  ||  void 0   == =  t  ||  t.forEach((e => {

        e instanceof r.Floor  &&  !f.includes(e)  &&  f.push(e)
    }))
})), f.length > 0) return f;
if (e instanceof c.NCustomizedStructure  &&  o.forEach((t => {

    var o, n;
    let a = !1;
    if ((null   == =  (o = null  ==  t ? void 0 : t.path)  ||  void 0   == =  o ? void 0 : o.outer)  &&  t.path.outer.length > 2) {

        const o = t.path.outer,
        n = new i.Loop(o);
        if (n.isValid()  &&  e.profile) {

            const t = new i.Loop(e.profile);
            a = i.MathAlg.PositionJudge.loopToLoop(t, n)  ! ==   i.MathAlg.LoopLoopPositonType.OUT  ||  t.getAllCurves().some((e => o.some((t => i.MathAlg.Overlap.curve2ds(e, t).length > 0))))
        }
}
a  &&  (null   == =  (n = null  ==  t ? void 0 : t.floors)  ||  void 0   == =  n  ||  n.forEach((e => {

    e instanceof r.Floor  &&  !f.includes(e)  &&  f.push(e)
})))
})), f.length > 0) return f;
const a = new i.Vector2(e.x, e.y);
for (let e = 0; e < o.length; e++) {

    const t = o[e];
    if ((null   == =  (u = null  ==  t ? void 0 : t.path)  ||  void 0   == =  u ? void 0 : u.outer)  &&  t.path.outer.length > 2) {

        const e = new i.Loop(t.path.outer);
        if (e.isValid()  &&  0  ! ==   i.MathAlg.PositionJudge.ptToLoop(a, e).type) return t.floors  ||  []
    }
}
}
return f
},
getRoomContentIn(e, t, o = !1) {

    return this.getRoomsContentIn(e, t, o)[0]
},
getRoomsStructureIn(e) {

    return this.getRoomsContentIn(e)
},
getRoomOpeningIn(e, t) {

    return this.getRoomsContentIn(e, t)[0]
},
isContentInRoomWainscot(e, t) {

    if (!e.contentType  ||  !e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)) return !1;
    const o = e.getHost();
    if (!(o  &&  o instanceof HSCore.Model.Wall)) return !1;
    const i = HSCore.Doc.getDocManager().geometryManager.getFaceRoomInfo(t);
    if (!i  ||  !i.wallFaces) return !1;
    const n = i.wallFaces.walls;
    if (!n  ||  !n.includes(o)) return !1;
    const r = i.wallFaces.faces,
    a = HSCore.Util.Face.getHostFaceFromWall(o, e);
    return !!(a  &&  a instanceof HSCore.Model.Face  &&  r.includes(a))
},
isContentInRoomModing(e, t) {

    if (!(t instanceof r.Floor)) return !1;
    if (!(e  &&  e instanceof HSCore.Model.Molding)) return !1;
    const o = e.host;
    if (!(o  &&  o instanceof HSCore.Model.Face)) return !1;
    const i = [];
    return t.roomInfos.forEach((e => {

        i.push(...e.faces)
    })),
!!i.includes(o)
},
isContentInRoom(e, t, o = !1) {

    if (!e  ||  !t) return u.Logger.console.error("Room.isContentInRoom: invalid input content."),
    !1;
    if (e.isContentInRoom) {

        if (e instanceof a.Content  &&  t instanceof r.Floor) {

            const i = HSCore.Doc.getDocManager().activeDocument.relationshipManager.getContentInRoomRelation();
            let n = i.getData(e, t, o);
            return void 0  ! ==   n  ||  (n = !!e.isContentInRoom(t, o), i.setData(n, e, t, o)),
            n
        }
    return e.isContentInRoom(t, o)
}
const i = t.getOuterLoopPolygon();
return HSCore.Util.Math.isPointInPolygon(e, i)
},
isEntityInRoom(e, t) {

    if (!e  ||  !t) return !1;
    if (e instanceof l.Opening) return e.isContentInRoom(t);
    const o = t.roomInfos[0];
    if (!o) return !1;
    const {

        geometry: i
    } = o;
if (e instanceof HSCore.Model.CustomizedModel) {

    const t = e.getParentRoom(),
    o = t  &&  t.roomInfos[0];
    return !!o  &&  o.geometry   == =  i
}
if (e instanceof HSCore.Model.CustomizedPMInstanceModel  ||  e instanceof HSCore.Model.NCustomizedFeatureModel) return this.isContentInRoom(e, t);
const r = HSCore.Util.Entity.getRootEntity(e),
a = r.getHost(),
s = o.structures.filter((e => e instanceof n.Wall));
return !!(a instanceof HSCore.Model.Wall  &&  (r instanceof HSCore.Model.Opening  ||  (e => e instanceof HSCore.Model.DAssembly  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedProducts)  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedProductsRoomDoor))(r)  ||  r instanceof HSCore.Model.POrdinaryWindow)  &&  s.includes(a))  ||  !(!r.isContentInLoop(t)  &&  !this.isContentInRoomCornerWindow(r, t))
},
isContentInRoomCornerWindow(e, t) {

    let o = !1;
    const i = HSCore.Doc.getDocManager().geometryManager.getFaceRoomInfo(t),
    n = i ? i.wallFaces.walls : void 0;
    return n  &&  n.length ? (n.forEach((t => {

        HSCore.Util.Wall.isArcWall(t)  ||  t.forEachContent((t => {

            t  &&  t.instanceOf(HSConstants.ModelClass.NgCornerWindow)  &&  HSCore.Util.Math.isPointInPolygon(e, t.outline)  &&  (o = !0)
        }))
})), o) : o
},
computeCeilingHeight: () => HSCore.Doc.getDocManager().activeDocument.global_wall_height3d,
isSmallRoom(e) {

    if (e.roomType) return !1;
    if (HSCore.Util.Room.getArea(e)  >=  1) return !1;
    let t = !1;
    return HSCore.Doc.getDocManager().activeDocument.forEachContent((o => {

        o.isFlagOn(HSCore.Model.EntityFlagEnum.removed)  ||  (t = t  ||  o.instanceOf(HSConstants.ModelClass.NgOpening)  &&  o.isContentInRoom(e, !0))
    })),
!t
}
};
t.RoomUtil = g
}
