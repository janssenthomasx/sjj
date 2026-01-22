/**
 * Module: module_425206
 * Original ID: 425206
 */

(A, g, I) => {

    ! function(A, g) {

        for (var I in g) A[I] = g[I]
    }(g, function(A) {

    var g = {
    };

function I(C) {

    if (g[C]) return g[C].exports;
    var e = g[C] = {

        i: C,
        l: !1,
        exports: {
        }
};
return A[C].call(e.exports, e, e.exports, I), e.l = !0, e.exports
}
return I.m = A, I.c = g, I.d = function(A, g, C) {

    I.o(A, g)  ||  Object.defineProperty(A, g, {

        enumerable: !0,
        get: C
    })
}, I.r = function(A) {

"undefined"  !=  typeof Symbol  &&  Symbol.toStringTag  &&  Object.defineProperty(A, Symbol.toStringTag, {

    value: "Module"
}), Object.defineProperty(A, "__esModule", {

value: !0
})
}, I.t = function(A, g) {

if (1 & g  &&  (A = I(A)), 8 & g) return A;
if (4 & g  &&  "object"  ==  typeof A  &&  A  &&  A.__esModule) return A;
var C = Object.create(null);
if (I.r(C), Object.defineProperty(C, "default", {

    enumerable: !0,
    value: A
}), 2 & g  &&  "string"  !=  typeof A)
for (var e in A) I.d(C, e, function(g) {

    return A[g]
}.bind(null, e));
return C
}, I.n = function(A) {

var g = A  &&  A.__esModule ? function() {

    return A.default
} : function() {

return A
};
return I.d(g, "a", g), g
}, I.o = function(A, g) {

return Object.prototype.hasOwnProperty.call(A, g)
}, I.p = "", I(I.s = 55)
}([function(A, g) {

    A.exports = I(815362)
}, function(A, g, I) {

"use strict";
var C = this  &&  this.__createBinding  ||  (Object.create ? function(A, g, I, C) {

    void 0   == =  C  &&  (C = I);
    var e = Object.getOwnPropertyDescriptor(g, I);
    e  &&  !("get" in e ? !g.__esModule : e.writable  ||  e.configurable)  ||  (e = {

        enumerable: !0,
        get: function() {

            return g[I]
        }
}), Object.defineProperty(A, C, e)
} : function(A, g, I, C) {

void 0   == =  C  &&  (C = I), A[C] = g[I]
}),
e = this  &&  this.__exportStar  ||  function(A, g) {

    for (var I in A) "default"   == =  I  ||  Object.prototype.hasOwnProperty.call(g, I)  ||  C(g, A, I)
};
Object.defineProperty(g, "__esModule", {

    value: !0
}), e(I(59), g), e(I(61), g), e(I(70), g), e(I(88), g), e(I(89), g), e(I(90), g), e(I(91), g), e(I(92), g), e(I(93), g), e(I(94), g), e(I(95), g), e(I(96), g), e(I(97), g), e(I(98), g), e(I(99), g)
}, function(A, g, I) {

"use strict";
var C = this  &&  this.__createBinding  ||  (Object.create ? function(A, g, I, C) {

    void 0   == =  C  &&  (C = I);
    var e = Object.getOwnPropertyDescriptor(g, I);
    e  &&  !("get" in e ? !g.__esModule : e.writable  ||  e.configurable)  ||  (e = {

        enumerable: !0,
        get: function() {

            return g[I]
        }
}), Object.defineProperty(A, C, e)
} : function(A, g, I, C) {

void 0   == =  C  &&  (C = I), A[C] = g[I]
}),
e = this  &&  this.__exportStar  ||  function(A, g) {

    for (var I in A) "default"   == =  I  ||  Object.prototype.hasOwnProperty.call(g, I)  ||  C(g, A, I)
};
Object.defineProperty(g, "__esModule", {

    value: !0
}), e(I(58), g), e(I(8), g), e(I(111), g), e(I(47), g), e(I(112), g), e(I(113), g), e(I(27), g), e(I(7), g), e(I(114), g), e(I(115), g), e(I(26), g), e(I(116), g), e(I(117), g), e(I(119), g), e(I(48), g), e(I(49), g), e(I(121), g)
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.RouteModelEnum = g.CrossRoomTypeEnum = g.AutoForwardEnum = g.WeakElecRegExpEnum = g.BranchTypeEnum = g.TubeLinkMaxDistance = g.waterTubeDiameter = g.StrongElecTubeDiameter = g.valveJointFactor = g.TubeParallelTolerance = g.userInputTolerance = g.infiniteRange = g.routeValidMinimumArea = void 0;
const C = I(1);
g.routeValidMinimumArea = .01, g.infiniteRange = [-1e6, 1e6], g.userInputTolerance = .001, g.TubeParallelTolerance = .001, g.valveJointFactor = 1.5, g.StrongElecTubeDiameter = C.TubeDiameterEnum.D20, g.waterTubeDiameter = C.TubeDiameterEnum.D25, g.TubeLinkMaxDistance = 2,
function(A) {

    A.BaseStrongElec = "BaseStrongElec", A.StrongSocket = "StrongSocket", A.LightToLight = "LightToLight", A.StrongSocketAC = "StrongSocketAC", A.StrongSocketWP = "StrongSocketWP", A.WeakSocket = "WeakSocket", A.Water = "Water", A.ColdWater = "ColdWater", A.HotWater = "HotWater", A.Default = "Default"
}(g.BranchTypeEnum  ||  (g.BranchTypeEnum = {
})),
function(A) {

    A.Telephone = "telephone", A.TVCable = "tv cable", A.Network = "network", A.Audio = "audio"
}(g.WeakElecRegExpEnum  ||  (g.WeakElecRegExpEnum = {
})),
function(A) {

    A.Ceiling = "Ceiling", A.Floor = "Floor"
}(g.AutoForwardEnum  ||  (g.AutoForwardEnum = {
})),
function(A) {

    A.Door = "Door", A.Wall = "Wall"
}(g.CrossRoomTypeEnum  ||  (g.CrossRoomTypeEnum = {
})),
function(A) {

    A.AloneWall = "AloneWall", A.Orth = "Orth", A.PtToPt = "PtToPt"
}(g.RouteModelEnum  ||  (g.RouteModelEnum = {
}))
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.MapManager = void 0;
const C = I(0),
e = I(5),
B = I(34),
t = I(35),
i = I(1),
Q = I(100),
E = I(3),
o = I(36),
s = I(101),
r = I(102);
class n {

    constructor() {

        this.particularRoutSetting = new Map, this._floors = new Map, this._layerInfo = new Map, this._slabPath = new Map, this._floorPaths = new Map, this._roomPaths = new Map, this._roomNeighbor = new Map, this._floorCeilingRelation = new Map, this._influenceCollector = new o.InfluenceCollector, this._isInitialized = !1, this._combinationMapInfo = new s.CombinationMap(this)
    }
get floors() {

    return this._floors
}
get floorPaths() {

    return this._floorPaths
}
get roomPaths() {

    return this._roomPaths
}
get roomNeighbor() {

    return this._roomNeighbor
}
get layerInfo() {

    return this._layerInfo
}
get ceilingRouteInfo() {

    return this._ceilingRouteInfo
}
get floorRouteInfo() {

    return this._floorRouteInfo
}
get floorCeilingRelation() {

    return this._floorCeilingRelation
}
get influenceCollector() {

    return this._influenceCollector
}
get isInitialized() {

    return this._isInitialized
}
static instance() {

    return n._instance  ||  (n._instance = new n), n._instance
}
init(A) {

    this._ceilingRouteInfo = new B.BaseRouteMap(this, A), this._floorRouteInfo = new Q.FloorRouteMap(this, A), this._isInitialized = !0
}
initMapInventory(A) {

    this.inventoryData = new r.MapInventory(A)
}
static destroy() {

    n._instance  &&  (n._instance.clear(), n._instance = void 0)
}
clear() {

    var A, g;
    this._floors.clear(), this._floorPaths.clear(), this._roomNeighbor.clear(), this.layerInfo.clear(), null   == =  (A = this._floorRouteInfo)  ||  void 0   == =  A  ||  A.clear(), null   == =  (g = this._ceilingRouteInfo)  ||  void 0   == =  g  ||  g.clear(), this.influenceCollector.clear(), this._isInitialized = !1
}
setSlabPath(A, g) {

    this._slabPath.set(A.id, g)
}
getSlabPath(A) {

    return this._slabPath.get(A.id)
}
setFloorCeilingRelation(A, g) {

    this._floorCeilingRelation.set(A, g)
}
createRouteMaps() {

    this._floorRouteInfo.init(), this._ceilingRouteInfo.init()
}
addPointToPath(A, g, I, C = e.NeighborTypeEnum.normal) {

    const B = g;
    let t = B.get(e.WiringNode.key(A.position));
    if (t) !t.content  &&  A.content  &&  (t.content = A.content, t.type = A.type);
    else {

        t = new e.WiringNode(A);
        const g = A.position;
        for (const [, A] of B) {

            const I = A.getNeighborContainsPoint(g);
            if (!I  ||  !I.canSplit()) continue;
            const C = B.get(I.id);
            if (I  &&  C) {

                let B, i;
                if (A.neighbors.delete(C.id), C.neighbors.delete(A.id), I.edge.isArc()) {

                    const C = I.edge.getParamAt(g),
                    e = I.edge.split([C]);
                    if (e.length) {

                        const g = e[0].containsPoint(A.position);
                        B = g ? e[0] : e[1], i = g ? e[1] : e[0]
                    }
            }
        t.neighbors.set(A.id, new e.WiringNodeNeighbor(t, A.position, I.flag, B)), A.neighbors.set(t.id, new e.WiringNodeNeighbor(A, t.position, I.flag, B)), t.neighbors.set(C.id, new e.WiringNodeNeighbor(t, C.position, I.flag, i)), C.neighbors.set(t.id, new e.WiringNodeNeighbor(C, t.position, I.flag, i));
        break
    }
}
B.set(t.id, t)
}
const i = I  &&  I  ! ==   t.id  &&  B.get(I);
return i  &&  this.addNeighbor(t, i, B, C), t
}
addNodeIsolated(A, g) {

    let I = g.get(e.WiringNode.key(A.position));
    return I  ||  (I = new e.WiringNode(A)), g.set(I.id, I), I
}
addNeighbor(A, g, I, C, B) {

    if (A   == =  g) return;
    const t = g.neighbors.get(A.id);
    if (t) {

        if (C) {

            t.flag = C;
            const I = A.neighbors.get(g.id);
            I  &&  (I.flag = C)
        }
    return
}
const i = g.getNeighborContainsPoint(A.position),
Q = C  &&  C & (e.NeighborTypeEnum.avoidOpening | e.NeighborTypeEnum.avoidOpeningEx);
if (!i  ||  !i.canSplit()  ||  Q  ||  A.isAvoidPoint()) return A.neighbors.set(g.id, new e.WiringNodeNeighbor(A, g.position, C, B)), void g.neighbors.set(A.id, new e.WiringNodeNeighbor(g, A.position, C, B));
const E = I.get(i.id);
E  &&  (g.neighbors.delete(E.id), E.neighbors.delete(g.id), A.neighbors.set(g.id, new e.WiringNodeNeighbor(A, g.position, C, B)), g.neighbors.set(A.id, new e.WiringNodeNeighbor(g, A.position, C, B)), A.neighbors.set(E.id, new e.WiringNodeNeighbor(A, E.position, C, B)), E.neighbors.set(A.id, new e.WiringNodeNeighbor(E, A.position, C, B)))
}
addRoomNeighborInfo(A) {

    const g = new t.RouteMath,
    I = (A, I, C = !0) => {

        const e = [];
        if (C) e.push(A.id, I.id);
        else {

            const g = this._floorCeilingRelation.get(A.id),
            C = this._floorCeilingRelation.get(I.id);
            if (!g  ||  !C  ||  g   == =  C) return;
            e.push(g, C)
        }
    const B = this.getRoomInnerPaths(A.id, C),
    t = this.getRoomInnerPaths(I.id, C);
    return {

        ids: e,
        dividingLine: B  &&  t ? g.getColinearEdge(B, t) : [],
        crossWallNodes: [],
        crossOpeningNodes: []
    }
};
for (const [g, C] of A)
for (const [e, B] of A) {

    if (g   == =  e) continue;
    const A = this.roomNeighbor.get(e.id);
    if (A  &&  A.some((A => A.ids.includes(g.id)))) continue;
    const t = B.filter((A => C.includes(A))),
    i = this.roomNeighbor.get(g.id),
    Q = this.roomNeighbor.get(e.id);
    if (i  &&  i.find((A => A.ids.includes(e.id)))) continue;
    const E = I(g, e, !0);
    if (0   == =  t.length  &&  0   == =  E.dividingLine.length) continue;
    const o = I(g, e, !1),
    s = {

        ids: [g.id, e.id],
        walls: t,
        openingLoop: [],
        floorNeighbor: E,
        ceilingNeighbor: o
    };
i ? i.push(s) : this.roomNeighbor.set(g.id, [s]), Q ? Q.push(s) : this.roomNeighbor.set(e.id, [s])
}
}
addNeighborByPos(A, g, I, C = e.NeighborTypeEnum.normal) {

    const B = I.get(e.WiringNode.key(A)),
    t = I.get(e.WiringNode.key(g));
    B  &&  t  &&  this.addNeighbor(B, t, I, C)
}
getLayerInfoByContent(A) {

    const g = A.parent;
    return g  &&  this._layerInfo.get(g.id)
}
getLayerHByNode(A) {

    var g;
    const I = null   == =  (g = A.room)  ||  void 0   == =  g ? void 0 : g.parent;
    return I  &&  this._layerInfo.get(I.id)
}
getLayerHByRoom(A) {

    for (let g of this._layerInfo)
    if (g[1].rooms.includes(A)) return g[1].layerH
}
getPtNormal(A, g, I) {

    const e = g  &&  this._floorPaths.get(g);
    return e  &&  (new t.RouteMath).getPolygonNormalAtPt(e, A, I)  ||  C.Vector3.Z(1)
}
getLoopNormal(A, g, I) {

    return g  &&  (new t.RouteMath).getLoopNormalAtPt(g, A, I)  ||  C.Vector3.Z(1)
}
getRoomByPt(A, g, I) {

    for (const g of this.floorPaths)
    if (g[1].find((g => C.MathAlg.PositionJudge.ptToPolygon(A, g, I)  ! ==   C.MathAlg.PtLoopPositonType.OUT))) return this._floors.get(g[0]);
    if (g)
    for (const g of this.floors) {

        const e = this.ceilingRouteInfo.getFacePath(g[0]);
        if (e  &&  e.find((g => C.MathAlg.PositionJudge.ptToPolygon(A, g, I)  ! ==   C.MathAlg.PtLoopPositonType.OUT))) return g[1]
    }
}
isPtInRoom(A, g, I) {

    const e = this.getRoomInnerPaths(g.id);
    return !!(null  ==  e ? void 0 : e.find((g => C.MathAlg.PositionJudge.ptToPolygon(A, g, I)  ! ==   C.MathAlg.PtLoopPositonType.OUT)))
}
getNodesMap(A, g) {

    return this._combinationMapInfo.generateMap(A, g.forward, g.roomForward)
}
getRoomNeighborInfo(A, g) {

    const I = this._roomNeighbor.get(A);
    if (I) return I.find((A => A.ids.includes(g)))
}
getRoomInnerPaths(A, g = !0) {

    let I;
    return I = g ? this._floorRouteInfo.getFacePath(A) : this._ceilingRouteInfo.getFacePath(A), I  ||  (I = this._floorPaths.get(A)), I
}
getRoomInnerLoops(A, g = !0) {

    const I = this.getRoomInnerPaths(A, g);
    if (I) {

        if (1   == =  I.length) return I[0].getLoops();
        {

            const A = [];
            return I.forEach((g => A.push(...g.getLoops()))), A
        }
}
}
getRoomInnerCurves(A, g = !0) {

    const I = this.getRoomInnerPaths(A, g);
    if (I) {

        if (1   == =  I.length) return I[0].getAllCurves();
        {

            const A = [];
            return I.forEach((g => A.push(...g.getAllCurves()))), A
        }
}
}
getRoomPathWithOpening(A, g = !0) {

    return g ? this._floorRouteInfo.getRoomPathWithOpening(A) : this._ceilingRouteInfo.getDividingUnionRoomPath(A)
}
getRoomPath(A, g = !0) {

    return g ? this._floorRouteInfo.getDividingUnionRoomPath(A) : this._ceilingRouteInfo.getDividingUnionRoomPath(A)
}
getParticularRouteSetting(A) {

    return this.particularRoutSetting.get(A)  ||  this.particularRoutSetting.get(E.BranchTypeEnum.Default)
}
getNodeForward(A, g) {

    return A.room  &&  A.room.roomType  &&  g.roomForward.get(A.room.roomType)  ||  g.forward
}
getRoomForward(A, g) {

    return A  &&  A.roomType  &&  g.roomForward.get(A.roomType)  ||  g.forward
}
ignoreToleranceToRoom(A, g, I = .001) {

    const e = this.getRoomInnerLoops(g);
    if (!e) return A;
    const B = A.isVector2() ? A : new C.Vector2(A);
    for (let g = 0; g < e.length; g++) {

        const t = C.MathAlg.PositionJudge.ptToLoop(B, e[g], I);
        if (t.curve  &&  (t.type   == =  C.MathAlg.PtLoopPositonType.ONEDGE  ||  t.type   == =  C.MathAlg.PtLoopPositonType.ONVERTEX)) {

            const g = t.curve.getProjectedPtBy(A);
            if (t.curve.containsPoint(g)) return A.x = g.x, A.y = g.y, A
        }
}
return A
}
isNodeChangeForward(A, g, I) {

    return !(!A.room  ||  !g.room  ||  A.room   == =  g.room)  &&  (A.room.roomType  &&  I.roomForward.get(A.room.roomType)  ||  I.forward)  ! ==   (g.room.roomType  &&  I.roomForward.get(g.room.roomType)  ||  I.forward)
}
isRoomChangeForward(A, g, I) {

    const C = this.floors.get(A),
    e = this.floors.get(g);
    return !(!C  ||  !e)  &&  (C.roomType  &&  I.roomForward.get(C.roomType)  ||  I.forward)  ! ==   (e.roomType  &&  I.roomForward.get(e.roomType)  ||  I.forward)
}
getCompType(A) {

    switch (A) {

        case E.BranchTypeEnum.BaseStrongElec:
        case E.BranchTypeEnum.StrongSocket:
        case E.BranchTypeEnum.LightToLight:
        case E.BranchTypeEnum.StrongSocketAC:
        case E.BranchTypeEnum.StrongSocketWP:
        return i.StrongElecComp.Type;
        case E.BranchTypeEnum.WeakSocket:
        return i.WeakElecComp.Type;
        case E.BranchTypeEnum.Water:
        case E.BranchTypeEnum.ColdWater:
        return i.ColdWaterComp.Type;
        case E.BranchTypeEnum.HotWater:
        return i.HotWaterComp.Type;
        default:
        return i.StrongElecComp.Type
    }
}
addNeighborRoomCrossNode(A, g, I, C = !0) {

    C ? this.floorRouteInfo.addRoomNeighborsCrossNode(A, g, I) : this.ceilingRouteInfo.addRoomNeighborsCrossNode(A, g, I)
}
}
g.MapManager = n
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.WiringNode = g.WiringNodeNeighbor = g.NeighborWeightEnum = g.NeighborTypeEnum = g.WiringGroupEnum = g.WiringGroupLinkEnum = g.NodeTypeEnum = void 0;
const C = I(0),
e = I(4),
B = I(3),
t = I(6);
var i, Q, E;
! function(A) {

    A.DevicePoint = "device point", A.AvoidDevicePoint = "avoid device point", A.AvoidDeviceTurningPoint = "avoid device turning point", A.WallPoint = "turning point", A.WallTurningPoint = "wall turning point", A.OpeningCheckPoint = "opening check point", A.VerticalProjection = "vertical projection", A.VerticalProjectionOffset = "vertical projection offset", A.TurningPoint = "turning point", A.InventoryPoint = "inventory point", A.Default = "default"
}(i = g.NodeTypeEnum  ||  (g.NodeTypeEnum = {
})),
function(A) {

    A[A.eMulti = 0] = "eMulti", A[A.eSingleAssigned = 1] = "eSingleAssigned", A[A.eSingleCloseToStart = 2] = "eSingleCloseToStart"
}(g.WiringGroupLinkEnum  ||  (g.WiringGroupLinkEnum = {
})),
function(A) {

    A[A.eMulti = 0] = "eMulti", A[A.eSingleAssigned = 1] = "eSingleAssigned", A[A.eSingleCloseToStart = 2] = "eSingleCloseToStart"
}(g.WiringGroupEnum  ||  (g.WiringGroupEnum = {
})),
function(A) {

    A[A.normal = 0] = "normal", A[A.WallPipe = 1] = "WallPipe", A[A.alongPreforms = 2] = "alongPreforms", A[A.avoidOpening = 4] = "avoidOpening", A[A.avoidOpeningEx = 8] = "avoidOpeningEx", A[A.horizontalAndVertical = 16] = "horizontalAndVertical", A[A.invalid = 32] = "invalid"
}(Q = g.NeighborTypeEnum  ||  (g.NeighborTypeEnum = {
})),
function(A) {

    A[A.normal = 1] = "normal", A[A.WallPipe = 10] = "WallPipe", A[A.alongPreforms = .8] = "alongPreforms", A[A.avoidOpening = 4] = "avoidOpening", A[A.avoidOpeningEx = 8] = "avoidOpeningEx", A[A.horizontalAndVertical = .95] = "horizontalAndVertical", A[A.invalid = 1e6] = "invalid"
}(E = g.NeighborWeightEnum  ||  (g.NeighborWeightEnum = {
}));
class o {

    constructor(A, g, I = Q.normal, e) {

        this.id = s.key(g), this.flag = I, this._owner = A, this._edge = e ? e.getStartPt().equals(A.position) ? e : e.reversed() : new C.Line2d(A.position, g), this._distance = this._edge.getLength()
    }
get edge() {

    return this._edge
}
set edge(A) {

    this._edge = A, this._distance = A.getLength()
}
clone() {

    const A = new o(this._owner, C.Vector3.O(), this.flag, this.edge.clone());
    return A.id = this.id, A
}
hasFlag(A) {

    return !!(this.flag & A)
}
setFlag(A) {

    this.flag = A
}
addFlag(A) {

    this.flag |= A
}
removeFlag(A) {

    this.flag &= ~A
}
hasAvoidFlag() {

    return !!(this.flag & (Q.avoidOpening | Q.avoidOpeningEx))
}
canSplit() {

    return !(this.flag & (Q.WallPipe | Q.avoidOpening | Q.avoidOpeningEx))
}
get distance() {

    return this._distance
}
get weight() {

    let A = this._distance;
    return this.flag & Q.WallPipe  &&  (A  *=  E.WallPipe), this.flag & Q.alongPreforms  &&  (A  *=  E.alongPreforms), this.flag & Q.avoidOpening  &&  (A  *=  E.avoidOpening), this.flag & Q.avoidOpeningEx  &&  (A  *=  E.avoidOpeningEx), this.flag & Q.horizontalAndVertical  &&  (A  *=  E.horizontalAndVertical), this.flag & Q.invalid  &&  (A  *=  E.invalid), A
}
}
g.WiringNodeNeighbor = o;
class s {

    constructor(A) {

        this.normal = new C.Vector3(A.normal), this.id = s.key(A.position), this.type = A.type, this.neighbors = new Map, this.content = A.content, this.room = A.room  ||  e.MapManager.instance().getRoomByPt(new C.Vector2(A.position), !0);
        const g = A.position;
        this._position = new C.Vector3(g)
    }
static adoptPrecision(A) {

    return {

        x: Math.round(A.x / t.DefaultTolerance) * t.DefaultTolerance,
        y: Math.round(A.y / t.DefaultTolerance) * t.DefaultTolerance,
        z: Math.round(A.z / B.userInputTolerance) * B.userInputTolerance
    }
}
static key(A) {

    const g = s.adoptPrecision({

        x: A.x,
        y: A.y,
        z: A.z  ||  0
    }),
I = C.MathUtil.isNearlyEqual(g.x, 0, t.DefaultTolerance) ? 0 : g.x,
e = C.MathUtil.isNearlyEqual(g.y, 0, t.DefaultTolerance) ? 0 : g.y;
let B = g.z  ||  0;
return B = C.MathUtil.isNearlyEqual(B, 0, t.DefaultTolerance) ? 0 : B, `(${
    I.toFixed(6)
}, ${
e.toFixed(6)
}, ${
B.toFixed(6)
})`
}
get position() {

    return this._position
}
genArgs() {

    return {

        position: this.position.clone(),
        type: this.type,
        normal: this.normal.clone(),
        room: this.room,
        content: this.content
    }
}
clone() {

    const A = new s({

        position: this.position,
        type: this.type,
        normal: this.normal,
        room: this.room
    });
return A.copyFrom(this), A
}
copyFrom(A) {

    this.id = A.id, this.type = A.type, this.normal = A.normal, this._position = A.position, A.neighbors.forEach((A => {

        this.neighbors.set(A.id, A.clone())
    })), this.content = A.content, this.room = A.room
}
isDevicePoint() {

    return this.type   == =  i.DevicePoint  ||  this.type   == =  i.AvoidDevicePoint
}
isAvoidPoint() {

    return this.type   == =  i.AvoidDevicePoint  ||  this.type   == =  i.AvoidDeviceTurningPoint
}
isCrossWallToNeighbor(A) {

    const g = this.neighbors.get(A.id);
    return (null  ==  g ? void 0 : g.flag)   == =  Q.WallPipe
}
getNeighborContainsPoint(A) {

    for (const [, g] of this.neighbors)
    if (g.edge.containsPoint(A, t.BuildingTolerance)) return g
}
getNeighbor(A) {

    const g = s.key(A);
    for (const [, A] of this.neighbors)
    if (A.id   == =  g) return A
}
getDistanceWithNode(A, g, I) {

    var C;
    let B;
    const t = this.neighbors.get(A);
    if (!t) return B;
    if (B = t.weight, g  &&  (null   == =  (C = this.room)  ||  void 0   == =  C ? void 0 : C.roomType)) {

        const A = e.MapManager.instance().publicRouteSetting.roomTubeFactor.get(this.room.roomType);
        B  *=  (null  ==  A ? void 0 : A.get(g))  ||  1
    }
return I  &&  (B  +=  I), B
}
getDirectionToNeighbor(A) {

    const g = this.neighbors.get(A);
    if (g) return g.edge.getStartTangent()
}
getClosestNode(A, g) {

    let I = NaN,
    C = "";
    return this.neighbors.forEach((e => {

        if (A.includes(e.id)) return;
        const B = this.getDistanceWithNode(e.id, g);
        B  &&  (!I  ||  I < B)  &&  (I = B, C = e.id)
    })), {

    closestId: C,
    closestDis: I
}
}
}
g.WiringNode = s
}, function(A, g, I) {

"use strict";
var C = this  &&  this.__createBinding  ||  (Object.create ? function(A, g, I, C) {

    void 0   == =  C  &&  (C = I);
    var e = Object.getOwnPropertyDescriptor(g, I);
    e  &&  !("get" in e ? !g.__esModule : e.writable  ||  e.configurable)  ||  (e = {

        enumerable: !0,
        get: function() {

            return g[I]
        }
}), Object.defineProperty(A, C, e)
} : function(A, g, I, C) {

void 0   == =  C  &&  (C = I), A[C] = g[I]
}),
e = this  &&  this.__exportStar  ||  function(A, g) {

    for (var I in A) "default"   == =  I  ||  Object.prototype.hasOwnProperty.call(g, I)  ||  C(g, A, I)
};
Object.defineProperty(g, "__esModule", {

    value: !0
}), e(I(17), g), e(I(33), g)
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.SceneDecorator = void 0;
const C = I(2),
e = I(1);
g.SceneDecorator = class {

    constructor(A) {

        this._scene = A
    }
getLayerByHeight(A) {

    return HSCore.Util.Layer.getFloorLayerByHeight(A, this._scene)
}
getConcealedWorks() {

    const A = [];
    return this._scene.forEachLayer((g => {

        g.concealedWork  &&  A.push(g.concealedWork)
    })), A
}
getPowerSystems() {

    const A = [];
    return this.getConcealedWorks().forEach((g => {

        A.push(...g.powerSystems)
    })), A
}
getLightControlSystem() {

    const A = this.getConcealedWorks().find((A => A.lightControlSystem));
    return A ? A.lightControlSystem : void 0
}
findPowerSystem(A) {

    return this.getPowerSystems().find((g => g.id  ==  A))
}
getExistTubeTreeAndNode(A, g) {

    const I = this.getConcealedWorks(),
    C = [];
    return I.forEach((A => {

        const I = g ? A.getTubeTreesByComp(g) : A.tubeTrees;
        C.push(...I)
    })), this._getTreeAndNodeById(C, A)
}
getExistLightTree(A, g) {

    const I = this.getConcealedWorks(),
    C = [];
    return I.forEach((A => {

        C.push(...A.lightTrees)
    })), C.find((I => {

    const C = I.find((g => {

        const I = g.getComponent(e.DeviceComp.Type);
        return I  &&  I.id   == =  A
    })),
B = I.find((A => {

    const I = A.getComponent(e.DeviceComp.Type);
    return I  &&  I.id   == =  g
}));
return C  &&  B
}))
}
_getTreeAndNodeById(A, g) {

    let I, C = A.find((A => (I = A.find((A => {

        const I = A.getComponent(e.DeviceComp.Type);
        return I  &&  I.id   == =  g
    })), I)));
return I  &&  C ? {

    tree: C,
    node: I
} : void 0
}
filterForTube(A, g, I) {

    const e = this.getExistTubeTreeAndNode(A.id, I),
    B = null  ==  e ? void 0 : e.tree.root,
    t = e ? B  &&  new C.NodeDecorator(B).isTubeOrigin(I) : new C.ContentDecorator(A).isTubeOrigin(I);
    return g.filter((A => {

        const g = this.getExistTubeTreeAndNode(A.id, I);
        if (e  &&  e.tree   == =  (null  ==  g ? void 0 : g.tree)) return !1;
        const B = null  ==  g ? void 0 : g.tree.root,
        i = g ? B  &&  new C.NodeDecorator(B).isTubeOrigin(I) : new C.ContentDecorator(A).isTubeOrigin(I);
        return !t  ||  !i
    }))
}
filterForLightWire(A, g) {

    return g.filter((g => !this.getExistLightTree(A.id, g.id)))
}
getContentCircuit(A) {

    const g = this.getPowerSystems(),
    I = [];
    return g.forEach((A => {

        I.push(...A.circuits)
    })), I.find((g => g.relations.includes(A)))
}
isTubeExist() {

    return this.getConcealedWorks().some((A => {

        const g = A.tubeTrees;
        return !!g.length  &&  g.some((A => A.tubes.length))
    }))
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.ContentDecorator = g.JunctionBoxParam = g.ConnectSideEnum = g.DeviceType = void 0;
const C = I(0),
e = I(31),
B = I(13),
t = I(1);
var i, Q;
! function(A) {

    A.Socket = "socket", A.StrongSocket = "strongSocket", A.WeakSocket = "weakSocket", A.Water = "water", A.ColdWater = "coldWater", A.HotWater = "hotWater", A.StrongBox = "strongBox", A.WeakBox = "weakBox", A.Switch = "switch", A.WaterSupply = "waterSupply", A.Lighting = "lighting"
}(g.DeviceType  ||  (g.DeviceType = {
})),
function(A) {

    A[A.left = 1] = "left", A[A.right = 2] = "right", A[A.top = 4] = "top", A[A.bottom = 8] = "bottom", A[A.back = 32] = "back", A[A.front = 16] = "front", A[A.all = 63] = "all"
}(i = g.ConnectSideEnum  ||  (g.ConnectSideEnum = {
})),
function(A) {

    A[A.width = .086] = "width", A[A.thickness = .05] = "thickness"
}(Q = g.JunctionBoxParam  ||  (g.JunctionBoxParam = {
})), g.ContentDecorator = class {

constructor(A) {

    this._content = A
}
isCWLighting() {

    return !!this._content  &&  !this._content.contentType.isTypeOf([B.MiscManager.ins.ContentTypeEnum.CabinetLighting, B.MiscManager.ins.ContentTypeEnum.DeskLamp, B.MiscManager.ins.ContentTypeEnum.FloorLamp])  &&  !!this._content.contentType.isTypeOf(B.MiscManager.ins.ContentTypeEnum.Lighting)
}
isSwitch() {

    return !(!this._content  ||  !this._content.contentType.isTypeOf(B.MiscManager.ins.ContentTypeEnum.Switch))
}
isSocket() {

    return !(!this._content  ||  !this._content.contentType.isTypeOf(B.MiscManager.ins.ContentTypeEnum.Socket))
}
isGroundSocket() {

    return !(!this._content  ||  !this._content.contentType.isTypeOf(B.MiscManager.ins.ContentTypeEnum.SocketGroundSocket))
}
isWater() {

    return !(!this._content  ||  !this._content.contentType.isTypeOf(B.MiscManager.ins.ContentTypeEnum.Water))
}
isStrongSocket() {

    return !(!this._content  ||  !this._content.contentType.isTypeOf(B.MiscManager.ins.ContentTypeEnum.StrongSocket))
}
isHighPowerSocket() {

    const {

        ContentTypeEnum: A
    } = B.MiscManager.ins;
return !(!this._content  ||  !this._content.contentType.isTypeOf([A.SocketStrong16AThreeHoleSocket, A.SocketStrong16AFiveHoleSocket, A.SocketStrong16AThreeHoleSocketWithSwitch, A.SocketStrongGround16AThreeHoleSocket]))
}
isWeakSocket() {

    return !(!this._content  ||  !this._content.contentType.isTypeOf(B.MiscManager.ins.ContentTypeEnum.WeakSocket))
}
isStrongBox() {

    return !(!this._content  ||  !this._content.contentType.isTypeOf(B.MiscManager.ins.ContentTypeEnum.DistributionBox))
}
isWeakBox() {

    return !(!this._content  ||  !this._content.contentType.isTypeOf(B.MiscManager.ins.ContentTypeEnum.WeakBox))
}
isWaterSupply() {

    return !(!this._content  ||  !this._content.contentType.isTypeOf(B.MiscManager.ins.ContentTypeEnum.WaterSupply))
}
isColdHotWater() {

    return !(!this._content  ||  !this._content.contentType.isTypeOf(B.MiscManager.ins.ContentTypeEnum.ColdHotWater))
}
isColdWater() {

    return !(!this._content  ||  !this._content.contentType.isTypeOf(B.MiscManager.ins.ContentTypeEnum.ColdWater))
}
isHotWater() {

    return !(!this._content  ||  !this._content.contentType.isTypeOf(B.MiscManager.ins.ContentTypeEnum.HotWater))
}
isWaterHeater() {

    return !(!this._content  ||  !this._content.contentType.isTypeOf([B.MiscManager.ins.ContentTypeEnum.WaterHeaterElectrical, B.MiscManager.ins.ContentTypeEnum.WaterHeaterGas]))
}
isColdWaterValve() {

    return !(!this._content  ||  !this._content.contentType.isTypeOf(B.MiscManager.ins.ContentTypeEnum.ColdWaterValve))
}
isMainLight() {

    return this._content  &&  this._content.contentType.isTypeOf([B.MiscManager.ins.ContentTypeEnum.CeilingLight, B.MiscManager.ins.ContentTypeEnum.PendantLight])
}
getCategory() {

    var A;
    const g = null   == =  (A = this._content)  ||  void 0   == =  A ? void 0 : A.metadata;
    if (!g) return "";
    const {

        categories: I
    } = g;
return I  &&  I.length ? I[0] : ""
}
isTubeOrigin(A) {

    if (!A) return this.isStrongBox()  ||  this.isWeakBox()  ||  this.isWaterSupply();
    let g = !1;
    switch (A) {

        case t.StrongElecComp.Type:
        g = this.isStrongBox();
        break;
        case t.WeakElecComp.Type:
        g = this.isWeakBox();
        break;
        case t.ColdWaterComp.Type:
        g = this.isWaterSupply()
    }
return g
}
isConcealedWorkContent() {

    return !!this._content  &&  !this._content.contentType.isTypeOf([B.MiscManager.ins.ContentTypeEnum.CabinetLighting, B.MiscManager.ins.ContentTypeEnum.DeskLamp, B.MiscManager.ins.ContentTypeEnum.FloorLamp])  &&  !!this._content.contentType.isTypeOf(B.MiscManager.ins.ContentTypeEnum.ext_ConcealedWork)
}
getNodes(A, g) {

    var I;
    const C = [];
    if (!this._content) return C;
    const e = null   == =  (I = A.concealedWork)  ||  void 0   == =  I ? void 0 : I.getTubeTreesByComp(g);
    return null  ==  e  ||  e.forEach((A => {

        const g = A.getPreOrderNodes().filter((A => {

            const g = A.getComponent(t.DeviceComp.Type);
            return !(!g  ||  g.id  ! ==   this._content.id)
        }));
    C.push(...g)
})), C
}
getContentRelatedTubesLines(A, g, I) {

    const C = [];
    let e = 0;
    const B = A => {

        I  &&  I  <=  e  ||  (A.forEach((A => {

            const g = A.worldPos.clone();
            let I = A.getChildNodes();
            I = I.filter((A => !A.getComponent(t.DeviceComp.Type)));
            const e = I.map((A => [g, A.worldPos.clone()]));
            C.push(...e), B(I)
        })), e++)
},
i = this.getNodes(A, g);
return e = 0, (A => {

    I  &&  I  <=  e  ||  A.forEach((A => {

        const g = A.worldPos.clone(),
        I = A.getParentNode();
        if (I  &&  !I.getComponent(t.DeviceComp.Type)) {

            C.push([I.worldPos.clone(), g]);
            const e = I.getChildNodes().filter((g => g  ! ==   A));
            e.length  &&  B(e)
        }
    e++
}))
})(i), e = 0, B(i), C
}
getLayerBaseHeight() {

    return HSCore.Util.Layer.getEntityBaseHeight(this._content)
}
getEntityLayer() {

    return HSCore.Util.Layer.getEntityLayer(this._content)
}
hasJunctionBox() {

    return this.isSwitch()  ||  this.isSocket()  ||  this.isCWLighting()
}
canLinkJunctionBox() {

    let A = this.hasJunctionBox();
    return this._content  &&  this.isCWLighting()  &&  !this._content.contentType.isTypeOf(B.MiscManager.ins.ContentTypeEnum.WallLamp)  &&  (A = !1), A
}
getCWCompType(A) {

    return this.isSwitch()  ||  this.isStrongSocket()  ||  this.isStrongBox()  ||  this.isCWLighting() ? t.StrongElecComp.Type : this.isWeakBox()  ||  this.isWeakSocket() ? t.WeakElecComp.Type : this.isWaterSupply()  ||  this.isColdWater()  ||  this.isColdWaterValve() ? t.ColdWaterComp.Type : this.isHotWater() ? t.HotWaterComp.Type : this.isColdHotWater() ? A  &&  A   == =  e.BranchTypeEnum.HotWater ? t.HotWaterComp.Type : t.ColdWaterComp.Type : void 0
}
getContentSideOffset(A) {

    let g = C.Vector3.O();
    if (!this._content) return g;
    const I = -this._content.ZRotation * Math.PI / 180;
    let e = this.canLinkJunctionBox();
    const B = this.isGroundSocket();
    switch (A) {

        case i.left:
        g = e ? C.Vector3.X(Q.width / 2) : C.Vector3.X(this._content.XSize / 2), I  &&  g.vecRotate(C.Vector3.Z(1), I), g.multiply(-1), g.add(C.Vector3.Z(this._content.ZSize / 2));
        break;
        case i.right:
        g = e ? C.Vector3.X(Q.width / 2) : C.Vector3.X(this._content.XSize / 2), I  &&  g.vecRotate(C.Vector3.Z(1), I), g.add(C.Vector3.Z(this._content.ZSize / 2));
        break;
        case i.top:
        if (e) {

            const A = B ? Q.thickness / 2 : Q.width / 2;
            g = C.Vector3.Z(this._content.ZSize / 2 + A)
        } else g = C.Vector3.Z(this._content.ZSize);
    break;
    case i.bottom:
    if (e) {

        const A = B ? Q.thickness / 2 : Q.width / 2;
        g = C.Vector3.Z(this._content.ZSize / 2 - A)
    } else g = C.Vector3.O();
break;
case i.back:
if (e) {

    const A = B ? Q.width / 2 : Q.thickness / 2;
    g = C.Vector3.Y(A)
} else g = C.Vector3.Y(this._content.YSize / 2);
I  &&  g.vecRotate(C.Vector3.Z(1), I), g.add(C.Vector3.Z(this._content.ZSize / 2));
break;
case i.front:
if (e) {

    const A = B ? Q.width / 2 : Q.thickness / 2;
    g = C.Vector3.Y(A)
} else g = C.Vector3.Y(this._content.YSize / 2);
I  &&  g.vecRotate(C.Vector3.Z(1), I), g.multiply(-1), g.add(C.Vector3.Z(this._content.ZSize / 2))
}
return g
}
getContentBox(A = !1) {

    if (!this._content) return;
    let g, I, e;
    this.hasJunctionBox() ? (g = Q.width, I = Q.width, e = Q.width) : (g = this._content.XSize, I = this._content.YSize, e = this._content.ZSize);
    const B = A ? this.getLayerBaseHeight() : 0,
    t = new C.Vector3(this._content.x, this._content.y, this._content.z + B),
    i = new C.Vector3(g / 2, I / 2, 0).vecRotate(C.Vector3.Z(1), -this._content.ZRotation * Math.PI / 180);
    return new C.Box3([t.subtracted(i), t.added(i.added(C.Vector3.Z(e)))])
}
}
}, function(A, g, I) {

"use strict";
var C = this  &&  this.__createBinding  ||  (Object.create ? function(A, g, I, C) {

    void 0   == =  C  &&  (C = I);
    var e = Object.getOwnPropertyDescriptor(g, I);
    e  &&  !("get" in e ? !g.__esModule : e.writable  ||  e.configurable)  ||  (e = {

        enumerable: !0,
        get: function() {

            return g[I]
        }
}), Object.defineProperty(A, C, e)
} : function(A, g, I, C) {

void 0   == =  C  &&  (C = I), A[C] = g[I]
}),
e = this  &&  this.__exportStar  ||  function(A, g) {

    for (var I in A) "default"   == =  I  ||  Object.prototype.hasOwnProperty.call(g, I)  ||  C(g, A, I)
};
Object.defineProperty(g, "__esModule", {

    value: !0
}), e(I(13), g)
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.GBCircuitTypeEnum = g.GBWireTypeEnum = g.GBTubeTypeEnum = g.GBBreakerTypeEnum = g.GBTotalBreakerTypeEnum = g.GBHouseHoldCableTypeEnum = g.TubeDiameterEnum = g.GBPowerSysComp = g.GBCircuitComp = g.ColdWaterComp = g.HotWaterComp = g.WeakElecComp = g.StrongElecComp = g.DeviceComp = g.JointComp = g.ConcealedWorkLightControlSys = g.ConcealedWorkLightLogic = g.ConcealedWorkPowerSys = g.ConcealedWorkCircuit = g.ConcealedWorkTube = g.ConcealedWorkTubeTree = g.ConcealedWorkLightWire = g.ConcealedWorkLightTree = g.ConcealedWorkTree = g.ConcealedWorkNode = g.ConcealedWork = g.FaceHoleType = g.RoomTypeEnum = g.EntityFlagEnum = void 0, g.EntityFlagEnum = HSCore.Model.EntityFlagEnum, g.RoomTypeEnum = HSCore.Model.RoomTypeEnum, g.FaceHoleType = HSCore.Model.FaceHoleType, g.ConcealedWork = HSCore.Model.ConcealedWork, g.ConcealedWorkNode = HSCore.Model.ConcealedWorkNode, g.ConcealedWorkTree = HSCore.Model.ConcealedWorkTree, g.ConcealedWorkLightTree = HSCore.Model.ConcealedWorkLightTree, g.ConcealedWorkLightWire = HSCore.Model.ConcealedWorkLightWire, g.ConcealedWorkTubeTree = HSCore.Model.ConcealedWorkTubeTree, g.ConcealedWorkTube = HSCore.Model.ConcealedWorkTube, g.ConcealedWorkCircuit = HSCore.Model.ConcealedWorkCircuit, g.ConcealedWorkPowerSys = HSCore.Model.ConcealedWorkPowerSys, g.ConcealedWorkLightLogic = HSCore.Model.ConcealedWorkLightLogic, g.ConcealedWorkLightControlSys = HSCore.Model.ConcealedWorkLightControlSys, g.JointComp = HSCore.Model.CWJointComp, g.DeviceComp = HSCore.Model.CWDeviceComp, g.StrongElecComp = HSCore.Model.CWStrongElecComp, g.WeakElecComp = HSCore.Model.CWWeakElecComp, g.HotWaterComp = HSCore.Model.CWHotWaterComp, g.ColdWaterComp = HSCore.Model.CWColdWaterComp, g.GBCircuitComp = HSCore.Model.CWGBCircuitComp, g.GBPowerSysComp = HSCore.Model.CWGBPowerSysComp, g.TubeDiameterEnum = HSCore.Model.CWTubeDiameterEnum, g.GBHouseHoldCableTypeEnum = HSCore.Model.CWGBHouseHoldCableTypeEnum, g.GBTotalBreakerTypeEnum = HSCore.Model.CWGBTotalBreakerTypeEnum, g.GBBreakerTypeEnum = HSCore.Model.CWGBBreakerTypeEnum, g.GBTubeTypeEnum = HSCore.Model.CWGBTubeTypeEnum, g.GBWireTypeEnum = HSCore.Model.CWGBWireTypeEnum, g.GBCircuitTypeEnum = HSCore.Model.CWGBCircuitTypeEnum
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.BaseRouting = void 0;
const C = I(1),
e = I(18),
B = I(20),
t = I(4),
i = I(21),
Q = I(23),
E = I(3),
o = I(39);
g.BaseRouting = class {

    constructor(A, g) {

        this._layer = A, this._routeType = E.BranchTypeEnum.Default, this._preformsNodes = g, this.routeNodes = []
    }
set routeType(A) {

    this._routeType = A
}
get routeType() {

    return this._routeType
}
get setting() {

    return t.MapManager.instance().getParticularRouteSetting(this.routeType)
}
init() {
}
compute() {

    const A = this._genRoutes();
    if (A) return new i.ConvertTo3D(A, this.setting).compute().map((A => new Q.TubePath(this.routeType, A, this.setting.routeModel)))
}
_genRoutes() {

    const A = this._getStartDevice(),
    g = this._getEndDevices();
    if (!A  ||  g.length < 1) return;
    const I = this._getMapCreator(A, g),
    C = I.createMap();
    if (!C) return;
    const e = this._getNavigateAlgo(C),
    B = I.getNodeByContent(A),
    t = [];
    return g.forEach((A => {

        const g = I.getNodeByContent(A);
        g  &&  g.room  &&  t.push(g)
    })), B  &&  0  ! ==   t.length ? e.computeElec(B, [t]) : void 0
}
computeIncrement(A, g) {

    const I = this._genIncrementRoute(A, g);
    if (!I) return [];
    const C = new i.ConvertTo3D(I, this.setting),
    e = C.computeInventoryData(A),
    B = C.compute();
    return e.push(...B), e.map((A => new Q.TubePath(this.routeType, A, this.setting.routeModel)))
}
_genIncrementRoute(A, g) {

    const I = [];
    g.forEach(((A, g) => {

        I.push(g), I.push(A)
    }));
const C = this._getMapCreator(void 0, I),
e = C.createMap(),
B = this._getNavigateAlgo(e);
B.floydPaths();
const t = [];
return g.forEach(((A, g) => {

    const I = C.getNodeByContent(g),
    e = C.getNodeByContent(A);
    if (!I  ||  !e) return;
    const i = B.computeElec(I, [
        [e]
    ], !1, void 0, !1);
t.push(...i)
})), t
}
_getStartDevice() {
}
_getEndDevices() {

    return []
}
_getMapCreator(A, g, I) {

    const C = I  ||  this._layer;
    return this.setting.routeModel   == =  E.RouteModelEnum.PtToPt ? new B.PointToPointMap(A, g, C, this.setting) : new e.MapOrth(A, g, C, this.setting)
}
_getContentsByContentType(A, g, I = !1) {

    const e = A => {

        const I = [];
        return A.forEachContent((A => {

            A.contentType.isTypeOf(g)  &&  A.isFlagOff(C.EntityFlagEnum.hidden)  &&  A.isFlagOff(C.EntityFlagEnum.removed)  &&  A.isFlagOff(C.EntityFlagEnum.freezed)  &&  I.push(A)
        })), I
};
let B = e(A);
if (!B.length  &&  I) {

    const g = t.MapManager.instance().layerInfo;
    for (let I of g) {

        const g = I[1].layer;
        if (g  ! ==   A  &&  (B = e(g), B.length)) break
    }
}
return B
}
_funcPathCost(A, g) {

    if (!A.neighbors.has(g.id)) return;
    const I = t.MapManager.instance().getNodeForward(A, this.setting);
    let C;
    if (I  ! ==   t.MapManager.instance().getNodeForward(g, this.setting)) {

        const e = I   == =  E.AutoForwardEnum.Floor ? A : g,
        B = I   == =  E.AutoForwardEnum.Floor ? g : A,
        i = t.MapManager.instance().getLayerHByNode(e);
        if (C = i ? i.layerH - e.position.z : 0, B.position.z) {

            const A = t.MapManager.instance().getLayerHByNode(B);
            C  +=  A ? A.layerH - B.position.z : B.position.z
        }
} else if (A.position.z  &&  g.position.z) C = Math.abs(A.position.z - g.position.z);
else if (A.position.z  ||  g.position.z) {

    const e = A.position.z  ||  g.position.z,
    B = t.MapManager.instance().getLayerHByNode(A);
    C = I   == =  E.AutoForwardEnum.Ceiling  &&  B ? B.layerH - e : e
}
return A.getDistanceWithNode(g.id, this.setting.type, C)
}
_getNavigateAlgo(A) {

    return new o.NavigateAlgo(A, this._funcPathCost.bind(this))
}
_getInventoryPathContents(A) {

    const g = [];
    return A.forEach((A => {

        A.length  &&  (A[0].content  &&  g.push(A[0].content), A[A.length - 1].content  &&  g.push(A[A.length - 1].content))
    })), g
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.AdjustRoute = void 0;
const C = I(0),
e = I(2),
B = I(22),
t = I(1),
i = I(4),
Q = I(3);
g.AdjustRoute = class {

    connectOrthOffsetPath(A, g = !0) {

        const I = [];
        for (let e = 0, B = 1; B < A.length; e = B++) {

            const t = A[e],
            i = A[B],
            Q = t.normal,
            E = i.normal;
            if (I.push(t), !t.curve.getEndPt().equals(i.curve.getStartPt())  &&  !Q.isParallel(E))
            if (Q.isParallel(C.Vector3.Z(1))) {

                if (!E.isParallel(C.Vector3.Z(1))) {

                    const A = i.curve.getStartPt(),
                    e = t.curve.getParamAt(A),
                    B = t.curve.getProjectedPtBy(A),
                    Q = A.subtracted(B);
                    if (g  &&  !t.offset  &&  this._edgeEnableOffset(t, Q)) t.curve.translate(Q);
                    else {

                        const g = t.curve.getPtAt(e);
                        A.equals(g)  ||  I.push({

                            curve: new C.Line3d(g, A),
                            normal: t.normal
                        })
                }
            C.MathUtil.isNearlyEqual(e, t.curve.getEndParam())  ||  this.setCurveEndRange(t.curve, e)
        }
} else {

const A = t.curve.getEndPt(),
e = i.curve.getParamAt(A),
B = i.curve.getProjectedPtBy(A),
Q = A.subtracted(B);
if (g  &&  !i.offset  &&  this._edgeEnableOffset(i, Q)) i.curve.translate(Q);
else {

    const g = i.curve.getPtAt(e);
    g.equals(A)  ||  I.push({

        curve: new C.Line3d(A, g),
        normal: i.normal
    })
}
C.MathUtil.isNearlyEqual(e, i.curve.getStartParam())  ||  this.setCurveStartRange(i.curve, e)
}
}
I.push(A[A.length - 1]);
const e = [];
for (let A = 0, g = 1; g < I.length; A = g++) {

    const B = I[A],
    t = I[g],
    i = B.normal,
    E = t.normal;
    if (e.push(B), !B.curve.getEndPt().equals(t.curve.getStartPt())  &&  i.isParallel(E)  &&  !this.linkCurves(B.curve, t.curve, Q.TubeLinkMaxDistance)) {

        const A = new C.Line3d(B.curve.getEndPt(), t.curve.getStartPt());
        e.push({

            curve: A,
            normal: B.normal
        })
}
}
return e.push(I[I.length - 1]), e
}
connectPTPOffsetPath(A) {

    const g = [];
    for (let I = 0; I < A.length; I++) {

        const e = A[I],
        B = A[I + 1];
        if (g.push(e), !B  ||  e.curve.getEndPt().equals(B.curve.getStartPt())) continue;
        const t = e.normal,
        i = B.normal;
        if (t.isParallel(i))
        if (void 0  ! ==   e.offset  &&  void 0  ! ==   B.offset) {

            const A = e.curve.getRange().clone(),
            g = B.curve.getRange().clone();
            e.curve.setRangeInfinit(), B.curve.setRangeInfinit();
            let I = C.MathAlg.Intersect.curve3ds(e.curve, B.curve);
            if (I.length > 0) {

                let C = I[0];
                this.setCurveEndRange(e.curve, C.param1, A), this.setCurveStartRange(B.curve, C.param2, g)
            }
    } else void 0  ! ==   e.offset ? B.curve = new C.Line3d(e.curve.getEndPt(), B.curve.getEndPt()) : e.curve = new C.Line3d(e.curve.getStartPt(), B.curve.getStartPt());
else if (void 0  ! ==   e.offset  &&  void 0  ! ==   B.offset) {

    const A = new C.Line3d(e.curve.getEndPt(), B.curve.getStartPt());
    g.push({

        curve: A,
        normal: e.normal
    })
} else C.MathUtil.isNearlyEqual(i.z, 0) ? e.curve = new C.Line3d(e.curve.getStartPt(), B.curve.getStartPt()) : B.curve = new C.Line3d(e.curve.getEndPt(), B.curve.getEndPt())
}
return g
}
adjustJointPosition(A, g) {

    let I = A[0],
    B = A[A.length - 1];
    const t = !I.normal.isParallel(C.Vector3.Z(1)),
    i = !B.normal.isParallel(C.Vector3.Z(1));
    if (g   == =  Q.BranchTypeEnum.ColdWater  ||  g   == =  Q.BranchTypeEnum.HotWater) {

        const g = I.curve.getStartPt();
        I.beginContent  &&  I.beginPosition  &&  !g.equals(I.beginPosition)  &&  (A.splice(0, 0, {

            curve: new C.Line3d(I.beginPosition, g),
            normal: I.normal,
            beginContent: I.beginContent,
            beginPosition: I.beginPosition
        }), I.beginContent = void 0, I.beginPosition = void 0, I = A[0]);
    const e = B.curve.getEndPt();
    B.endContent  &&  B.endPosition  &&  !e.equals(B.endPosition)  &&  (A.splice(A.length, 0, {

        curve: new C.Line3d(e, B.endPosition),
        normal: B.normal,
        endContent: B.endContent,
        endPosition: B.endPosition
    }), B.endContent = void 0, B.endPosition = void 0, B = A[A.length - 1])
}
let E = C.Vector3.O(),
o = C.Vector3.O();
if (I.beginContent  &&  t) {

    const A = I.curve.getStartTangent(),
    C = this._getJointOffset(I.beginContent, A, g);
    if (!C.isZero()) {

        const g = A.multiply(A.dot(C));
        E = C.subtracted(g);
        const e = I.curve.getStartPt().added(g),
        B = I.curve.getParamAt(e),
        t = I.curve.getEndParam();
        B < t  &&  I.curve.setRange(B, t)
    }
}
if (B.endContent  &&  i) {

    const I = B.curve.getEndTangent().reverse();
    let C;
    if (C = g   == =  Q.BranchTypeEnum.StrongSocket  &&  new e.ContentDecorator(B.endContent).isWeakBox() ? this._getStrongToWeakBox(B.endContent, A) : this._getJointOffset(B.endContent, I, g), !C.isZero()) {

        const A = I.multiply(I.dot(C));
        o = C.subtracted(A);
        const g = B.curve.getEndPt().added(A),
        e = B.curve.getParamAt(g),
        t = B.curve.getStartParam();
        t < e  &&  B.curve.setRange(t, e)
    }
}
if (this._needTranslateTogether(A, E, o)) {

    const g = E.added(o).multiply(.5);
    g.isZero()  ||  this.linkageTranslate(A, 0, g)
} else E.isZero()  ||  this.linkageTranslate(A, 0, E), o.isZero()  ||  this.linkageTranslate(A, A.length - 1, o)
}
_needTranslateTogether(A, g, I) {

    return A.length < 2  ||  !(g.isZero()  ||  I.isZero()  ||  !g.isParallel(I))  &&  A.every((A => C.MathUtil.isNearlyEqual(A.curve.getStartTangent().dot(g), 0)))
}
linkageTranslate(A, g, I) {

    let e = A.length;
    A[g].curve.translate(I);
    for (let B = g + 1; B < e; B++) {

        const g = A[B],
        e = g.curve;
        if (e.isArc()) break;
        if (!C.MathUtil.isNearlyEqual(e.getStartTangent().dot(I), 0)) break;
        if (!this._edgeEnableOffset(g, I)) break;
        e.translate(I)
    }
for (let e = g - 1; e  >=  0; e--) {

    const g = A[e],
    B = g.curve;
    if (B.isArc()) break;
    if (!C.MathUtil.isNearlyEqual(B.getStartTangent().dot(I), 0)) break;
    if (!this._edgeEnableOffset(g, I)) break;
    B.translate(I)
}
}
_getJointOffset(A, g, I) {

    let i;
    if (I   == =  Q.BranchTypeEnum.ColdWater  ||  I   == =  Q.BranchTypeEnum.HotWater) i = new e.ContentDecorator(A).isColdWaterValve() ? C.Vector3.Z(t.TubeDiameterEnum.D25 / 2) : C.Vector3.Z(A.ZSize / 2);
    else {

        const I = (new B.RouteMath).getMainSide(g, A.ZRotation);
        i = new e.ContentDecorator(A).getContentSideOffset(I)
    }
return i
}
_getStrongToWeakBox(A, g) {

    const I = g[g.length - 1].curve.getEndTangent().reverse(),
    t = this._getJointOffset(A, I, Q.BranchTypeEnum.StrongSocket),
    i = (new B.RouteMath).getMainSide(I, A.ZRotation);
    if (g.length < 2  ||  i  ! ==   e.ConnectSideEnum.top  &&  i  ! ==   e.ConnectSideEnum.bottom) return t;
    const E = C.Vector3.X(1).vecRotate(C.Vector3.Z(1), A.ZRotation * Math.PI / 180);
    let o = E;
    for (let A = g.length - 1; A  >=  0; A--) {

        const I = g[A].curve.getEndTangent();
        if (!C.MathUtil.isNearlyEqual(I.dot(E), 0)) {

            o = E.multiplied(E.dot(I.reversed())).normalize();
            break
        }
}
const s = o.multiplied(A.XSize / 2 - Q.StrongElecTubeDiameter);
return t.add(s)
}
adjustParallelTolerance(A) {

    const g = C.Vector3.Z(1);
    A.forEach((A => {

        const I = i.MapManager.instance().particularRoutSetting.get(A.type),
        e = (null  ==  I ? void 0 : I.parallelTolerance)  ||  0,
        B = (null  ==  I ? void 0 : I.minDistanceToWall)  ||  0;
        if (!e) return;
        const t = (A, g, I) => {

            const e = g.curve.getEndPt(),
            t = A.curve.getParamAt(e),
            i = A.curve.getPtAt(t).subtract(e);
            if (!g.singleDir  ||  i.dot(g.singleDir) > 0  ||  B + i.dot(g.singleDir) > 0) {

                const g = A.curve.clone();
                g.setRangeInfinit();
                const e = C.MathAlg.Intersect.curve3ds(g, I.curve);
                if (e.length > 0) return this.setCurveEndRange(A.curve, e[0].param1, A.curve.getRange()), this.setCurveStartRange(I.curve, e[0].param2, I.curve.getRange()), {

                    edge: A,
                    offset: i
                }
        }
},
Q = (A, g, I) => {

    const t = A.curve.getStartPt(),
    i = g.curve.getParamAt(t),
    Q = g.curve.getPtAt(i).subtract(t);
    if (!A.singleDir  ||  Q.dot(A.singleDir) > 0  ||  B + Q.dot(A.singleDir) > 0  &&  (!o.offset  ||  o.offset.added(Q).getLength() < e)) {

        const e = g.curve.clone();
        e.setRangeInfinit();
        const B = C.MathAlg.Intersect.curve3ds(e, I.curve);
        if (B.length > 0) return s.pop(), this.setCurveStartRange(g.curve, B[0].param1, A.curve.getRange()), this.setCurveEndRange(I.curve, B[0].param2, I.curve.getRange()), {

            edge: g,
            offset: Q
        }
}
},
E = A.path;
let o = {

    edge: E[0]
};
const s = [o];
for (let A = 1; A < E.length; A++) {

    o = s[s.length - 1];
    const I = o.edge,
    B = E[A],
    i = E[A + 1];
    if (i  &&  I.normal.isParallel(g)  &&  i.normal.isParallel(g)  &&  C.MathUtil.isNearlySmallerOrEqual(B.curve.getLength(), e)  &&  I.curve.isLine()  &&  i.curve.isLine()  &&  I.curve.getStartTangent().isParallel(i.curve.getStartTangent())) {

        let C;
        const e = s[s.length - 2],
        B = E[A + 2];
        if (I.curve.getLength() > i.curve.getLength() ? B  &&  B.normal.isParallel(g) ? C = t(I, i, B) : e  &&  e.edge.normal.isParallel(g)  &&  (C = Q(I, i, e.edge)) : e  &&  e.edge.normal.isParallel(g) ? C = Q(I, i, e.edge) : B  &&  B.normal.isParallel(g)  &&  (C = t(I, i, B)), C) {

            s.push(C), A++;
            continue
        }
}
s.push({

    edge: B
})
}
A.path.length  ! ==   s.length  &&  (A.path = s.map((A => A.edge)))
}))
}
linkCurves(A, g, I) {

    const e = A.getRange().clone(),
    B = g.getRange().clone();
    A.setRangeInfinit(), g.setRangeInfinit();
    let t = C.MathAlg.Intersect.curve3ds(A, g);
    if (t.length > 0  &&  !t[0].isOverlap) {

        let C = t[0];
        if (t.length > 1) {

            const g = A.getPtAt(e.max);
            for (let A = 1; A < t.length; A++) g.sqDistanceTo(C.point) > g.sqDistanceTo(t[A].point)  &&  (C = t[A])
        }
    if (e.containsPoint(C.param1)  ||  B.containsPoint(C.param2)  ||  !I  ||  Math.abs(C.param1 - e.max) < I  &&  Math.abs(C.param2 - B.min) < I) return this.setCurveEndRange(A, C.param1, e), this.setCurveStartRange(g, C.param2, B), !0
}
return A.setRange(e), g.setRange(B), !1
}
setCurveStartRange(A, g, I) {

    const C = I  ||  A.getRange();
    A.isArc() ? A.setRange(g, C.max) : g > C.max ? (A.setRange(C.max, g), A.reverse()) : A.setRange(g, C.max)
}
setCurveEndRange(A, g, I) {

    const C = I  ||  A.getRange();
    A.isArc() ? A.setRange(C.min, g) : g < C.min ? (A.setRange(g, C.min), A.reverse()) : A.setRange(C.min, g)
}
filterInvalidEdges(A) {

    A.forEach((A => {

        const g = A.path;
        if (g.length  <=  2) return;
        const I = [g[0]];
        for (let A = 1; A < g.length; A++) {

            if (C.MathUtil.isNearlyEqual(g[A].curve.getLength(), 0)) continue;
            const e = I[I.length - 1];
            if (C.MathAlg.CurveCurveColinear.curve3ds(e.curve, g[A].curve)) {

                const I = e.curve.getParamAt(g[A].curve.getEndPt());
                this.setCurveEndRange(e.curve, I), this.mergeEdgeInfo(e, g[A])
            } else I.push(g[A])
    }
A.path = I
}))
}
mergeEdgeInfo(A, g) {

    var I;
    A.singleDir  ||  (A.singleDir = g.singleDir), g.beginContent  &&  (A.endContent = g.endContent, A.beginPosition = g.beginPosition), g.endContent  &&  (A.endContent = g.endContent, A.endPosition = g.endPosition), A.rooms ? null   == =  (I = g.rooms)  ||  void 0   == =  I  ||  I.forEach((g => !A.rooms.includes(g)  &&  A.rooms.push(g))) : A.rooms = g.rooms
}
_edgeEnableOffset(A, g) {

    return !A.endContent  &&  (!A.singleDir  ||  C.MathUtil.isNearlyBiggerOrEqual(A.singleDir.dot(g), 0))
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.MiscManager = void 0;
const C = I(33);
class e extends C.Singleton {

    constructor() {

        super(), this._metaManager = HSCatalog.MetaManager.instance()
    }
get ContentTypeEnum() {

    return HSCatalog.ContentTypeEnum
}
getMeta(A) {

    return A ? this._metaManager.getBuildingProductMeta(A) : void 0
}
}
g.MiscManager = e
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.AdjustWaterRoute = void 0;
const C = I(0),
e = I(2),
B = I(4),
t = I(3),
i = I(12);
g.AdjustWaterRoute = class {

    connectWaterPath(A, g) {

        let I, e, B;
        for (let t = 0; t < A[g].length; t++) {

            const i = A[g][t];
            for (let Q = 0; Q < g; Q++) {

                const g = A[Q].find((A => {

                    const g = C.MathAlg.CalculateOverlap.curve3ds(A.curve, i.curve);
                    return g.length  &&  C.MathUtil.isNearlyBigger(g[0].range1.getLength(), 0)
                }));
            if (g) {

                e = t, I = g;
                break
            }
        if (A[Q].find((A => A.curve.containsPoint(i.curve.getStartPt())))) {

            B = t;
            break
        }
}
if (void 0  ! ==   e  &&  e  ! ==   t  ||  B) break
}
if (void 0  ! ==   B) A[g].splice(0, B);
else if (void 0  ! ==   e  &&  I) {

    const B = A[g][e],
    t = B.curve.getEndPt(),
    i = I.curve.getParamAt(t),
    Q = I.curve.getStartParam(),
    E = I.curve.getEndParam();
    if (C.MathUtil.isNearlyEqual(Q, i)  ||  C.MathUtil.isNearlyEqual(E, i)) e  &&  A[g].splice(0, e);
    else if (e   == =  A[g].length - 1) {

        const C = e;
        A[g].splice(0, C);
        const B = I.curve.clone();
        i > E ? B.setRange(E, i) : i < Q ? B.setRange(i, Q) : B.setRange(i, i), A[g][0].curve = B
    } else {

    const C = e + 1;
    if (i < Q) {

        const e = I.curve.clone().setRange(i, Q);
        e.reverse(), A[g].splice(0, C, {

            curve: e,
            normal: B.normal,
            rooms: B.rooms
        })
} else if (i > E) {

const e = I.curve.clone().setRange(E, i);
A[g].splice(0, C, {

    curve: e,
    normal: B.normal,
    rooms: B.rooms
})
}
}
} else this.connectWaterBeginPt(A, g)
}
removeWaterOverlapPaths(A) {

    const g = A[0];
    let I = A;
    g.length  &&  new e.ContentDecorator(g[g.length - 1].endContent).isColdWaterValve()  &&  (I = A.slice(1)), I.forEach(((A, g) => {

        this.connectWaterPath(I, g)
    }))
}
removeTubeCrossTubes(A) {

    const g = [];
    for (let I = 0; I < A.length;) {

        g.push(A[I]);
        let e = !1;
        for (let g = A.length - 1; g > I + 1; g--) {

            const B = C.MathAlg.Intersect.curve3ds(A[I].curve, A[g].curve);
            if (B.length) {

                A[I].curve.setRange(A[I].curve.getStartParam(), B[0].param1), A[g].curve.setRange(B[0].param2, A[g].curve.getEndParam()), e = !0, I = g;
                break
            }
    }!e  &&  I++
}
return g
}
connectWaterBeginPt(A, g) {

    if (!A[g]  ||  !A[g][0]) return;
    const I = A[g][0];
    let e, B;
    if (I.normal.isParallel(C.Vector3.Z(1))) {

        const B = I.curve.getRange().clone();
        I.curve.setRangeInfinit();
        for (let t = 0; t < g; t++)
        for (let g = 0; g < A[t].length; g++) {

            const i = A[t][g];
            if (I.rooms  &&  !this._isEdgeSameRoom(I, i)) continue;
            const Q = A[t][g].curve,
            E = C.MathAlg.Intersect.curve3ds(Q, I.curve);
            E.length > 0  &&  (void 0   == =  e  ||  Math.abs(B.min - E[0].param2) < Math.abs(e - E[0].param2))  &&  (e = E[0].param2)
        }
    if (void 0  ! ==   e) return void(new i.AdjustRoute).setCurveStartRange(I.curve, e, B);
    I.curve.setRange(B)
}
e = void 0;
const t = I.curve.getStartPt();
for (let I = 0; I < g; I++)
for (let g = 0; g < A[I].length; g++) {

    const i = A[I][g].curve,
    Q = C.MathAlg.CalculateDistance.pointToCurve3d(t, i);
    if ((void 0   == =  e  ||  Q < e)  &&  (e = Q, B = A[I][g], C.MathUtil.isNearlyEqual(Q, 0))) break
}
if (B) {

    const e = B.curve.getProjectedPtBy(t);
    if (!e.equals(t)) {

        const t = I.curve.getParamAt(e),
        Q = I.curve.getPtAt(t);
        if ((new i.AdjustRoute).setCurveStartRange(I.curve, t), !Q.equals(e)) {

            const I = new C.Line3d(e, Q),
            t = B.normal;
            A[g].splice(0, 0, {

                curve: I,
                normal: t,
                rooms: B.rooms
            })
    }
}
if (!B.curve.containsPoint(e)) {

    const A = B.curve.getParamAt(e);
    B.curve.getRange().expandByPt(A)
}
}
}
adjustParallelTolerance(A) {

    const g = new i.AdjustRoute,
    I = C.Vector3.Z(1),
    e = new Map;
    A.forEach((A => {

        const g = e.get(A.type);
        g ? g.push(A) : e.set(A.type, [A])
    })), e.forEach((e => {

    const i = B.MapManager.instance().particularRoutSetting.get(e[0].type),
    Q = i ? i.parallelTolerance * i.parallelTolerance : 0;
    if (!Q) return;
    const E = [],
    o = this.genTreeRelations(e),
    s = this._genSameDirEdgeGroups(e);
    for (let A = 0; A < e.length; A++) {

        const g = e[A].path;
        for (let B = 0; B < g.length; B++) {

            const i = g[B];
            if (!g[B].normal.isParallel(I)  ||  !g[B].curve.isLine()  ||  E[A]  &&  E[A][B]  ||  C.MathUtil.isNearlyEqual(g[B].curve.getLength(), 0)) continue;
            let r = this._edgeCantMove(g, B) ? void 0 : i;
            const n = i.curve.getStartTangent(),
            a = s.find((A => A.dir.isParallel(n, t.TubeParallelTolerance)));
            if (!a) continue;
            const D = this._genEdgeNeedOffsetParallelTolerance(A, B, e, o, a, Q, r);
            if (D) {

                const {

                    collect: A,
                    farCurve: g
                } = D;
            this._translateTubePath(e, A, o, g);
            for (let g = 0; g < A.length; g++) A[g]  &&  A[g].forEach((A => {

                E[g]  ||  (E[g] = []), E[g][A] = !0
            }))
    }
}
}
if (g.filterInvalidEdges(e), A[0].type   == =  t.BranchTypeEnum.ColdWater  ||  A[0].type   == =  t.BranchTypeEnum.HotWater) {

    const A = e.map((A => A.path));
    this.removeWaterOverlapPaths(A)
}
}))
}
genTreeRelations(A) {

    const g = [];
    for (let I = 1; I < A.length; I++) {

        const C = A[I].path[0].curve.getStartPt();
        let e = [];
        for (let B = 0; B < I; B++) {

            const t = A[B].path;
            for (let A = 0; A < t.length; A++)
            if (t[A].curve.containsPoint(C)) e.push(A);
            else if (e.length) break;
            if (e.length) {

                g[I] = {

                    group: B,
                    links: e
                };
            break
        }
}
}
return g
}
_genSameDirEdgeGroups(A) {

    const g = C.Vector3.Z(1),
    I = [];
    return A.forEach(((A, C) => {

        const e = A.path;
        for (let A = 0; A < e.length; A++)
        if (e[A].normal.isParallel(g)  &&  e[A].curve.isLine()) {

            const g = e[A].curve.getStartTangent(),
            B = I.find((A => A.dir.isParallel(g, t.TubeParallelTolerance)));
            if (B) B.edges[C] ? B.edges[C].push(A) : B.edges[C] = [A];
            else {

                const e = [];
                e[C] = [A], I.push({

                    dir: g,
                    edges: e
                })
        }
}
})), I
}
_genEdgeNeedOffsetParallelTolerance(A, g, I, e, t, i, Q) {

    const E = I[A].path[g];
    let o = !1,
    s = E.singleDir;
    const r = B.MapManager.instance().particularRoutSetting.get(I[A].type),
    n = r ? r.minDistanceToWall * r.minDistanceToWall / 2 : 0,
    a = [];
    a[A] = [g];
    let D = Q ? Q.curve : E.curve,
    c = E.curve;
    for (let B = A; B < I.length; B++) {

        const E = B,
        r = I[B].path,
        h = t.edges[E];
        if (h  &&  (E   == =  A  ||  !r[0].beginContent))
        for (let B = 0; B < h.length; B++) {

            const t = h[B];
            if (E   == =  A  &&  t  <=  g) continue;
            const w = I[E].path[t],
            M = w.curve.getStartPt(),
            l = D.getProjectedPtBy(M),
            y = l.sqDistanceTo(M);
            if (s  &&  w.singleDir  &&  s.dot(w.singleDir) < 0  &&  M.subtracted(l).dot(s) < 0  &&  y > n) break;
            !s  &&  w.singleDir  &&  (s = w.singleDir);
            let d = !this._edgeCantMove(r, t);
            if (C.MathUtil.isNearlyBigger(y, i)) break;
            if (Q) {

                if (s  &&  l.subtracted(M).dot(s) < 0) break;
                if (d) break
            } else if (s  &&  d  &&  M.subtracted(l).dot(s) < 0  &&  y > n) break;
        const u = D  ! ==   c ? c.getProjectedPtBy(M) : void 0;
        if (u  &&  u.sqDistanceTo(M) > i) break;
        if (!this._checkMoveEdgesIsNearly(E, t, e, a)) break;
        if (d) D = w.curve, Q = w;
        else if (s) {

            let A = D.getProjectedPtBy(M),
            g = M.subtracted(A);
            s.dot(g) > 0  &&  (D = w.curve), A = c.getProjectedPtBy(M), g = M.subtracted(A), s.dot(g) < 0  &&  (c = w.curve)
        }
    a[E] ? a[E].push(t) : a[E] = [t], o = !0
}
}
return o  &&  Q  &&  s ? this._adjustJointLinkMoveEdges(I, e, a, Q, s) : o ? {

    collect: a,
    farCurve: D
} : void 0
}
_checkMoveEdgesIsNearly(A, g, I, C) {

    const e = C[A];
    if (e) {

        if (g - e[e.length - 1] > 2) return !1
    } else {

    if (g > 1) return !1;
    const e = I[A] ? I[A].group : void 0;
    if (void 0   == =  e  ||  !C[e]  ||  !C[e].length) return !1;
    const B = C[e].length,
    t = C[e][0],
    i = C[e][B - 1];
    if (0   == =  g) {

        if (void 0   == =  I[A].links.find((A => A  >=  t - 1  &&  A  <=  i + 1))) return !1
    } else if (void 0   == =  C[e].find((g => void 0  ! ==   I[A].links.includes(g)))) return !1
}
return !0
}
_adjustJointLinkMoveEdges(A, g, I, e, B) {

    const t = e.curve.getRange(),
    i = e.curve.clone();
    i.setRangeInfinit();
    let Q = !1;
    for (let C = 0; C < I.length; C++) {

        if (!I[C]) continue;
        const B = A[C].path;
        let t = I[C].findIndex((A => B[A]   == =  e));
        if (-1  ! ==   t) {

            if (C > 0  &&  0   == =  t) break;
            g.find((A => A  &&  A.group   == =  C  &&  A.links.includes(t)))  ||  (Q = !0);
            break
        }
}
for (let g = 0; g < I.length  &&  !Q; g++) {

    if (!I[g]) continue;
    const B = A[g].path,
    E = I[g];
    for (let A = 0; A < E.length; A++) {

        const g = E[A];
        if (B[g]   == =  e) continue;
        const I = B[g - 1],
        o = B[g + 1];
        let s = I  &&  C.MathAlg.Intersect.curve3ds(i, I.curve);
        if (s  &&  s.length > 0  &&  (s[0].param1 > t.max  ||  s[0].param1 < t.min)) {

            Q = !0;
            break
        }
    if (s = o  &&  C.MathAlg.Intersect.curve3ds(i, o.curve), s  &&  s.length > 0  &&  (s[0].param1 > t.max  ||  s[0].param1 < t.min)) {

        Q = !0;
        break
    }
}
if (Q) break
}
let E = e.curve;
if (!Q) {

    let g;
    for (let C = 0; C < I.length; C++) {

        if (!I[C]) continue;
        const t = A[C].path,
        i = I[C],
        Q = i.findIndex((A => t[A]   == =  e));
        - 1  ! ==   Q  &&  i.splice(Q, 1);
        for (let A = 0; A < i.length; A++) {

            const I = i[A];
            if (g) {

                const A = t[I].curve.getStartPt();
                g.curve.getProjectedPtBy(A).subtract(A).dot(B) > 0  &&  (g = t[I])
            } else g = t[I]
    }
}
g  &&  (E = g.curve)
}
return {

    collect: I,
    farCurve: E
}
}
_translateTubePath(A, g, I, e) {

    if (!g.length) return;
    const B = new i.AdjustRoute;
    g.forEach(((g, t) => {

        const i = A[t].path;
        for (let Q = 0; Q < g.length; Q++) {

            const E = g[Q],
            o = i[E],
            s = g.includes(E + 1) ? void 0 : i[E + 1],
            r = o.curve.getStartPt(),
            n = e.getProjectedPtBy(r).subtracted(r);
            if (!C.MathUtil.isNearlyEqual(n.getLength(), 0)) {

                if (0   == =  g[Q]) {

                    const g = I[t].group,
                    C = A[g].path,
                    e = I[t].links,
                    i = [],
                    Q = [];
                    e.forEach((A => {

                        const g = C[A];
                        g  &&  (g.curve.getEndPt().equals(o.curve.getStartPt()) ? i.push(g) : g.curve.getStartPt().equals(o.curve.getStartPt())  &&  Q.push(g))
                    })), o.curve.translate(n), i.forEach((A => B.linkCurves(A.curve, o.curve))), Q.forEach((A => {

                    B.linkCurves(A.curve.reverse(), o.curve), A.curve.reverse()
                }))
        } else {

        o.curve.translate(n);
        const A = i[E - 1];
        A  &&  B.linkCurves(A.curve, o.curve)
    }
s  &&  B.linkCurves(o.curve, s.curve)
}
}
}))
}
_edgeCantMove(A, g) {

    const I = C.Vector3.Z(1),
    e = A[g];
    let B = !0;
    const t = A[g - 1];
    t  &&  !t.normal.isParallel(I)  &&  t.normal.isParallel(e.curve.getStartTangent())  &&  (B = !1);
    const i = A[g + 1];
    return i  &&  !i.normal.isParallel(I)  &&  i.normal.isParallel(e.curve.getEndTangent())  &&  (B = !1), B
}
_isEdgeSameRoom(A, g) {

    return !!(A.rooms  &&  g.rooms  &&  A.rooms.some((A => g.rooms.includes(A))))
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.ConcealedWorkApi = void 0;
const C = I(1);
g.ConcealedWorkApi = class {

    addConcealedWork(A) {

        A.forEachLayer((A => {

            A.concealedWork  ||  A.addChild(new C.ConcealedWork)
        }))
}
removeTubeTrees(A, g) {

    const {

        concealedWork: I
    } = A.activeLayer;
if (!I) return;
let e;
switch (g) {

    case C.StrongElecComp.Type:
    e = I.strongElecTrees;
    break;
    case C.WeakElecComp.Type:
    e = I.weakElecTrees;
    break;
    case C.HotWaterComp.Type:
    e = I.hotWaterTrees;
    break;
    case C.ColdWaterComp.Type:
    e = I.coldWaterTrees;
    break;
    default:
    e = I.tubeTrees
}
if (!e.length) return;
const B = [];
A.forEachLayer((A => A.concealedWork  &&  B.push(A.concealedWork))), B.forEach((A => {

    const g = A.tubeTrees,
    I = e.filter((A => g.includes(A)));
    I.length  &&  A.removeTubeTree(I)
}))
}
removeLightTrees(A, g) {

    if (g) {

        const {

            concealedWork: A
        } = g;
    if (!A  ||  !A.lightTrees  ||  0   == =  A.lightTrees.length) return;
    A.removeLightTree(A.lightTrees)
} else A.forEachLayer((A => {

const {

    concealedWork: g
} = A;
g  &&  g.lightTrees  &&  0  ! ==   g.lightTrees.length  &&  g.removeLightTree(g.lightTrees)
}))
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.TubeTreeApi = void 0;
const C = I(0),
e = I(6),
B = I(2),
t = I(27),
i = I(1),
Q = I(28),
E = I(52);
class o extends Q.TreeApi {

    addNode(A, g) {

        const {

            nodes: I
        } = g;
    if (!this._checkNodeParams(I)) return !1;
    this._addConcealedWork(A);
    const C = I[0],
    e = I[I.length - 1];
    return C.content  &&  e.content ? this._connectContentWithContent(A, I) : (C.tube  ||  C.node)  &&  (e.tube  ||  e.node) ? this._connectTubeWithTube(A, I) : C.content  &&  (e.tube  ||  e.node) ? this._connectContentWithTube(A, I) : !(!C.tube  &&  !C.node  ||  !e.content)  &&  this._connectTubeWithContent(A, I)
}
addTreeNode(A, g) {

    const {

        root: I
    } = g;
if (!this._checkTreeNodeParams(I)) return !1;
this._addConcealedWork(A);
const C = this._createWholeTree(I);
if (!C) return !1;
const e = C.getPreOrderNodes(),
t = new B.SceneDecorator(A);
let Q;
e.some((A => {

    const g = A.getComponent(i.DeviceComp.Type);
    return Q = g  &&  g.id ? t.getContentCircuit(g.id) : void 0, Q
}));
const E = Q  &&  new B.CircuitDecorator(Q).getDiameter();
return this.changeDiameter(C, E), this._addTree(A, C), !0
}
_checkNodeParams(A) {

    const g = A.length;
    return !(g < 2)  &&  !A.slice(1, g - 1).some((A => A.content))
}
_checkTreeNodeParams(A) {

    return !!(A.content  &&  A.childNodes  &&  A.childNodes.length)  &&  !!this._isLeafNodeValid(A)
}
_isLeafNodeValid(A) {

    return A.childNodes  &&  A.childNodes.length ? A.childNodes.every((A => this._isLeafNodeValid(A))) : !!A.content
}
_connectTubeWithTube(A, g) {

    var I, C, e, t;
    const i = g[0],
    Q = g[g.length - 1],
    E = (null   == =  (I = i.tube)  ||  void 0   == =  I ? void 0 : I.tree)  ||  (null   == =  (C = i.node)  ||  void 0   == =  C ? void 0 : C.tree),
    o = (null   == =  (e = Q.tube)  ||  void 0   == =  e ? void 0 : e.tree)  ||  (null   == =  (t = Q.node)  ||  void 0   == =  t ? void 0 : t.tree);
    if (!E  ||  !o  ||  E   == =  o) return !1;
    const s = this._isTreeRootOrigin(E),
    r = this._isTreeRootOrigin(o);
    if (s  &&  r) return !1;
    let n, a;
    if (n = i.tube ? new B.TubeDecorator(i.tube).isJointTube() ? i.tube.startNode : i.tube.endNode  &&  this.insertBeforeNode(i.tube.endNode, {

        nodes: [i]
    }) : i.node, a = Q.tube ? new B.TubeDecorator(Q.tube).isJointTube() ? Q.tube.startNode : Q.tube.endNode  &&  this.insertBeforeNode(Q.tube.endNode, {

    nodes: [Q]
}) : Q.node, !n  ||  !a) return !1;
const D = this._createRootNode(g.slice(1, g.length - 1));
D  &&  (this._addTailNodes(D.nodes, n), n = D.end);
const c = {

    tree: E,
    node: n
},
h = {

    tree: o,
    node: a
},
w = this._getConnectionTrees(c, h);
if (!w) return !1;
const {

    anchorTreeTuple: M,
    mergedTreeTuple: l
} = w;
return this._mergeTree(M, l), !0
}
_connectContentWithTube(A, g) {

    var I, C;
    const e = g[0],
    t = g[g.length - 1],
    i = (null   == =  (I = t.tube)  ||  void 0   == =  I ? void 0 : I.tree)  ||  (null   == =  (C = t.node)  ||  void 0   == =  C ? void 0 : C.tree);
    if (!i) return !1;
    const Q = this._isContentOrigin(e.content),
    E = this._isTreeRootOrigin(i);
    if (Q  &&  E) return !1;
    const o = this._getExistTreeAndNode(A, e.content);
    if ((null  ==  o ? void 0 : o.tree)   == =  i) return !1;
    let s;
    if (s = t.tube ? new B.TubeDecorator(t.tube).isJointTube() ? t.tube.startNode : t.tube.endNode  &&  this.insertBeforeNode(t.tube.endNode, {

        nodes: [t]
    }) : t.node, !s) return !1;
const r = {

    tree: i,
    node: s
};
if (o) {

    const A = this._getConnectionTrees(o, r);
    if (!A) return !1;
    const I = this._createRootNode(g.slice(0, g.length - 1));
    I  &&  (this._addTailNodes(I.nodes, o.node), o.node = I.end);
    const {

        anchorTreeTuple: C,
        mergedTreeTuple: e
    } = A;
this._mergeTree(C, e)
} else {

const A = this._createRootNode(g.slice(0, g.length - 1).reverse());
if (!A) return !1;
if (this._addTailNodes(A.nodes, r.node), Q) {

    const g = A.end;
    this._arrangeTreeRoot(r.tree, g)
}
this.updateTree(r.tree)
}
return !0
}
_connectTubeWithContent(A, g) {

    var I, C;
    const e = g[0],
    t = g[g.length - 1],
    i = (null   == =  (I = e.tube)  ||  void 0   == =  I ? void 0 : I.tree)  ||  (null   == =  (C = e.node)  ||  void 0   == =  C ? void 0 : C.tree);
    if (!i) return !1;
    const Q = this._isTreeRootOrigin(i),
    E = this._isContentOrigin(t.content);
    if (Q  &&  E) return !1;
    const o = this._getExistTreeAndNode(A, t.content);
    if (i   == =  (null  ==  o ? void 0 : o.tree)) return !1;
    let s;
    if (s = e.tube ? new B.TubeDecorator(e.tube).isJointTube() ? e.tube.startNode : e.tube.endNode  &&  this.insertBeforeNode(e.tube.endNode, {

        nodes: [e]
    }) : e.node, !s) return !1;
const r = {

    tree: i,
    node: s
};
if (o) {

    const A = this._getConnectionTrees(r, o);
    if (!A) return !1;
    const I = this._createRootNode(g.slice(1));
    I  &&  (this._addTailNodes(I.nodes, r.node), r.node = I.end);
    const {

        anchorTreeTuple: C,
        mergedTreeTuple: e
    } = A;
this._mergeTree(C, e)
} else {

const A = this._createRootNode(g.slice(1));
if (!A) return !1;
if (this._addTailNodes(A.nodes, r.node), E) {

    const g = A.end;
    this._arrangeTreeRoot(r.tree, g)
}
this.updateTree(r.tree)
}
return !0
}
insertBeforeTube(A, g) {

    const I = A.startNode;
    I  &&  this.insertBeforeNode(I, g)
}
insertAfterTube(A, g) {

    const I = A.endNode;
    I  &&  this.insertAfterNode(I, g)
}
_addTree(A, g) {

    new t.TreeDecorator(g).getLocConcealedWorks(A).forEach((A => {

        A.addTubeTree(g)
    }))
}
updateTree(A) {

    this.buildTubes(A), super.updateTree(A)
}
lockTubeNodes(A, g, I) {

    I.getParentNode()   == =  g ? A.nodeIds = [g.id, I.id] : g.getParentNode()   == =  I  &&  (A.nodeIds = [I.id, g.id])
}
removeTube(A, g) {

    const {

        tree: I,
        nodes: C
    } = g;
if (!I) return;
if (!C.length) return I.removeTube(g), super.updateTree(I), [g];
const e = I.tubes,
t = new B.TubeDecorator(g),
Q = t.isJointTube(),
E = Q  &&  t.isMoreThanTwoForkJointTube(),
o = g.endNode,
s = new B.NodeDecorator(o).getBreakNodeDown();
if (!s) return;
const r = Q ? g.startNode.getParentNode() : g.startNode,
n = r  &&  new B.NodeDecorator(r).getBreakNodeUp();
if (!r  ||  !n) return;
const a = I.diameter,
D = this._getNewRootNode(s);
if (E  &&  s   == =  o) s.getChildNodes().forEach((g => {

    const I = new B.NodeDecorator(g).getBreakNodeDown();
    if (!I) return;
    const C = this._getNewRootNode(I),
    e = I.getParentNode();
    e  &&  e.removeChildNode(I);
    const t = this._createBranchTree(C);
    t  &&  (this.changeDiameter(t, a), this.updateTree(t), this.peelJointTube(I), this._addTree(A, t))
})), I.removeNode(s);
else {

    I.removeNode(s);
    const g = this._createBranchTree(D);
    g  &&  (this.changeDiameter(g, a), this.updateTree(g), this.peelJointTube(s), this._addTree(A, g))
}
if (I.removeNode(o), r  ! ==   n  &&  this._removeBetweenNodes(r, n), n.getComponent(i.DeviceComp.Type)) {

    const A = I.root   == =  n ? this._getNewRootNode(n) : void 0;
    I.removeNode(n), A  &&  this._updateTreeRoot(I, A)
}
return this.peelJointTube(n), !I.root  ||  I.root.isEmpty() ? this._removeTree(I) : this.updateTree(I), e.filter((A => !A.tree))
}
peelJointTube(A) {

    if (!A.getComponent(i.JointComp.Type)  ||  2  ! ==   A.getNumberOfLinks()) return;
    const g = new B.NodeDecorator(A).getLocatedTubes(!0);
    if (!g  ||  2  ! ==   g.length) return;
    const I = g[0].route,
    t = g[1].route;
    I.length   == =  t.length  &&  I.every(((A, g) => {

        const I = t[g];
        return A.getType()   == =  C.EN_GEO_ELEMENT_TYPE.EN_LINE_3D  &&  I.getType()   == =  C.EN_GEO_ELEMENT_TYPE.EN_LINE_3D  &&  A.isParallelTo(I, e.DefaultTolerance)
    }))  &&  this.peelNode(A)
}
buildTubes(A) {

    const g = A.tubes,
    I = new Map;
    g.forEach((A => {

        I.set(A.nodeIds.join(", "), A)
    }));
const C = A.getSegments().map((A => this._createTube(A))).filter((A => A)),
B = A.getJoints();
if (B.length) {

    const A = B.map((A => this._createTube([A]))).filter((A => A));
    C.push(...A)
}
const t = new Set(g),
Q = [];
C.forEach((A => {

    let g = I.get(A.nodeIds.join(", "));
    if (g  ||  (g = I.get(A.nodeIds.slice().reverse().join(", "))), g) g.nodeIds = A.nodeIds, !(A.route.length   == =  g.route.length  &&  A.route.every(((A, I) => 1   == =  A.equals(g.route[I], e.DefaultTolerance))))  &&  (g.route = A.route), t.delete(g);
    else {

        const g = new i.ConcealedWorkTube;
        g.nodeIds = A.nodeIds, g.route = A.route, Q.push(g)
    }
})), t.size  &&  A.removeTube(Array.from(t)), Q.length  &&  A.addTube(Q)
}
_createTube(A) {
}
changeDiameter(A, g) {

    A.diameter = g
}
mergeNode(A, g, I = !0) {

    const C = super.mergeNode(A, g, !1);
    if (!C) return;
    const e = C.tree;
    if (e) {

        const B = C   == =  A ? g : A;
        e.tubes.forEach((A => {

            const g = A.nodeIds.findIndex((A => A   == =  B.id));
            if (-1  ! ==   g) {

                const I = A.nodeIds.slice();
                I.splice(g, 1, C.id), A.nodeIds = I
            }
    })), I  &&  this.updateTree(C.tree)
}
return C
}
mirror(A, g) {

    const I = new E.TreeNodeApi;
    (Array.isArray(A) ? A : [A]).forEach((A => {

        const C = A.getPreOrderNodes();
        I.mirror(C, g), A.tubes.forEach((A => {

            A.route = A.route.map((A => A.clone().transform(g)))
        }))
}))
}
}
g.TubeTreeApi = o
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.LightWireToleranceEnum = g.TubeToleranceEnum = g.BuildingTolerance = g.DefaultTolerance = void 0, g.DefaultTolerance = 1e-6, g.BuildingTolerance = g.DefaultTolerance,
function(A) {

    A[A.MinTubeDistance = .005] = "MinTubeDistance", A[A.MinElecTubeDistance = .005] = "MinElecTubeDistance", A[A.MaxHalfJointTubeDistance = .1] = "MaxHalfJointTubeDistance", A[A.MinHalfJointTubeDistance = .005] = "MinHalfJointTubeDistance", A[A.MinWaterTubeDistance = .005] = "MinWaterTubeDistance", A[A.HalfWaterJointTubeDistance = .03] = "HalfWaterJointTubeDistance"
}(g.TubeToleranceEnum  ||  (g.TubeToleranceEnum = {
})),
function(A) {

    A[A.MinLightWireDistance = .005] = "MinLightWireDistance"
}(g.LightWireToleranceEnum  ||  (g.LightWireToleranceEnum = {
}))
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.MapOrth = void 0;
const C = I(0),
e = I(37),
B = I(4),
t = I(5),
i = I(3),
Q = I(38),
E = I(6);
class o extends e.BaseMapCreator {

    createMap() {

        return super.createMap(), this._setting.routeModel   == =  i.RouteModelEnum.Orth  &&  this.generatedNoAloneWallPath(), this._nodesMap
    }
createMapWithGroup() {

    const A = super.createMapWithGroup();
    return this._setting.routeModel   == =  i.RouteModelEnum.Orth  &&  this.generatedNoAloneWallPath(), A
}
generatedNoAloneWallPath() {

    const A = B.MapManager.instance(),
    g = A.layerInfo.get(this._layer.id);
    if (!g) return;
    const I = g => {

        const I = A.roomNeighbor.get(g);
        return I ? I.filter((A => A.openingLoop.length > 0)).length : 0
    },
C = new Map;
g.rooms.forEach((g => {

    const I = A.getRoomForward(A.floors.get(g), this._setting)   == =  i.AutoForwardEnum.Floor,
    e = this.generateWallPath(g, I);
    C.set(g, e)
})), g.rooms.forEach((g => {

const e = A.getRoomForward(A.floors.get(g), this._setting)   == =  i.AutoForwardEnum.Floor,
B = A.getRoomInnerCurves(g, e);
if (!B) return;
const Q = this.roomDeviceNodeMap.get(g),
E = C.get(g),
o = I(g);
if ((!Q  ||  0  ==  Q.length)  &&  o < 2) return;
Q  &&  Q.forEach((A => {

    if (!this.nodesMap.has(A.id)) return;
    let g = [A];
    A.type   == =  t.NodeTypeEnum.AvoidDevicePoint  &&  (g = this.getAvoidNodeLinks(A)), g.forEach((A => {

        const g = B.find((g => g.containsPoint(A.position)));
        g  &&  this._addPtRoute(A, g, B, E)
    })), this.addCrossWallPt(A, g)
}));
const s = A.roomNeighbor.get(g);
null  ==  s  ||  s.forEach((A => {

    const C = A.ids.find((A => A  ! ==   g)),
    e = C ? this.roomDeviceNodeMap.get(C) : void 0;
    !C  ||  I(C) < 2  &&  (!e  ||  0   == =  e.length)  ||  A.openingLoop.forEach((A => {

        if (A.length < 4) return;
        const I = [];
        if (A.forEach((A => {

            var C;
            const e = this._nodesMap.get(t.WiringNode.key(A));
            (null   == =  (C = null  ==  e ? void 0 : e.room)  ||  void 0   == =  C ? void 0 : C.id)   == =  g  &&  I.push(e)
        })), I.length < 2) return;
    const C = B.find((A => A.containsPoint(I[0].position)));
    C  &&  I.forEach((A => this._addPtRoute(A, C, B, E, !1)))
}))
})), C.set(g, E)
}))
}
_addPtRoute(A, g, I, e, Q = !0) {

    const o = g.getParamAt(A.position),
    s = g.getTangentAt(o),
    r = s.vecRotated(Math.PI / 2),
    n = [];
    [{

            x: 1,
            y: 0
        }, {

        x: 0,
        y: 1
    }].forEach((g => {

if (s.isParallel(g, E.BuildingTolerance)) return;
const I = r.dot(g) < 0 ? new C.Vector2(g).reverse() : g;
n.push(new C.Line2d(A.position, I, i.infiniteRange))
})), n.forEach((g => {

let i, E;
if (I.forEach((A => {

    const I = C.MathAlg.Intersect.curve2ds(A, g);
    I.length  &&  I[0].param2 > 0  &&  (void 0   == =  i  ||  i < I[0].param2)  &&  (i = I[0].param2, E = A)
})), !i  ||  !E) return;
g.setRange(0, i);
const o = [],
s = g.getPtAt(i),
r = E.getParamAt(s),
n = E.getTangentAt(r);
n.vecRotate(Math.PI / 2), o.push({

    param: i,
    normal: C.Vector3.XY(n)
}), e.forEach((A => {

const I = C.MathAlg.Intersect.curve2ds(A, g);
I.length  &&  o.push({

    param: I[0].param2,
    normal: C.Vector3.Z(1)
})
})), o.sort(((A, g) => A.param - g.param));
let a = A;
o.forEach((A => {

    const I = {

        position: C.Vector3.XY(g.getPtAt(A.param)),
        type: t.NodeTypeEnum.Default,
        normal: A.normal
    };
a = B.MapManager.instance().addPointToPath(I, this.nodesMap, a.id, t.NeighborTypeEnum.horizontalAndVertical)
})), Q  &&  this.addCrossWallPt(a), e.push(g)
}))
}
addCrossWallPt(A, g) {

    const I = B.MapManager.instance(),
    C = I.getWallFace(A);
    if (C  &&  A.room) {

        const e = I.roomNeighbor.get(A.room.id),
        B = null  ==  e ? void 0 : e.find((g => g.walls.some((g => {

            const I = g.leftCurve,
            C = g.rightCurve;
            return I.containsPoint(A.position)  ||  C.containsPoint(A.position)
        }))));
    if (!B) return;
    if ((null  ==  B ? void 0 : B.ids)  &&  I.isRoomChangeForward(B.ids[0], B.ids[1], this._setting)) {

        if ((new Q.WallFaceInfluenceProcess).calculateNodeInAvoidRange(A, C, !0)) return;
        I.ceilingRouteInfo.addNeighborRoomCrossWallNode(B, this.nodesMap, A.room.id, [A.position])
    }
const t = g ? g.map((A => A.position)) : [A.position];
I.ceilingRouteInfo.addNeighborRoomCrossWallNode(B, this.nodesMap, A.room.id, t)
}
}
generateWallPath(A, g) {

    const I = [],
    e = B.MapManager.instance(),
    i = e.getRoomInnerLoops(A, g);
    if (!i) return I;
    const Q = [];
    i.forEach((A => Q.push(...A.getAllCurves())));
    const o = A => {

        const g = A.getStartParam();
        let B, i;
        if (A.setRangeMaxInfinit(), Q.forEach((I => {

            const e = C.MathAlg.Intersect.curve2ds(I, A);
            e.length  &&  !C.MathUtil.isNearlySmallerOrEqual(e[0].param2, g)  &&  (void 0   == =  B  ||  B > e[0].param2)  &&  (B = e[0].param2, i = I)
        })), !B  ||  !i) return;
    const E = [];
    A.setRange(g, B);
    const o = A.getPtAt(B),
    s = i.getParamAt(o),
    r = i.getTangentAt(s);
    r.vecRotate(Math.PI / 2), E.push({

        param: B,
        normal: C.Vector3.XY(r)
    }), I.forEach((g => {

    const I = C.MathAlg.Intersect.curve2ds(g, A);
    I.length  &&  E.push({

        param: I[0].param2,
        normal: C.Vector3.Z(1)
    })
})), E.sort(((A, g) => A.param - g.param));
let n = this._nodesMap.get(t.WiringNode.key(A.getPtAt(g)));
E.forEach((g => {

    const I = {

        position: C.Vector3.XY(A.getPtAt(g.param)),
        type: t.NodeTypeEnum.Default,
        normal: g.normal
    };
n = e.addPointToPath(I, this.nodesMap, null  ==  n ? void 0 : n.id, t.NeighborTypeEnum.horizontalAndVertical)
})), I.push(A)
},
s = [{

        x: 1,
        y: 0
    }, {

    x: 0,
    y: 1
}];
return i.forEach((A => {

    if (!A.isAnticlockwise()) return;
    const g = A.getAllCurves();
    for (let A = 0, I = g.length - 1; A < g.length; I = A++) {

        const e = g[I].getEndTangent(),
        B = g[A].getStartTangent();
        if (e.angleTo(B) > Math.PI) {

            if (g[A].isLine()) {

                const I = g[A].getStartTangent();
                if (s.some((A => I.isParallel(A, E.BuildingTolerance)))) {

                    const e = new C.Line2d(g[A].getStartPt(), I.reverse(), [0, 1]);
                    o(e)
                }
        }
    if (g[I].isLine()) {

        const A = g[I].getEndTangent();
        if (s.some((g => A.isParallel(g, E.BuildingTolerance)))) {

            const e = new C.Line2d(g[I].getEndPt(), A, [0, 1]);
            o(e)
        }
}
}
}
})), I
}
}
g.MapOrth = o
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.InfluenceProcess = void 0;
const C = I(0),
e = I(2),
B = I(1),
t = I(3),
i = I(4);
g.InfluenceProcess = class {

    _getInfluenceObj(A) {

        let g = i.MapManager.instance().influenceCollector.getInfluenceObj(A);
        return g  ||  (g = i.MapManager.instance().influenceCollector.addInfluenceObj(A)), g
    }
_getBeginPt(A) {

    return A.begin - A.beginOff
}
_getEndPt(A) {

    return A.end + A.endOff
}
_getSafeDistance(A, g) {

    if (!g  ||  A   == =  g) return this._getOffsetUnit(A);
    const I = i.MapManager.instance().publicRouteSetting;
    switch (A) {

        case B.StrongElecComp.Type:
        return g   == =  B.WeakElecComp.Type ? I.strongAndWeakElecSafeDistance : I.waterAndElecSafeDistance;
        case B.WeakElecComp.Type:
        return g   == =  B.StrongElecComp.Type ? I.strongAndWeakElecSafeDistance : I.waterAndElecSafeDistance;
        case B.HotWaterComp.Type:
        case B.ColdWaterComp.Type:
        return g   == =  B.StrongElecComp.Type  ||  g   == =  B.WeakElecComp.Type ? I.waterAndElecSafeDistance : 0;
        default:
        return this._getOffsetUnit(A)
    }
}
_getRouteType(A) {

    switch (A) {

        case B.StrongElecComp.Type:
        return t.BranchTypeEnum.StrongSocket;
        case B.WeakElecComp.Type:
        return t.BranchTypeEnum.WeakSocket;
        case B.ColdWaterComp.Type:
        case B.HotWaterComp.Type:
        return t.BranchTypeEnum.Water;
        default:
        return t.BranchTypeEnum.StrongSocket
    }
}
_getOffsetUnit(A) {

    const g = i.MapManager.instance().particularRoutSetting.get(this._getRouteType(A));
    return (null  ==  g ? void 0 : g.offsetUnit)  ||  0
}
_addAvoidSection(A, g) {

    for (let I = 0; I < A.length; I++) {

        const C = A[I];
        if (!C) continue;
        const e = this._getBeginPt(g),
        B = this._getEndPt(g),
        t = this._getBeginPt(C),
        i = this._getEndPt(C);
        B > t  &&  e < i  &&  (A[I] = void 0, g.begin = C.begin < g.begin ? C.begin : g.begin, g.end = C.end > g.end ? C.end : g.end, g.beginOff = e > t ? g.begin - t : g.begin - e, g.endOff = B > i ? B - g.end : i - g.end, g.blockDistance = g.blockDistance < C.blockDistance ? g.blockDistance : C.blockDistance)
    }
A.push(g)
}
_getTubeDefaultDiameter(A) {

    switch (A) {

        case B.StrongElecComp.Type:
        return B.TubeDiameterEnum.D20;
        case B.WeakElecComp.Type:
        return B.TubeDiameterEnum.D16;
        case B.ColdWaterComp.Type:
        case B.HotWaterComp.Type:
        return B.TubeDiameterEnum.D25;
        default:
        return B.TubeDiameterEnum.D20
    }
}
getWaterJointPositionRelation(A, g, I) {

    const Q = i.MapManager.instance().getAvoidObjsOnFace(I.id);
    if (!Q  ||  !Q.curve) return;
    if (new e.ContentDecorator(A).isColdHotWater()) {

        const I = g   == =  t.BranchTypeEnum.ColdWater ? C.Vector3.X(-1) : C.Vector3.X(1);
        return A.flip  &&  I.reverse(), I.vecRotate(C.Vector3.Z(1), -A.ZRotation * Math.PI / 180), Q.curve.getParamAt(A) - Q.curve.getParamAt(I.added(A))
    }
const E = g   == =  t.BranchTypeEnum.ColdWater ? B.HotWaterComp.Type : B.ColdWaterComp.Type,
o = Q.avoidContents.get(E);
if (!o) return;
const s = new C.Vector3(A);
let r;
for (let g = 0; g < o.length; g++) {

    const I = o[g].content;
    I  &&  C.MathUtil.isNearlyEqual(A.z, I.z, t.userInputTolerance)  &&  (!r  ||  s.distanceTo(r) > s.distanceTo(I))  &&  (r = I)
}
return r ? Q.curve.getParamAt(A) - Q.curve.getParamAt(r) : void 0
}
_keepDeviceLink(A) {

    if (A[0].beginContent  &&  A[0].beginPosition) {

        const g = A[0],
        I = g.curve.getStartPt(),
        B = new e.ContentDecorator(g.beginContent).getContentBox(!0);
        B  &&  !B.containsPoint(I)  &&  (A.splice(0, 0, {

            curve: new C.Line3d(g.beginPosition, g.curve.getStartPt()),
            normal: g.normal,
            beginContent: g.beginContent,
            beginPosition: g.beginPosition,
            rooms: g.rooms
        }), g.beginContent = void 0, g.beginPosition = void 0)
}
const g = A.length - 1;
if (A[g].endContent  &&  A[g].endPosition) {

    const I = A[g],
    B = I.curve.getEndPt(),
    t = new e.ContentDecorator(I.endContent).getContentBox(!0);
    t  &&  !t.containsPoint(B)  &&  (A.push({

        curve: new C.Line3d(I.curve.getEndPt(), I.endPosition),
        normal: I.normal,
        endContent: I.endContent,
        endPosition: I.endPosition,
        rooms: I.rooms
    }), I.endContent = void 0, I.endPosition = void 0)
}
}
_getEdgeWallFace(A) {

    if (!A.rooms) return;
    const g = A.curve.getStartPt(),
    I = A.curve.getEndPt(),
    e = i.MapManager.instance();
    let B;
    return A.rooms.forEach((A => {

        const t = e.floors.get(A),
        i = t  &&  t.roomInfos[0].spaceInfos.find((A => A.floors.includes(t))),
        Q = (null  ==  i ? void 0 : i.structureFaces)  ||  [];
        for (let A = 0; A < Q.length; A++) {

            const e = Q[A].worldRawPath2d.outer.find((A => C.MathUtil.isNearlyBigger(A.getLength(), 0)));
            if (e  &&  e.containsPoint(g)  &&  e.containsPoint(I)) {

                B = Q[A];
                break
            }
    }
})), B
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.PointToPointMap = void 0;
const C = I(0),
e = I(37),
B = I(4),
t = I(5),
i = I(3);
class Q extends e.BaseMapCreator {

    createMap() {

        return super.createMap(), this._roomDeviceNodeMap.forEach(((A, g) => {

            this._buildRoomInnerEdges(A, g)
        })), this._nodesMap
}
createMapWithGroup() {

    const A = super.createMapWithGroup();
    return this._roomDeviceNodeMap.forEach(((A, g) => {

        this._buildRoomInnerEdges(A, g)
    })), A
}
_buildRoomInnerEdges(A, g) {

    const I = B.MapManager.instance(),
    C = I.getRoomForward(I.floors.get(g), this._setting)   == =  i.AutoForwardEnum.Floor,
    e = B.MapManager.instance().getRoomInnerPaths(g, C);
    if (e) {

        const I = B.MapManager.instance().roomNeighbor.get(g),
        t = C  &&  this._setting.crossRoomType   == =  i.CrossRoomTypeEnum.Door,
        Q = [],
        E = A => {

            A.forEach((A => {

                var I;
                const C = this._nodesMap.get(A);
                C  &&  (null   == =  (I = C.room)  ||  void 0   == =  I ? void 0 : I.id)   == =  g  &&  Q.push(C)
            }))
    };
null  ==  I  ||  I.forEach((A => {

    t ? E(A.floorNeighbor.crossOpeningNodes) : C ? E(A.floorNeighbor.crossWallNodes) : A.ceilingNeighbor  &&  E(A.ceilingNeighbor.crossWallNodes)
})), Q.push(...A), this._buildNeighbors(Q, e, this._nodesMap)
}
if (this._setting.crossByWallCheck) {

    const I = A.map((A => A.position));
    B.MapManager.instance().addNeighborRoomCrossNode(I, g, this._nodesMap, this._setting.forward   == =  i.AutoForwardEnum.Floor)
}
}
_buildNeighbors(A, g, I) {

    const e = [];
    g.forEach((A => e.push(...A.getAllCurves())));
    const t = this.getValidLinkNodes(A, this.nodesMap);
    for (let A = 0; A < t.length; A++) {

        const i = t[A];
        for (let Q = A + 1; Q < t.length; Q++) {

            const A = t[Q],
            E = new C.Line2d(i.position, A.position),
            o = [];
            e.forEach((A => {

                const g = C.MathAlg.CalculateIntersect.curve2ds(A, E);
                if (g.length > 0  &&  !g[0].isOverlap) {

                    const I = g[0];
                    if (o.some((A => A.point.equals(I.point)))) return;
                    o.push({

                        wall: A,
                        param: I.param2,
                        paramW: I.param1,
                        point: I.point
                    })
            }
    }));
const s = !!g.find((A => C.MathAlg.PositionJudge.ptToPolygon(E.getMidPt(), A)   == =  C.MathAlg.PtLoopPositonType.IN));
(0  ! ==   o.length  ||  s)  &&  (o.sort(((A, g) => A.param - g.param)), o.length > 2 ? this._addIntersectEdge(i, A, o, I) : (0   == =  o.length  ||  this._checkDirValid(E.getDirection(), o[0].wall, o[0].param))  &&  B.MapManager.instance().addNeighbor(i, A, I))
}
}
}
_addIntersectEdge(A, g, I, e) {

    const B = new C.Line2d(A.position, g.position);
    for (let C = this._checkDirValid(B.getDirection(), I[0].wall, I[0].param) ? 0 : 1; C < I.length - 1; C  +=  2) {

        const B = I[C].wall,
        i = I[C + 1].wall;
        if (0   == =  C) this._addNeighbor(A, B, i, e);
        else if (C   == =  I.length - 2) this._addNeighbor(g, i, B, e);
        else {

            const A = I[C].wall,
            g = A.getStartPt(),
            Q = e.get(t.WiringNode.key(g));
            Q  &&  this._addNeighbor(Q, B, i, e);
            const E = A.getStartPt(),
            o = e.get(t.WiringNode.key(E));
            o  &&  this._addNeighbor(o, B, i, e)
        }
}
}
_checkDirValid(A, g, I) {

    const e = g.getTangentAt(I  ||  0).vecRotate(Math.PI / 2);
    return C.MathUtil.isNearlyBiggerOrEqual(A.dot(e), 0)
}
_addNeighbor(A, g, I, e) {

    const i = I.getStartPt(),
    Q = e.get(t.WiringNode.key(i));
    if (Q) {

        const I = new C.Vector2(Q.position).subtracted(i);
        this._checkDirValid(I, g)  &&  B.MapManager.instance().addNeighbor(A, Q, e)
    }
const E = I.getEndPt(),
o = e.get(t.WiringNode.key(E));
if (o) {

    const I = new C.Vector2(o.position).subtracted(i);
    this._checkDirValid(I, g)  &&  B.MapManager.instance().addNeighbor(A, o, e)
}
}
}
g.PointToPointMap = Q
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.ConvertTo3D = void 0;
const C = I(0),
e = I(5),
B = I(4),
t = I(3),
i = I(17),
Q = I(22),
E = I(2),
o = I(12);
g.ConvertTo3D = class {

    constructor(A, g, I) {

        this._paths = A, this._setting = g, this._type = I
    }
compute() {

    var A;
    const g = [],
    I = this._type   == =  t.BranchTypeEnum.ColdWater  ||  this._type   == =  t.BranchTypeEnum.HotWater;
    for (let C = 0; C < this._paths.length; C++) {

        const e = this._paths[C];
        if (!I  ||  new E.ContentDecorator(null   == =  (A = e[0])  ||  void 0   == =  A ? void 0 : A.content).isColdWaterValve()) {

            const A = this._calcDirectConnection(e);
            if (A) {

                g.push(A);
                continue
            }
    }
const B = this.simplifyNodes(e),
t = this._calcOffsetEdges(B),
i = this._genProjectEdges(t),
Q = this._mergeEdges(i);
g.push(Q)
}
return g
}
computeInventoryData(A) {

    const g = [];
    return A.map((A => {

        const I = [];
        for (let g = 0, C = 1; C < A.length; g = C++) {

            const e = A[g].neighbors.get(A[C].id);
            e  &&  e.inventoryEdge  &&  I.push({

                curve: e.inventoryEdge,
                normal: A[g].normal,
                inventoryData: !0
            })
    }
I.length  &&  (A[0].content  &&  (I[0].beginContent = A[0].content), A[A.length - 1].content  &&  (I[I.length - 1].endContent = A[A.length - 1].content), g.push(I))
})), g
}
simplifyNodes(A) {

    if (!A.length) return [];
    const g = new o.AdjustRoute,
    I = [A[0]];
    let B, t = A[0];
    const i = (A, I, C) => {

        const B = C.getParamAt(A.position),
        t = C.clone();
        g.setCurveStartRange(t, B, C.getRange());
        const i = new e.WiringNodeNeighbor(A, I.position, e.NeighborTypeEnum.normal, t);
        A.neighbors.set(I.id, i);
        const Q = new e.WiringNodeNeighbor(I, A.position, e.NeighborTypeEnum.normal, t.reversed());
        I.neighbors.set(A.id, Q)
    },
Q = A.length;
for (let g = 1, E = g + 1; E < Q; g = E++) {

    const Q = A[g].neighbors.get(A[g - 1].id),
    o = A[g].neighbors.get(A[E].id);
    Q  &&  o  &&  A[g - 1].room   == =  A[E].room  &&  !Q.hasFlag(e.NeighborTypeEnum.avoidOpening | e.NeighborTypeEnum.avoidOpeningEx)  &&  !o.hasFlag(e.NeighborTypeEnum.avoidOpening | e.NeighborTypeEnum.avoidOpeningEx)  &&  C.MathAlg.CurveCurveColinear.curve2ds(Q.edge, o.edge) ? B = o.edge : (B  &&  t  ! ==   A[g - 1]  &&  i(t, A[g], B), t = A[g], I.push(A[g]))
}
return B  &&  t  ! ==   A[Q - 2]  &&  i(t, A[Q - 1], B), I.push(A[Q - 1]), I
}
_mergeEdges(A) {

    if (A.length < 2) return A;
    const g = new o.AdjustRoute,
    I = [A[0]];
    for (let e = 1; e < A.length; e++) {

        let B = I[I.length - 1];
        const Q = A[e];
        if (C.MathUtil.isNearlyEqual(B.curve.getLength(), 0)) Q.beginContent = B.beginContent, Q.beginPosition = B.beginPosition, I.pop(), I.push(Q);
        else if (C.MathUtil.isNearlyEqual(Q.curve.getLength(), 0)) B.endContent = Q.endContent, B.endPosition = Q.endPosition;
        else {

            let A = !0;
            !B.rooms  ||  !Q.rooms  ||  B.rooms.length   == =  Q.rooms.length  &&  B.rooms.every((A => Q.rooms.includes(A)))  ||  (A = !B.singleDir  &&  !Q.singleDir  ||  void 0  ! ==   B.singleDir  &&  void 0  ! ==   Q.singleDir  &&  B.singleDir.dot(Q.singleDir) > 0);
            const e = B.curve.clone();
            e.setRangeInfinit(), A  &&  C.MathAlg.CurveCurveColinear.curve3ds(Q.curve, B.curve, new C.Tolerance(t.TubeParallelTolerance))  ||  e.containsPoint(Q.curve.getEndPt(), i.TubeToleranceEnum.MinTubeDistance) ? this._mergeColinearEdge(B, Q) : (B.curve.getEndPt().equals(Q.curve.getStartPt())  ||  g.linkCurves(B.curve, Q.curve, Q.curve.getLength()), I.push(Q))
        }
}
return I
}
_mergeColinearEdge(A, g) {

    const I = A.curve.getParamAt(g.curve.getEndPt());
    I < A.curve.getStartParam()  &&  (A.singleDir = g.singleDir, A.normal = g.normal);
    const C = new o.AdjustRoute;
    C.setCurveEndRange(A.curve, I), C.mergeEdgeInfo(A, g)
}
_genProjectEdges(A) {

    const g = A[0].node.content,
    I = A[A.length - 1].node.content;
    if (!g  &&  !I) return [];
    for (let g = 0; g < A.length; g++) {

        const I = A[g],
        i = A[g + 1];
        let Q = 0,
        E = C.Vector3.Z(1),
        o = B.MapManager.instance().getNodeForward(I.node, this._setting);
        const s = i  &&  B.MapManager.instance().getNodeForward(i.node, this._setting);
        o  ! ==   s  &&  (null  ==  i ? void 0 : i.node.room)  &&  (o = B.MapManager.instance().isPtInRoom(new C.Vector2(I.node.position), i.node.room) ? s : t.AutoForwardEnum.Ceiling);
        const r = o   == =  t.AutoForwardEnum.Ceiling;
        if (I.node.room) {

            const A = B.MapManager.instance().getLayerHByNode(I.node);
            Q = A ? A.slabH : 0, A  &&  r  &&  (Q  +=  A.layerH - this._setting.offsetToForwardFace, E = C.Vector3.Z(-1)), I.projectH = Q, I.edgeFlag  &&  I.edgeFlag & e.NeighborTypeEnum.avoidOpening ? (Q = I.node.position.z + ((null  ==  A ? void 0 : A.slabH)  ||  0), E = I.node.normal) : I.edgeFlag  &&  I.edgeFlag & e.NeighborTypeEnum.avoidOpeningEx  &&  (r  ||  (Q = A ? A.slabH + A.layerH - this._setting.offsetToForwardFace : 0, E = C.Vector3.Z(-1)))
        }
    if (I.edge)
    if (C.MathUtil.isNearlyEqual(I.edge.getLength(), 0)  &&  I.edgeFlag  &&  I.edgeFlag & e.NeighborTypeEnum.avoidOpening) I.edge3d = new C.Line3d(I.node.position, i.node.position);
    else {

        const A = C.Plane.makePlaneByPointNormal(C.Vector3.Z(Q), C.Vector3.Z(1));
        I.edge3d = A.getCurve3d(I.edge)
    }
I.normal = E
}
return this._calcProjectEdges(A, this._setting.forward   == =  t.AutoForwardEnum.Ceiling)
}
_calcProjectEdges(A, g = !0) {

    var I;
    const t = [],
    i = g ? C.Vector3.Z(-1) : C.Vector3.Z(1);
    for (let g = 0; g < A.length; g++) {

        const C = A[g],
        Q = A[g - 1],
        E = C.node,
        o = C.edge3d,
        s = C.normal  ||  i,
        r = null   == =  (I = E.room)  ||  void 0   == =  I ? void 0 : I.id,
        {

            beginOffset: n,
            project: a,
            endOffset: D
        } = this._calcProjectAndOffsetCurve(C, Q),
    c = A[g].edgeFlag,
    h = !!c  &&  !!(c & e.NeighborTypeEnum.avoidOpening),
    w = this._getProjectOffsetDir(A, g, n  ||  D);
    if (n  &&  t.push({

        curve: n.clone(),
        normal: (null  ==  Q ? void 0 : Q.normal)  ||  i,
        singleDir: w,
        rooms: r ? [r] : void 0
    }), a) {

    let A = E.normal;
    !E.content  &&  E.room  &&  (A = B.MapManager.instance().getPtNormal(a.getStartPt(), E.room.id)), t.push({

        curve: a.clone(),
        normal: A,
        singleDir: w,
        rooms: r ? [r] : void 0
    })
}
if (D  &&  t.push({

    curve: D,
    normal: s,
    singleDir: w,
    rooms: r ? [r] : void 0
}), o) {

const I = A[g + 1],
e = [];
r  &&  e.push(r), I  &&  I.node.room  &&  I.node.room  ! ==   E.room  &&  e.push(I.node.room.id);
const B = o.getStartTangent();
t.push({

    curve: o,
    normal: h ? E.normal : s,
    singleDir: C.avoidDir ? this._getTubeOrthOffDir(B, C.avoidDir) : this._checkOffsetDir(A, g),
    rooms: e.length ? e : void 0
})
}
}
if (t.length > 0) {

    if (A[0].node.type   == =  e.NodeTypeEnum.DevicePoint  ||  A[0].node.type   == =  e.NodeTypeEnum.AvoidDevicePoint) {

        const g = A[0].node.content;
        t[0].beginContent = g, t[0].beginPosition = t[0].curve.getStartPt()
    }
if (A[A.length - 1].node.type   == =  e.NodeTypeEnum.DevicePoint  ||  A[A.length - 1].node.type   == =  e.NodeTypeEnum.AvoidDevicePoint) {

    const g = A[A.length - 1].node.content;
    t[t.length - 1].endContent = g, t[t.length - 1].endPosition = t[t.length - 1].curve.getEndPt()
}
}
return t
}
_calcProjectAndOffsetCurve(A, g) {

    let I, t, i;
    const Q = A.node;
    if ((null  ==  g ? void 0 : g.edge3d)  &&  A.edge3d) {

        const E = g.edge3d.getEndPt(),
        o = A.edge3d.getStartPt();
        if (!E.equals(o)) {

            let s = E,
            r = o,
            n = Q.position;
            if (A.node.room) {

                let I;
                if (g.edgeFlag  &&  g.edgeFlag & e.NeighborTypeEnum.WallPipe ? I = g.edge : A.edgeFlag  &&  A.edgeFlag & e.NeighborTypeEnum.WallPipe  &&  (I = A.edge), I) {

                    const g = B.MapManager.instance().getRoomInnerCurves(A.node.room.id)  ||  [];
                    for (let A = 0; A < g.length; A++) {

                        const e = C.MathAlg.Intersect.curve2ds(I, g[A]);
                        if (e.length > 0) {

                            n = e[0].point;
                            break
                        }
                }
        }
}
C.MathUtil.isNearlyEqual(E.z, o.z)  ||  (s = new C.Vector3({

    x: n.x,
    y: n.y,
    z: E.z
}), r = new C.Vector3({

x: n.x,
y: n.y,
z: o.z
}), I = new C.Line3d(s, r)), s.equals(E)  ||  (t = new C.Line3d(E, s)), r.equals(o)  ||  (i = new C.Line3d(r, o))
}
} else if (A.edge3d) {

let g = Q.position.clone();
if (Q.type   == =  e.NodeTypeEnum.DevicePoint  ||  Q.type   == =  e.NodeTypeEnum.AvoidDevicePoint) {

    const e = A.edge3d.getStartPt(),
    t = Q.content ? B.MapManager.instance().getLayerInfoByContent(Q.content) : B.MapManager.instance().getLayerHByNode(Q);
    t  &&  (g.z  +=  t.slabH);
    let E = g;
    C.MathUtil.isNearlyEqual(g.z, e.z)  ||  (E = new C.Vector3({

        x: g.x,
        y: g.y,
        z: e.z
    }), I = new C.Line3d(g, E)), E.equals(e)  ||  (i = new C.Line3d(E, e))
} else {

const e = A.edge3d.getStartPt();
if (A.projectH  &&  !C.MathUtil.isNearlyEqual(A.projectH, e.z)) {

    const B = new C.Vector3({

        x: e.x,
        y: e.y,
        z: A.projectH
    });
I = new C.Line3d(B, g)
}
}
} else if (null  ==  g ? void 0 : g.edge3d) {

let A = Q.position.clone();
if (Q.type   == =  e.NodeTypeEnum.DevicePoint  ||  Q.type   == =  e.NodeTypeEnum.AvoidDevicePoint) {

    const e = g.edge3d.getEndPt(),
    i = Q.content ? B.MapManager.instance().getLayerInfoByContent(Q.content) : B.MapManager.instance().getLayerHByNode(Q);
    i  &&  (A.z  +=  i.slabH);
    let E = A;
    C.MathUtil.isNearlyEqual(A.z, e.z)  ||  (E = new C.Vector3({

        x: A.x,
        y: A.y,
        z: e.z
    }), I = new C.Line3d(E, A)), E.equals(e)  ||  (t = new C.Line3d(e, E))
}
}
return {

    beginOffset: t,
    project: I,
    endOffset: i
}
}
_calcOffsetEdges(A) {

    let g = this._setting.minDistanceToWall;
    const I = A.map((A => !A.normal.isParallel(C.Vector3.Z(1)))),
    B = [];
    for (let Q = 0; Q < A.length; Q++) {

        const E = A[Q],
        o = A[Q - 1],
        s = A[Q + 1],
        r = [],
        n = o  &&  E.getDirectionToNeighbor(o.id),
        a = s  &&  E.getDirectionToNeighbor(s.id);
        n  &&  r.push(n), a  &&  r.push(a);
        const D = I[Q]  &&  this._checkNeedOffset(A, Q),
        c = B.length ? B[B.length - 1] : void 0;
        let h = D ? this._getNodeOffset(E, r, g) : C.Vector2.O();
        const w = new C.Vector2(E.position).added(h);
        if (c  &&  !1   == =  I[Q - 1]) this._adjustNodeNotAloneWallOffset(c, B[B.length - 2], {

            node: E,
            pos: w,
            offset: h
        });
    else if (c  &&  this._setting.routeModel  ! ==   t.RouteModelEnum.PtToPt  &&  !w.equals(c.pos, i.BuildingTolerance)  &&  I[Q]) {

        const A = c.node  &&  E.neighbors.get(c.node.id),
        g = null  ==  A ? void 0 : A.edge;
        if (g  &&  g.isLine2d()  &&  !g.getDirection().isParallel(w.subtracted(c.pos), i.BuildingTolerance)) {

            const I = c.offset,
            C = g.getDirection().vecRotate(Math.PI / 2),
            t = C.multiplied(C.dot(h)),
            i = C.multiplied(C.dot(I));
            let Q, o;
            A  &&  A.hasFlag(e.NeighborTypeEnum.avoidOpening) ? t.getSqLength() > i.getSqLength() ? (Q = w.subtracted(t).added(i), o = E) : (Q = c.pos.subtracted(i).added(t), o = c.node) : t.getSqLength() > i.getSqLength() ? (Q = c.pos.subtracted(i).added(t), o = c.node) : (Q = w.subtracted(t).added(i), o = E), B.push({

                node: o,
                pos: Q,
                offset: h
            })
    }
}
B.push({

    node: E,
    pos: w,
    offset: h
})
}
const Q = [];
if (!B.length) return Q;
for (let A = 0, I = A + 1; I < B.length; A = I++) {

    const e = B[A],
    t = B[I],
    i = e.node  &&  t.node  &&  e.node.neighbors.get(t.node.id),
    E = i ? i.flag : 0;
    if (e.node.room  ! ==   t.node.room  &&  this._crossRoomNeedSplit(e, t, Q, g, E)) continue;
    const o = e.node.avoidDir  ||  t.node.avoidDir;
    let s;
    if (i  &&  !i.edge.isLine()) {

        const A = i.edge;
        s = C.Arc2d.makeArcByStartEndPoints(A.getCenter(), e.pos, t.pos, A.isCCW())
    } else s = new C.Line2d(e.pos, t.pos);
Q.push({

    node: e.node,
    edgeFlag: E,
    avoidDir: o,
    edge: s
})
}
return Q.push({

    node: B[B.length - 1].node
}), Q
}
_crossRoomNeedSplit(A, g, I, e, i) {

    if (!A.node.room  ||  !g.node.room) return !1;
    if (C.MathUtil.isNearlyBiggerOrEqual(A.node.normal.dot(g.node.normal), 0)) return !1;
    const Q = new C.Line2d(A.pos, g.pos),
    E = A => {

        const g = B.MapManager.instance().getRoomForward(A.room, this._setting),
        I = B.MapManager.instance().getRoomInnerCurves(A.room.id, g   == =  t.AutoForwardEnum.Floor);
        return null  ==  I ? void 0 : I.filter((g => g.containsPoint(A.position)))
    },
o = A => {

    const g = B.MapManager.instance().getRoomForward(A, this._setting),
    I = B.MapManager.instance().getRoomInnerCurves(A.id, g   == =  t.AutoForwardEnum.Floor),
    e = null  ==  I ? void 0 : I.find((A => C.MathAlg.Intersect.curve2ds(Q, A).length));
    if (e) return C.MathAlg.Intersect.curve2ds(Q, e)[0].point
},
s = (A, g) => {

    const I = A.getParamAt(g.node.position),
    C = A.getParamAt(g.pos),
    B = A.getRange();
    return !!B.containsPoint(C)  &&  (C > I  &&  B.max - C < e  ||  C < I  &&  C - B.min < e)
},
r = E(A.node);
if (!r  ||  !r.length) return !1;
if (1  ==  r.length) {

    if (s(r[0], A)) {

        const e = o(g.node.room);
        if (!e) return !1;
        let B = new C.Line2d(A.pos, e);
        const t = C.Vector3.XY(A.offset.reversed());
        return I.push({

            node: A.node,
            edgeFlag: i,
            avoidDir: t,
            edge: B
        }), B = new C.Line2d(e, g.pos), I.push({

        node: g.node,
        edge: B
    }), !0
}
} else {

const e = E(g.node);
if (e  &&  1   == =  e.length  &&  s(e[0], g)) {

    const e = o(A.node.room);
    if (!e) return !1;
    let B = new C.Line2d(A.pos, e);
    I.push({

        node: A.node,
        edge: B
    }), B = new C.Line2d(e, g.pos);
const t = C.Vector3.XY(A.offset.reversed());
return I.push({

    node: g.node,
    edgeFlag: i,
    avoidDir: t,
    edge: B
}), !0
}
}
return !1
}
_adjustNodeNotAloneWallOffset(A, g, I) {

    if (!g  &&  !I) return A;
    const e = g => {

        if (g.offset.isZero()) return;
        const I = A.node.neighbors.get(g.node.id);
        if (I  &&  I.edge.isLine2d()) {

            const A = I.edge.getDirection(),
            C = A.vecRotated(Math.PI / 2);
            return {

                dir: A,
                off: C.multiplied(C.dot(g.offset))
            }
    }
};
let B;
const t = g  &&  e(g),
i = I  &&  e(I);
if (t  &&  i) {

    const A = new C.Line2d(t.off, t.off.added(t.dir)),
    g = new C.Line2d(i.off, i.off.added(i.dir));
    A.setRangeInfinit(), g.setRangeInfinit();
    const I = C.MathAlg.Intersect.curve2ds(A, g);
    I.length > 0  &&  (B = I[0].point)
} else {

const A = t  ||  i;
B = A  &&  A.off
}
return A.offset = B  ||  C.Vector2.O(), A.pos = A.offset.added(A.node.position), A
}
_calcDirectConnection(A) {

    var g;
    const I = this._calcGroupConnection(A);
    if (I) return I;
    if (2   == =  A.length  &&  A[0].content  &&  A[1].content) {

        const e = A[0],
        B = A[1],
        t = e.neighbors.get(B.id);
        if (!t) return I;
        if (t.edge.isLine()  &&  C.MathUtil.isNearlySmallerOrEqual(A[0].normal.dot(A[1].normal), 0)) return I;
        const i = null   == =  (g = e.room)  ||  void 0   == =  g ? void 0 : g.id,
        Q = e.content.XSize,
        E = B.content.XSize;
        if (t.distance - Q / 2 - E / 2 < this._setting.maxHorizontal) {

            const A = [],
            g = this._getNodeAltitude(e),
            I = C.Vector3.Z(g).add(e.position),
            Q = C.Vector3.Z(g).add(B.position),
            E = C.Plane.makePlaneByPointNormal(C.Vector3.Z(Q.z), C.Vector3.Z(1)).getCurve3d(t.edge);
            if (C.MathUtil.isNearlyEqual(I.z, Q.z)) A.push({

                curve: E,
                normal: e.normal,
                beginContent: e.content,
                beginPosition: E.getStartPt(),
                endContent: B.content,
                endPosition: E.getEndPt(),
                rooms: i ? [i] : void 0
            });
        else {

            if (A.push({

                curve: new C.Line3d(I, E.getStartPt()),
                normal: e.normal,
                beginContent: e.content,
                beginPosition: I,
                rooms: i ? [i] : void 0
            }), C.MathUtil.isNearlyEqual(t.distance, 0)) return A[0].endContent = B.content, A;
        A.push({

            curve: E,
            normal: B.normal,
            endContent: B.content,
            endPosition: Q,
            rooms: i ? [i] : void 0
        })
}
return A
}
}
}
_calcGroupConnection(A) {

    var g, I, e;
    const i = null   == =  (g = A[0].group)  ||  void 0   == =  g ? void 0 : g.groupId;
    if (!i  ||  A.find((A => {

        var g;
        return (null   == =  (g = A.group)  ||  void 0   == =  g ? void 0 : g.groupId)  ! ==   i
    }))) return;
const Q = null   == =  (I = A[0].room)  ||  void 0   == =  I ? void 0 : I.id;
if (!Q) return [];
const E = B.MapManager.instance().getRoomForward(A[0].room, this._setting),
o = B.MapManager.instance().getRoomInnerCurves(Q, E   == =  t.AutoForwardEnum.Floor),
s = null  ==  o ? void 0 : o.find((g => g.containsPoint(A[0].position)));
if (!s) return [];
const r = [],
n = this._getNodeAltitude(A[0]);
let a = A[0].position;
for (let g = 0, I = 1; I < A.length; g = I++) {

    const B = A[g],
    t = A[I],
    i = null   == =  (e = B.room)  ||  void 0   == =  e ? void 0 : e.id,
    Q = B.neighbors.get(t.id);
    if (null  ==  Q ? void 0 : Q.edge.getStartTangent().isParallel(C.Vector2.Y(1))) {

        const A = B.position,
        g = new C.Vector3(A.x, A.y, B.position.z + n),
        I = new C.Vector3(A.x, A.y, t.position.z + n),
        e = new C.Line3d(g, I);
        r.push({

            curve: e,
            normal: B.normal,
            beginContent: B.content,
            endContent: t.content,
            rooms: i ? [i] : void 0
        }), a = I
} else {

const A = B.position,
g = s.getParamAt(t.position),
I = s.getParamAt(a);
let e;
I > g ? (e = s.clone().setRange(new C.Interval(g, I)), e.reverse()) : e = s.clone().setRange(new C.Interval(I, g));
const Q = C.Plane.makePlaneByPointNormal(C.Vector3.Z(a.z + n), C.Vector3.Z(1)).getCurve3d(e);
r.push({

    curve: Q,
    normal: B.normal,
    beginContent: B.content,
    endContent: t.content,
    rooms: i ? [i] : void 0
});
const E = s.getPtAt(g);
a = new C.Vector3(E.x, E.y, A.z)
}
}
return r
}
_getNodeOffset(A, g, I) {

    if (!A.room) return C.Vector2.O();
    if (0   == =  I) return C.Vector2.O();
    const e = B.MapManager.instance().getNodeForward(A, this._setting)   == =  t.AutoForwardEnum.Floor,
    E = Math.PI / 2,
    o = new C.Vector2(A.position),
    s = e => {

        let B, t, s = [];
        for (let A = 0; A < e.length; A++)
        if (s = e[A].getAllCurves().filter((A => {

            if (!A.containsPoint(o)) return !1;
            if (g.length > 0) {

                const I = A.getParamAt(o),
                C = A.getTangentAt(I);
                return g.find((A => A.isParallel(C, i.BuildingTolerance)  ||  A.isPerpendicular(C, i.BuildingTolerance)))
            }
        return !0
    })), s.length > 0) {

    B = e[A];
    break
}
if (0   == =  s.length) return;
if (1   == =  s.length) {

    const A = s[0].getParamAt(o);
    t = s[0].getTangentAt(A).vecRotate(E).normalize().multiply(I)
} else if (2   == =  s.length) {

const A = s[0],
g = s[1],
e = A.getParamAt(o),
B = g.getParamAt(o),
i = A.getTangentAt(e),
Q = g.getTangentAt(B),
r = i.vecRotated(E).normalize().multiply(I),
n = Q.vecRotated(E).normalize().multiply(I),
a = new C.Line2d(r, r.added(i)),
D = new C.Line2d(n, n.added(Q));
a.setRangeInfinit(), D.setRangeInfinit();
const c = C.MathAlg.Intersect.curve2ds(a, D);
c.length > 0  &&  (t = c[0].point)
}
const r = new C.Vector2(A.position);
if (B  &&  t  &&  C.MathAlg.PositionJudge.ptToPolygon(r.added(t), B, i.BuildingTolerance)   == =  C.MathAlg.PtLoopPositonType.OUT) {

    const A = (new Q.RouteMath).getClosestPointToPolygon(r, B, -I);
    A  &&  (t = A.subtracted(r))
}
return t
};
let r = B.MapManager.instance().getRoomPathWithOpening(A.room.id, e),
n = r  &&  s(r);
return n  ||  (r = B.MapManager.instance().getRoomPath(A.room.id, e), n = r  &&  s(r)), n  ||  C.Vector2.O()
}
_checkNeedOffset(A, g) {

    if (A[g].content  &&  A.length > 1) {

        let I = NaN;
        if (0   == =  g ? I = 1 : g   == =  A.length - 1  &&  (I = A.length - 2), I  &&  A[g].isCrossWallToNeighbor(A[I])) return !1
    }
if (!A[g + 1]) return A[g].type  ! ==   e.NodeTypeEnum.AvoidDevicePoint;
{

    const I = A[g].neighbors.get(A[g + 1].id),
    B = A[g - 1]  &&  A[g].neighbors.get(A[g - 1].id);
    if (I) {

        const A = I.hasFlag(e.NeighborTypeEnum.avoidOpening)  ||  C.MathUtil.isNearlyEqual(I.distance, 0),
        g = !B  ||  B.hasFlag(e.NeighborTypeEnum.avoidOpening)  ||  C.MathUtil.isNearlyEqual(B.distance, 0);
        return !A  ||  !g
    }
}
return !0
}
_checkOffsetDir(A, g) {

    const I = A[g].node,
    e = A[g + 1].node,
    Q = A[g].edge;
    if (!I  ||  !e  ||  !Q) return;
    let E;
    if (I.room  &&  e.room  &&  (I.room   == =  e.room  ||  B.MapManager.instance().isPtInRoom(new C.Vector2(e.position), I.room) ? E = I.room : B.MapManager.instance().isPtInRoom(new C.Vector2(I.position), e.room)  &&  (E = e.room)), !E) {

        let A, g = I.neighbors.get(e.id),
        t = g  &&  g.edge.getStartTangent();
        if (t  &&  !t.isParallel(I.normal)) {

            const g = t.vecRotate(Math.PI / 2),
            e = new C.Vector2(I.normal);
            A = C.Vector3.XY(g.multiply(g.dot(e))).normalize()
        } else if (g = e.neighbors.get(I.id), t = g  &&  g.edge.getStartTangent(), t  &&  !t.isParallel(e.normal)) {

        const g = t.vecRotate(Math.PI / 2),
        I = new C.Vector2(e.normal);
        A = C.Vector3.XY(g.multiply(g.dot(I))).normalize()
    }
return B.MapManager.instance().isNodeChangeForward(I, e, this._setting)  &&  (null  ==  A  ||  A.multiply(-1)), A
} {

const A = B.MapManager.instance().getRoomForward(E, this._setting)   == =  t.AutoForwardEnum.Floor,
g = B.MapManager.instance().getRoomInnerCurves(E.id, A);
if (g) {

    const A = I.neighbors.get(e.id),
    B = new C.Tolerance(i.BuildingTolerance);
    for (let e = 0; e < g.length; e++) {

        const t = A  &&  C.MathAlg.Intersect.curve2ds(g[e], A.edge, B);
        if (t  &&  t.length > 0  &&  t[0].isOverlap) {

            const A = g[e].getParamAt(I.position),
            B = g[e].getTangentAt(A).vecRotate(Math.PI / 2).normalize();
            return C.Vector3.XY(B).normalize()
        }
}
}
}
}
_getTubeOrthOffDir(A, g) {

    const I = A.normalized(),
    C = I.dot(g),
    e = g.subtracted(I.multiply(C));
    return e.isZero() ? void 0 : e
}
_getProjectOffsetDir(A, g, I) {

    let B;
    if (A[g].node.type   == =  e.NodeTypeEnum.AvoidDeviceTurningPoint) {

        const I = A[g].edgeFlag;
        B = I  &&  I & e.NeighborTypeEnum.avoidOpening ? A[g].avoidDir : A[g].node.avoidDir
    } else I  &&  A[g].edge3d  &&  I.getDirection().isParallel(A[g].edge3d.getStartTangent())  &&  (B = A[g].avoidDir  ||  this._checkOffsetDir(A, g));
return B ? this._getTubeOrthOffDir(C.Vector3.Z(1), B) : void 0
}
_getNodeAltitude(A) {

    const g = B.MapManager.instance().getLayerHByNode(A);
    return (null  ==  g ? void 0 : g.slabH)  ||  0
}
}
}, function(A, g, I) {

"use strict";
var C = this  &&  this.__createBinding  ||  (Object.create ? function(A, g, I, C) {

    void 0   == =  C  &&  (C = I);
    var e = Object.getOwnPropertyDescriptor(g, I);
    e  &&  !("get" in e ? !g.__esModule : e.writable  ||  e.configurable)  ||  (e = {

        enumerable: !0,
        get: function() {

            return g[I]
        }
}), Object.defineProperty(A, C, e)
} : function(A, g, I, C) {

void 0   == =  C  &&  (C = I), A[C] = g[I]
}),
e = this  &&  this.__exportStar  ||  function(A, g) {

    for (var I in A) "default"   == =  I  ||  Object.prototype.hasOwnProperty.call(g, I)  ||  C(g, A, I)
};
Object.defineProperty(g, "__esModule", {

    value: !0
}), e(I(35), g)
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.TubePath = void 0;
const C = I(0),
e = I(3);
g.TubePath = class {

    constructor(A, g, I) {

        this._type = A, this._path = g, this._leftPath = new Set, this._rightPath = new Set, this._orth = I  ! ==   e.RouteModelEnum.PtToPt, this.index = 0
    }
get type() {

    return this._type
}
get path() {

    return this._path
}
set path(A) {

    this._path = A
}
get length() {

    return this._path.length
}
get orth() {

    return this._orth
}
get leftPath() {

    return this._leftPath
}
get rightPath() {

    return this._rightPath
}
get reverseFlag() {

    return this._reverseFlag
}
initReverseFlags() {

    let A = this.path[0];
    this._reverseFlag = [!1];
    let g = !1;
    for (let I = 1; I < this.path.length; I++) {

        const e = this.path[I],
        B = A.curve.getEndTangent().cross(A.normal),
        t = e.curve.getStartTangent().cross(e.normal);
        C.MathUtil.isNearlySmaller(B.dot(t), 0)  &&  (g = !g), A = e, this._reverseFlag[I] = g
    }
}
getEdge(A) {

    return this._path[A]
}
getNormal(A) {

    return this._path[A].normal
}
getStartNode(A = 1) {

    return 1   == =  A ? this._path[0] : this._path[this.length - 1]
}
getEndNode(A = 1) {

    return -1   == =  A ? this._path[0] : this._path[this.length - 1]
}
getAngleCCW(A, g = 1) {

    const I = this._path[A],
    e = this._path[A + g];
    if (!I  ||  !e) return;
    const B = this.getEndDir(A, g),
    t = this.getStartDir(A + g, g),
    i = B.cross(t),
    Q = C.MathUtil.clamp(i.dot(I.normal), -1, 1);
    return Math.asin(Q)
}
isVertical(A) {

    return A.isLine3d()  &&  A.getDirection().isParallel(C.Vector3.Z(1))
}
getDistance(A) {

    const g = this.path[A];
    return g  &&  g.curve.getLength()
}
getStartPt(A, g = 1) {

    const I = this.path[A];
    return 1   == =  g ? I.curve.getStartPt() : I.curve.getEndPt()
}
getEndPt(A, g = 1) {

    const I = this.path[A];
    return 1   == =  g ? I.curve.getEndPt() : I.curve.getStartPt()
}
getStartDir(A, g = 1) {

    const I = this.path[A];
    return 1   == =  g ? I.curve.getStartTangent() : I.curve.getEndTangent().multiply(-1)
}
getEndDir(A, g = 1) {

    const I = this.path[A];
    return 1   == =  g ? I.curve.getEndTangent() : I.curve.getStartTangent().multiply(-1)
}
applyOffset(A, g, I, C = !1) {

    const e = this.path[A];
    let B = I;
    if (void 0   == =  e.offset  ||  C)
    if (e.offset  &&  (B = I - e.offset * g), e.offset = I * g, e.curve.isArc3d()) {

        const A = e.curve.getRadius(),
        g = A + B;
        e.curve.scale(g / A, e.curve.getCenter())
    } else {

    const I = this.getStartDir(A, g).vecRotated(this.getNormal(A), Math.PI / 2);
    I.multiply(B), e.curve.translate(I)
}
}
getOffset(A, g = 1) {

    const I = this.path[A];
    return void 0  ! ==   I.offset ? I.offset * g : void 0
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.ColdWaterRouting = void 0;
const C = I(0),
e = I(9),
B = I(4),
t = I(14),
i = I(21),
Q = I(23),
E = I(3),
o = I(11),
s = I(104);
class r extends o.BaseRouting {

    constructor(A, g) {

        super(A, g), this.init()
    }
init() {

    this._routeType = E.BranchTypeEnum.ColdWater
}
_getNavigateAlgo(A) {

    return new s.WaterNavigateAlgo(A, this._funcPathCost.bind(this))
}
compute() {

    const A = this._genRoutes();
    if (!A) return;
    let g = new i.ConvertTo3D(A, this.setting, this._routeType).compute();
    if (0   == =  g.length) return [];
    const I = new t.AdjustWaterRoute;
    return g = g.map((A => I.removeTubeCrossTubes(A))), I.removeWaterOverlapPaths(g), g.map((A => new Q.TubePath(this.routeType, A, this.setting.routeModel)))
}
_genRoutes() {

    const A = this._getStartDevice(),
    g = this._getWaterValve(),
    I = this._getEndDevices();
    if (!A  ||  I.length < 1) return;
    const C = this._getMapCreator(A, I);
    C.createMap(), g  &&  C.addWaterValveNode(g), this._preformsNodes  &&  C.addPreformsNodes(this._preformsNodes);
    const e = C.nodesMap;
    if (!e) return;
    const B = [],
    t = this._getNavigateAlgo(e),
    i = C.getNodeByContent(A),
    Q = g  &&  C.getNodeByContent(g);
    if (Q) {

        const A = t.computeWater(i, [Q]);
        if (A.length) {

            B.push(...A);
            const g = A[0].find((A => Q.neighbors.has(A.id)));
            g  &&  C.setInvalidPath(Q, g)
        }
}
const E = I.map((A => C.getNodeByContent(A)));
if (0   == =  E.length) return;
const o = Q  ||  i,
s = o ? [o] : [];
E.forEach((A => A  &&  A.room  &&  s.push(A)));
const r = t.computeWater(void 0, s);
return r.length  &&  B.push(...r), this.routeNodes = B, B.length ? B : void 0
}
computeIncrement(A, g) {

    const I = this._genIncrementRoute(A, g);
    if (!I) return [];
    const C = new i.ConvertTo3D(I, this.setting),
    e = C.computeInventoryData(A),
    B = C.compute();
    e.push(...B);
    const E = new t.AdjustWaterRoute;
    return e.forEach(((A, g) => {

        E.connectWaterPath(e, g)
    })), e.map((A => new Q.TubePath(this.routeType, A, this.setting.routeModel)))
}
_genIncrementRoute(A, g) {

    const I = [],
    C = this._getInventoryPathContents(A);
    if (!C.length) return;
    I.push(...C), g.forEach((A => I.push(A)));
    const e = this._getMapCreator(void 0, I);
    e.createMap(), this._preformsNodes  &&  e.addPreformsNodes(this._preformsNodes);
    const B = e.nodesMap;
    if (!B) return;
    const t = this._getNavigateAlgo(B),
    i = [];
    if (I.forEach((A => {

        const g = e.getNodeByContent(A);
        g  &&  i.push(g)
    })), 0   == =  i.length) return;
const Q = t.computeIncrementWater(A, i);
return this.routeNodes = Q, Q
}
_funcPathCost(A, g) {

    if (A.neighbors.has(g.id)) return A.getDistanceWithNode(g.id, this.setting.type)
}
_getStartDevice() {

    const A = this._getContentsByContentType(this._layer, e.MiscManager.ins.ContentTypeEnum.WaterSupply, !0);
    return A.length ? A[0] : void 0
}
_getEndDevices() {

    return this._getContentsByContentType(this._layer, [e.MiscManager.ins.ContentTypeEnum.ColdWater, e.MiscManager.ins.ContentTypeEnum.ColdHotWater])
}
_getWaterValve() {

    const A = this._getContentsByContentType(this._layer, [e.MiscManager.ins.ContentTypeEnum.ColdWaterValve]);
    if (!A.length) return;
    const g = B.MapManager.instance();
    let I = g.getContentValidPt(A[0], g.getCompType(this.setting.type));
    return new C.Vector3(A[0]).subtracted(I).getLength() > g.publicRouteSetting.coldWaterValveMaxDistanceToWall ? void 0 : A[0]
}
}
g.ColdWaterRouting = r
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.SocketRouting = void 0;
const C = I(2),
e = I(1),
B = I(18),
t = I(20),
i = I(3),
Q = I(42);
class E extends Q.ElectricityRouting {

    init() {

        this._circuit.getComponent(e.GBCircuitComp.Type) ? this._routeType = i.BranchTypeEnum.StrongSocket : this._routeType = i.BranchTypeEnum.Default
    }
_genRoutes() {

    const A = this._getStartDevice(),
    g = this._getEndDevices();
    if (!A  ||  g.length < 1) return;
    const I = this._getMapCreator(A, g),
    C = I.createMapWithGroup();
    this._preformsNodes  &&  I.addPreformsNodes(this._preformsNodes);
    const e = [];
    return C.forEach(((g, C) => {

        var B;
        let t, i = [];
        if (0   == =  C) t = I.getNodeByContent(A), g.nodes.forEach((A => A  ! ==   t  &&  i.push(A)));
        else {

            const A = null   == =  (B = g.nodes[0].group)  ||  void 0   == =  B ? void 0 : B.linkNode;
            g.nodes.forEach((g => {

                A   == =  g.id ? t = g : i.push(g)
            }))
    }
const Q = this._getNavigateAlgo(g.map);
if (0   == =  i.length) return;
const E = Q.computeElec(t, [i]);
e.push(...E), 0   == =  C  &&  (this.routeNodes = E)
})), e
}
_genIncrementRoute(A, g) {

    const I = [],
    C = this._getInventoryPathContents(A);
    I.push(...C), g.forEach((A => I.push(A)));
    const e = this._getMapCreator(void 0, I).createMapWithGroup(),
    B = [];
    return e.forEach((g => {

        let I = [];
        if (!g.nodes.find((A => A.content  &&  C.includes(A.content)))) return;
        const e = this._getNavigateAlgo(g.map);
        if (0   == =  I.length) return;
        const t = e.computeIncrementElec(A, [I]);
        B.push(...t)
    })), B
}
_getMapCreator(A, g, I) {

    const C = I  ||  this._layer;
    return this.setting.routeModel   == =  i.RouteModelEnum.PtToPt ? new t.PointToPointMap(A, g, C, this.setting) : new B.MapOrth(A, g, C, this.setting)
}
_getEndDevices() {

    return this._circuit.contents.filter((A => new C.ContentDecorator(A).getEntityLayer()   == =  this._layer))
}
}
g.SocketRouting = E
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.TubeDecorator = void 0;
const C = I(0),
e = I(1),
B = I(47);
class t {

    constructor(A) {

        this._tube = A
    }
isWaterForkTube() {

    const {

        nodes: A,
        tree: g
    } = this._tube;
return !(!g  ||  !g.getComponent(e.HotWaterComp.Type)  &&  !g.getComponent(e.ColdWaterComp.Type)  ||  1  ! ==   A.length  ||  !A[0].getComponent(e.JointComp.Type))
}
isJointTube() {

    const {

        nodes: A,
        tree: g
    } = this._tube;
return !!g  &&  1   == =  A.length  &&  !!A[0].getComponent(e.JointComp.Type)
}
isValid() {

    const {

        nodes: A,
        tree: g
    } = this._tube;
return g  &&  A.length
}
isTwoForkJointTube() {

    return !!this.isJointTube()  &&  2   == =  this._tube.startNode.getNumberOfLinks()
}
isStraightTwoForkJointTube() {

    const A = this._tube.startNode,
    g = new B.NodeDecorator(A).getLocatedTubes();
    let I = !1;
    return g  &&  2   == =  g.length  &&  (I = g[0].route.every((A => g[1].route.every((g => A.getType()   == =  C.EN_GEO_ELEMENT_TYPE.EN_LINE_3D  &&  g.getType()   == =  C.EN_GEO_ELEMENT_TYPE.EN_LINE_3D  &&  A.isParallelTo(g)))))), I
}
isThreeForkJointTube() {

    return !!this.isJointTube()  &&  3   == =  this._tube.startNode.getNumberOfLinks()
}
isMoreThanTwoForkJointTube() {

    return !!this.isJointTube()  &&  this._tube.startNode.getNumberOfLinks() > 2
}
getIntersectTubes(A, g) {

    var I;
    if (1  ! ==   this._tube.route.length  ||  this._tube.route[0].getType()  ! ==   C.EN_GEO_ELEMENT_TYPE.EN_LINE_3D) return [];
    const e = this._tube.route[0];
    if (e.getLength() < 2 * this._tube.diameter) return [];
    const B = e.getDirection().multiplied(this._tube.diameter),
    i = new C.Line3d(e.getStartPt().added(B), e.getEndPt().subtracted(B)),
    Q = [];
    return null   == =  (I = A.concealedWork)  ||  void 0   == =  I  ||  I.tubeTrees.forEach((A => {

        A.tubes.forEach((A => {

            if ((!g  ||  g(A))  &&  1   == =  A.route.length  &&  A.route[0].getType()   == =  C.EN_GEO_ELEMENT_TYPE.EN_LINE_3D) {

                const g = A.route[0];
                if (g.isParallelTo(e)) return;
                const I = this.getBoundBox(),
                B = new t(A).getBoundBox();
                if (!I.intersectsBox(B)) return;
                C.MathAlg.CalculateIntersect.curve3ds(i, g).length > 0  &&  Q.push(A)
            }
    }))
})), Q
}
getBridgeElbow(A) {

    return this.getIntersectTubes(A, (A => !(Number(this._tube.id)  <=  Number(A.id)))).length
}
getBoundBox() {

    const A = new C.Box3;
    return this._tube.route.forEach((g => {

        A.union(g.getBoundingBox())
    })), A
}
}
g.TubeDecorator = t
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.TreeDecorator = void 0;
const C = I(7);
g.TreeDecorator = class {

    constructor(A) {

        this._tree = A
    }
getLocConcealedWorks(A) {

    const g = new Set,
    I = this._tree.getPreOrderNodes(),
    e = new C.SceneDecorator(A);
    return I.forEach((A => {

        const I = e.getLayerByHeight(A.worldPos.z);
        (null  ==  I ? void 0 : I.concealedWork)  &&  g.add(I.concealedWork)
    })), Array.from(g)
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.TreeApi = void 0;
const C = I(1),
e = I(0),
B = I(15),
t = I(2);
g.TreeApi = class {

    addNode(A, g) {

        const {

            nodes: I
        } = g;
    if (!this._checkNodeParams(I)) return !1;
    this._addConcealedWork(A);
    const C = I[0],
    e = I[I.length - 1];
    return C.content  &&  e.content  &&  this._connectContentWithContent(A, I), !0
}
_connectContentWithContent(A, g) {

    const I = g[0],
    C = g[g.length - 1],
    e = this._isContentOrigin(I.content),
    B = this._isContentOrigin(C.content);
    if (e  &&  B) return !1;
    const t = this._getExistTreeAndNode(A, I.content),
    i = this._getExistTreeAndNode(A, C.content),
    Q = t ? this._isTreeRootOrigin(t.tree) : e,
    E = i ? this._isTreeRootOrigin(i.tree) : B;
    if (Q  &&  E) return !1;
    if (!t  &&  !i) {

        const I = this._createTree(A, g, B);
        return !!I  &&  (this.updateTree(I), this._addTree(A, I), !0)
    }
if (t  &&  i) {

    if (t.tree   == =  i.tree) return !1;
    const A = this._getConnectionTrees(t, i);
    if (!A) return !1;
    const I = this._createRootNode(g);
    I  &&  (this._addTailNodes(I.nodes, t.node), t.node = I.end);
    const {

        anchorTreeTuple: C,
        mergedTreeTuple: e
    } = A;
return this._mergeTree(C, e), !0
}
if (t) {

    const A = this._createRootNode(g);
    if (!A) return !1;
    if (this._addTailNodes(A.nodes, t.node), B) {

        const g = A.end;
        this._arrangeTreeRoot(t.tree, g)
    }
return this.updateTree(t.tree), !0
}
if (i) {

    const A = this._createRootNode(g.slice().reverse());
    if (!A) return !1;
    if (this._addTailNodes(A.nodes, i.node), e) {

        const g = A.end;
        this._arrangeTreeRoot(i.tree, g)
    }
return this.updateTree(i.tree), !0
}
return !1
}
_checkInsertedParams(A) {

    return !!A.length  &&  !A.some((A => A.content))
}
connectStructureNode(A, g) {

    A.addChildNode(g.realNode), g.childNodes.forEach((A => {

        this.connectStructureNode(g.realNode, A)
    }))
}
insertBeforeNode(A, g, I = !0) {

    const {

        nodes: C
    } = g;
if (!A.tree  ||  !this._checkInsertedParams(C)) return;
if (this._isNodeOrigin(A)) return;
const e = A.getParentNode();
if (!e) return;
const B = A.getStructureNode();
e.removeChildNode(A);
const t = this._createRootNode(C);
if (!t) return;
this._addTailNodes(t.nodes, e);
const i = t.start,
Q = t.end;
if (B  &&  this.connectStructureNode(Q, B), I) {

    const g = A.tree;
    g  &&  this.updateTree(g)
}
return i
}
insertBeforePeerNodes(A, g, I = !0) {

    const {

        nodes: C
    } = g;
if (!A.length  ||  !this._checkInsertedParams(C)) return;
const e = A[0].getParentNode();
if (!e) return;
let B = A.every(((A, g) => 0   == =  g  ||  A.getParentNode()   == =  e));
if (!B) return;
if (B = A.some((A => this._isNodeOrigin(A))), B) return;
const t = A.map((A => A.getStructureNode()));
A.forEach((A => e.removeChildNode(A)));
const i = this._createRootNode(C);
if (!i) return;
this._addTailNodes(i.nodes, e);
const Q = i.start,
E = i.end;
if (t.forEach((A => {

    A  &&  this.connectStructureNode(E, A)
})), I) {

const A = e.tree;
A  &&  this.updateTree(A)
}
return Q
}
insertAfterNode(A, g, I = !0) {

    const {

        nodes: C
    } = g;
if (!A.tree  ||  !this._checkInsertedParams(C)) return;
const e = this._createRootNode(C);
if (!e) return;
this._addTailNodes(e.nodes, A);
const B = e.start;
if (I) {

    const g = A.tree;
    g  &&  this.updateTree(g)
}
return B
}
moveNode(A, g) {

    A.tree  &&  A.getComponent(C.JointComp.Type)  &&  (A.position = new e.Vector3(g), this.updateTree(A.tree))
}
peelNode(A, g = !0) {

    const {

        tree: I
    } = A, C = A.getParentNode(), e = A.getChildNodes().map((A => A.getStructureNode()));
A.removeChildNodes(), C  &&  (C.removeChildNode(A), e.forEach((A => {

    A  &&  this.connectStructureNode(C, A)
}))), g  &&  I  &&  this.updateTree(I)
}
_peelStructureNode(A) {

    const g = A.parentNode,
    I = A.childNodes;
    A.removeChildNode(I), g  &&  (g.removeChildNode(A), I.forEach((A => {

        g.addChildNode(A)
    })))
}
mergeNode(A, g, I = !0) {

    const e = A.tree;
    if (!e  ||  e  ! ==   g.tree  ||  A   == =  g) return;
    if (!A.getComponent(C.JointComp.Type)  ||  !g.getComponent(C.JointComp.Type)) return;
    const B = new t.NodeDecorator(A).isDescendantRelation(g);
    if (!B  &&  !new t.NodeDecorator(g).isDescendantRelation(A)) return;
    const i = B ? g : A,
    Q = B ? A : g,
    E = i.getChildNodes().map((A => A.getStructureNode()));
    return this._removeBetweenNodes(i, Q), E.forEach((A => {

        A  &&  this.connectStructureNode(Q, A)
    })), I  &&  this.updateTree(e), Q
}
_removeBetweenNodes(A, g) {

    this._removeFromParentNode(A, g)
}
_removeFromParentNode(A, g) {

    if (A   == =  g) return;
    const I = A.getParentNode();
    I  &&  (I.removeChildNode(A), this._removeFromParentNode(I, g))
}
_addConcealedWork(A) {

    (new B.ConcealedWorkApi).addConcealedWork(A)
}
_isNodeOrigin(A) {

    return !0
}
_isContentOrigin(A) {

    return !0
}
_isTreeRootOrigin(A) {

    return !0
}
_createTreeByType() {
}
_addTree(A, g) {
}
_createTree(A, g, I) {

    let C = g;
    I  &&  (C = g.slice().reverse());
    const e = this._createRootNode(C.slice(0, 1));
    if (!e) return;
    const B = this._createTreeByType();
    if (!B) return;
    B.root = e.start;
    const t = this._createRootNode(C.slice(1));
    return t ? (this._addTailNodes(t.nodes, B.root), B) : void 0
}
_createWholeTree(A) {

    const g = this._createModelNode(A);
    if (!g) return;
    const I = this._createTreeByType();
    return I ? (I.root = g, this._traverseAddTreeNode(g, A), this.updateTree(I), I) : void 0
}
_traverseAddTreeNode(A, g) {

    g.childNodes  &&  g.childNodes.forEach((g => {

        const I = this._createModelNode(g);
        I  &&  (A.addChildNode(I), this._traverseAddTreeNode(I, g))
    }))
}
_createBranchTree(A) {

    if (!A  ||  !A.childNodes.length) return;
    const g = this._createTreeByType();
    return g  &&  this._updateTreeRoot(g, A), g
}
_getNewRootNode(A) {

    const g = A.getStructureNode(),
    I = null  ==  g ? void 0 : g.find((A => A.realNode.getComponent(C.DeviceComp.Type)  &&  !this._isDiscardDeviceStructureNode(A)));
    return I  &&  (this._arrangeStructureNode(I), I.getPreOrderNodes().forEach((A => {

        A.realNode.getComponent(C.DeviceComp.Type)  &&  this._isDiscardDeviceStructureNode(A)  &&  this._peelStructureNode(A)
    }))), I
}
_arrangeTreeRoot(A, g) {

    const I = this._getTreeStructureNode(A),
    C = null  ==  I ? void 0 : I.find((A => A.id   == =  g.id));
    if (C) {

        const g = A.root;
        g  &&  A.removeNode(g), this._arrangeStructureNode(C), this._updateTreeRoot(A, C)
    }
}
_updateTreeRoot(A, g) {

    const I = g.realNode;
    A.root = I, g.childNodes.forEach((A => {

        this.connectStructureNode(I, A)
    }))
}
_isDiscardDeviceStructureNode(A) {

    const g = A.realNode.getComponent(C.DeviceComp.Type).id,
    I = A.childNodes.every((A => {

        const I = A.realNode.getComponent(C.DeviceComp.Type);
        return I  &&  I.id   == =  g
    }));
if (!I) return !1;
const e = A.parentNode;
if (!e  &&  I) return !0;
if (e) {

    const A = e.realNode.getComponent(C.DeviceComp.Type);
    return I  &&  A  &&  A.id   == =  g
}
return !1
}
updateTree(A) {
}
_mergeTree(A, g) {

    const I = this._getTreeStructureNode(g.tree),
    C = null  ==  I ? void 0 : I.find((A => A.id   == =  g.node.id));
    C  &&  this._arrangeStructureNode(C), this._removeTree(g.tree), C  &&  this.connectStructureNode(A.node, C), this.updateTree(A.tree)
}
_checkNodeParams(A) {

    const g = A.length;
    if (g < 2) return !1;
    const I = A[0],
    C = A[g - 1];
    return !(!I.content  ||  !C.content  ||  I.content   == =  C.content)  &&  !A.slice(1, g - 1).some((A => A.content))
}
_arrangeStructureNode(A) {

    const g = A.parentNode;
    g  &&  (g.removeChildNode(A), this._arrangeStructureNode(g), g.parentNode = A, A.childNodes.push(g))
}
_getTreeStructureNode(A) {

    const g = A.root;
    return null  ==  g ? void 0 : g.getStructureNode()
}
_createRootNode(A) {

    const g = A.reduce(((A, g) => {

        const I = this._createModelNode(g);
        return I  &&  A.push(I), A
    }), []);
if (g.length) return {

    nodes: g,
    start: g[0],
    end: g.length > 1 ? g[g.length - 1] : g[0]
}
}
_createModelNode(A) {

    if (!A.position) return;
    const g = new C.ConcealedWorkNode;
    if (g.position = new e.Vector3(A.position), A.content) {

        const I = new C.DeviceComp;
        I.id = A.content.id, A.offset  &&  (I.offset = new e.Vector3(A.offset)), g.addComponent(I)
    } else g.addComponent(new C.JointComp);
return g
}
_addTailNodes(A, g) {

    A.reduce(((A, g) => (A.addChildNode(g), g)), g)
}
_getExistTreeAndNode(A, g) {
}
_removeTree(A) {

    A.removeSelf()
}
_getConnectionTrees(A, g) {

    const I = this._isTreeRootOrigin(A.tree),
    C = this._isTreeRootOrigin(g.tree);
    if (I  &&  C) return;
    let e = A,
    B = g;
    return C  &&  (e = g, B = A), {

        anchorTreeTuple: e,
        mergedTreeTuple: B
    }
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.ElecTreeApi = void 0;
const C = I(0),
e = I(6),
B = I(2),
t = I(1),
i = I(16);
class Q extends i.TubeTreeApi {

    _createTube(A) {

        if (!A.length) return;
        const g = [];
        if (1   == =  A.length) {

            if (A[0].getComponent(t.JointComp.Type)) {

                const I = new B.NodeDecorator(A[0]).getElecArcJointParam();
                I  &&  g.push(I.arc3d)
            }
    } else A.reduce(((A, I, t) => {

    if (0   == =  t) return I;
    const i = new B.NodeDecorator(A).getElecEndPoint(),
    Q = new B.NodeDecorator(I).getElecStartPoint();
    return i.distanceTo(Q)  >=  e.TubeToleranceEnum.MinElecTubeDistance  &&  g.push(new C.Line3d(i.toXYZ(), Q.toXYZ())), I
}), A[0]);
return g.length ? {

    nodeIds: A.map((A => A.id)),
    route: g
} : void 0
}
}
g.ElecTreeApi = Q
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.WaterTreeApi = void 0;
const C = I(0),
e = I(6),
B = I(2),
t = I(1),
i = I(16);
class Q extends i.TubeTreeApi {

    _createTube(A) {

        if (!A.length) return;
        const g = [];
        if (1   == =  A.length) {

            if (A[0].getComponent(t.JointComp.Type)  &&  A[0].getNumberOfLinks() > 1) {

                const I = new B.NodeDecorator(A[0]).getCommonForkJointParam(e.TubeToleranceEnum.HalfWaterJointTubeDistance, e.TubeToleranceEnum.MinWaterTubeDistance);
                I  &&  g.push(...I.route)
            }
    } else A.reduce(((A, I, B) => {

    if (0   == =  B) return I;
    const t = A.worldPos,
    i = I.worldPos;
    return t.distanceTo(i)  >=  e.TubeToleranceEnum.MinWaterTubeDistance  &&  g.push(new C.Line3d(t.toXYZ(), i.toXYZ())), I
}), A[0]);
return g.length ? {

    nodeIds: A.map((A => A.id)),
    route: g
} : void 0
}
}
g.WaterTreeApi = Q
}, function(A, g, I) {

"use strict";
var C = this  &&  this.__createBinding  ||  (Object.create ? function(A, g, I, C) {

    void 0   == =  C  &&  (C = I);
    var e = Object.getOwnPropertyDescriptor(g, I);
    e  &&  !("get" in e ? !g.__esModule : e.writable  ||  e.configurable)  ||  (e = {

        enumerable: !0,
        get: function() {

            return g[I]
        }
}), Object.defineProperty(A, C, e)
} : function(A, g, I, C) {

void 0   == =  C  &&  (C = I), A[C] = g[I]
}),
e = this  &&  this.__exportStar  ||  function(A, g) {

    for (var I in A) "default"   == =  I  ||  Object.prototype.hasOwnProperty.call(g, I)  ||  C(g, A, I)
};
Object.defineProperty(g, "__esModule", {

    value: !0
}), e(I(3), g), e(I(32), g), e(I(110), g), e(I(4), g), e(I(5), g), e(I(36), g), e(I(19), g), e(I(38), g), e(I(46), g), e(I(25), g), e(I(41), g), e(I(43), g), e(I(44), g), e(I(24), g), e(I(40), g), e(I(45), g)
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.AutoPlaceTube = void 0;
const C = I(2),
e = I(1),
B = I(4),
t = I(11),
i = I(24),
Q = I(40),
E = I(41),
o = I(25),
s = I(43),
r = I(44),
n = I(107),
a = I(45),
D = I(3);
g.AutoPlaceTube = class {

    constructor(A) {

        this._elecPreformsNodes = [], this._weakElecPreformsNodes = [], this._waterPreformsNodes = [], this._layer = A, this._elecPreformsNodes = [], this._weakElecPreformsNodes = [], this._waterPreformsNodes = []
    }
compute() {

    return [this.computeElecRoute(), this.computeWeakRoute(), this.computeWater()]
}
computeElecRoute() {

    const A = [],
    g = new C.SceneDecorator(this._layer.parent).getPowerSystems();
    if (0   == =  g.length) return [];
    const I = [],
    B = [];
    g[0].circuits.forEach((A => {

        A.getComponent(e.GBCircuitComp.Type).circuitType   == =  e.GBCircuitTypeEnum.WL ? B.push(A) : I.push(A)
    })), I.forEach((g => {

    const I = new o.SocketRouting(this._layer, g, this._elecPreformsNodes),
    C = I.compute();
    this._elecPreformsNodes.push(...I.routeNodes), C  &&  A.push(...C)
})), B.forEach((g => {

const I = new E.LightRouting(this._layer, g),
C = I.compute();
C  &&  A.push(...C);
const e = new s.SwitchRouting(this._layer, g, I.lightSwitch, this._elecPreformsNodes),
B = e.compute();
this._elecPreformsNodes.push(...e.routeNodes), B  &&  A.push(...B)
}));
const t = (new a.PostProcess).compute(A);
return this._collectAvoidInfo(t, e.StrongElecComp.Type), (new n.ConvertToModelData).convertElecEdgeToNodes(t)
}
computeWeakRoute() {

    this._weakElecPreformsNodes = [];
    const A = [],
    g = new r.WeakSocketRouting(this._layer, D.WeakElecRegExpEnum.Network),
    I = g.compute();
    I  &&  A.push(...I), this._weakElecPreformsNodes.push(...g.routeNodes);
    const C = new r.WeakSocketRouting(this._layer, D.WeakElecRegExpEnum.TVCable, this._weakElecPreformsNodes),
    B = C.compute();
    B  &&  A.push(...B), this._weakElecPreformsNodes.push(...C.routeNodes);
    const t = new r.WeakSocketRouting(this._layer, D.WeakElecRegExpEnum.Telephone, this._weakElecPreformsNodes),
    i = t.compute();
    i  &&  A.push(...i), this._weakElecPreformsNodes.push(...t.routeNodes);
    const Q = new r.WeakSocketRouting(this._layer, D.WeakElecRegExpEnum.Audio, this._weakElecPreformsNodes).compute();
    Q  &&  A.push(...Q);
    const E = (new a.PostProcess).compute(A);
    return this._collectAvoidInfo(E, e.WeakElecComp.Type), (new n.ConvertToModelData).convertElecEdgeToNodes(E)
}
computeWater(A = !0, g = !0) {

    const I = [];
    let C, e;
    if (A) {

        const A = new i.ColdWaterRouting(this._layer);
        C = A.compute(), A.routeNodes  &&  this._waterPreformsNodes.push(...A.routeNodes), C  &&  I.push(...C)
    }
g  &&  (e = new Q.HotWaterRouting(this._layer, this._waterPreformsNodes).compute(), e  &&  I.push(...e)), (new a.PostProcess).compute(I);
const B = [void 0, void 0];
if (C) {

    const A = C.map((A => A.path)),
    g = (new n.ConvertToModelData).convertWaterEdgeToNodes(A);
    g  &&  (B[0] = g)
}
if (e) {

    const A = e.map((A => A.path)),
    g = (new n.ConvertToModelData).convertWaterEdgeToNodes(A);
    g  &&  (B[1] = g)
}
return B
}
computeIncrementRoute(A, g) {

    B.MapManager.instance().inventoryData  ||  B.MapManager.instance().initMapInventory(A);
    const I = [];
    let C = new Map;
    const i = A => {

        C.clear(), g.forEach((g => {

            A.includes(g.type)  &&  C.set(g.src, g.dest)
        }))
};
i([e.StrongElecComp.Type]);
let Q = this.computeIncrementElecRoute(C);
I.push(...Q), i([e.WeakElecComp.Type]), Q = this.computeIncrementWeakRoute(C), I.push(...Q), i([e.ColdWaterComp.Type, e.HotWaterComp.Type]), Q = this.computeIncrementWater(C), I.push(...Q);
const E = new t.BaseRouting(this._layer);
return g.forEach((A => {

    if (!I.find((g => {

        const I = g.path,
        C = I[I.length - 1].endContent;
        return B.MapManager.instance().getCompType(g.type)   == =  A.type  &&  A.dest   == =  C
    }))) {

    const g = new Map;
    g.set(A.src, A.dest);
    let C = D.BranchTypeEnum.Default;
    switch (A.type) {

        case e.StrongElecComp.Type:
        C = D.BranchTypeEnum.StrongSocket;
        break;
        case e.WeakElecComp.Type:
        C = D.BranchTypeEnum.WeakSocket;
        break;
        case e.ColdWaterComp.Type:
        C = D.BranchTypeEnum.ColdWater;
        break;
        case e.HotWaterComp.Type:
        C = D.BranchTypeEnum.HotWater
    }
E.routeType = C;
const B = E.computeIncrement([], g);
I.push(...B)
}
})), (new a.PostProcess).compute(I, !1), this._genShiftingPath(I, g)
}
computeIncrementElecRoute(A) {

    const g = [],
    I = new C.SceneDecorator(this._layer.parent).getPowerSystems();
    if (0   == =  I.length) return [];
    const t = [],
    i = [];
    I[0].circuits.forEach((g => {

        g.contents.find((g => A.has(g)))  &&  (g.getComponent(e.GBCircuitComp.Type).circuitType   == =  e.GBCircuitTypeEnum.WL ? i.push(g) : t.push(g))
    }));
const Q = (g, I) => {

    var C;
    const t = new Map,
    i = I.contents;
    i.forEach((g => {

        const I = A.get(g);
        I  &&  t.set(g, I)
    }));
const Q = (null   == =  (C = B.MapManager.instance().inventoryData)  ||  void 0   == =  C ? void 0 : C.getInventoryData(e.StrongElecComp.Type, i))  ||  [];
return g.computeIncrement(Q, t)
};
return t.forEach((A => {

    const I = Q(new o.SocketRouting(this._layer, A), A);
    I  &&  g.push(...I)
})), i.forEach((A => {

const I = new E.LightRouting(this._layer, A),
C = Q(I, A);
C  &&  g.push(...C);
const e = Q(new s.SwitchRouting(this._layer, A, I.lightSwitch), A);
e  &&  g.push(...e)
})), g
}
computeIncrementWeakRoute(A) {

    this._weakElecPreformsNodes = [];
    const g = [],
    I = new Map,
    C = new Map,
    t = new Map,
    i = new Map,
    Q = RegExp(D.WeakElecRegExpEnum.Telephone),
    E = RegExp(D.WeakElecRegExpEnum.TVCable),
    o = RegExp(D.WeakElecRegExpEnum.Network),
    s = RegExp(D.WeakElecRegExpEnum.Audio);
    A.forEach(((A, g) => {

        A.contentType.isTypeOf(Q) ? I.set(g, A) : A.contentType.isTypeOf(E) ? C.set(g, A) : A.contentType.isTypeOf(o) ? t.set(g, A) : A.contentType.isTypeOf(s)  &&  i.set(g, A)
    }));
const n = A => {

    var I;
    if (!A.size) return;
    const C = (null   == =  (I = B.MapManager.instance().inventoryData)  ||  void 0   == =  I ? void 0 : I.getInventoryData(e.WeakElecComp.Type))  ||  [],
    t = new r.WeakSocketRouting(this._layer, D.WeakElecRegExpEnum.Telephone),
    i = t.computeIncrement(C, A);
    i  &&  g.push(...i), this._weakElecPreformsNodes.push(...t.routeNodes)
};
return n(I), n(C), n(C), n(C), g
}
computeIncrementWater(A) {

    var g, I;
    const t = [];
    let E = new Map,
    o = new Map;
    if (A.forEach(((A, g) => {

        const I = new C.ContentDecorator(A);
        I.isColdWater()  ||  I.isColdWaterValve() ? E.set(g, A) : I.isHotWater() ? o.set(g, A) : I.isColdHotWater()  &&  (E.set(g, A), o.set(g, A))
    })), E.size) {

    const A = (null   == =  (g = B.MapManager.instance().inventoryData)  ||  void 0   == =  g ? void 0 : g.getInventoryData(e.ColdWaterComp.Type))  ||  [],
    I = new i.ColdWaterRouting(this._layer).computeIncrement(A, E);
    I  &&  t.push(...I)
}
if (o.size) {

    const A = (null   == =  (I = B.MapManager.instance().inventoryData)  ||  void 0   == =  I ? void 0 : I.getInventoryData(e.HotWaterComp.Type))  ||  [],
    g = new Q.HotWaterRouting(this._layer, this._waterPreformsNodes).computeIncrement(A, o);
    g  &&  t.push(...g)
}
return t
}
_genShiftingPath(A, g) {

    return g.forEach((g => {

        const I = A.find((A => {

            if (B.MapManager.instance().getCompType(A.type)  ! ==   g.type) return;
            const I = A.path;
            return !!I.length  &&  I[I.length - 1].endContent   == =  g.dest
        }));
    I  &&  (g.path = I.path.map((A => A.curve)))
})), g
}
_collectAvoidInfo(A, g) {

    A.forEach((A => {

        B.MapManager.instance().influenceCollector.addSafeDistanceInfo(A, g)
    }))
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.Singleton = void 0, g.Singleton = class {

static get ins() {

    return this._ins  ||  (this._ins = new this), this._ins
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.BaseRouteMap = void 0;
const C = I(0),
e = I(17),
B = I(3),
t = I(5);
g.BaseRouteMap = class {

    constructor(A, g) {

        this.mgr = A, this._floorPlane = g, this._facePaths = new Map, this._roomUnionDividingPaths = new Map, this._nodeMaps = new Map
    }
get facePaths() {

    return this._facePaths
}
get roomUnionDividingPaths() {

    return this._roomUnionDividingPaths
}
init() {

    this.generateDividingRoomUnionPath(), this._floorPlane.scene.forEachLayer((A => {

        const g = new Map;
        this.createBaseMapWithRoom(A, g), this._nodeMaps.set(A.id, {

            nodeMapWithRoom: g
        })
}))
}
clear() {

    this._facePaths.clear(), this._nodeMaps.clear()
}
_getFaceId(A) {

    return this.mgr.floorCeilingRelation.get(A)  ||  A
}
getFaceNeighbor(A) {

    return A.ceilingNeighbor
}
getNodeMapWithRoom(A, g) {

    var I;
    const C = this._nodeMaps.get(A.id);
    if (!C) return;
    const e = this._getFaceId(g);
    return e ? null   == =  (I = C.nodeMapWithRoom)  ||  void 0   == =  I ? void 0 : I.get(e) : void 0
}
getNodesMapWithCross(A) {

    const g = this._nodeMaps.get(A.id);
    return g ? g.nodesMapWithCross : void 0
}
getFacePath(A) {

    const g = this._getFaceId(A);
    return g  &&  this._facePaths.get(g)  ||  this.mgr.floorPaths.get(A)
}
getDividingUnionRoomPath(A) {

    const g = this._getFaceId(A);
    return g  &&  this._roomUnionDividingPaths.get(g)  ||  this.getFacePath(A)
}
getRoomPath(A) {

    return this.getFacePath(A)
}
createMaps() {

    this._floorPlane.scene.forEachLayer((A => {

        const g = this.createBaseMap(A),
        I = this.createMapWithCross(A, g);
        this._nodeMaps.set(A.id, {

            nodesMap: g,
            nodesMapWithCross: I
        })
}))
}
createBaseMapWithRoom(A, g) {

    A.forEachFloor((A => {

        const I = this._getFaceId(A.id);
        if (!I) return;
        const C = new Map;
        this._createBaseMapWithRoom(A, C), g.set(I, C)
    }))
}
createBaseMap(A) {

    const g = new Map;
    return A.forEachFloor((A => {

        this._createBaseMapWithRoom(A, g)
    })), g
}
_createBaseMapWithRoom(A, g) {

    const I = this.getDividingUnionRoomPath(A.id);
    if (!I) return;
    const e = A => {

        let I = A.getAllCurves();
        if (1   == =  I.length  &&  A.isClosed()) {

            const A = I[0].getRange(),
            g = A.getLength();
            I = I[0].split([A.min + g / 3, A.min + 2 * g / 3])
        }
    for (let e = 0; e < I.length; e++) {

        const B = I[(I.length - 1 + e) % I.length],
        i = I[e],
        Q = C.Vector3.XY(B.getStartPt()),
        E = C.Vector3.XY(i.getStartPt()),
        o = C.Vector3.XY(i.getEndPt());
        let s = g.get(t.WiringNode.key(E));
        if (!s) {

            const I = this.mgr.getLoopNormal(E, A),
            C = {

                position: E,
                type: t.NodeTypeEnum.WallTurningPoint,
                normal: I
            };
        s = this.mgr.addPointToPath(C, g)
    }
const r = t.WiringNode.key(Q),
n = g.get(r);
n  &&  this.mgr.addNeighbor(s, n, g);
const a = t.WiringNode.key(o),
D = g.get(a);
D  &&  this.mgr.addNeighbor(s, D, g)
}
},
B = [];
I.forEach((A => B.push(...A.getLoops())));
const i = [];
for (let A = 0; A < B.length; A++) {

    const g = B[A],
    I = g.isAnticlockwise();
    e(g), I  &&  i.push(g)
}
const Q = this.mgr.floorPaths.get(A.id),
E = [];
null  ==  Q  ||  Q.forEach((A => A.getLoops().forEach((A => A.isAnticlockwise()  &&  E.push(...A.getAllPoints()))))), E.forEach((A => {

    const I = t.WiringNode.key(A);
    g.has(I)  ||  i.forEach((I => {

        const e = C.MathAlg.PositionJudge.ptToLoop(A, I);
        if (e.type   == =  C.MathAlg.PtLoopPositonType.ONEDGE  ||  e.type   == =  C.MathAlg.PtLoopPositonType.ONVERTEX) {

            const e = this.mgr.getLoopNormal(A, I),
            B = {

                position: C.Vector3.XY(A),
                type: t.NodeTypeEnum.WallTurningPoint,
                normal: e
            };
        this.mgr.addPointToPath(B, g)
    }
}))
}));
const o = this.mgr.getRoomPath(A.id);
o  &&  this.addCrossBeamInRoom(o, i, g)
}
createMapWithCross(A, g) {

    const I = new Map;
    g.forEach(((A, g) => I.set(g, A.clone())));
    const C = this.mgr.layerInfo.get(A.id);
    if (C)
    for (const A of C.rooms) {

        if (!this.mgr.roomNeighbor.has(A)) continue;
        const g = this.getDividingUnionRoomPath(A);
        g  &&  g.forEach((g => {

            g.getLoops().forEach((g => {

                g.isAnticlockwise()  &&  this.addRoomNeighborsCrossNode(g.toPath(), A, I)
            }))
    }))
}
return I
}
addCrossBeamInRoom(A, g, I) {

    const e = [],
    i = Math.PI / 2;
    A.forEach((A => e.push(...A.getAllCurves())));
    const Q = g.map((g => g.getAllCurves().filter((g => {

        const I = g.getStartPt(),
        B = g.getEndPt();
        return !e.find((g => g.containsPoint(I) ? g.containsPoint(B)  ||  A.every((A => C.MathAlg.PositionJudge.ptToPolygon(B, A)   == =  C.MathAlg.PtLoopPositonType.OUT)) : g.containsPoint(B) ? A.every((A => C.MathAlg.PositionJudge.ptToPolygon(I, A)   == =  C.MathAlg.PtLoopPositonType.OUT)) : A.every((A => C.MathAlg.PositionJudge.ptToPolygon(I, A)   == =  C.MathAlg.PtLoopPositonType.OUT))  &&  A.every((A => C.MathAlg.PositionJudge.ptToPolygon(B, A)   == =  C.MathAlg.PtLoopPositonType.OUT))))
    })))),
E = A => {

    let g, I;
    for (let e = 0; e < Q.length; e++)
    for (let B = 0; B < Q[e].length; B++) {

        const t = Q[e][B];
        C.MathAlg.Intersect.curve2ds(A, t).forEach((A => {

            C.MathUtil.isNearlyEqual(A.param1, 0)  ||  (A.param1 > 0  &&  (!I  ||  I.param > A.param1)  &&  (I = {

                param: A.param1,
                index: e,
                line: t
            }), A.param1 < 0  &&  (!g  ||  g.param < A.param1)  &&  (g = {

            param: A.param1,
            index: e,
            line: t
        }))
}))
}
return {

    left: g,
    right: I
}
};
for (let A = 0; A < Q.length; A++)
for (let g = 0; g < Q[A].length; g++) {

    const e = Q[A][g],
    o = e.getStartPt(),
    s = I.get(t.WiringNode.key(o));
    if (s) {

        const g = e.getStartTangent().vecRotated(i),
        Q = new C.Line2d(o, g, B.infiniteRange),
        {

            left: r,
            right: n
        } = E(Q);
    let a;
    if (r  &&  r.index  ! ==   A ? a = r.param : n  &&  n.index  ! ==   A  &&  (a = n.param), a) {

        const A = {

            position: C.Vector3.XY(Q.getPtAt(a)),
            type: t.NodeTypeEnum.WallPoint,
            normal: C.Vector3.XY(Q.getTangentAt(a).vecRotated(i))
        },
    g = this.mgr.addPointToPath(A, I);
    this.mgr.addNeighbor(s, g, I, t.NeighborTypeEnum.WallPipe)
}
}
const r = e.getEndPt(),
n = I.get(t.WiringNode.key(r));
if (n) {

    const g = e.getEndTangent().vecRotated(i),
    Q = new C.Line2d(r, g, B.infiniteRange),
    {

        left: o,
        right: s
    } = E(Q);
let a;
if (o  &&  o.index  ! ==   A ? a = o.param : s  &&  s.index  ! ==   A  &&  (a = s.param), a) {

    const A = {

        position: C.Vector3.XY(Q.getPtAt(a)),
        type: t.NodeTypeEnum.WallPoint,
        normal: C.Vector3.XY(Q.getTangentAt(a).vecRotated(i))
    },
g = this.mgr.addPointToPath(A, I);
this.mgr.addNeighbor(n, g, I, t.NeighborTypeEnum.WallPipe)
}
}
}
}
_getNeighbor(A) {

    return A.ceilingNeighbor
}
addRoomNeighborsCrossNode(A, g, I, C) {

    let e = this.mgr.roomNeighbor.get(g);
    e  &&  (C  &&  (e = e.filter((A => A.ids.includes(C)))), e.forEach((C => this.addNeighborRoomCrossWallNode(C, I, g, A))))
}
addNeighborRoomCrossWallNode(A, g, I, B) {

    var i;
    const Q = (A, I, B) => {

        let i = I.getProjectedPtBy(A);
        const Q = this.getFacePath(B);
        if (!Q) return;
        let E = [];
        Q.forEach((A => E.push(...A.getLoops())));
        let o = !1;
        for (let A = 0; A < E.length; A++) {

            const g = E[A];
            if (!g.isAnticlockwise()) continue;
            const I = g.getAllCurves().find((A => A.containsPoint(i, e.BuildingTolerance)));
            if (!I) continue;
            const B = I.getParamAt(i);
            o = !0, C.MathUtil.isNearlyEqual(B, I.getStartParam(), e.BuildingTolerance) ? i = I.getStartPt() : C.MathUtil.isNearlyEqual(B, I.getEndParam(), e.BuildingTolerance)  &&  (i = I.getEndPt());
            break
        }
    if (!o) return;
    const s = C.Vector3.XY(i),
    r = this.mgr.getPtNormal(s, B),
    n = {

        position: s,
        type: t.NodeTypeEnum.WallPoint,
        normal: r,
        room: this.mgr.floors.get(B)
    },
a = t.WiringNode.key(A);
return [g.get(a), this.mgr.addPointToPath(n, g, t.WiringNode.key(A), t.NeighborTypeEnum.WallPipe)]
},
E = null   == =  (i = this._getNeighbor(A))  ||  void 0   == =  i ? void 0 : i.crossWallNodes,
o = A.ids.find((A => A  ! ==   I));
if (!o) return;
let s = !1;
for (const g of A.walls) {

    const A = g.leftCurve,
    I = g.rightCurve;
    let C = B.filter((g => A.containsPoint(g))),
    e = I;
    0   == =  C.length  &&  (C = B.filter((A => I.containsPoint(A))), e = A), C.forEach((A => {

        const g = Q(A, e, o);
        g  &&  g.forEach((A => {

            A  &&  E  &&  !E.includes(A.id)  &&  E.push(A.id)
        })), g  &&  (s = !0)
}))
}
s  ||  this.addNeighborRoomCrossNode(A, g, I)
}
addNeighborRoomCrossNode(A, g, I) {

    const e = A.ids.find((A => A  ! ==   I));
    if (!e) return;
    const i = this.getFacePath(I),
    Q = this.getFacePath(e);
    if (!i  ||  !Q) return;
    const E = i.map((A => A.getAllCurves())).flat(),
    o = Q.map((A => A.getAllCurves())).flat(),
    s = (A, I, e) => {

        let B = I.getProjectedPtBy(A);
        const i = C.Vector3.XY(B),
        Q = this.mgr.getPtNormal(i, e),
        E = {

            position: i,
            type: t.NodeTypeEnum.WallPoint,
            normal: Q,
            room: this.mgr.floors.get(e)
        },
    o = t.WiringNode.key(A);
    return [g.get(o), this.mgr.addPointToPath(E, g, t.WiringNode.key(A), t.NeighborTypeEnum.WallPipe)]
},
r = (A, g) => {

    let I, e, t = 0;
    const i = g.getRange(),
    Q = g.getMidTangent().vecRotate(Math.PI / 2);
    return A.forEach((A => {

        const E = g.getParamAt(A.getStartPt()),
        o = g.getParamAt(A.getEndPt());
        let s, r;
        if (C.MathUtil.isNearlyEqual(o, E)) return;
        if (o > E) {

            if (i.max < E  ||  i.min > o) return;
            s = E > i.min ? E : i.min, r = o > i.max ? i.max : o
        } else {

        if (i.max < o  ||  i.min > E) return;
        s = o > i.min ? o : i.min, r = E > i.max ? i.max : E
    }
const n = new C.Line2d(g.getPtAt(s), Q, B.infiniteRange),
a = C.MathAlg.Intersect.curve2ds(n, A),
D = a.length ? Math.abs(a[0].param1) : 1 / 0,
c = new C.Line2d(g.getPtAt(r), Q, B.infiniteRange),
h = C.MathAlg.Intersect.curve2ds(c, A),
w = h.length ? Math.abs(h[0].param1) : 1 / 0,
M = D < w ? D : w;
!I  ||  C.MathUtil.isNearlySmaller(M, I) ? (I = M, t = r - s, e = A) : C.MathUtil.isNearlyEqual(M, I)  &&  r - s > t  &&  (t = r - s, e = A)
})), e
};
A.walls.forEach((A => {

    const g = A.leftCurve,
    C = r(E, g),
    B = r(o, g);
    C  &&  B  &&  (C.containsProjectedPt(B.getStartPt())  &&  s(B.getStartPt(), C, I), C.containsProjectedPt(B.getEndPt())  &&  s(B.getEndPt(), C, I), B.containsProjectedPt(C.getStartPt())  &&  s(C.getStartPt(), C, e), B.containsProjectedPt(C.getStartPt())  &&  s(C.getStartPt(), C, e))
}))
}
addNeighborRoomCrossOpeningNode(A, g, I = !1, e) {

    A.openingLoop.forEach((B => {

        const i = B,
        Q = [];
        for (let A = 0; A < i.length; A++) {

            const I = (i.length - 1 + A) % i.length,
            B = (A + 1) % i.length,
            E = C.Vector3.XY(i[I]).subtract(C.Vector3.XY(i[A])).normalize(),
            o = C.Vector3.XY(i[B]).subtract(C.Vector3.XY(i[A])).normalize(),
            s = E.add(o),
            r = {

                position: C.Vector3.XY(i[A]),
                type: t.NodeTypeEnum.OpeningCheckPoint,
                normal: s
            },
        n = this.mgr.addPointToPath(r, g);
        Q.push(n.id);
        const a = t.WiringNode.key(C.Vector3.XY(i[I]));
        if (!n.neighbors.has(a)) {

            const A = new t.WiringNodeNeighbor(n, C.Vector3.XY(i[I]), e);
            n.neighbors.set(a, A)
        }
    const D = t.WiringNode.key(C.Vector3.XY(i[B]));
    if (!n.neighbors.has(D)) {

        const A = new t.WiringNodeNeighbor(n, C.Vector3.XY(i[B]), e);
        n.neighbors.set(D, A)
    }
}
if (I) {

    const g = A.ids[0],
    I = A.ids[1];
    if (g  &&  I) {

        const A = this.mgr.roomNeighbor.get(g),
        C = null  ==  A ? void 0 : A.find((A => A.ids.includes(I)));
        C  &&  (C.floorNeighbor.crossOpeningNodes = Q)
    }
}
}))
}
generateDividingRoomUnionPath() {

    const A = [],
    g = Array.from(this.mgr.floors.keys());
    for (let I = 0; I < g.length; I++)
    for (let C = I + 1; C < g.length; C++) {

        const e = this.mgr.roomNeighbor.get(g[I]),
        B = null  ==  e ? void 0 : e.find((A => A.ids.includes(g[C])));
        if (!B) continue;
        const t = this.getFaceNeighbor(B);
        if (t  &&  t.dividingLine.length > 0) {

            const e = A.find((A => A.includes(g[I])  ||  A.includes(g[C])));
            e ? (!e.includes(g[I])  &&  e.push(g[I]), !e.includes(g[C])  &&  e.push(g[C])) : A.push([g[I], g[C]])
        }
}
A.forEach((A => {

    const g = [];
    A.forEach((A => {

        const I = this.getFacePath(A);
        I  &&  g.push(...I)
    }));
const I = C.MathAlg.BoolOperate2d.polygonExUnion(g);
I  &&  A.forEach((A => {

    const g = this._getFaceId(A);
    g  &&  this._roomUnionDividingPaths.set(g, I)
}))
}))
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.RouteMath = void 0;
const C = I(0),
e = I(2);
g.RouteMath = class {

    getPolygonNormalAtPt(A, g, I) {

        const C = [];
        A.forEach((A => C.push(...A.getLoops())));
        for (let A = 0; A < C.length; A++) {

            const e = this.getLoopNormalAtPt(C[A], g, I);
            if (e) return e
        }
}
getLoopNormalAtPt(A, g, I) {

    const e = A.isAnticlockwise(),
    B = A.getAllCurves().filter((A => A.containsPoint(g, I))),
    t = e ? Math.PI / 2 : -Math.PI / 2;
    if (1   == =  B.length) {

        const A = B[0].getParamAt(g),
        I = B[0].getTangentAt(A).vecRotate(t);
        return C.Vector3.XY(I).normalize()
    }
if (2   == =  B.length) {

    const A = B[0].getParamAt(g),
    I = B[0].getTangentAt(A),
    e = I.vecRotated(t),
    i = B[1].getParamAt(g),
    Q = B[1].getTangentAt(i),
    E = Q.vecRotated(t),
    o = new C.Line2d(e, e.added(I)),
    s = new C.Line2d(E, E.added(Q));
    o.setRangeInfinit(), s.setRangeInfinit();
    const r = C.MathAlg.Intersect.curve2ds(o, s);
    if (r) return C.Vector3.XY(r[0].point).normalize()
}
}
getMainSide(A, g) {

    let I = A;
    if (I.isZero()) return e.ConnectSideEnum.all;
    g  &&  (I = I.vecRotated(C.Vector3.Z(1), g * Math.PI / 180));
    const B = Math.abs(I.x),
    t = Math.abs(I.y),
    i = Math.abs(I.z);
    return B > t ? B > i ? I.x > 0 ? e.ConnectSideEnum.right : e.ConnectSideEnum.left : I.z > 0 ? e.ConnectSideEnum.top : e.ConnectSideEnum.bottom : t > i ? I.y > 0 ? e.ConnectSideEnum.back : e.ConnectSideEnum.front : I.z > 0 ? e.ConnectSideEnum.top : e.ConnectSideEnum.bottom
}
removeColinearPoint(A) {

    const g = [A[0]],
    I = A.length;
    for (let e = 1; e < I; e++) {

        const B = (e + 1) % I,
        t = new C.Vector3(g[g.length - 1]),
        i = new C.Vector3(A[e]),
        Q = new C.Vector3(A[B]);
        i.equals(Q)  ||  i.subtracted(t).isParallel(Q.subtracted(i))  ||  g.push(A[e])
    }
return g
}
getColinearEdge(A, g) {

    const I = [],
    e = [],
    B = [];
    A.forEach((A => e.push(...A.getAllCurves()))), g.forEach((A => B.push(...A.getAllCurves())));
    for (let A = 0; A < e.length; A++)
    for (let g = 0; g < B.length; g++) C.MathAlg.Overlap.curve2ds(e[A], B[g]).forEach((g => {

        if (C.MathUtil.isNearlyEqual(g.range1.getLength(), 0)) return;
        const B = e[A].clone().setRange(g.range1);
        I.push(B)
    }));
return I
}
getClosestPointToPolygon(A, g, I) {

    let e;
    const B = [];
    if (Array.isArray(g)) g.forEach((A => {

        const g = I ? C.MathAlg.PolygonOffset.execute(A, I).offsetPolygon : A;
        B.push(...g.getAllCurves())
    }));
else {

    const A = I ? C.MathAlg.PolygonOffset.execute(g, I).offsetPolygon : g;
    B.push(...A.getAllCurves())
}
for (let g = 0; g < B.length; g++) {

    const I = C.MathAlg.CalculateDistance.pointToCurve2dSignedInfo(A, B[g]);
    (!e  ||  e.distance > Math.abs(I.distance))  &&  (e = {

        distance: Math.abs(I.distance),
        foot: I.foot
    })
}
return null  ==  e ? void 0 : e.foot
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.InfluenceCollector = void 0;
const C = I(0),
e = I(4);
g.InfluenceCollector = class {

    constructor() {

        this._influenceObj = new Map
    }
getInfluenceObj(A) {

    return this._influenceObj.get(A)
}
addInfluenceObj(A) {

    const g = e.MapManager.instance().getAvoidObjsOnFace(A);
    return g  &&  this._influenceObj.set(A, g), g
}
setInfluenceObj(A, g) {

    this._influenceObj.set(A.id, g)
}
clear() {

    this._influenceObj.clear()
}
addSafeDistanceInfo(A, g) {

    const I = e.MapManager.instance();
    A.forEach((A => {

        var B;
        null   == =  (B = A.rooms)  ||  void 0   == =  B  ||  B.forEach((B => {

            let t;
            const i = e.MapManager.instance().floors.get(B);
            if (!i) return;
            if (C.MathUtil.isNearlyEqual(A.normal.z, 1)) t = this._influenceObj.get(B), t  ||  (t = I.getAvoidObjsOnFace(i));
            else if (C.MathUtil.isNearlyEqual(A.normal.z, -1)) {

                const A = I.floorCeilingRelation.get(B);
                if (t = A ? this._influenceObj.get(A) : void 0, !t  &&  A) {

                    const g = A.split(", ");
                    if (t = I.getAvoidObjsOnFace(g[0]), !t) return;
                    this._influenceObj.set(A, t);
                    const e = I.getRoomPath(A, !1),
                    i = I.getLayerHByRoom(B)  ||  0,
                    Q = C.Plane.XOY(i);
                    e  &&  e.forEach((A => {

                        A.getAllCurves().forEach((A => {

                            const g = Q.getCurve3d(A);
                            I.influenceCollector.addEdgeToGroup(t.faceOutline, g)
                        }))
                }))
        }
} else {

const g = A.curve.getStartPt(),
e = A.curve.getEndPt();
if (i.roomInfos.length) {

    const A = i.roomInfos[0].spaceInfos.find((A => A.floors.includes(i))),
    B = (null  ==  A ? void 0 : A.structureFaces)  ||  [];
    for (let A = 0; A < B.length; A++) {

        const i = B[A],
        Q = i.worldRawPath2d.outer.find((A => C.MathUtil.isNearlyBigger(A.getLength(), 0)));
        if (Q  &&  Q.containsPoint(g)  &&  Q.containsPoint(e)) {

            t = this._influenceObj.get(i.id)  ||  I.getAvoidObjsOnFace(i);
            break
        }
}
}
}
if (!t) return;
let Q = t.tubeGroups.get(g);
Q  ||  (Q = [], t.tubeGroups.set(g, Q)), this.addEdgeToGroup(Q, A.curve)
}))
}))
}
addEdgeToGroup(A, g) {

    if (g.isLine()) {

        const I = g.getStartTangent(),
        C = A.find((A => A.dir.isParallel(I)));
        C ? C.edges.push(g) : A.push({

            dir: I,
            edges: [g]
        })
} else {

const I = g.getCenter(),
e = A.find((A => A.center  &&  A.center.equals(I)));
e ? e.edges.push(g) : A.push({

    center: I,
    dir: C.Vector3.O(),
    edges: [g]
})
}
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.BaseMapCreator = void 0;
const C = I(0),
e = I(5),
B = I(1),
t = I(4),
i = I(103),
Q = I(3),
E = I(2);
g.BaseMapCreator = class {

    constructor(A, g, I, C) {

        this._startDevice = A, this._targets = g, this._deviceNodeMap = new Map, this._nodesMap = new Map, this._roomDeviceNodeMap = new Map, this._switchLight = new Map, this._layer = I, this._setting = C
    }
get nodesMap() {

    return this._nodesMap
}
get switchLight() {

    return this._switchLight
}
get roomDeviceNodeMap() {

    return this._roomDeviceNodeMap
}
get wallIntersectInfo() {

    if (!this._wallIntersectInfo) {

        const A = Array.from(this._deviceNodeMap.values());
        this._wallIntersectInfo = this.calculateWallIntersect(A)
    }
return this._wallIntersectInfo
}
init() {
}
createMap() {

    this._nodesMap.clear(), this._roomDeviceNodeMap.clear();
    const A = t.MapManager.instance().getNodesMap(this._layer, this._setting);
    if (!A) return this._nodesMap;
    A.forEach((A => {

        this._nodesMap.set(A.id, A.clone())
    }));
const g = this._setting.minDistanceToWall * this._setting.concaveWallRatio;
this.calculateConcaveCorner(g);
const I = [];
this._startDevice  &&  I.push(this.getContentNodeArgs(this._startDevice)), this._targets.forEach((A => I.push(this.getContentNodeArgs(A))));
const C = this._setting.type   == =  Q.BranchTypeEnum.WeakSocket ? void 0 : I;
return I.forEach((A => {

    const g = A.content  &&  this._needIgnoreSafeDistance(A.content),
    I = t.MapManager.instance().addAvoidNode(A, this._nodesMap, this._setting, C, g);
    if (A.content  &&  this._deviceNodeMap.set(A.content, I), I.room) {

        const A = this._roomDeviceNodeMap.get(I.room.id);
        A ? A.push(I) : this._roomDeviceNodeMap.set(I.room.id, [I])
    }
0   == =  I.neighbors.size  &&  this.addAloneDeviceEdges(I)
})), this._nodesMap
}
createMapWithGroup() {

    this._nodesMap.clear(), this._roomDeviceNodeMap.clear();
    const A = [];
    A[0] = {

        map: this._nodesMap,
        nodes: []
    };
const g = t.MapManager.instance().getNodesMap(this._layer, this._setting);
if (!g) return [];
g.forEach((A => {

    this._nodesMap.set(A.id, A.clone())
}));
const I = this._setting.minDistanceToWall * this._setting.concaveWallRatio;
this.calculateConcaveCorner(I);
const C = [],
B = new i.MapGroupApi(this._setting);
return this._targets.forEach((A => C.push(this.getContentNodeArgs(A)))), this._startDevice  &&  C.push(this.getContentNodeArgs(this._startDevice)), B.calculateGroup(C).forEach((g => {

    let I = g[0];
    if (g.length > 1) {

        const C = B.buildDevicesGroupMap(g),
        t = [];
        C  &&  (g.forEach((A => {

            const g = C.get(e.WiringNode.key(A.position));
            g  &&  (t.push(g), g.content  &&  this._deviceNodeMap.set(g.content, g))
        })), A.push({

        map: C,
        nodes: t
    })), I = B.getGroupMapLinkNode(g, this._startDevice), I  &&  t[0].group  &&  (t[0].group.linkNode = e.WiringNode.key(I.position))
}
const i = I  &&  t.MapManager.instance().addAvoidNode(I, this._nodesMap, this._setting, C);
i  &&  i.content  &&  (0   == =  i.neighbors.size  &&  this.addAloneDeviceEdges(i), this._deviceNodeMap.set(i.content, i), A[0].nodes.push(i))
})), this._deviceNodeMap.forEach((A => {

if (A.room) {

    const g = this._roomDeviceNodeMap.get(A.room.id);
    g ? g.push(A) : this._roomDeviceNodeMap.set(A.room.id, [A])
}
})), A
}
addAloneDeviceEdges(A) {

    if (!A.room) return;
    const g = t.MapManager.instance().getNodeForward(A, this._setting)   == =  Q.AutoForwardEnum.Ceiling,
    I = t.MapManager.instance().getRoomInnerCurves(A.room.id, g);
    if (!I) return;
    let B, i, E;
    const o = (g, I) => {

        const C = g.getPtAt(I).sqDistanceTo(A.position);
        (!B  ||  C < B)  &&  (i = g, E = I, B = C)
    };
if (I.forEach((g => {

    const I = g.getProjectedPtBy(A.position);
    g.containsPoint(I) ? o(g, g.getParamAt(I)) : this._setting.routeModel   == =  Q.RouteModelEnum.PtToPt  &&  (o(g, g.getStartParam()), o(g, g.getEndParam()))
})), i  &&  E) {

const g = i.getTangentAt(E).vecRotate(Math.PI / 2),
I = {

    position: C.Vector3.XY(i.getPtAt(E)),
    type: e.NodeTypeEnum.WallPoint,
    normal: C.Vector3.XY(g),
    room: A.room
};
t.MapManager.instance().addPointToPath(I, this._nodesMap, A.id)
}
}
addWaterValveNode(A) {

    const g = this.getContentNodeArgs(A);
    g.type = e.NodeTypeEnum.AvoidDevicePoint;
    const I = g.position,
    i = new C.Vector3(A),
    E = i.subtracted(g.position).getLength() < Q.waterTubeDiameter / 2;
    E  ||  (g.position = i);
    const o = C.Vector3.X(1).vecRotated(C.Vector3.Z(1), A.ZRotation * Math.PI / 180),
    s = A.XSize * Q.valveJointFactor;
    let r, n, a;
    const D = g.room  &&  t.MapManager.instance().getRoomInnerLoops(g.room.id);
    if (D  &&  E)
    for (let A = 0; A < (null  ==  D ? void 0 : D.length); A++) {

        const I = D[A].getAllCurves(),
        e = I.findIndex((A => A.containsPoint(g.position)));
        if (-1   == =  e) continue;
        a = I[e];
        const t = a.getRange(),
        i = a.getParamAt(g.position);
        let Q = i - s,
        E = i + s;
        Q < t.min  &&  (Q = t.min + B.TubeDiameterEnum.D25), E > t.max  &&  (E = t.max - B.TubeDiameterEnum.D25), r = C.Vector3.XY(a.getPtAt(Q)), n = C.Vector3.XY(a.getPtAt(E)), r.z = g.position.z, n.z = g.position.z;
        break
    }
if (!a) {

    const A = g.room  &&  t.MapManager.instance().getRoomInnerCurves(g.room.id);
    a = null  ==  A ? void 0 : A.find((A => A.containsPoint(I)))
}
if (!r  ||  !n)
if (a) {

    const A = a.getParamAt(I),
    C = a.getRange(),
    e = A - C.min,
    B = C.max - A,
    t = s > e ? e : s,
    i = s > B ? B : s,
    Q = Math.sign(a.getTangentAt(A).dot(o));
    r = g.position.added(o.multiplied(-t * Q)), n = g.position.added(o.multiplied(i * Q))
} else r = g.position.added(o.multiplied(-s)), n = g.position.added(o.multiplied(s));
const c = t.MapManager.instance().addNodeIsolated(g, this._nodesMap),
h = Object.assign({
}, g);
let w = a ? a.getProjectedPtBy(r) : r;
h.position = C.Vector3.XY(w, r.z), h.type = e.NodeTypeEnum.AvoidDeviceTurningPoint;
const M = t.MapManager.instance().addAvoidNode(h, this._nodesMap, this._setting, [g]);
0   == =  M.neighbors.size  &&  this.addAloneDeviceEdges(M);
let l = M;
const y = Object.assign({
}, g);
w = a ? a.getProjectedPtBy(n) : n, y.position = C.Vector3.XY(w, n.z), y.type = e.NodeTypeEnum.AvoidDeviceTurningPoint;
const d = t.MapManager.instance().addAvoidNode(y, this._nodesMap, this._setting, [g]);
0   == =  d.neighbors.size  &&  this.addAloneDeviceEdges(d);
let u = d;
if (!E  &&  a) {

    const A = M.genArgs();
    A.position = r, l = t.MapManager.instance().addNodeIsolated(A, this._nodesMap), t.MapManager.instance().addNeighbor(l, M, this._nodesMap, e.NeighborTypeEnum.avoidOpening);
    const g = d.genArgs();
    g.position = n, u = t.MapManager.instance().addNodeIsolated(g, this._nodesMap), t.MapManager.instance().addNeighbor(u, d, this._nodesMap, e.NeighborTypeEnum.avoidOpening)
}
t.MapManager.instance().addNeighbor(c, l, this._nodesMap, e.NeighborTypeEnum.avoidOpening), t.MapManager.instance().addNeighbor(c, u, this._nodesMap, e.NeighborTypeEnum.avoidOpening), this._deviceNodeMap.set(A, c)
}
addPreformsNodes(A) {

    const g = (A, I, C) => {

        A.neighbors.forEach((B => {

            if (C.includes(B.id)) return;
            if (B.hasAvoidFlag()) return;
            const t = this._nodesMap.get(B.id);
            if (t  &&  I.containsPoint(t.position)) {

                B.addFlag(e.NeighborTypeEnum.alongPreforms);
                const i = this._nodesMap.get(B.id),
                Q = null  ==  i ? void 0 : i.neighbors.get(A.id);
                Q  &&  Q.addFlag(e.NeighborTypeEnum.alongPreforms), C.push(B.id), g(t, I, C)
            }
    }))
};
for (let I = 0; I < A.length; I++) {

    const C = A[I];
    for (let A = 0, I = 1; I < C.length; A = I++) {

        const B = C[A].neighbors.get(C[I].id);
        if (!B  ||  B.hasAvoidFlag()) continue;
        const i = B.edge,
        Q = C[A].genArgs(),
        E = C[I].genArgs(),
        o = t.MapManager.instance().addPointToPath(Q, this._nodesMap),
        s = t.MapManager.instance().addPointToPath(E, this._nodesMap),
        r = [o.id];
        g(o, i, r), r.length < 2  &&  !o.neighbors.has(s.id)  &&  t.MapManager.instance().addNeighbor(o, s, this._nodesMap, e.NeighborTypeEnum.alongPreforms)
    }
}
}
_needIgnoreSafeDistance(A) {

    return this._setting.type   == =  Q.BranchTypeEnum.WeakSocket  &&  new E.ContentDecorator(A).isWeakBox()
}
setInvalidPath(A, g) {

    let I = A.neighbors.get(g.id);
    I  &&  I.addFlag(e.NeighborTypeEnum.invalid), I = g.neighbors.get(A.id), I  &&  I.addFlag(e.NeighborTypeEnum.invalid)
}
buildLightPath(A, g) {

    return []
}
buildSwitchPath(A) {

    return []
}
getNodeByContent(A) {

    return this._deviceNodeMap.get(A)
}
getContentNodeArgs(A) {

    const g = t.MapManager.instance();
    let I = g.getCompType(this._setting.type),
    B = g.getContentValidPt(A, I);
    const i = g.getRoomByPt(new C.Vector2(B), !0),
    Q = g.getPtNormal(B, null  ==  i ? void 0 : i.id);
    return {

        position: B,
        type: e.NodeTypeEnum.DevicePoint,
        normal: Q,
        room: i,
        content: A
    }
}
getAvoidNodeLinks(A) {

    const g = [],
    I = [],
    C = A => {

        I.push(A.id);
        let e = !0;
        if (A.neighbors.forEach((A => A.hasAvoidFlag()  &&  (e = !1))), e) g.push(A);
        else
        for (let g of A.neighbors)
        if (!I.includes(g[0])) {

            const A = this._nodesMap.get(g[0]);
            A  &&  C(A)
        }
};
return C(A), g
}
getValidLinkNodes(A, g) {

    const I = [];
    for (let C = 0; C < A.length; C++) {

        let B = [A[C]];
        A[C].type   == =  e.NodeTypeEnum.AvoidDevicePoint  &&  (B = this.getAvoidNodeLinks(A[C])), B.forEach((e => g.has(A[C].id)  &&  I.push(e)))
    }
return I
}
nodesGroupByRoom(A) {

    const g = new Map;
    return A.forEach((A => {

        if (!A.room) return;
        const I = g.get(A.room.id);
        I ? I.push(A) : g.set(A.room.id, [A])
    })), g
}
getClosestDevice(A, g) {

    let I, C, B;
    for (let i = 0; i < A.length; i++) {

        const Q = A[i];
        for (let E = 0; E < g.length; E++) {

            const o = g[E];
            if (Q   == =  o) break;
            let s, r = !1;
            if (Q.room  &&  o.room  &&  (r = Q.room   == =  o.room, !r)) {

                const A = t.MapManager.instance().roomNeighbor.get(Q.room.id);
                s = null  ==  A ? void 0 : A.find((A => A.ids.includes(o.room.id)))
            }
        if (!r  &&  !s) continue;
        let n = Math.abs(Q.position.x - o.position.x) + Math.abs(Q.position.y - o.position.y);
        n = r ? n : n * e.NeighborWeightEnum.WallPipe, (!B  ||  B > n)  &&  (I = A[i], C = g[E], B = n)
    }
}
return [I, C]
}
calculateWallIntersect(A, g = !1) {

    const I = [],
    e = t.MapManager.instance().floors.keys();
    for (const A of e) {

        const C = t.MapManager.instance().getRoomInnerCurves(A, g);
        C  &&  I.push(...C)
    }
const B = (A, g) => {

    const e = new C.Line2d(A, g, Q.infiniteRange),
    B = [],
    t = [];
    return I.forEach((A => {

        A.isLine()  &&  g.isParallel(A.getDirection())  ||  C.MathAlg.Intersect.curve2ds(A, e).forEach((I => {

            C.MathUtil.isNearlyEqual(I.param2, 0) ? A.getTangentAt(I.param1).vecRotate(Math.PI / 2).dot(g) > 0 ? t.push(I.param2) : B.push(I.param2) : I.param1 > A.getStartParam()  &&  I.param1 < A.getEndParam()  &&  (I.param2 > 0 ? B.push(I.param2) : t.push(I.param2))
        }))
})), B.sort(((A, g) => A - g)), t.sort(((A, g) => g - A)), {

forward: B,
back: t
}
},
i = new Map;
return A.forEach((A => {

    let g = C.Vector2.X(1),
    I = C.Vector2.Y(1);
    C.MathUtil.isNearlyEqual(A.normal.z, 0)  &&  (g = new C.Vector2(A.normal), I = g.vecRotated(Math.PI / 2));
    const e = B(A.position, g),
    t = B(A.position, I);
    i.set(A, [{

            dir: g,
            param: e
        }, {

        dir: I,
        param: t
    }])
})), i
}
calculateConcaveCorner(A) {

    const g = t.MapManager.instance(),
    I = (I, B, t, i, Q) => {

        const E = C.MathAlg.Intersect.curve2ds(I, B);
        if (!E.length) return;
        const o = E[0].param1;
        let s, r;
        if (o > i.max  &&  Q > 0) s = o - i.max, r = I.getPtAt(i.max);
        else {

            if (!(o < i.min  &&  Q < 0)) return o;
            s = i.min - o, r = I.getPtAt(i.min)
        }
    const n = r.midTo(E[0].point);
    if (!g.isPtInRoom(n, t)) return o;
    if (Math.abs(s) > A) return o;
    const a = B.getTangentAt(E[0].param2),
    D = {

        position: C.Vector3.XY(E[0].point),
        type: e.NodeTypeEnum.WallPoint,
        normal: C.Vector3.XY(a.vecRotated(Math.PI / 2)),
        room: t
    };
return g.addPointToPath(D, this.nodesMap, e.WiringNode.key(r)), o
};
g.floors.forEach((A => {

    const C = g.getRoomForward(A, this._setting),
    e = g.getRoomPathWithOpening(A.id, C   == =  Q.AutoForwardEnum.Floor),
    B = [];
    null  ==  e  ||  e.forEach((A => B.push(...A.getLoops()))), B.forEach((g => {

        if (g.isAnticlockwise()) {

            const C = g.getAllCurves();
            for (let g = 0; g < C.length; g++) {

                if (!C[g].isLine()) return;
                const e = C[g].getRange(),
                B = C[g].clone();
                B.setRangeInfinit();
                let t = g + C.length - 2,
                i = g + 2;
                for (; i < t; i++) {

                    const g = C[i % C.length];
                    if (void 0  ! ==   I(B, g, A, e, 1)) break
                }
            if (i  ! ==   t) {

                t = i - C.length - 1;
                for (let i = g - 2; i > t; i--) {

                    const g = C[(i + C.length) % C.length];
                    if (I(B, g, A, e, -1)) break
                }
        }
}
}
}))
}))
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.WallFaceInfluenceProcess = void 0;
const C = I(0),
e = I(2),
B = I(4),
t = I(19);
class i extends t.InfluenceProcess {

    calculateVerticalAvoidPts(A) {

        const g = B.MapManager.instance(),
        {

            args: I,
            isCeiling: e,
            wallFace: t,
            ignoreSafeDistance: i
        } = A,
    Q = e ? C.Vector3.Z(1) : C.Vector3.Z(-1),
    E = g.getLayerHByNode(I);
    if (E) {

        const A = e ? E.slabH + E.layerH - I.position.z : I.position.z - E.slabH;
        Q.multiply(A)
    }
const o = t  &&  g.getAvoidObjsOnFace(t);
if (!o  ||  !o.curve) return;
const s = C.Plane.XOY(I.position.z).getCurve3d(o.curve),
r = this._calculateAvoidLine(A, s, Q, !0),
n = i ? void 0 : this._calculateSafeLine(I, t, s, Q);
return this._calculateSafeDistance(I, r, n)
}
calculateHorizontalAvoidPts(A) {

    const g = B.MapManager.instance(),
    {

        args: I,
        isCeiling: t,
        wallFace: i,
        ignoreSafeDistance: Q,
        prePt: E
    } = A,
o = this._getInfluenceObj(i.id),
s = g.getLayerHByNode(I);
if (!o  ||  !s  ||  !E) return;
const r = E.dir.isParallel(C.Vector3.Z(1)) ? C.Plane.XOY(I.position.z).getCurve3d(o.curve) : new C.Line3d(C.Vector3.XY(I.position, s.slabH), C.Vector3.XY(I.position, s.slabH + s.layerH)),
n = E.dir.multiplied(E.linkTube.getLength()),
a = this._calculateAvoidLine(A, r, n),
D = Q ? void 0 : this._calculateSafeLine(I, i, r, n);
let c = I.position;
const h = new e.ContentDecorator(I.content);
if (a  &&  (h.isStrongBox()  ||  h.isWeakBox())) {

    const A = a.referenceLine.getParamAt(I.position),
    g = 2 * I.content.ZSize;
    if (t  &&  a.endBlock) {

        const e = a.endBlock.begin - A - g;
        c = I.position.added(C.Vector3.Z(e))
    } else if (!t  &&  a.beginBlock) {

    const e = a.beginBlock.end - A + g;
    c = I.position.added(C.Vector3.Z(e))
}
}
return this._calculateSafeDistance(I, a, D, c)
}
calculateNodeInAvoidRange(A, g, I = !1) {

    const e = B.MapManager.instance().getAvoidObjsOnFace(g);
    if (!e  ||  !e.curve) return;
    const t = C.Plane.XOY(A.position.z).getCurve3d(e.curve),
    i = I ? C.Vector3.Z(1) : C.Vector3.Z(-1),
    Q = B.MapManager.instance().getLayerHByNode(A);
    if (Q) {

        const g = I ? Q.slabH + Q.layerH - A.position.z : A.position.z - Q.slabH;
        i.multiply(g)
    }
const E = this._calculateAvoidLine1(A, g, t, i);
if (!E) return !1;
const o = E.referenceLine.getParamAt(A.position);
return E.sections.some((A => A  &&  A.begin < o  &&  A.end > o))
}
_calculateAvoidLine1(A, g, I, C) {

    const t = B.MapManager.instance().getAvoidObjsOnFace(g);
    if (!t) return;
    const i = {

        face: g,
        referenceLine: I,
        sections: [],
        avoidDir: C.reversed().normalized()
    },
Q = new e.ContentDecorator(A.content).getContentBox();
return this._collectAvoidInfo(A.position, Q, t.faceHoles, 0, 0, I, C, i), t.avoidContents.forEach((g => {

    const e = [];
    g.forEach((g => A.content  &&  A.content  ! ==   g.content  &&  e.push(g.box))), this._collectAvoidInfo(A.position, Q, e, 0, 0, I, C, i)
})), i
}
_calculateAvoidLine(A, g, I, C = !1) {

    const {

        args: t,
        ignoreDevices: i,
        wallFace: Q,
        leftOffset: E,
        rightOffset: o
    } = A;
if (!t.room  ||  !t.content) return;
const s = new e.ContentDecorator(A.args.content),
r = s.getCWCompType(),
n = B.MapManager.instance().getAvoidObjsOnFace(Q);
if (!n) return;
const a = {

    face: Q,
    referenceLine: g,
    sections: [],
    avoidDir: s.isWater() ? I.reversed().normalized() : void 0
},
D = new e.ContentDecorator(t.content).getContentBox();
return this._collectAvoidInfo(A.args.position, D, n.faceHoles, E, o, g, I, a), n.avoidContents.forEach((B => {

    const t = [];
    B.forEach((g => {

        return A.args.content  ! ==   (I = g).content  &&  !i.find((A => A.content   == =  I.content))  &&  (C  &&  r   == =  new e.ContentDecorator(I.content).getCWCompType() ? void 0 : !s.isWater()  ||  !new e.ContentDecorator(I.content).isWater())  &&  t.push(g.box);
        var I
    }));
const Q = this._getTubeDefaultDiameter(r);
this._collectAvoidInfo(A.args.position, D, t, Q, Q, g, I, a)
})), a
}
_calculateSafeLine(A, g, I, C) {

    const B = this._getInfluenceObj(g.id),
    t = new e.ContentDecorator(A.content).getCWCompType(),
    i = {

        face: g,
        referenceLine: I,
        sections: [],
        avoidDir: C.reversed().normalized()
    },
Q = new e.ContentDecorator(A.content).getContentBox(),
E = A.position.clone();
return C.z > 0  &&  Q  &&  (E.z  +=  Q.getSize().z), B  &&  B.tubeGroups.forEach(((A, g) => {

    const e = this._getSafeDistance(t, g),
    B = A.find((A => C.isParallel(A.dir))),
    Q = null  ==  B ? void 0 : B.edges.map((A => A.getBoundingBox()));
    Q  &&  this._collectAvoidInfo(E, void 0, Q, e, e, I, C, i)
})), i
}
_calculateSafeDistance(A, g, I, e) {

    const B = g  &&  g.sections.length > 0,
    t = I  &&  I.sections.length > 0;
    if (!B  &&  !t) return;
    const i = e  ||  A.position,
    Q = B ? g.referenceLine : I.referenceLine,
    E = B ? g.avoidDir : I.avoidDir,
    o = Q.getStartParam(),
    s = Q.getEndParam(),
    r = Q.getParamAt(i),
    n = (g, I = !1) => {

        const e = Q.getPtAt(g),
        B = g > r ? Q.getTangentAt(g) : Q.getTangentAt(g).reversed();
        return {

            dir: B,
            cross: I,
            pos: e,
            linkTube: new C.Line3d(A.position, e),
            avoidDir: E ? B.added(E).normalize() : B.normalize()
        }
},
a = (A, g) => {

    const I = [];
    if (void 0  ! ==   g  &&  A.sections[g]) {

        const C = A.sections[g],
        e = this._getBeginPt(C),
        B = this._getEndPt(C);
        let t = void 0  ! ==   A.beginBlock  &&  this._getEndPt(A.beginBlock) > e;
        e > o  &&  I.push(n(e, t)), t = void 0  ! ==   A.endBlock  &&  this._getBeginPt(A.endBlock) < B, B < s  &&  I.push(n(B, t))
    }
return I.length ? I : void 0
},
D = g ? g.sections.findIndex((A => this._getBeginPt(A) < r  &&  r < this._getEndPt(A))) : -1,
c = I ? I.sections.findIndex((A => this._getBeginPt(A) < r  &&  this._getEndPt(A) > r)) : -1;
if (!g  ||  !g.sections.length) return I  &&  a(I, c);
if (!I  ||  !I.sections.length) return g  &&  a(g, D);
const h = [],
w = I.sections,
M = (A, I, C) => {

    let e, B = -1   == =  I ? w.length - 1 : I;
    for (; B  >=  0  &&  (e = w[B], !(this._getBeginPt(e) < A  &&  this._getEndPt(e) > A)); B--);
    if (B < 0  ||  !e) return A;
    const t = this._getBeginPt(e);
    let i, Q = -1   == =  C ? g.sections.length - 1 : C;
    for (; Q  >=  0  &&  (i = g.sections[Q], !(this._getBeginPt(i) < t  &&  this._getEndPt(i) > t)); Q--);
    if (Q < 0  ||  !i) return t;
    const E = this._getBeginPt(i);
    return M(E, B - 1, Q - 1)
},
l = (A, I, C) => {

    let e, B = -1   == =  I ? 0 : I;
    for (; B < w.length  &&  (e = w[B], !(this._getBeginPt(e) < A  &&  this._getEndPt(e) > A)); B++);
    if (B  >=  w.length  ||  !e) return A;
    const t = this._getEndPt(e);
    let i, Q = -1   == =  C ? 0 : C;
    for (; Q < g.sections.length  &&  (i = g.sections[Q], !(this._getBeginPt(i) < t  &&  this._getEndPt(i) > t)); Q++);
    if (Q  >=  g.sections.length  ||  !i) return t;
    const E = this._getEndPt(i);
    return l(E, B + 1, Q + 1)
},
y = g.sections[D];
let d = y ? this._getBeginPt(y) : r;
const u = M(d, c, D);
if (u > o  &&  !C.MathUtil.isNearlyEqual(r, u)) {

    const A = void 0  ! ==   I.beginBlock  &&  this._getEndPt(I.beginBlock) > u  ||  void 0  ! ==   g.beginBlock  &&  this._getEndPt(g.beginBlock) > u;
    h.push(n(u, A))
}
d = y ? this._getEndPt(y) : r;
const p = l(d, c, D);
if (p < s  &&  !C.MathUtil.isNearlyEqual(u, p)) {

    const A = void 0  ! ==   I.endBlock  &&  this._getBeginPt(I.endBlock) < p  ||  void 0  ! ==   g.endBlock  &&  this._getBeginPt(g.endBlock) < p;
    h.push(n(p, A))
}
return h.length ? h : void 0
}
_collectAvoidInfo(A, g, I, e, B, t, i, Q) {

    const E = Q,
    o = E.sections;
    let s = E.beginBlock  &&  this._getEndPt(E.beginBlock),
    r = E.endBlock  &&  this._getBeginPt(E.endBlock);
    const n = new C.Line3d(A, i, [0, i.getLength()]),
    a = i.getLength();
    let D = n.getParamAt((null  ==  g ? void 0 : g.min)  ||  A),
    c = n.getParamAt((null  ==  g ? void 0 : g.max)  ||  A);
    if (D > c) {

        let A = D;
        D = c, c = A
    }
I.forEach((g => {

    let I = n.getParamAt(g.min),
    C = n.getParamAt(g.max);
    if (I > C) {

        let A = I;
        I = C, C = A
    }
if (D + a - I < 0) return;
if (c - I > 0) {

    if (!((c - I) * (D - C) < 0)) return; {

        const I = t.getParamAt(A),
        C = t.getParamAt(g.min),
        i = t.getParamAt(g.max),
        Q = C > i ? i : C,
        o = C > i ? C : i;
        o < I  &&  (!s  ||  s < o)  &&  (E.beginBlock = {

            begin: Q,
            end: o,
            blockDistance: 0,
            beginOff: e,
            endOff: B
        }, s = o), Q > I  &&  (!r  ||  Q < r)  &&  (E.endBlock = {

        begin: Q,
        end: o,
        blockDistance: 0,
        beginOff: e,
        endOff: B
    }, r = Q)
}
}
const Q = t.getParamAt(g.min),
h = t.getParamAt(g.max),
w = Q > h ? h : Q,
M = Q > h ? Q : h,
l = g.min.subtracted(A).dot(i),
y = g.max.subtracted(A).dot(i),
d = {

    begin: w,
    end: M,
    blockDistance: l > y ? y : l,
    beginOff: e,
    endOff: B
};
this._addAvoidSection(o, d)
})), E.sections = o.filter((A => !!A)), E.sections.sort(((A, g) => A.begin - g.begin))
}
}
g.WallFaceInfluenceProcess = i
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.NavigateAlgo = void 0;
const C = I(0);
g.NavigateAlgo = class {

    constructor(A, g) {

        this.funcPathCost = g, this.nodeArray = Array.from(A.values()), this.keyToIdxMap = new Map, this.nodeArray.forEach(((A, g) => this.keyToIdxMap.set(A.id, g))), this.neighborDis = [], this.floyd = []
    }
_initDistance(A) {

    const g = A.length;
    for (let A = 0; A < g; A++) this.neighborDis[A] = [];
    for (let I = 0; I < g; I++) this.neighborDis[I][I] = 0, A[I].neighbors.forEach((g => {

        const C = this.keyToIdxMap.get(g.id),
        e = void 0  ! ==   C  &&  this.nodeArray[C],
        B = e  &&  this.funcPathCost(A[I], e),
        t = this.keyToIdxMap.get(g.id);
        void 0  ! ==   B  &&  void 0  ! ==   t  &&  (this.neighborDis[I][t] = B, this.neighborDis[t][I] = B)
    }))
}
floydPaths() {

    const A = this.nodeArray.length;
    this._initDistance(this.nodeArray);
    const g = this.floyd;
    for (let A = 0; A < this.nodeArray.length; A++) g[A] = [];
    for (let I = 0; I < A; I++)
    for (let C = 0; C < A; C++) null  !=  this.neighborDis[I][C]  &&  (g[I][C] = this.neighborDis[I][C]);
    for (let I = 0; I < A; I++)
    for (let C = 0; C < A; C++)
    if (null  !=  g[C][I])
    for (let e = C + 1; e < A; e++) void 0  ! ==   g[I][e]  &&  (void 0   == =  g[C][e]  ||  g[C][e] > g[C][I] + g[I][e])  &&  (g[C][e] = g[C][I] + g[I][e], g[e][C] = g[C][e])
}
_genInventoryNodes(A) {

    const g = [];
    return A.forEach((A => {

        if (!A.length) return;
        let I, C = 0;
        for (let e = 0; e < A.length; e++) {

            const B = A[e],
            t = A[e + 1];
            let i = this.keyToIdxMap.get(A[e].id);
            i  ||  (i = this.nodeArray.length, this.nodeArray.push(B), this.keyToIdxMap.set(B.id, i)), !I  &&  (I = i), B.neighbors.size > 2  &&  I  ! ==   i  &&  (g.push({

                u: I,
                v: i,
                dist: C
            }), C = 0, I = i), t  &&  (C  +=  this.funcPathCost(B, t))
    }
const e = this.keyToIdxMap.get(A[A.length - 1].id);
I  &&  e  &&  g.push({

    u: I,
    v: e,
    dist: C
})
})), g
}
_kruskal(A, g, I = new Map) {

    if (A.length < 2) return;
    const C = [];
    for (let g = 0; g < A.length; g++)
    for (let I = g + 1; I < A.length; I++) C.push({

        u: A[g],
        v: A[I],
        dist: this.floyd[A[g]][A[I]]
    });
C.sort(((A, g) => A.dist - g.dist));
const e = [];
null  ==  g  ||  g.forEach((A => {

    A.length  &&  A.forEach((A => this._kkAddEdge(A, e)))
}));
for (let A = 0; A < C.length; A++) {

    const g = C[A],
    B = I.get(g.u),
    t = I.get(g.v);
    B  &&  B > 2  ||  t  &&  t > 2  ||  this._kkAddEdge(g, e)  &&  (I.set(g.u, B ? B + 1 : 1), I.set(g.v, t ? t + 1 : 1))
}
return e.find((A => A  &&  A.length > 0))
}
_kkAddEdge(A, g) {

    let I, C;
    if (g.forEach(((g, e) => {

        g.find((g => g.u   == =  A.u  ||  g.v   == =  A.u))  &&  (I = e), g.find((g => g.u   == =  A.v  ||  g.v   == =  A.v))  &&  (C = e)
    })), void 0   == =  I  ||  void 0   == =  C) void 0  ! ==   I ? g[I] ? g[I].push(A) : g[I] = [A] : void 0  ! ==   C ? g[C] ? g[C].push(A) : g[C] = [A] : g[A.u] = [A];
else {

    if (I   == =  C) return !1;
    g[C].push(A), g[I].push(...g[C]), g[C] = []
}
return !0
}
computeElec(A, g, I = !1, C, e = !0) {

    e  &&  this.floydPaths();
    const B = [],
    t = [];
    let i = new Map,
    Q = A  &&  this.keyToIdxMap.get(A.id);
    g.forEach(((A, g) => {

        const I = [];
        A.forEach((A => {

            const g = A  &&  this.keyToIdxMap.get(A.id);
            void 0  ! ==   g  &&  I.push(g)
        }));
    const e = this._kruskal(I, void 0, i);
    if (e) {

        if (C   == =  g  &&  void 0  ! ==   Q) {

            const A = this._insertEdge(Q, i, e);
            if (A) {

                const g = i.get(A.u),
                I = i.get(A.v);
                i.set(A.u, g ? g + 1 : 1), i.set(A.v, I ? I + 1 : 1)
            }
    }
e.length > 0  &&  B.push(e)
}
t.push(...I)
}));
let E = [];
if (t.length > 1) {

    const A = g.length > 1 ? this._kruskal(t, B) : B[0];
    if (!A  ||  0   == =  A.length) return [];
    E = A, i = this._getNodeLinkCnt(E), void 0  ! ==   Q  &&  this._insertEdge(Q, i, E), void 0   == =  Q  &&  (Q = E[0].u)
} else {

if (void 0   == =  Q) return [];
E = [{

        u: Q,
        v: t[0],
        dist: this.floyd[Q][t[0]]
    }]
}
return this._convertKruskalToRoutes(E, Q, I)
}
_getNodeLinkCnt(A) {

    const g = new Map;
    return A.forEach((A => {

        const I = g.get(A.u);
        g.set(A.u, I ? I + 1 : 1);
        const C = g.get(A.v);
        g.set(A.v, C ? C + 1 : 1)
    })), g
}
_convertKruskalToRoutes(A, g, I) {

    if (!A.length) return [];
    const C = [],
    e = [],
    B = new Set,
    t = g => {

        e.includes(g)  ||  (e.push(g), B.add(g), A.filter((A => A.u   == =  g  ||  A.v   == =  g)).forEach((A => {

            const I = A.u   == =  g ? A.v : A.u;
            if (e.includes(I)) return;
            const i = this._getRoutes(g, I, A.dist, B),
            Q = this._edgesToPath(g, I, i);
            Q.length  &&  (C.push(Q), t(I))
        })))
};
return g  ||  (g = A[0].u), t(g), I ? this._adjustRoute(C) : C.map((A => A[0].nodes))
}
_getRoutes(A, g, I, e) {

    const B = [],
    t = (A, i, Q) => {

        if (A   == =  g) return !0;
        const E = this.nodeArray[A].neighbors,
        o = this.neighborDis[A],
        s = [];
        for (const A of E) {

            const g = this.keyToIdxMap.get(A[0]);
            void 0  ! ==   g  &&  s.push({

                idx: g,
                dir: A[1].edge.getStartTangent()
            })
    }
s.sort(((A, g) => {

    const I = null  ==  e ? void 0 : e.has(A.idx),
    C = null  ==  e ? void 0 : e.has(g.idx);
    return I  &&  !C ? -1 : !I  &&  C ? 1 : Q ? g.dir.dot(Q) - A.dir.dot(Q) : o[g.idx] - o[A.idx]
}));
for (let e = 0; e < s.length; e++) {

    const Q = s[e].idx,
    E = Q  &&  B.find((g => !(g.u  ! ==   Q  &&  g.v  ! ==   Q  ||  g.u  ! ==   A  &&  g.v  ! ==   A)));
    if (void 0  ! ==   Q  &&  !E  &&  C.MathUtil.isNearlyEqual(i + o[Q] + this.floyd[Q][g], I)) {

        const g = {

            u: A,
            v: Q,
            dist: o[Q]
        };
    if (B.push(g), t(Q, i + o[Q], s[e].dir)) return !0;
    B.pop()
}
}
return !1
};
return t(A, 0), B.forEach((A => {

    null  ==  e  ||  e.add(A.u), null  ==  e  ||  e.add(A.v)
})), B
}
_edgesToPath(A, g, I) {

    const C = [],
    e = (A, B) => {

        if (A   == =  g) return;
        const t = I.filter((g => g.u   == =  A)),
        i = C[B];
        if (1   == =  t.length) i.push(t[0].v), e(t[0].v, B);
        else {

            let A = [...i];
            for (let g = 0; g < t.length; g++) {

                let I = B;
                g > 0 ? (A = [...A], C.push(A), I = C.length - 1, A.push(t[g].v)) : i.push(t[g].v), e(t[g].v, I)
            }
    }
};
C[0] = [A], e(A, 0);
const B = [];
return C.forEach((I => {

    let C, e = 0;
    if (I[0]  ! ==   A  ||  I[I.length - 1]  ! ==   g) return;
    const t = I.map((A => this.nodeArray[A]));
    for (let A = 0, g = 1; g < t.length; A = g++) {

        const I = t[A].neighbors.get(t[g].id);
        if (null  ==  I ? void 0 : I.edge.isLine2d()) {

            if (C  &&  I.edge.getDirection().isParallel(C)) continue;
            C = I.edge.getDirection()
        }
    e  +=  1
}
B.push({

    nodes: t,
    turnCnt: e
})
})), B.sort(((A, g) => A.turnCnt - g.turnCnt)), B
}
_adjustRoute(A) {

    const g = [],
    I = [];
    A.forEach((A => {

        const C = [],
        e = A[0].nodes;
        for (let A = 0, g = 1; g < e.length; A = g++) {

            const I = e[A].neighbors.get(e[g].id);
            I  &&  C.push(I.edge)
        }
    g.push(C), I.push(...C)
}));
const C = [];
for (let A = 0; A < g.length; A++) C[A] = [];
for (let A = 0; A < g.length; A++)
for (let I = A + 1; I < g.length; I++) {

    const e = this._calculateIntersectCnt(g[A], g[I]);
    C[A][I] = e, C[I][A] = e
}
const e = [];
return A.forEach(((A, I) => {

    let B = C[I].reduce(((A, g) => A + g), 0);
    if (0   == =  B  ||  1   == =  A.length) {

        const g = A[0].nodes;
        return void e.push(g)
    }
let t = 0;
for (let C = 1; C < A.length  &&  !(A[C].turnCnt > A[0].turnCnt); C++) {

    const e = [],
    i = A[C].nodes;
    for (let A = 0, g = 1; g < i.length; A = g++) {

        const I = i[A].neighbors.get(i[g].id);
        I  &&  e.push(I.edge)
    }
let Q = 0;
for (let A = 0; A < g.length; A++) A  ! ==   I  &&  (Q  +=  this._calculateIntersectCnt(e, g[A]));
Q < B  &&  (B = Q, t = C)
}
e.push(A[t].nodes)
})), e
}
_insertEdge(A, g, I) {

    const C = [];
    if (g.has(A)) return;
    this.floyd[A].forEach(((I, e) => {

        g.has(e)  &&  C.push({

            u: A,
            v: e,
            dist: I
        })
})), C.sort(((A, g) => A.dist - g.dist));
let e = NaN;
for (let A = 0; A < C.length; A++) {

    const I = g.get(C[A].v);
    if (void 0  ! ==   I  &&  I < 3) {

        e = A;
        break
    }
}
return !e  &&  (e = 0), C.length  &&  I.push(C[e]), C[e]
}
_calculateIntersectCnt(A, g) {

    let I = 0;
    for (let e = 0; e < A.length; e++)
    for (let B = 0; B < g.length; B++) {

        const t = A[e],
        i = g[B];
        if (t.isLine2d()  &&  i.isLine2d()  &&  t.isParallelTo(i)) continue;
        const Q = C.MathAlg.Intersect.curve2ds(A[e], g[B]);
        for (let C = 0; C < Q.length; C++) {

            const t = Q[C];
            t.param1 > A[e].getStartParam()  &&  t.param1 < A[e].getEndParam()  &&  t.param2 > g[B].getStartParam()  &&  t.param2 < g[B].getEndParam()  &&  (I  +=  1)
        }
}
return I
}
computeIncrementElec(A, g, I = !0) {

    I  &&  this.floydPaths();
    const C = this._genInventoryNodes(A),
    e = [],
    B = [];
    g.forEach((A => {

        const g = [];
        A.forEach((A => {

            const I = A  &&  this.keyToIdxMap.get(A.id);
            void 0  ! ==   I  &&  g.push(I)
        }));
    const I = this._kruskal(g, [C]);
    I  &&  I.length > 0  &&  e.push(I), B.push(...g)
}));
let t = [];
if (B.length > 1) {

    const A = g.length > 1 ? this._kruskal(B, e) : e[0];
    if (!A  ||  0   == =  A.length) return [];
    t = A
} else t = e[0]  ||  [];
const i = [];
C.forEach((A => {

    !i.includes(A.u)  &&  i.push(A.u), !i.includes(A.v)  &&  i.push(A.v)
}));
const Q = t.filter((A => !C.includes(A))),
E = [],
o = A => {

    i.includes(A)  ||  (i.push(A), Q.filter((g => g.u   == =  A  ||  g.v   == =  A)).forEach((g => {

        const I = g.u   == =  A ? g.v : g.u,
        C = this._getRoutes(A, I, g.dist),
        e = this._edgesToPath(A, I, C);
        e.length  &&  E.push(e), !i.includes(A)  &&  o(I)
    })))
};
if (Q.length) {

    const A = Q[0],
    g = i.includes(A.u) ? A.v : A.u;
    o(g)
}
return E.map((A => A[0].nodes))
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.HotWaterRouting = void 0;
const C = I(9),
e = I(3),
B = I(24);
class t extends B.ColdWaterRouting {

    init() {

        this._routeType = e.BranchTypeEnum.HotWater
    }
_genRoutes() {

    const A = this._getEndDevices();
    if (A.length < 1) return;
    const g = this._getMapCreator(void 0, A),
    I = g.createMap();
    if (this._preformsNodes  &&  g.addPreformsNodes(this._preformsNodes), !I) return;
    const C = this._getNavigateAlgo(I),
    e = A.map((A => g.getNodeByContent(A)));
    if (0   == =  e.length) return;
    const B = e.filter((A => !!A  &&  A.room)),
    t = C.computeWater(void 0, B);
    return t.length ? t : void 0
}
_getEndDevices() {

    return this._getContentsByContentType(this._layer, [C.MiscManager.ins.ContentTypeEnum.HotWater, C.MiscManager.ins.ContentTypeEnum.ColdHotWater])
}
}
g.HotWaterRouting = t
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.LightRouting = void 0;
const C = I(105),
e = I(106),
B = I(3),
t = I(42);
class i extends t.ElectricityRouting {

    init() {

        this._routeType = B.BranchTypeEnum.LightToLight, this.lightSwitch = []
    }
_genRoutes() {

    const A = this._getStartDevice(),
    g = this._getEndDevices();
    if (!A  ||  g.length < 1) return;
    let I = this._getMapCreator(A, g);
    I.createMap();
    const C = this._getLightLogics(),
    e = I.buildLightPath(C);
    let B = this._getNavigateAlgo(I.nodesMap);
    const t = I.getNodeByContent(A);
    if (!t  ||  0   == =  e.length) return;
    const i = B.computeElec(t, e, !1, 0);
    I = this._getMapCreator(A, g), I.createMap();
    const Q = I.buildSwitchPath(C);
    return B = this._getNavigateAlgo(I.nodesMap), B.floydPaths(), Q.forEach((A => {

        if (A.length > 1) {

            const g = A[1].content;
            g  &&  this.lightSwitch.push(g)
        }
    const g = B.computeElec(void 0, [A], !1, void 0, !1);
    i.push(...g)
})), this.routeNodes = [], i.forEach((A => this.routeNodes.push(A))), i
}
getIncrementRoute(A, g) {

    const I = [],
    C = this._getInventoryPathContents(A);
    I.push(...C), g.forEach((A => I.push(A)));
    const e = this._getLightLogics();
    e.forEach((A => {

        A.forEach((A => {

            A.forEach((I => {

                const C = g.get(I);
                C  &&  !A.includes(C)  &&  A.push(C)
            }))
    }))
}));
let B = this._getMapCreator(void 0, I);
B.createMap();
const t = B.buildLightPath(e, C);
return this._getNavigateAlgo(B.nodesMap).computeIncrementElec(A, t)
}
_getEndDevices() {

    const A = this._getLightLogics(),
    g = [];
    return A.forEach((A => {

        g.push(...A[0]), g.push(...A[1])
    })), g
}
_getMapCreator(A, g, I) {

    const t = I  ||  this._layer;
    return this.setting.routeModel   == =  B.RouteModelEnum.PtToPt ? new e.MapPTPLight(A, g, t, this.setting) : new C.MapOrthLight(A, g, t, this.setting)
}
}
g.LightRouting = i
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.ElectricityRouting = void 0;
const C = I(11),
e = I(9),
B = I(2);
class t extends C.BaseRouting {

    constructor(A, g, I) {

        super(A, I), this._circuit = g, this.init()
    }
_getLightLogics() {

    const A = new B.SceneDecorator(this._layer.parent).getLightControlSystem(),
    g = null  ==  A ? void 0 : A.lightLogics;
    return g  &&  0  ! ==   g.length ? g.filter((A => A.relations.some((A => this._circuit.relations.includes(A))))).map((A => {

        const g = [],
        I = [];
        return A.contents.forEach((A => {

            const C = new B.ContentDecorator(A).getEntityLayer();
            C  &&  C.id   == =  this._layer.id  &&  (new B.ContentDecorator(A).isSwitch() ? g.push(A) : I.push(A))
        })), [g, I]
})) : []
}
_getStartDevice() {

    const A = this._getContentsByContentType(this._layer, e.MiscManager.ins.ContentTypeEnum.DistributionBox, !0);
    return A.length ? A[0] : void 0
}
_getEndDevices() {

    return this._circuit.contents
}
}
g.ElectricityRouting = t
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.SwitchRouting = void 0;
const C = I(3),
e = I(25);
class B extends e.SocketRouting {

    constructor(A, g, I, e) {

        super(A, g, e), this._lightSwitch = I, this._circuit = g, this._routeType = C.BranchTypeEnum.LightToLight
    }
_genRoutes() {

    const A = this._getEndDevices();
    if (A.length < 1) return;
    const g = [],
    I = this._getLightLogics(),
    C = this._getMapCreator(void 0, A),
    e = C.createMap(),
    B = this._getNavigateAlgo(e);
    return B.floydPaths(), I.forEach((A => {

        const I = A[0];
        if (I.length > 1) {

            const A = [];
            I.forEach((g => {

                const I = C.getNodeByContent(g);
                I  &&  I.room  &&  A.push(I)
            }));
        const e = A.find((A => A.content  &&  this._lightSwitch.includes(A.content))),
        t = B.computeElec(e, [A], !1, void 0, !1);
        g.push(...t)
    }
})), g
}
_genIncrementRoute(A, g) {

    const I = [],
    C = this._getInventoryPathContents(A);
    I.push(...C), g.forEach((A => I.push(A)));
    const e = this._getLightLogics();
    e.forEach((A => {

        A.forEach((A => {

            A.forEach((I => {

                const C = g.get(I);
                C  &&  !A.includes(C)  &&  A.push(C)
            }))
    }))
}));
const B = this._getMapCreator(void 0, I),
t = B.createMap(),
i = this._getNavigateAlgo(t),
Q = [];
return i.floydPaths(), e.forEach((A => {

    const g = A[0];
    if (g.length > 1) {

        if (!g.find((A => C.includes(A)))) return;
        const A = [];
        g.forEach((g => {

            const I = B.getNodeByContent(g);
            I  &&  A.push(I)
        }));
    const I = i.computeElec(void 0, [A], !1, void 0, !1);
    Q.push(...I)
}
})), Q
}
_getEndDevices() {

    const A = [];
    return this._getLightLogics().forEach((g => {

        const I = g[0];
        I.length > 1  &&  A.push(...I)
    })), A
}
}
g.SwitchRouting = B
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.WeakSocketRouting = void 0;
const C = I(9),
e = I(21),
B = I(23),
t = I(3),
i = I(11);
class Q extends i.BaseRouting {

    constructor(A, g, I) {

        super(A, I), this._routeType = t.BranchTypeEnum.WeakSocket, this._contentType = g
    }
compute() {

    const A = this.genRoutes();
    if (A) return new e.ConvertTo3D(A, this.setting).compute().map((A => new B.TubePath(this.routeType, A, this.setting.routeModel)))
}
genRoutes() {

    const A = this._getStartDevice(),
    g = this._getEndDevices();
    if (!A  ||  g.length < 1) return;
    const I = this._getMapCreator(A, g);
    I.createMap(), this._preformsNodes  &&  I.addPreformsNodes(this._preformsNodes);
    const C = I.nodesMap;
    if (!C) return;
    const e = this._getNavigateAlgo(C),
    B = I.getNodeByContent(A),
    t = [];
    if (g.forEach((A => {

        const g = I.getNodeByContent(A);
        g  &&  t.push(g)
    })), !B  ||  0   == =  t.length) return;
const i = [],
Q = [];
if (B.room) {

    i.push(B.room.id);
    const A = I.roomDeviceNodeMap.get(B.room.id);
    A  &&  A.forEach((A => {

        const g = e.computeElec(B, [
            [A]
        ]);
    I.addPreformsNodes(g), Q.push(...g)
}))
}
return I.roomDeviceNodeMap.forEach(((A, g) => {

    i.includes(g)  ||  A.forEach((A => {

        const g = e.computeElec(B, [
            [A]
        ]);
    I.addPreformsNodes(g), Q.push(...g)
}))
})), this.routeNodes = Q, Q
}
genIncrementRoute(A, g) {

    const I = [],
    C = this._getInventoryPathContents(A);
    g.forEach((A => I.push(A))), I.push(...C);
    const e = this._getStartDevice(),
    B = this._getMapCreator(e, I),
    t = B.createMap();
    if (!t) return;
    const i = e  &&  B.getNodeByContent(e),
    Q = this._getNavigateAlgo(t),
    E = [];
    return B.roomDeviceNodeMap.forEach((g => {

        if (!g.find((A => A.content  &&  C.includes(A.content)))) return;
        const I = [];
        i  &&  I.push(i), I.push(...g);
        const e = Q.computeIncrementElec(A, [I]);
        E.push(...e)
    })), this.routeNodes = E, E
}
_getStartDevice() {

    const A = this._getContentsByContentType(this._layer, C.MiscManager.ins.ContentTypeEnum.WeakBox, !0);
    return A.length ? A[0] : void 0
}
_getEndDevices() {

    const A = new RegExp(this._contentType);
    return this._getContentsByContentType(this._layer, A).filter((A => A.contentType.isTypeOf(C.MiscManager.ins.ContentTypeEnum.WeakSocket)))
}
}
g.WeakSocketRouting = Q
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.PostProcess = void 0;
const C = I(0),
e = I(108),
B = I(109),
t = I(12),
i = I(14),
Q = I(46);
g.PostProcess = class {

    compute(A, g = !0) {

        const I = new t.AdjustRoute;
        g  &&  (new i.AdjustWaterRoute).adjustParallelTolerance(A), (new Q.SlabFaceInfluenceProcess).safeDistanceAdjust(A), A.forEach(((A, g) => {

            A.initReverseFlags(), A.index = g
        }));
    const C = [];
    this._genEdgeGroups(A, C);
    const E = [],
    o = g => {

        if (g.length < 2) return;
        const I = [],
        C = g[0],
        t = A[C.u].path[C.v].curve.getStartTangent();
        return g.forEach((g => {

            const C = A[g.u].path[g.v].curve.getStartTangent(),
            B = t.dot(C) < 0 ? -1 : 1,
            i = new e.OffsetItem(A[g.u], B);
            i.setGlobalIndex(g.v), I.push(i)
        })), new B.OffsetGroup(I)
};
for (let A = 0; A < C.length; A++)
if (C[A].length > 1) {

    const g = o(C[A]);
    g  &&  E.push(g)
}
return E.forEach((A => A.sortByGroups())), E.forEach((A => A.checkGroupsSortValid())), E.forEach((A => A.doOffset())), A.map((A => {

    const g = A.type;
    return I.adjustJointPosition(A.path, g), A.path = A.orth ? I.connectOrthOffsetPath(A.path) : I.connectPTPOffsetPath(A.path), A.path
}))
}
_genEdgeGroups(A, g) {

    const I = [],
    e = [];
    for (let g = 0; g < A.length; g++) I[g] = [];
    const B = (A, I, C, e, B) => {

        let t = void 0  ! ==   A[I][C] ? A[I][C] : A[e][B];
        if (void 0   == =  t) {

            const A = {

                u: I,
                v: C
            },
        i = {

            u: e,
            v: B
        };
    g.push([A, i]), t = g.length - 1
} else g[t].find((A => A.u   == =  I))  ||  g[t].push({

u: I,
v: C
}), g[t].find((A => A.u   == =  e))  ||  g[t].push({

u: e,
v: B
});
A[I][C] = t, A[e][B] = t
};
for (let g = 0; g < A.length; g++) {

    const t = A[g].path;
    for (let i = g + 1; i < A.length; i++) {

        const Q = A[i].path;
        for (let A = 0; A < t.length; A++)
        for (let E = 0; E < Q.length; E++) {

            const o = C.MathAlg.CalculateOverlap.curve3ds(t[A].curve, Q[E].curve);
            if (o.length)
            if (C.MathUtil.isNearlyEqual(o[0].range1.getLength(), 0)) {

                let I, C;
                0   == =  A  &&  (I = t[A].curve.getStartPt()), A   == =  t.length - 1  &&  (I = t[A].curve.getEndPt()), 0   == =  E  &&  (C = Q[E].curve.getStartPt()), E   == =  Q.length - 1  &&  (C = Q[E].curve.getEndPt()), I  &&  C  &&  I.equals(C)  ||  e.push([{

                        u: g,
                        v: A
                    }, {

                    u: i,
                    v: E
                }])
    } else {

    if (void 0  ! ==   I[g][A]  &&  void 0  ! ==   I[i][E]) continue;
    B(I, g, A, i, E)
}
}
}
}
e.forEach((A => {

    const {

        u: g,
        v: C
    } = A[0], {

    u: e,
    v: t
} = A[1], i = I[g]  &&  I[g][C - 1], Q = I[e]  &&  I[e][t - 1], E = I[g]  &&  I[g][C + 1], o = I[e]  &&  I[e][t + 1];
let s = !1;
void 0  ! ==   i  &&  (s = i   == =  Q  ||  i   == =  o), s  ||  void 0   == =  E  ||  (s = i   == =  Q  ||  i   == =  o), s  &&  B(I, g, C, e, t)
}))
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.SlabFaceInfluenceProcess = void 0;
const C = I(0),
e = I(2),
B = I(12),
t = I(14),
i = I(3),
Q = I(4),
E = I(19);
class o extends E.InfluenceProcess {

    safeDistanceAdjust(A) {

        if (!A.length) return;
        const g = A[0].type;
        if (g   == =  i.BranchTypeEnum.ColdWater  ||  g   == =  i.BranchTypeEnum.HotWater) {

            const g = new Map;
            A.forEach((A => {

                const I = g.get(A.type);
                I ? I.push(A) : g.set(A.type, [A])
            })), g.forEach((A => A.length  &&  this._safeDistanceAdjustWater(A, A[0].type)))
    } else A.forEach((A => {

    const g = Q.MapManager.instance().getParticularRouteSetting(A.type);
    this._safeDistanceAdjustElec(A.path, Q.MapManager.instance().getCompType(g.type)), A.orth  &&  (A.path = (new B.AdjustRoute).connectOrthOffsetPath(A.path, !1), this._keepDeviceLink(A.path))
}))
}
_safeDistanceAdjustElec(A, g) {

    const I = Q.MapManager.instance(),
    B = C.Vector3.Z(1),
    t = A.map((A => !A.normal.isParallel(B)));
    let i = t.findIndex((A => !A));
    i < 0  &&  (i = t.length);
    let E = -1 / 0;
    for (let A = t.length - 1; A  >=  0; A--)
    if (!t[A]) {

        E = A;
        break
    }
const o = [];
let s = !1;
if (A[0].beginContent) {

    o.push(A[0].beginContent);
    const g = new e.ContentDecorator(A[0].beginContent);
    s = g.isStrongBox()  ||  g.isWeakBox()
}
A[A.length - 1].endContent  &&  o.push(A[A.length - 1].endContent);
const r = A.map((A => {

    var g;
    let I = null   == =  (g = A.singleDir)  ||  void 0   == =  g ? void 0 : g.clone();
    if (I) {

        const g = A.normal.multiplied(I.dot(A.normal));
        I.subtract(g).normalize()
    }
return I  ||  A.curve.getStartTangent().vecRotate(A.normal, Math.PI / 2)
})),
n = I.getParticularRouteSetting(g),
a = (e, B) => {

    const i = r[e],
    Q = B.map((e => {

        const B = A[e];
        if (!B.normal.isParallel(C.Vector3.Z(1))) return this._collectWallFaceAvoidSection(B, i, n, A[A.length - 1].endContent);
        const Q = this._getAvoidSections(B, g, i, o, n);
        if (Q) {

            if (B.rooms  &&  2  ==  B.rooms.length) {

                const A = I.getRoomNeighborInfo(B.rooms[0], B.rooms[1]),
                g = t[e - 1],
                C = t[e + 1];
                if (A  &&  (g  ||  C)) {

                    let I;
                    const C = g ? B.curve.getStartPt() : B.curve.getEndPt();
                    for (let g = 0; g < A.walls.length; g++) {

                        const e = A.walls[g];
                        if (e.leftCurve.containsPoint(C) ? I = Object.values(e.leftFaces).filter((A => A.roomInfos.some((A => A.floors.some((A => B.rooms.includes(A.id))))))) : e.rightCurve.containsPoint(C)  &&  (I = Object.values(e.rightFaces).filter((A => A.roomInfos.some((A => A.floors.some((A => B.rooms.includes(A.id)))))))), I) break
                    }
                const e = I  &&  I[0],
                t = e  &&  this._getInfluenceObj(e.id);
                t  &&  this._collectCrossWallAvoidSections(B, i, n, t, Q.safeSections, o)
            }
    }
return Q
}
})),
E = Q.findIndex((A => !!A)),
s = Q[E];
if (s) {

    for (let A = E + 1; A < Q.length; A++) {

        const g = Q[A];
        g  &&  (g.safeSections.forEach((A => A  &&  this._addAvoidSection(s.safeSections, A))), g.beginBlock  &&  (!s.beginBlock  ||  this._getEndPt(s.beginBlock) < this._getEndPt(g.beginBlock))  &&  (s.beginBlock = g.beginBlock), g.endBlock  &&  (!s.endBlock  ||  this._getBeginPt(s.endBlock) > this._getBeginPt(g.endBlock))  &&  (s.endBlock = g.endBlock))
    }
return s
}
},
D = [];
A.forEach(((g, I) => {

    if (D[I]) return;
    let C = [I];
    for (let A = I + 1; A < r.length  &&  r[I].isParallel(r[A]); A++) C.push(A);
    if (C.every((A => (s ? A  <=  i : A < i)  ||  A > E))) return;
    C.forEach((A => D[A] = !0));
    const e = a(I, C);
    if (!e) return;
    const {

        safeSections: B,
        beginBlock: t,
        endBlock: Q
    } = e;
this._avoidElecEdges(A, C, r, B, t, Q)
}))
}
_avoidElecEdges(A, g, I, e, t, Q) {

    const E = e.find((A => A  &&  this._getBeginPt(A) < 0  &&  this._getEndPt(A) > 0));
    if (!E) return;
    let o;
    const s = I[g[0]];
    if (g.every((g => !A[g].singleDir  ||  A[g].singleDir.dot(s) > 0))) {

        const A = this._getEndPt(E);
        (!Q  ||  A < Q.end)  &&  (o = s.multiplied(A))
    }
if (!o) {

    const A = this._getBeginPt(E),
    g = this._getEndPt(E),
    I = [];
    (!t  ||  C.MathUtil.isNearlyBigger(A, t.end))  &&  I.push(A), (!Q  ||  C.MathUtil.isNearlySmaller(g, Q.begin))  &&  I.push(g), I.length  &&  (I.sort(((A, g) => Math.abs(A) - Math.abs(g))), o = s.multiplied(I[0]))
}
if (!o  ||  C.MathUtil.isNearlyEqual(o.getSqLength(), 0)) return;
g.forEach((g => A[g].curve.translate(o)));
const r = new B.AdjustRoute;
if (g[0] > 1) {

    const I = g[0],
    C = I - 1;
    r.linkCurves(A[C].curve, A[I].curve, i.TubeLinkMaxDistance)
}
const n = g.length;
if (g[n - 1] < A.length - 1) {

    const I = g[n - 1],
    C = I + 1;
    r.linkCurves(A[I].curve, A[C].curve, i.TubeLinkMaxDistance)
}
}
_safeDistanceAdjustWater(A, g) {

    const I = new t.AdjustWaterRoute,
    e = Q.MapManager.instance(),
    i = I.genTreeRelations(A),
    E = [],
    o = C.Vector3.Z(1);
    for (let I = 0; I < A.length; I++) {

        const B = A[I].path,
        t = [];
        B[0].beginContent  &&  t.push(B[0].beginContent), B[B.length - 1].endContent  &&  t.push(B[B.length - 1].endContent);
        const Q = e.getParticularRouteSetting(g);
        B.forEach(((e, B) => {

            if (!e.normal.isParallel(o)) return;
            if (E[I]  &&  E[I][B]) return;
            const s = e.curve.clone();
            let r = [{

                    group: I,
                    index: B
                }];
        i.forEach(((g, B) => {

            if (B > I  &&  r.some((A => A.group   == =  g.group  &&  g.links.includes(A.index)))) {

                const g = A[B].path[0].curve;
                C.MathAlg.CurveCurveColinear.curve3ds(e.curve, g)  &&  r.push({

                    group: B,
                    index: 0
                })
        }
}));
const n = [];
r.forEach((g => {

    var I;
    const C = A[g.group].path[g.index],
    e = C.curve,
    B = s.getParamAt(e.getStartPt()),
    t = s.getParamAt(e.getEndPt());
    s.getRange().expandByPt(B), s.getRange().expandByPt(t), null   == =  (I = C.rooms)  ||  void 0   == =  I  ||  I.forEach((A => !n.includes(A)  &&  n.push(A)))
}));
const a = {

    curve: s,
    rooms: n,
    normal: e.normal
};
let D = e.singleDir;
if (D) {

    const A = e.normal.multiplied(D.dot(e.normal));
    D.subtract(A).normalize()
}
const c = D  ||  s.getStartTangent().vecRotate(e.normal, Math.PI / 2),
h = this._getAvoidSections(a, g, c, t, Q);
if (!h) return;
const {

    safeSections: w,
    beginBlock: M,
    endBlock: l
} = h, y = w.find((A => A  &&  this._getBeginPt(A) < 0  &&  this._getEndPt(A) > 0));
if (!y) return;
let d;
if (D) {

    const A = this._getEndPt(y);
    (!l  ||  A < l.end)  &&  (d = D.multiplied(A))
}
if (!d) {

    const A = this._getBeginPt(y),
    g = this._getEndPt(y),
    I = [];
    (!M  ||  C.MathUtil.isNearlyBigger(A, M.end))  &&  I.push(A), (!l  ||  C.MathUtil.isNearlySmaller(g, l.begin))  &&  I.push(g), I.length  &&  (I.sort(((A, g) => Math.abs(A) - Math.abs(g))), d = c.multiplied(I[0]))
}
d  &&  !C.MathUtil.isNearlyEqual(d.getSqLength(), 0)  &&  r.forEach((g => {

    A[g.group].path[g.index].curve.translate(d), E[g.group]  ||  (E[g.group] = []), E[g.group][g.index] = !0
}))
}))
}
A.forEach((A => {

    A.orth  &&  (A.path = (new B.AdjustRoute).connectOrthOffsetPath(A.path, !1))
})), I.removeWaterOverlapPaths(A.map((A => A.path)))
}
_getAvoidSections(A, g, I, e, B) {

    if (!A.rooms) return;
    const t = [],
    i = A.normal.dot(C.Vector3.Z(1)) < 0;
    let E, o;
    return A.rooms.forEach((C => {

        let s = i ? Q.MapManager.instance().floorCeilingRelation.get(C) : C;
        const r = s  &&  this._getInfluenceObj(s);
        r  &&  (r.tubeGroups.forEach(((C, e) => {

            const B = this._getSafeDistance(g, e);
            C.forEach((g => {

                this._collectFloorSections(g, A, I, B, t)
            }))
    })), r.avoidContents.forEach((C => {

    const B = this._getOffsetUnit(g);
    this._collectFloorContentSections(C, A, I, B, t, e)
})), r.faceOutline.forEach((g => {

const C = this._collectFloorSections(g, A, I, B.minDistanceToWall, t, !0);
C  &&  C.safeSections  &&  (C.beginBlock  &&  (!E  ||  this._getEndPt(E) < this._getEndPt(C.beginBlock))  &&  (E = C.beginBlock), C.endBlock  &&  (!o  ||  this._getBeginPt(o) > this._getBeginPt(C.endBlock))  &&  (o = C.endBlock))
})))
})), {

safeSections: t,
beginBlock: E,
endBlock: o
}
}
_collectFloorSections(A, g, I, e, B, t = !1) {

    if (g.curve.isArc()) {

        if (!A.center  ||  !A.center.equals(g.curve.getCenter())) return
    } else {

    const I = g.curve.getStartTangent();
    if (!A.dir.isParallel(I)) return
}
const i = g.curve,
Q = i.getStartPt();
let E, o;
return A.edges.forEach((A => {

    if (i.containsProjectedPt(A.getStartPt())  ||  i.containsProjectedPt(A.getEndPt())  ||  A.containsProjectedPt(Q)) {

        const g = A.getProjectedPtBy(Q),
        s = g.subtracted(Q);
        let r;
        t  &&  (s.z = 0);
        let n, a = e;
        if (C.MathUtil.isNearlyEqual(s.z, 0)) r = s.getLength();
        else {

            r = Math.pow(s.x * s.x + s.y * s.y, .5);
            const A = e * e - s.z * s.z;
            if (C.MathUtil.isNearlySmallerOrEqual(A, 0)) return;
            a = Math.pow(A, .5)
        }
    if (s.isZero()) {

        const I = A.getParamAt(g);
        n = !!A.getTangentAt(I).isSameDirection(i.getTangentAt(0))
    } else n = s.dot(I) > 0;
let D = n ? r : -r;
const c = {

    begin: D,
    end: D,
    blockDistance: 0,
    beginOff: a,
    endOff: a
};
t  &&  (n ? (!o  ||  this._getBeginPt(o) > this._getBeginPt(c))  &&  (o = c) : (!E  ||  this._getEndPt(E) < this._getEndPt(c))  &&  (E = c)), this._addAvoidSection(B, c)
}
})), {

safeSections: B,
beginBlock: E,
endBlock: o
}
}
_collectFloorContentSections(A, g, I, e, B, t) {

    A.forEach((A => {

        if (t  &&  A.content  &&  t.includes(A.content)) return;
        const i = A.box.max,
        Q = A.box.min;
        if (A.box.min.z - g.curve.getStartPt().z > e) return;
        const E = g.curve.getProjectedPtBy(i),
        o = g.curve.getProjectedPtBy(Q);
        if (!g.curve.containsPoint(E)  &&  !g.curve.containsPoint(o)) return;
        const s = new C.Vector2(i.subtracted(E)),
        r = new C.Vector2(Q.subtracted(o)),
        n = s.dot(I) > 0 ? s.getLength() : -s.getLength(),
        a = r.dot(I) > 0 ? r.getLength() : -r.getLength(),
        D = {

            begin: n > a ? a : n,
            end: n > a ? n : a,
            blockDistance: 0,
            beginOff: e,
            endOff: e
        };
    this._addAvoidSection(B, D)
}))
}
_collectWallFaceAvoidSection(A, g, I, C) {

    const B = this._getEdgeWallFace(A),
    t = new e.ContentDecorator(C).getCWCompType();
    let i, Q;
    const E = [];
    if (B) {

        const C = this._getInfluenceObj(B.id),
        e = null  ==  C ? void 0 : C.avoidContents.get(t),
        o = [];
        null  ==  e  ||  e.forEach((A => A.content  &&  o.push(A.content))), C  &&  this._collectCrossWallAvoidSections(A, g, I, C, E, o), E.forEach((A => {

            A  &&  (A.begin > 0 ? (!Q  ||  this._getBeginPt(Q) > this._getBeginPt(A))  &&  (Q = A) : (!i  ||  this._getEndPt(i) < this._getEndPt(A))  &&  (i = A))
        }))
}
return {

    safeSections: E,
    beginBlock: i,
    endBlock: Q
}
}
_collectCrossWallAvoidSections(A, g, I, e, B, t) {

    const i = A.curve,
    Q = A => {

        let I = i.getProjectedPtBy(A);
        const e = A.subtracted(I),
        B = e.dot(g) > 0,
        t = new C.Vector2(e.x, e.y).getLength();
        return B ? t : -t
    },
E = A => {

    if (!i.containsProjectedPt(A.min)  &&  !i.containsProjectedPt(A.max)) return;
    const g = Q(A.min),
    C = Q(A.max),
    e = {

        begin: g < C ? g : C,
        end: g > C ? g : C,
        blockDistance: 0,
        beginOff: I.minDistanceToOpening,
        endOff: I.minDistanceToOpening
    };
this._addAvoidSection(B, e)
};
return e.faceHoles.forEach((A => E(A))), e.avoidContents.forEach((A => A.forEach((A => {

    A.content  &&  t  &&  t.includes(A.content)  ||  E(A.box)
})))), B
}
}
g.SlabFaceInfluenceProcess = o
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.NodeDecorator = void 0;
const C = I(0),
e = I(2),
B = I(6),
t = I(10),
i = I(8);
class Q {

    constructor(A) {

        this._node = A
    }
isStrongBox() {

    const A = this._node.getComponent(t.DeviceComp.Type);
    return !!A  &&  new i.ContentDecorator(A.content).isStrongBox()
}
isWeakBox() {

    const A = this._node.getComponent(t.DeviceComp.Type);
    return !!A  &&  new i.ContentDecorator(A.content).isWeakBox()
}
isWaterSupply() {

    const A = this._node.getComponent(t.DeviceComp.Type);
    return !!A  &&  new i.ContentDecorator(A.content).isWaterSupply()
}
isWaterHeater() {

    const A = this._node.getComponent(t.DeviceComp.Type);
    return !!A  &&  new i.ContentDecorator(A.content).isWaterHeater()
}
isTubeOrigin(A) {

    const g = this._node.getComponent(t.DeviceComp.Type);
    return !!g  &&  new i.ContentDecorator(g.content).isTubeOrigin(A)
}
getElecStartPoint() {

    const A = this._node.worldPos;
    if (!this._node.getComponent(t.JointComp.Type)) return A;
    const g = this.getElecArcJointParam();
    return g ? g.startPt : A
}
getElecEndPoint() {

    const A = this._node.worldPos;
    if (!this._node.getComponent(t.JointComp.Type)) return A;
    const g = this.getElecArcJointParam();
    return g ? g.endPt : A
}
getCommonForkJointParam(A, g) {

    const I = this._node.getParentNode();
    if (!I) return;
    const e = this._node.worldPos,
    B = I.worldPos,
    t = B.distanceTo(e);
    let i = B.subtracted(e).normalize().multiply(A).add(e),
    Q = e;
    const E = {

        route: [new C.Line3d(i.toXYZ(), Q.toXYZ())]
    };
let o = .5 * t;
return this._node.getChildNodes().forEach((g => {

    const I = g.worldPos,
    B = I.distanceTo(e);
    o = Math.min(o, .5 * B), i = e, Q = I.subtracted(e).normalize().multiply(A).add(e), E.route.push(new C.Line3d(i.toXYZ(), Q.toXYZ()))
})), o < g ? void 0 : E
}
getElecArcJointParam(A = B.TubeToleranceEnum.MaxHalfJointTubeDistance) {

    const g = this._node.getParentNode();
    if (!g) return;
    const I = this._node.getChildNodes();
    if (1  ! ==   I.length) return;
    const e = this._node.worldPos,
    t = g.worldPos,
    i = I[0].worldPos,
    Q = t.distanceTo(e),
    E = i.distanceTo(e),
    o = Math.min(.5 * Q, .5 * E, A);
    if (o < B.TubeToleranceEnum.MinHalfJointTubeDistance) return;
    const s = t.subtracted(e).normalize(),
    r = i.subtracted(e).normalize(),
    n = .5 * s.angle(r),
    a = o / Math.cos(n),
    D = a * Math.sin(n),
    c = s.added(r).normalize().reverse(),
    h = c.reversed().multiply(a).add(e),
    w = h.added(c.multiplied(D)),
    M = s.multiply(o).add(e),
    l = r.multiply(o).add(e),
    y = C.Arc3d.makeArcByThreePoints(M, w, l);
    return y ? {

        startPt: M,
        endPt: l,
        arcCenter: h,
        arcRadius: D,
        arc3d: y
    } : void 0
}
getBreakNodeUp() {

    return this._findBreakNodeUp(this._node)
}
getBreakNodeDown() {

    return this._findBreakNodeDown(this._node)
}
_findBreakNodeUp(A) {

    if (A.getComponent(t.DeviceComp.Type)) return A;
    if (A.getComponent(t.JointComp.Type)  &&  A.getNumberOfLinks() > 2) return A;
    const g = A.getParentNode();
    return g ? this._findBreakNodeUp(g) : void 0
}
_findBreakNodeDown(A) {

    if (A.getComponent(t.DeviceComp.Type)) return A;
    if (A.getComponent(t.JointComp.Type)  &&  A.getNumberOfLinks() > 2) return A;
    let g;
    return A.getChildNodes().find((A => (g = this._findBreakNodeDown(A), g))), g
}
isDescendantRelation(A) {

    const g = this._node.getChildNodes();
    return !!g.some((g => A   == =  g))  ||  g.some((g => new Q(g).isDescendantRelation(A)))
}
getLocatedTubes(A = !1) {

    const {

        tree: g
    } = this._node;
if (!g) return;
const {

    tubes: I
} = g, C = I  &&  I.filter((I => {

if (A  &&  new e.TubeDecorator(I).isJointTube()) return !1;
const {

    nodes: C
} = I;
return C.length  &&  C.every((A => A.tree   == =  g))  &&  C.some((A => A   == =  this._node))
}));
return C  &&  C.length ? C : void 0
}
}
g.NodeDecorator = Q
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.CircuitDecorator = void 0;
const C = I(1),
e = I(7);
g.CircuitDecorator = class {

    constructor(A) {

        this._circuit = A
    }
getDiameter() {

    const A = this._circuit.getComponent(C.GBCircuitComp.Type);
    let g;
    if (A) switch (A.tubeType) {

        case C.GBTubeTypeEnum.PVC16:
        g = C.TubeDiameterEnum.D16;
        break;
        case C.GBTubeTypeEnum.PVC20:
        g = C.TubeDiameterEnum.D20;
        break;
        case C.GBTubeTypeEnum.PVC25:
        g = C.TubeDiameterEnum.D25;
        break;
        case C.GBTubeTypeEnum.PVC32:
        g = C.TubeDiameterEnum.D32;
        break;
        case C.GBTubeTypeEnum.PVC40:
        g = C.TubeDiameterEnum.D40
    }
return g
}
getStrongElecTrees(A) {

    const g = [];
    return new e.SceneDecorator(A).getConcealedWorks().reduce(((A, g) => (A.push(...g.strongElecTrees), A)), g), g.filter((A => A.find((A => {

        const g = A.getComponent(C.DeviceComp.Type);
        return !(!g  ||  !g.id)  &&  this._circuit.relations.includes(g.id)
    }))))
}
getDisplayName(A, g) {

    var I, e;
    let B = "";
    const {

        roomRange: t,
        circuitType: i,
        circuitTypeNumber: Q
    } = A;
let E = "";
const o = t.length;
switch (o  &&  (E = 1   == =  o ? null  ! ==   (I = g("model_roomtype_" + t[0]))  &&  void 0  ! ==   I ? I : "" : null  ! ==   (e = g("plugin_concealedwork_general"))  &&  void 0  ! ==   e ? e : ""), i) {

    case C.GBCircuitTypeEnum.WL:
    B  +=  g("plugin_concealedwork_wl") + "-" + Q.toString() + "-" + E + "-" + g("plugin_concealedwork_wl_name");
    break;
    case C.GBCircuitTypeEnum.WX:
    B  +=  g("plugin_concealedwork_wx") + "-" + Q.toString() + "-" + E + "-" + g("plugin_concealedwork_wx_name");
    break;
    case C.GBCircuitTypeEnum.WP_K:
    B  +=  g("plugin_concealedwork_wp_k") + "-" + Q.toString() + "-" + E + "-" + g("plugin_concealedwork_wp_k_name");
    break;
    case C.GBCircuitTypeEnum.WP:
    B  +=  g("plugin_concealedwork_wp") + "-" + Q.toString() + "-" + E + "-" + g("plugin_concealedwork_wp_name")
}
return B
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.LightLogicDecorator = g.LightLogicTypeEnum = void 0;
const C = I(9);
var e;
! function(A) {

    A.Single = "single", A.Double = "double", A.Multi = "multi"
}(e = g.LightLogicTypeEnum  ||  (g.LightLogicTypeEnum = {
})), g.LightLogicDecorator = class {

constructor(A) {

    this._logic = A
}
_classifySwitches() {

    const A = this._logic.contents,
    g = {

        single: [],
        double: [],
        multi: []
    },
I = C.MiscManager.ins.ContentTypeEnum;
for (const C of A) switch (!0) {

    case C.contentType.isTypeOf([I.SwitchSingleSwitch, I.SwitchTandemSwitch, I.SwitchTripleSwitch, I.SwitchQuadrupleSwitch]):
    g.single.push(C);
    continue;
    case C.contentType.isTypeOf([I.DPDTswitch, I.DPQTswitch, I.DPSTswitch, I.DPTTswitch]):
    g.double.push(C);
    continue;
    case C.contentType.isTypeOf([I.TPDTswitch, I.TPSTswitch]):
    g.multi.push(C);
    continue;
    default:
    continue
}
return g
}
getLightLogicType() {

    const {

        single: A,
        double: g,
        multi: I
    } = this._classifySwitches(), C = I.length, B = g.length, t = A.length;
return C > 0  &&  2   == =  B  &&  0   == =  t ? e.Multi : 0   == =  C  &&  2   == =  B  &&  0   == =  t ? e.Double : e.Single
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.CWContentAlignTypeEnum = g.L2CWEntityTypeEnum = void 0,
function(A) {

    A.CWContent = "CWContent"
}(g.L2CWEntityTypeEnum  ||  (g.L2CWEntityTypeEnum = {
})),
function(A) {

    A.Center = "center", A.Box = "box"
}(g.CWContentAlignTypeEnum  ||  (g.CWContentAlignTypeEnum = {
}))
}, function(A, g, I) {

"use strict";
var C = this  &&  this.__createBinding  ||  (Object.create ? function(A, g, I, C) {

    void 0   == =  C  &&  (C = I);
    var e = Object.getOwnPropertyDescriptor(g, I);
    e  &&  !("get" in e ? !g.__esModule : e.writable  ||  e.configurable)  ||  (e = {

        enumerable: !0,
        get: function() {

            return g[I]
        }
}), Object.defineProperty(A, C, e)
} : function(A, g, I, C) {

void 0   == =  C  &&  (C = I), A[C] = g[I]
}),
e = this  &&  this.__exportStar  ||  function(A, g) {

    for (var I in A) "default"   == =  I  ||  Object.prototype.hasOwnProperty.call(g, I)  ||  C(g, A, I)
};
Object.defineProperty(g, "__esModule", {

    value: !0
}), e(I(28), g), e(I(122), g), e(I(123), g), e(I(124), g), e(I(125), g), e(I(15), g), e(I(16), g), e(I(29), g), e(I(30), g), e(I(53), g), e(I(126), g), e(I(127), g), e(I(128), g), e(I(54), g), e(I(129), g), e(I(130), g)
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.TreeNodeApi = void 0;
const C = I(1);
g.TreeNodeApi = class {

    mirror(A, g) {

        (Array.isArray(A) ? A : [A]).forEach((A => {

            A.position = A.position.clone().transform(g);
            const I = A.getComponent(C.DeviceComp.Type);
            if (I) {

                const e = I.clone();
                e.offset.vecTransform(g), A.removeComponent(C.DeviceComp.Type), A.addComponent(e)
            }
    }))
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.LightTreeApi = void 0;
const C = I(0),
e = I(6),
B = I(2),
t = I(27),
i = I(1),
Q = I(28),
E = I(52);
class o extends Q.TreeApi {

    addNode(A, g) {

        return super.addNode(A, g)
    }
editLightWire(A, g) {

    let I = [];
    return A.route.forEach((A => {

        const e = C.Arc2d.makeArcByThreePoints(A.getStartPt(), A.getMidPt().translated(g), A.getEndPt());
        e  &&  I.push(e)
    })), 0  ! ==   I.length  &&  (A.route = I, !0)
}
removeLightWire(A, g) {

    const {

        tree: I
    } = g;
if (!I  ||  2  ! ==   g.nodes.length) return;
const C = g.endNode,
e = new B.NodeDecorator(C).getBreakNodeDown();
if (!e  ||  !e.getComponent(i.DeviceComp.Type)) return;
const t = g.startNode,
Q = t  &&  new B.NodeDecorator(t).getBreakNodeUp();
if (!Q  ||  !Q.getComponent(i.DeviceComp.Type)) return;
const E = this._getNewRootNode(e);
I.removeNode(e);
const o = this._createBranchTree(E);
o  &&  (this.updateTree(o), this._addTree(A, o)), I.removeNode(C), t  &&  t  ! ==   Q  &&  this._removeBetweenNodes(t, Q);
const s = I.root   == =  Q ? this._getNewRootNode(Q) : void 0;
I.removeNode(Q), s  &&  this._updateTreeRoot(I, s), !I.root  ||  I.root.isEmpty() ? this._removeTree(I) : this.updateTree(I)
}
removeLightLogic(A, g) {

    const I = this._getLightLogicPairs(g);
    this._getAllLightWires(A).forEach((g => {

        const C = g.nodes.map((A => {

            const g = A.getComponent(i.DeviceComp.Type);
            return g  &&  g.id ? g.id : ""
        }));
    I.some((A => C.every((g => A.includes(g)))))  &&  this.removeLightWire(A, g)
}))
}
removeRelation(A, g, I) {

    const C = this._getLightLogicPairs(g),
    e = this._getAllLightWires(A),
    B = Array.isArray(I) ? I : [I];
    e.forEach((g => {

        const I = g.nodes.map((A => {

            const g = A.getComponent(i.DeviceComp.Type);
            return g  &&  g.id ? g.id : ""
        }));
    C.some((A => I.every((g => A.includes(g)))))  &&  B.some((A => I.includes(A)))  &&  this.removeLightWire(A, g)
}))
}
_getLightLogicPairs(A) {

    const {

        relations: g
    } = A, I = [];
for (let A = 0; A < g.length; ++A)
for (let C = A + 1; C < g.length; ++C) I.push([g[A], g[C]]);
return I
}
_getAllLightWires(A) {

    const g = [];
    return new B.SceneDecorator(A).getConcealedWorks().forEach((A => {

        const {

            lightTrees: I
        } = A;
    I.forEach((A => {

        g.push(...A.lightWires)
    }))
})), g
}
_isContentOrigin(A) {

    return !1
}
_isTreeRootOrigin(A) {

    return !1
}
_isNodeOrigin(A) {

    return !1
}
_createTreeByType() {

    return new i.ConcealedWorkLightTree
}
_getExistTreeAndNode(A, g) {
}
_addTree(A, g) {

    new t.TreeDecorator(g).getLocConcealedWorks(A).forEach((A => {

        A.addLightTree(g)
    }))
}
updateTree(A) {

    this.buildLightWires(A), super.updateTree(A)
}
buildLightWires(A) {

    const g = A.lightWires,
    I = new Map;
    g.forEach((A => {

        I.set(A.nodeIds.join(", "), A)
    }));
const C = A.getSegments().map((A => this._createLightWire(A))).filter((A => A)),
B = new Set(g),
t = [];
C.forEach((A => {

    let g = I.get(A.nodeIds.join(", "));
    if (g  ||  (g = I.get(A.nodeIds.slice().reverse().join(", "))), g) {

        g.nodeIds = A.nodeIds;
        const I = g.route,
        C = I.length,
        t = C ? I[0].getStartPt() : void 0,
        i = C ? I[C - 1].getEndPt() : void 0;
        if (!t  ||  !i) return;
        const {

            startNode: Q,
            endNode: E
        } = g;
    if (!Q  ||  !E) return;
    t.equals(Q.worldPos, e.DefaultTolerance)  &&  i.equals(E.worldPos, e.DefaultTolerance)  ||  (g.route = A.route), B.delete(g)
} else {

const g = new i.ConcealedWorkLightWire;
g.nodeIds = A.nodeIds, g.route = A.route, t.push(g)
}
})), B.size  &&  A.removeLightWire(Array.from(B)), t.length  &&  A.addLightWire(t)
}
_createLightWire(A) {

    if (A.length < 2) return;
    const g = [];
    return A.reduce(((A, I, B) => {

        if (0   == =  B) return I;
        const t = new C.Vector2(A.worldPos),
        i = new C.Vector2(I.worldPos),
        Q = t.distanceTo(i);
        if (Q  >=  e.LightWireToleranceEnum.MinLightWireDistance) {

            const A = t.added(i).multiply(.5),
            I = i.subtracted(t);
            I.vecRotate(.5 * -Math.PI).normalize();
            const e = I.multiplied(.2 * Q).add(A),
            B = C.Arc2d.makeArcByThreePoints(t, e, i);
            B  &&  g.push(B)
        }
    return I
}), A[0]), g.length ? {

nodeIds: A.map((A => A.id)),
route: g
} : void 0
}
mirror(A, g) {

    const I = new E.TreeNodeApi,
    e = C.MatrixUtil.convertToMatrix3(g);
    (Array.isArray(A) ? A : [A]).forEach((A => {

        const C = A.getPreOrderNodes();
        I.mirror(C, g), A.lightWires.forEach((A => {

            A.route = A.route.map((A => A.clone().transform(e)))
        }))
}))
}
}
g.LightTreeApi = o
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.LightControlSysApi = void 0;
const C = I(2),
e = I(1),
B = I(15);
g.LightControlSysApi = class {

    addLightControlSys(A) {

        (new B.ConcealedWorkApi).addConcealedWork(A);
        const g = new C.SceneDecorator(A).getConcealedWorks();
        if (g.every((A => !A.lightControlSystem))) {

            const A = new e.ConcealedWorkLightControlSys;
            g.forEach((g => {

                g.addLightControlSys(A)
            }))
    } else {

    const A = g.find((A => A.lightControlSystem)),
    I = A  &&  A.lightControlSystem;
    I  &&  g.forEach((A => {

        A.lightControlSystem  ||  A.addLightControlSys(I)
    }))
}
}
removeLightControlSys(A) {

    A.removeSelf()
}
removeAllLightControlSys(A) {

    const g = new C.SceneDecorator(A).getLightControlSystem();
    g  &&  g.removeSelf()
}
}
}, function(A, g, I) {

A.exports = I(56)
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.HSCWSDK = void 0, g.HSCWSDK = I(57)
}, function(A, g, I) {

"use strict";
var C = this  &&  this.__createBinding  ||  (Object.create ? function(A, g, I, C) {

    void 0   == =  C  &&  (C = I);
    var e = Object.getOwnPropertyDescriptor(g, I);
    e  &&  !("get" in e ? !g.__esModule : e.writable  ||  e.configurable)  ||  (e = {

        enumerable: !0,
        get: function() {

            return g[I]
        }
}), Object.defineProperty(A, C, e)
} : function(A, g, I, C) {

void 0   == =  C  &&  (C = I), A[C] = g[I]
}),
e = this  &&  this.__exportStar  ||  function(A, g) {

    for (var I in A) "default"   == =  I  ||  Object.prototype.hasOwnProperty.call(g, I)  ||  C(g, A, I)
};
Object.defineProperty(g, "__esModule", {

    value: !0
}), e(I(2), g), e(I(51), g), e(I(1), g), e(I(131), g), e(I(6), g), e(I(22), g), e(I(31), g)
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
var C = this  &&  this.__createBinding  ||  (Object.create ? function(A, g, I, C) {

    void 0   == =  C  &&  (C = I);
    var e = Object.getOwnPropertyDescriptor(g, I);
    e  &&  !("get" in e ? !g.__esModule : e.writable  ||  e.configurable)  ||  (e = {

        enumerable: !0,
        get: function() {

            return g[I]
        }
}), Object.defineProperty(A, C, e)
} : function(A, g, I, C) {

void 0   == =  C  &&  (C = I), A[C] = g[I]
}),
e = this  &&  this.__exportStar  ||  function(A, g) {

    for (var I in A) "default"   == =  I  ||  Object.prototype.hasOwnProperty.call(g, I)  ||  C(g, A, I)
};
Object.defineProperty(g, "__esModule", {

    value: !0
}), e(I(60), g)
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
var C = this  &&  this.__createBinding  ||  (Object.create ? function(A, g, I, C) {

    void 0   == =  C  &&  (C = I);
    var e = Object.getOwnPropertyDescriptor(g, I);
    e  &&  !("get" in e ? !g.__esModule : e.writable  ||  e.configurable)  ||  (e = {

        enumerable: !0,
        get: function() {

            return g[I]
        }
}), Object.defineProperty(A, C, e)
} : function(A, g, I, C) {

void 0   == =  C  &&  (C = I), A[C] = g[I]
}),
e = this  &&  this.__exportStar  ||  function(A, g) {

    for (var I in A) "default"   == =  I  ||  Object.prototype.hasOwnProperty.call(g, I)  ||  C(g, A, I)
};
Object.defineProperty(g, "__esModule", {

    value: !0
}), e(I(62), g), e(I(63), g), e(I(10), g), e(I(64), g), e(I(65), g), e(I(66), g), e(I(67), g), e(I(68), g), e(I(69), g)
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
var C = this  &&  this.__createBinding  ||  (Object.create ? function(A, g, I, C) {

    void 0   == =  C  &&  (C = I);
    var e = Object.getOwnPropertyDescriptor(g, I);
    e  &&  !("get" in e ? !g.__esModule : e.writable  ||  e.configurable)  ||  (e = {

        enumerable: !0,
        get: function() {

            return g[I]
        }
}), Object.defineProperty(A, C, e)
} : function(A, g, I, C) {

void 0   == =  C  &&  (C = I), A[C] = g[I]
}),
e = this  &&  this.__exportStar  ||  function(A, g) {

    for (var I in A) "default"   == =  I  ||  Object.prototype.hasOwnProperty.call(g, I)  ||  C(g, A, I)
};
Object.defineProperty(g, "__esModule", {

    value: !0
}), e(I(71), g), e(I(72), g), e(I(76), g), e(I(82), g), e(I(85), g)
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
var C = this  &&  this.__createBinding  ||  (Object.create ? function(A, g, I, C) {

    void 0   == =  C  &&  (C = I);
    var e = Object.getOwnPropertyDescriptor(g, I);
    e  &&  !("get" in e ? !g.__esModule : e.writable  ||  e.configurable)  ||  (e = {

        enumerable: !0,
        get: function() {

            return g[I]
        }
}), Object.defineProperty(A, C, e)
} : function(A, g, I, C) {

void 0   == =  C  &&  (C = I), A[C] = g[I]
}),
e = this  &&  this.__exportStar  ||  function(A, g) {

    for (var I in A) "default"   == =  I  ||  Object.prototype.hasOwnProperty.call(g, I)  ||  C(g, A, I)
};
Object.defineProperty(g, "__esModule", {

    value: !0
}), e(I(73), g), e(I(74), g), e(I(75), g)
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
var C = this  &&  this.__createBinding  ||  (Object.create ? function(A, g, I, C) {

    void 0   == =  C  &&  (C = I);
    var e = Object.getOwnPropertyDescriptor(g, I);
    e  &&  !("get" in e ? !g.__esModule : e.writable  ||  e.configurable)  ||  (e = {

        enumerable: !0,
        get: function() {

            return g[I]
        }
}), Object.defineProperty(A, C, e)
} : function(A, g, I, C) {

void 0   == =  C  &&  (C = I), A[C] = g[I]
}),
e = this  &&  this.__exportStar  ||  function(A, g) {

    for (var I in A) "default"   == =  I  ||  Object.prototype.hasOwnProperty.call(g, I)  ||  C(g, A, I)
};
Object.defineProperty(g, "__esModule", {

    value: !0
}), e(I(77), g), e(I(78), g), e(I(79), g), e(I(80), g), e(I(81), g)
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
var C = this  &&  this.__createBinding  ||  (Object.create ? function(A, g, I, C) {

    void 0   == =  C  &&  (C = I);
    var e = Object.getOwnPropertyDescriptor(g, I);
    e  &&  !("get" in e ? !g.__esModule : e.writable  ||  e.configurable)  ||  (e = {

        enumerable: !0,
        get: function() {

            return g[I]
        }
}), Object.defineProperty(A, C, e)
} : function(A, g, I, C) {

void 0   == =  C  &&  (C = I), A[C] = g[I]
}),
e = this  &&  this.__exportStar  ||  function(A, g) {

    for (var I in A) "default"   == =  I  ||  Object.prototype.hasOwnProperty.call(g, I)  ||  C(g, A, I)
};
Object.defineProperty(g, "__esModule", {

    value: !0
}), e(I(83), g), e(I(84), g)
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
var C = this  &&  this.__createBinding  ||  (Object.create ? function(A, g, I, C) {

    void 0   == =  C  &&  (C = I);
    var e = Object.getOwnPropertyDescriptor(g, I);
    e  &&  !("get" in e ? !g.__esModule : e.writable  ||  e.configurable)  ||  (e = {

        enumerable: !0,
        get: function() {

            return g[I]
        }
}), Object.defineProperty(A, C, e)
} : function(A, g, I, C) {

void 0   == =  C  &&  (C = I), A[C] = g[I]
}),
e = this  &&  this.__exportStar  ||  function(A, g) {

    for (var I in A) "default"   == =  I  ||  Object.prototype.hasOwnProperty.call(g, I)  ||  C(g, A, I)
};
Object.defineProperty(g, "__esModule", {

    value: !0
}), e(I(86), g), e(I(87), g)
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.FloorRouteMap = void 0;
const C = I(0),
e = I(6),
B = I(34);
class t extends B.BaseRouteMap {

    constructor(A, g) {

        super(A, g), this.mgr = A, this._floorPlane = g, this._roomPathWithOpening = new Map
    }
get roomInnerWithOpeningPaths() {

    return this._roomPathWithOpening
}
init() {

    super.init(), this.calculateOutlineWithOpening()
}
clear() {

    super.clear(), this._roomPathWithOpening.clear()
}
_getFaceId(A) {

    return A
}
getFaceNeighbor(A) {

    return A.floorNeighbor
}
getRoomPathWithOpening(A) {

    return this._roomPathWithOpening.get(A)
}
getNodesMapWithOpening(A) {

    const g = this._nodeMaps.get(A.id);
    return g ? g.nodesMapWithOpening : void 0
}
_getNeighbor(A) {

    return A.floorNeighbor
}
createMaps() {

    this._floorPlane.scene.forEachLayer((A => {

        const g = this.createBaseMap(A),
        I = {

            nodesMap: g,
            nodesMapWithCross: this.createMapWithCross(A, g),
            nodesMapWithOpening: this.createMapWithOpening(A, g, !0)
        };
    this._nodeMaps.set(A.id, I)
}))
}
createMapWithOpening(A, g, I = !0) {

    const C = new Map,
    e = this.mgr.layerInfo.get(A.id);
    if (!e  ||  0   == =  e.rooms.length) return C;
    g.forEach(((A, g) => C.set(g, A.clone())));
    const B = new Set;
    return this.mgr.roomNeighbor.forEach((A => A.forEach((A => B.add(A))))), B.forEach((A => {

        A.ids.every((A => e.rooms.includes(A)))  &&  this.addNeighborRoomCrossOpeningNode(A, C, I)
    })), C
}
calculateOutlineWithOpening() {

    this._roomPathWithOpening.clear(), this.mgr.floors.forEach((A => {

        const g = this.getRoomPath(A.id);
        g  &&  this._roomPathWithOpening.set(A.id, g.map((A => A.clone())))
    }));
const A = new Set;
this.mgr.roomNeighbor.forEach((g => g.forEach((g => A.add(g))))), A.forEach((A => {

    A.ids.forEach((g => {

        const I = new C.Polygon(A.openingLoop),
        B = this._roomPathWithOpening.get(g),
        t = B  &&  C.MathAlg.BoolOperate2d.polygonExUnion([I].concat(B), e.BuildingTolerance);
        t  &&  this._roomPathWithOpening.set(g, t)
    }))
}))
}
}
g.FloorRouteMap = t
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.CombinationMap = void 0;
const C = I(3),
e = I(5);
g.CombinationMap = class {

    constructor(A) {

        this._mapManager = A, this._maps = new Map
    }
generateMap(A, g, I) {

    let B = `${
        A.id
    }, ${
    g
}`,
t = [];
if (I.forEach(((A, g) => {

    t.push(`${
        g
    }, ${
    A
}`)
})), t.sort(), B = B.concat(...t), this._maps.has(B)) return this._maps.get(B);
const i = new Map,
Q = this._mapManager.layerInfo.get(A.id);
if (!Q  ||  !Q.rooms.length) return i;
const E = this._mapManager.floorRouteInfo,
o = this._mapManager.ceilingRouteInfo,
s = new Map;
return null  ==  Q  ||  Q.rooms.forEach((e => {

    const B = this._mapManager.floors.get(e),
    t = (null  ==  B ? void 0 : B.roomType)  &&  I.get(B.roomType)  ||  g;
    s.set(e, t);
    const Q = (t   == =  C.AutoForwardEnum.Floor ? E : o).getNodeMapWithRoom(A, e);
    Q  &&  Q.forEach(((A, g) => {

        !i.has(g)  &&  A.room  &&  A.room.id   == =  e  &&  i.set(g, A.clone())
    }))
})), Q.rooms.forEach((A => {

if (!this._mapManager.roomNeighbor.has(A)) return;
const g = this._mapManager.roomNeighbor.get(A),
I = [];
let B = o.getDividingUnionRoomPath(A);
null  ==  B  ||  B.forEach((A => {

    A.getLoops().forEach((A => {

        A.isAnticlockwise()  &&  I.push(A.getAllPoints())
    }))
}));
const t = [];
B = E.getDividingUnionRoomPath(A), null  ==  B  ||  B.forEach((A => {

    A.getLoops().forEach((A => {

        A.isAnticlockwise()  &&  t.push(A.getAllPoints())
    }))
})), null  ==  g  ||  g.forEach((g => {

g.ids.every((A => s.get(A)   == =  C.AutoForwardEnum.Floor)) ? (E.addNeighborRoomCrossOpeningNode(g, i, !0), t.forEach((I => E.addNeighborRoomCrossWallNode(g, i, A, I)))) : (g.ids.some((A => s.get(A)   == =  C.AutoForwardEnum.Floor))  &&  E.addNeighborRoomCrossOpeningNode(g, i, !0, e.NeighborTypeEnum.WallPipe), I.forEach((I => o.addNeighborRoomCrossWallNode(g, i, A, I))))
}))
})), this._maps.set(B, i), i
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.MapInventory = void 0;
const C = I(0),
e = I(1),
B = I(4),
t = I(5);
g.MapInventory = class {

    constructor(A) {

        this.inventoryData = [], A.scene.forEachLayer((A => {

            this.genInventoryData(A)
        }))
}
clear() {

    this.inventoryData = []
}
genInventoryData(A) {

    const g = A.concealedWork;
    g  &&  g.tubeTrees.forEach((A => {

        let g;
        if (A.getComponent(e.StrongElecComp.Type) ? g = e.StrongElecComp.Type : A.getComponent(e.WeakElecComp.Type) ? g = e.WeakElecComp.Type : A.getComponent(e.HotWaterComp.Type) ? g = e.HotWaterComp.Type : A.getComponent(e.ColdWaterComp.Type)  &&  (g = e.ColdWaterComp.Type), !g) return;
        const I = new Map;
        let B;
        const i = A.root;
        if (i  &&  (A.tubes.forEach((A => {

            if (!A.startNode  ||  !A.endNode  ||  1  ! ==   A.route.length) return;
            const Q = A.route[0].clone();
            let E, o, s = A.startNode.getComponent(e.DeviceComp.Type);
            E = s  &&  s.content ? this._getContentNodeArgs(s.content, g) : {

                position: A.startNode.worldPos,
                type: t.NodeTypeEnum.InventoryPoint,
                normal: C.Vector3.O()
            }, s = A.endNode.getComponent(e.DeviceComp.Type), o = s  &&  s.content ? this._getContentNodeArgs(s.content, g) : {

            position: A.endNode.worldPos,
            type: t.NodeTypeEnum.InventoryPoint,
            normal: C.Vector3.O()
        }, this._addPointToPath(E, o, Q, I), B  ||  (i   == =  A.startNode ? B = E : i   == =  A.endNode  &&  (B = o))
})), B)) {

const A = t.WiringNode.key(B.position),
C = this.calculateRoutes(A, I);
this.inventoryData.push({

    type: g,
    paths: C
})
}
}))
}
calculateRoutes(A, g) {

    const I = new Set,
    C = [],
    e = (A, C) => {

        if (C.push(A), I.add(A.id), A.content  &&  C.length > 1  &&  A.neighbors.size > 1) return void B(null  ==  A ? void 0 : A.id);
        let t = !1;
        for (let i of A.neighbors) {

            if (I.has(i[0])) continue;
            const Q = g.get(i[0]);
            Q  &&  (t ? B(A.id) : (e(Q, C), t = !0))
        }
},
B = A => {

    const I = g.get(A);
    if (!I) return;
    const B = [];
    C.push(B), e(I, B)
};
return B(A), C
}
_getContentNodeArgs(A, g) {

    let I = B.MapManager.instance().getContentValidPt(A, g);
    const e = B.MapManager.instance().getRoomByPt(new C.Vector2(I), !0);
    e  &&  (I = B.MapManager.instance().ignoreToleranceToRoom(I, e.id));
    const i = B.MapManager.instance().getPtNormal(I, null  ==  e ? void 0 : e.id);
    return {

        position: I,
        type: t.NodeTypeEnum.DevicePoint,
        normal: i,
        room: e,
        content: A
    }
}
_addPointToPath(A, g, I, C) {

    const e = C,
    i = t.WiringNode.key(A.position);
    let Q = e.get(i);
    Q  ||  (Q = new t.WiringNode(A), C.set(i, Q));
    const E = t.WiringNode.key(g.position);
    let o = e.get(E);
    o  ||  (o = new t.WiringNode(g), C.set(E, o)), B.MapManager.instance().addNeighbor(Q, o, e);
    let s = Q.neighbors.get(o.id);
    s  &&  (s.inventoryEdge = I), s = o.neighbors.get(Q.id), s  &&  (s.inventoryEdge = I)
}
getInventoryData(A, g) {

    const I = this.inventoryData.find((I => I.type   == =  A  &&  (!g  ||  I.paths.find((A => {

        const I = A.length;
        return I  &&  (A[0].content  &&  g.includes(A[0].content)  ||  A[I - 1].content  &&  g.includes(A[I - 1].content))
    })))));
return null  ==  I ? void 0 : I.paths
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.MapGroupApi = void 0;
const C = I(0),
e = I(2),
B = I(3),
t = I(4),
i = I(5);
g.MapGroupApi = class {

    constructor(A) {

        this._setting = A
    }
calculateGroup(A) {

    const g = [],
    I = this._setting.maxHorizontal;
    A.forEach(((A, I) => {

        g[I] = [A]
    }));
for (let e = 0; e < A.length; e++) {

    const B = A[e],
    t = g[e].length > 0 ? g[e] : g.find((A => A.includes(B)));
    if (t)
    for (let i = e + 1; i < A.length; i++) {

        const e = A[i],
        Q = g[i].length > 0 ? g[i] : g.find((A => A.includes(e)));
        t  ! ==   Q  &&  new C.Vector2(e.position).distanceTo(B.position) < I  &&  C.MathUtil.isNearlyEqual(e.normal.z, 0)  &&  B.normal.equals(e.normal)  &&  Q  &&  (t.push(...Q), Q.length = 0)
    }
}
return g.filter((A => A.length))
}
getGroupMapLinkNode(A, g) {

    if (0   == =  A.length) return;
    if (!g) return A[0];
    const I = A.find((A => A.content   == =  g));
    if (I) return I;
    const e = t.MapManager.instance().getRoomForward(A[0].room, this._setting)   == =  B.AutoForwardEnum.Floor,
    i = new C.Vector2(g);
    let Q, E, o;
    for (let g = 0; g < A.length; g++) {

        const I = A[g],
        B = i.distanceTo(I.position);
        Q ? (e ? C.MathUtil.isNearlySmaller(I.position.z, Q) : C.MathUtil.isNearlyBigger(I.position.z, Q)) ? (Q = I.position.z, o = I, E = B) : C.MathUtil.isNearlyEqual(I.position.z, Q)  &&  C.MathUtil.isNearlySmaller(B, E)  &&  (E = B, o = I) : (Q = I.position.z, o = I, E = B)
    }
return o  ||  (o = A[0]), o
}
buildDevicesGroupMap(A) {

    var g;
    if (A.length < 1) return;
    const I = A[0].room;
    if (!I) return;
    const Q = [];
    let E = null   == =  (g = A[0].content)  ||  void 0   == =  g ? void 0 : g.getHost();
    E  &&  E.forEachContent((g => {

        const I = new e.ContentDecorator(g);
        (I.isSocket()  ||  I.isSwitch())  &&  !A.find((A => A.content   == =  g))  &&  Q.push(g)
    }));
const o = I.id,
s = t.MapManager.instance().getRoomForward(I, this._setting),
r = t.MapManager.instance().getRoomInnerCurves(o, s   == =  B.AutoForwardEnum.Floor);
if (!r) return;
const n = r.find((g => g.containsPoint(A[0].position)));
if (!n) return;
const a = new Map,
D = A.filter((A => n.containsPoint(A.position)  &&  !!A.content)),
c = this._setting.maxHorizontal,
h = n.getStartParam(),
w = [];
Q.forEach((A => {

    const g = n.getParamAt(A),
    I = n.getLength(new C.Interval(h, g)),
    e = A.z;
    w.push(new C.Line2d({

        x: I - A.XSize / 2,
        y: e
    }, {

    x: I + A.XSize / 2,
    y: e + A.ZSize
}))
}));
const M = (A, g, I) => {

    if (w.find((A => C.MathAlg.Intersect.curve2ds(A, I).length > 0))) return;
    const e = t.MapManager.instance().addPointToPath(g, a, A.id);
    let B = A.neighbors.get(e.id);
    return B  &&  (B.edge = I), B = e.neighbors.get(A.id), B  &&  (B.edge = I.clone().reverse()), e
};
for (let A = 0; A < D.length; A++) {

    const g = D[A],
    I = n.getParamAt(g.position),
    e = n.getLength(new C.Interval(h, I)),
    B = t.MapManager.instance().addPointToPath(g, a);
    for (let I = A + 1; I < D.length; I++) {

        const A = D[I];
        if (new C.Vector2(g.position).sqDistanceTo(A.position) < c) {

            const I = (g.content.ZSize + A.content.ZSize) / 2;
            if (Math.abs(g.position.z - A.position.z) < I / 2) {

                const I = n.getParamAt(A.position),
                t = n.getLength(new C.Interval(h, I));
                M(B, A, new C.Line2d({

                    x: e,
                    y: g.position.z
                }, {

                x: t,
                y: g.position.z
            }))
    } else {

    const I = n.getParamAt(A.position),
    t = n.getLength(new C.Interval(h, I)),
    i = (g.content.XSize + A.content.XSize) / 2;
    if (C.MathUtil.isNearlySmaller(Math.abs(t - e), i / 2)) M(B, A, new C.Line2d({

        x: e,
        y: g.position.z
    }, {

    x: e,
    y: A.position.z
}));
else {

    let I = g.position.clone();
    I.z = A.position.z;
    const i = {

        position: I,
        type: g.type,
        normal: g.normal
    };
let Q = new C.Line2d({

    x: e,
    y: g.position.z
}, {

x: e,
y: A.position.z
}),
E = M(B, i, Q);
Q = new C.Line2d({

    x: e,
    y: A.position.z
}, {

x: t,
y: A.position.z
}), E  &&  M(E, A, Q), I = A.position.clone(), I.z = B.position.z, i.position = I, Q = new C.Line2d({

x: e,
y: g.position.z
}, {

x: t,
y: g.position.z
}), E = M(B, i, Q), Q = new C.Line2d({

x: t,
y: g.position.z
}, {

x: t,
y: A.position.z
}), E  &&  M(E, A, Q)
}
}
}
}
}
const l = {

    groupId: a.keys().next().value,
    linkType: i.WiringGroupLinkEnum.eSingleCloseToStart
};
return a.forEach((A => A.group = l)), a
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.WaterNavigateAlgo = void 0;
const C = I(0),
e = I(39);
class B extends e.NavigateAlgo {

    computeWater(A, g) {

        this.floydPaths();
        const I = new Set;
        g.forEach((A => {

            const g = A  &&  this.keyToIdxMap.get(A.id);
            void 0  ! ==   g  &&  I.add(g)
        }));
    let C = [],
    e = A  &&  this.keyToIdxMap.get(A.id);
    if (I.size > 1) {

        const A = this._kruskalWater(I);
        if (void 0   == =  A  ||  0   == =  A.length) return [];
        C = A;
        const g = this._getNodeLinkCnt(C);
        this._deleteInvalidEdge(C, g, I), e  &&  this._insertEdge(e, g, C), e = e  ||  I.values().next().value  ||  0
    } else {

    if (void 0   == =  e) return [];
    const A = I.values().next().value;
    C = this._getRoutes(e, A, this.floyd[e][A])
}
const B = [],
t = new Set,
i = (A, g) => {

    const e = C.findIndex((g => g.u   == =  A  ||  g.v   == =  A));
    if (-1  ! ==   e) {

        const B = C[e];
        g.push(this.nodeArray[A]), t.add(B.u), t.add(B.v), C.splice(e, 1);
        const Q = B.u   == =  A ? B.v : B.u;
        I.has(Q) ? g.push(this.nodeArray[Q]) : i(Q, g)
    }
};
let Q = e;
for (; C.length > 0;) {

    const A = [];
    i(Q, A), A.length  &&  B.push(A);
    const g = C.find((A => t.has(A.u)  ||  t.has(A.v)));
    if (!g) break;
    Q = t.has(g.u) ? g.u : g.v
}
return B
}
_kruskalWater(A, g) {

    const I = [],
    e = Array.from(A.values());
    for (let A = 0; A < e.length; A++)
    for (let g = A + 1; g < e.length; g++) {

        const C = e[A],
        B = e[g],
        t = this.floyd[C][B];
        void 0  ! ==   t  &&  I.push({

            u: C,
            v: B,
            dist: t
        })
}
const B = [];
null  ==  g  ||  g.forEach((A => A.forEach((A => this._kkAddEdge(A, B)))));
const t = new Map,
i = A => {

    A.forEach((A => {

        const g = [],
        I = [],
        e = this._kkGetClosestEdge(A, t, g, I);
        if (C.MathUtil.isNearlyEqual(e.dist, 0)) return;
        const B = t.get(A);
        let i, Q;
        if (null  ==  B  ||  B.forEach((A => {

            A.u  ! ==   e.u  &&  A.v  ! ==   e.u  ||  (i = !0), A.u  ! ==   e.v  &&  A.v  ! ==   e.v  ||  (Q = !0)
        })), i  &&  Q) return;
    t.delete(A);
    const E = this._getRoutes(e.u, e.v, e.dist),
    o = this._kkCompleteRoute(A, E, t, g, I);
    t.set(A, o)
}))
};
I.sort(((A, g) => A.dist - g.dist));
for (let g = 0; g < I.length; g++) {

    const C = I[g];
    let e, Q;
    if (B.forEach(((A, g) => {

        A.find((A => A.u   == =  C.u  ||  A.v   == =  C.u))  &&  (e = g), A.find((A => A.u   == =  C.v  ||  A.v   == =  C.v))  &&  (Q = g)
    })), e  &&  Q  &&  e   == =  Q) continue;
const E = [],
o = [],
s = this._kkGetClosestEdge(C, t, E, o),
r = this._getRoutes(s.u, s.v, s.dist),
n = this._kkCompleteRoute(C, r, t, E, o);
if (t.set(C, n), i(E), i(o), this._kkAddEdge(C, B), this._kkCheckFish(B, A)) break
}
const Q = [],
E = [];
t.forEach((A => {

    A.forEach((A => {

        E[A.u]  ||  (E[A.u] = []), E[A.v]  ||  (E[A.v] = []), E[A.u][A.v] = A, E[A.v][A.u] = A
    }))
}));
for (let A = 0; A < E.length; A++)
for (let g = A + 1; g < E.length; g++) E[A]  &&  E[A][g]  &&  Q.push(E[A][g]);
return Q
}
_kkCheckFish(A, g) {

    for (let I = 0; I < A.length; I++) {

        const C = A[I];
        if (!C) continue;
        const e = new Set;
        if (C.forEach((A => {

            g.has(A.u)  &&  e.add(A.u), g.has(A.v)  &&  e.add(A.v)
        })), e.size   == =  g.size) return !0
}
return !1
}
_kkGetClosestEdge(A, g, I, C) {

    const e = new Set,
    B = new Set;
    e.add(A.u), B.add(A.v), g.forEach(((g, t) => {

        t.u   == =  A.u  &&  t.v   == =  A.v  ||  t.u   == =  A.v  &&  t.v   == =  A.u  ||  (t.u  !=  A.u  &&  t.v  !=  A.u  ||  (I.push(t), g.forEach((A => {

            e.add(A.u), e.add(A.v)
        }))), t.u  !=  A.v  &&  t.v  !=  A.v  ||  (C.push(t), g.forEach((A => {

        B.add(A.u), B.add(A.v)
    }))))
}));
let t, i = A;
for (let A of e)
for (let g of B)(void 0   == =  t  ||  this.floyd[A][g] < t)  &&  (t = this.floyd[A][g], i = {

    u: A,
    v: g,
    dist: t
});
return i
}
_kkCompleteRoute(A, g, I, C, e) {

    const B = [];
    if (!g.length) return B;
    const t = g[0].u;
    for (let g = 0; g < C.length; g++) {

        const e = I.get(C[g]);
        if (!e) continue;
        const i = e.findIndex((A => A.u   == =  t));
        if (!(i < 0))
        if (C[g].u   == =  A.u)
        for (let A = 0; A < i; A++) B.push(e[A]);
        else
        for (let A = e.length - 1; A  >=  i; A--) B.push({

            u: e[A].v,
            v: e[A].u,
            dist: e[A].dist
        })
}
B.push(...g);
const i = g[g.length - 1].v;
for (let g = 0; g < e.length; g++) {

    const C = I.get(e[g]);
    if (!C) continue;
    const t = C.findIndex((A => A.u   == =  i));
    if (!(t < 0))
    if (e[g].u   == =  A.v)
    for (let A = t - 1; A  >=  0; A--) B.push({

        u: C[A].v,
        v: C[A].u,
        dist: C[A].dist
    });
else
for (let A = t; A < C.length; A++) B.push(C[A])
}
return B
}
_deleteInvalidEdge(A, g, I) {

    const C = [];
    g.forEach(((A, g) => 1   == =  A  &&  !I.has(g)  &&  C.push(g)));
    const e = C => {

        g.delete(C);
        const B = A.findIndex((A => A.u   == =  C  ||  A.v   == =  C));
        if (-1  ! ==   B) {

            const t = A[B];
            A.splice(B, 1);
            const i = t.u   == =  C ? t.v : t.u,
            Q = g.get(i);
            if (!Q) return;
            2  ! ==   Q  ||  I.has(i) ? g.set(i, Q - 1) : e(i)
        }
};
C.forEach((A => e(A)))
}
computeIncrementWater(A, g) {

    this.floydPaths();
    const I = this._genInventoryNodes(A),
    C = new Set;
    g.forEach((A => {

        const g = A  &&  this.keyToIdxMap.get(A.id);
        void 0  ! ==   g  &&  C.add(g)
    }));
let e = [];
if (C.size > 1) {

    const A = this._kruskalWater(C, [I]);
    if (void 0   == =  A  ||  0   == =  A.length) return [];
    e = A;
    const g = this._getNodeLinkCnt(e);
    this._deleteInvalidEdge(e, g, C)
}
const B = [],
t = (A, g) => {

    const I = e.findIndex((g => g.u   == =  A  ||  g.v   == =  A));
    if (-1  ! ==   I) {

        const B = e[I];
        g.push(this.nodeArray[A]), e.splice(I, 1);
        const i = B.u   == =  A ? B.v : B.u;
        C.has(i) ? g.push(this.nodeArray[i]) : t(i, g)
    }
};
if (0   == =  e.length) return B;
let i = e[0].u;
for (; e.length > 0;) {

    const A = [];
    t(i, A), B.push(A), i = e.length  &&  e[0].u
}
return B
}
}
g.WaterNavigateAlgo = B
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.MapOrthLight = void 0;
const C = I(0),
e = I(2),
B = I(3),
t = I(4),
i = I(5),
Q = I(18);
class E extends Q.MapOrth {

    buildLightPath(A, g) {

        const I = [];
        I[0] = [], A.forEach((A => {

            const g = [],
            C = A[1].length;
            A[1].forEach((A => {

                if (new e.ContentDecorator(A).getEntityLayer()  ! ==   this._layer) return;
                const B = this.getNodeByContent(A);
                if (!B) return;
                const t = new e.ContentDecorator(A).isMainLight();
                t  &&  I[0].push(B), (!t  ||  1  ! ==   C)  &&  g.push(B)
            })), g.length  &&  I.push(g)
    }));
const C = this._startDevice  &&  this.getNodeByContent(this._startDevice);
I.forEach(((A, I) => {

    const e = 0   == =  I  &&  C ? A.concat(C) : A;
    g  &&  !e.find((A => A.content  &&  g.includes(A.content)))  ||  this.calculateLightsRelations(e)
}));
for (let A = 0; A < I.length; A++) {

    const g = I[A];
    for (let C = A + 1; C < I.length; C++) {

        const A = I[C],
        [e, B] = this.getClosestDevice(g, A);
        e  &&  B  &&  this.addLightsOrthEdgesNodes(e, B, e.room)
    }
}
return I
}
buildSwitchPath(A) {

    const g = [],
    I = [];
    A.forEach((A => {

        const g = [];
        A[0].forEach((A => {

            const I = this.getNodeByContent(A);
            I  &&  g.push(I)
        }));
    const C = [];
    A[1].forEach((A => {

        const g = this.getNodeByContent(A);
        g  &&  C.push(g)
    })), I.push([g, C])
}));
for (let A = 0; A < I.length; A++) {

    const e = I[A][0],
    B = I[A][1],
    Q = this.getClosestDevice(e, B),
    E = Q[0],
    o = Q[1];
    if (!E  ||  !o) continue;
    let s, r;
    const n = E.room  &&  t.MapManager.instance().getRoomInnerLoops(E.room.id);
    if (!n) continue;
    for (let A = 0; A < n.length; A++) {

        const g = n[A].getAllCurves();
        for (let A = 0; A < g.length; A++) {

            const I = C.MathAlg.CalculateDistance.pointToCurve2d(E.position, g[A]);
            if ((void 0   == =  s  ||  s > I)  &&  (r = g[A], s = I, C.MathUtil.isNearlyEqual(s, 0))) break
        }
}
if (!r) continue;
const a = r.getProjectedPtBy(o.position);
let D = o;
if (!a.equals(o.position)) {

    const A = {

        position: C.Vector3.XY(a),
        type: i.NodeTypeEnum.TurningPoint,
        normal: E.normal
    };
D = t.MapManager.instance().addPointToPath(A, this._nodesMap), t.MapManager.instance().addNeighbor(D, o, this._nodesMap)
}
this.getAvoidNodeLinks(E).forEach((A => {

    t.MapManager.instance().addNeighbor(D, A, this._nodesMap)
})), this._switchLight.set(E.id, o.id);
const c = [o, E];
g.push(c)
}
return g
}
calculateLightsRelations(A) {

    let g = [],
    I = [];
    const e = A.length;
    for (let C = 0; C < e; C++) {

        I[C] = [];
        for (let I = C + 1; I < e; I++) {

            const e = Math.abs(A[C].position.x - A[I].position.x),
            B = Math.abs(A[C].position.y - A[I].position.y);
            g.push({

                u: C,
                v: I,
                dist: e + B
            })
    }
}
let B = new Map;
for (let g = 0; g < e; g++) {

    if (!A[g].room) continue;
    const I = B.get(A[g].room.id);
    I ? I.push(g) : B.set(A[g].room.id, [g])
}
g.sort(((g, I) => {

    if (C.MathUtil.isNearlyEqual(g.dist, I.dist)) {

        const e = A[g.u].position.x + A[g.v].position.x,
        B = A[I.u].position.x + A[I.v].position.x;
        return C.MathUtil.isNearlyEqual(e, B) ? A[g.u].position.y + A[g.v].position.y - (A[I.u].position.y + A[I.v].position.y) : e - B
    }
return g.dist - I.dist
})), B.forEach((C => {

if (!(C.length < 2))
for (let e = 0; e < g.length; e++) {

    const B = g[e],
    t = B.u,
    i = B.v;
    if (!C.includes(t)  ||  !C.includes(i)) continue;
    let Q, E;
    (I.forEach(((A, g) => {

        A.find((A => A.u   == =  t  ||  A.v   == =  t))  &&  (Q = g), A.find((A => A.u   == =  i  ||  A.v   == =  i))  &&  (E = g)
    })), void 0   == =  Q  ||  void 0   == =  E  ||  Q  ! ==   E)  &&  (this.addLightsOrthEdgesNodes(A[t], A[i], A[t].room)  &&  (void 0  ! ==   Q  &&  void 0  ! ==   E  &&  Q  ! ==   E ? (I[Q].push(B), I[Q].push(...I[i]), I[E] = []) : void 0  ! ==   Q ? I[Q] ? I[Q].push(B) : I[Q] = [B] : void 0  ! ==   E ? I[E] ? I[E].push(B) : I[E] = [B] : I[B.u] = [B]))
}
}));
const t = [];
if (B.size > 1)
for (let I = 0; I < g.length; I++) {

    const C = g[I],
    e = C.u,
    B = C.v;
    A[e].room  &&  A[B].room  &&  A[e].room  ! ==   A[B].room  &&  (t.find((g => g.includes(A[e].room.id)  &&  g.includes(A[B].room.id)))  ||  (this.addLightsOrthEdgesNodes(A[e], A[B], A[e].room), t.push([A[e].room.id, A[B].room.id])))
}
}
addLightsOrthEdgesNodes(A, g, I) {

    let e = !1;
    const Q = (A, g, e) => {

        let B;
        if (I  &&  t.MapManager.instance().isPtInRoom(g, I)  &&  (B = I), B  ||  (B = t.MapManager.instance().getRoomByPt(g)), !B) return;
        const Q = {

            position: C.Vector3.XY(g),
            type: i.NodeTypeEnum.WallPoint,
            normal: C.Vector3.Z(1),
            room: B
        };
    return t.MapManager.instance().addPointToPath(Q, this._nodesMap, e, A).id
},
E = (A, g, I, e, B = !0) => {

    const t = A.forward.filter((A => C.MathUtil.isNearlySmallerOrEqual(A, g))),
    E = A.back.filter((A => C.MathUtil.isNearlyBiggerOrEqual(A, g)));
    let o = e;
    const s = t.length > 0 ? t : E;
    for (let A = 0; A < s.length; A++) {

        if (C.MathUtil.isNearlyEqual(s[A], 0)) continue;
        const g = A % 2  ==  1 ? i.NeighborTypeEnum.WallPipe : i.NeighborTypeEnum.normal,
        e = I.getPtAt(s[A]);
        o = Q(g, e, o)
    }
if (B)
if (C.MathUtil.isNearlyEqual(s[s.length - 1], g)) {

    if (o) {

        const A = this._nodesMap.get(o);
        A  &&  (A.type = i.NodeTypeEnum.WallPoint)
    }
} else Q(i.NeighborTypeEnum.normal, I.getPtAt(g), o);
return o
},
o = this.wallIntersectInfo.get(A);
return null  ==  o  ||  o.forEach((I => {

    const i = I.dir,
    Q = I.param,
    o = new C.Line2d(A.position, i, B.infiniteRange);
    let s = !1;
    const r = new C.Vector2(g.position.subtracted(A.position));
    if (!r.isPerpendicular(i)) {

        if (r.isParallel(i)) {

            const I = o.getParamAt(g.position),
            C = Q  &&  E(Q, I, o, A.id, !1),
            e = C  &&  this._nodesMap.get(C);
            e  &&  t.MapManager.instance().addNeighbor(e, g, this._nodesMap), s = C   == =  A.id
        } else {

        const I = this.wallIntersectInfo.get(g);
        if (!I) return;
        let e, t, i, r;
        for (let A = 0; A < I.length; A++) {

            const Q = I[A];
            let E = Q.dir;
            const s = new C.Line2d(g.position, E, B.infiniteRange),
            n = C.MathAlg.Intersect.curve2ds(o, s);
            if (n.length > 0) {

                const A = Math.abs(n[0].param1) + Math.abs(n[0].param2);
                (!e  ||  A < e)  &&  (t = Q.param, e = A, i = s, r = n[0])
            }
    }
if (i  &&  t  &&  r) {

    const I = E(Q, r.param1, o, A.id),
    C = E(t, r.param2, i, g.id);
    s = I   == =  A.id  &&  C   == =  g.id
}
}
s  &&  (e = !0)
}
})), e
}
}
g.MapOrthLight = E
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.MapPTPLight = void 0;
const C = I(0),
e = I(2),
B = I(4),
t = I(20);
class i extends t.PointToPointMap {

    buildLightPath(A, g) {

        const I = [];
        I[0] = [], A.forEach((A => {

            const g = [],
            C = A[1].length;
            A[1].forEach((A => {

                const B = this.getNodeByContent(A);
                if (!B) return;
                const t = new e.ContentDecorator(A).isMainLight();
                t  &&  I[0].push(B), (!t  ||  1  ! ==   C)  &&  g.push(B)
            })), g.length  &&  I.push(g)
    }));
const C = this._startDevice  &&  this.getNodeByContent(this._startDevice),
B = C ? I[0].concat([C]) : I[0];
this.addLightEdges(B, this._nodesMap);
for (let A = 0; A < I.length; A++) {

    const g = I[A];
    for (let C = A + 1; C < I.length; C++) {

        const A = I[C],
        [e, B] = this.getClosestDevice(g, A);
        e  &&  B  &&  this.addLightEdges([e, B], this._nodesMap)
    }
}
return I
}
addLightEdges(A, g) {

    const I = B.MapManager.instance().getSlabPath(this._layer),
    e = [];
    null  ==  I  ||  I.forEach((A => e.push(...A.getAllCurves())));
    const t = A => !e.find((g => C.MathAlg.Intersect.curve2ds(A, g).length > 0));
    for (let I = 0; I < A.length; I++) {

        const e = A[I];
        for (let i = I + 1; i < A.length; i++) {

            const I = A[i];
            t(new C.Line2d(e.position, I.position))  &&  B.MapManager.instance().addNeighbor(e, I, g)
        }
}
}
buildSwitchPath(A) {

    const g = [],
    I = [];
    A.forEach((A => {

        const g = [];
        A[0].forEach((A => {

            const I = this.getNodeByContent(A);
            I  &&  g.push(I)
        }));
    const C = [];
    A[1].forEach((A => {

        const g = this.getNodeByContent(A);
        g  &&  C.push(g)
    })), I.push([g, C])
}));
for (let A = 0; A < I.length; A++) {

    const C = I[A][0],
    e = I[A][1],
    t = this.getClosestDevice(C, e),
    i = t[0],
    Q = t[1];
    if (!i  ||  !Q) continue;
    this.getAvoidNodeLinks(i).forEach((A => {

        B.MapManager.instance().addNeighbor(Q, A, this._nodesMap)
    }));
const E = [Q, i];
g.push(E)
}
return g
}
}
g.MapPTPLight = i
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.ConvertToModelData = void 0;
const C = I(0),
e = I(2),
B = I(14);
g.ConvertToModelData = class {

    convertElecEdgeToNodes(A) {

        const g = [];
        if (0   == =  A.length) return g;
        const I = A[0][0];
        if (!I.beginContent) return g;
        const C = I.beginContent;
        let e = new Map;
        for (let I = 0; I < A.length; I++) {

            const B = A[I];
            if (B[0].beginContent   == =  C) {

                const A = e.get(C);
                A  &&  g.push(A), e = new Map
            }
        let t = e.get(B[0].beginContent);
        !t  &&  e.has(B[B.length - 1].endContent)  &&  (this._reverseEdges(B), t = e.get(B[0].beginContent));
        for (let A = 0; A < B.length; A++) {

            const g = this._convertEdgeToTree(B[A], t);
            t = g[g.length - 1], g.forEach((A => {

                const g = A.content;
                g  &&  !e.has(g)  &&  e.set(g, A)
            }))
    }
}
const B = e.get(C);
return B  &&  g.push(B), g
}
convertWaterEdgeToNodes(A) {

    if (0   == =  A.length) return;
    const g = [],
    I = A[0][0];
    if (!I.beginContent) return;
    const e = new B.AdjustWaterRoute;
    A.forEach(((g, I) => {

        e.connectWaterPath(A, I)
    }));
for (let g = 1; g < A.length; g++) {

    const I = A[g][0].curve.getStartPt();
    for (let e = 0; e < g; e++) {

        const g = A[e],
        B = g.findIndex((A => A.curve.containsPoint(I)));
        if (B < 0) continue;
        const t = g[B],
        i = t.curve.getParamAt(I),
        Q = t.curve.getStartParam(),
        E = t.curve.getEndParam();
        if (!C.MathUtil.isNearlyEqual(i, Q)  &&  !C.MathUtil.isNearlyEqual(i, E)) {

            const A = {

                curve: t.curve.clone(),
                normal: t.normal,
                endContent: t.endContent
            };
        A.curve.setRange(i, E), g[B].curve.setRange(Q, i), g[B].endContent = void 0, g.splice(B + 1, 0, A)
    }
break
}
}
for (let I = 0; I < A.length; I++) {

    const C = A[I],
    e = C[0].curve.getStartPt();
    let B = g.find((A => A.position  &&  e.equals(A.position)));
    for (let A = 0; A < C.length; A++) {

        const I = this._convertEdgeToTree(C[A], B);
        B = I[I.length - 1], I.forEach((A => {

            g.push(A)
        }))
}
}
const t = I.curve.getStartPt(),
i = g.find((A => A.position  &&  t.equals(A.position)));
return i ? (this._adjustNode(i), i) : void 0
}
_convertEdgeToTree(A, g) {

    let I;
    I = A.curve.isArc3d() ? A.curve.discreteBySegmentCount(8) : [A.curve.getStartPt(), A.curve.getEndPt()];
    const C = [];
    let e = g;
    if (!e  ||  A.beginContent  ||  e.position  &&  !I[0].equals(e.position)) {

        const g = {

            content: A.beginContent,
            position: I[0]
        };
    e  &&  (e.childNodes ? e.childNodes.push(g) : e.childNodes = [g]), e = g, C.push(e)
}
for (let g = 1; g < I.length; g++) {

    const C = {

        position: I[g]
    };
g   == =  I.length - 1  &&  (C.content = A.endContent), e.childNodes ? e.childNodes.push(C) : e.childNodes = [C], e = C
}
return C.push(e), C
}
_adjustNode(A) {

    var g;
    if (A.content) {

        const g = new e.ContentDecorator(A.content).getLayerBaseHeight(),
        I = new C.Vector3(A.content.x, A.content.y, A.content.z + g);
        A.offset = A.position.subtracted(I), A.position = I
    }
null   == =  (g = A.childNodes)  ||  void 0   == =  g  ||  g.forEach((A => this._adjustNode(A)))
}
_reverseEdges(A) {

    if (0   == =  A.length) return A;
    const g = A[A.length - 1].endContent,
    I = A[0].beginContent;
    return A.forEach((A => {

        A.curve.reverse(), A.beginContent  &&  (A.beginContent = void 0), A.beginPosition  &&  (A.beginPosition = void 0), A.endContent  &&  (A.endContent = void 0), A.endPosition  &&  (A.endPosition = void 0)
    })), A.reverse(), A[0].beginContent = g, A[A.length - 1].endContent = I, A
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.OffsetItem = void 0;
const C = I(5);
class e {

    constructor(A, g, I = !1) {

        this.path = A, this.currentIndex = g > 0 ? 0 : A.length - 1, this.order = g, this.isOnCeiling = I  ||  !1, this.key = C.WiringNode.key(A.getStartPt(this.currentIndex, g)), this._init()
    }
_init() {
}
clone() {

    const A = new e(this.path, this.order);
    return A.currentIndex = this.currentIndex, A
}
isBegin() {

    return this.currentIndex   == =  (this.order > 0 ? 0 : this.path.length - 1)
}
isEnd() {

    return this.currentIndex   == =  (this.order > 0 ? this.path.length - 1 : 0)
}
setIndex(A) {

    this.currentIndex = 1   == =  this.order ? A : this.path.length - 1 - A
}
setGlobalIndex(A) {

    this.currentIndex = A
}
toPre() {

    if (this.isValid(this.currentIndex - this.order)) return this.currentIndex  -=  this.order, this
}
toNext() {

    if (this.isValid(this.currentIndex + this.order)) return this.currentIndex  +=  this.order, this
}
isValid(A) {

    return A  >=  0  &&  A < this.path.length
}
getStartPt() {

    return this.path.getStartPt(this.currentIndex, this.order)
}
getEndPt() {

    return this.path.getEndPt(this.currentIndex, this.order)
}
getEdgeStartDir() {

    return this.path.getStartDir(this.currentIndex, this.order)
}
getEdge() {

    return this.path.getEdge(this.currentIndex)
}
isNormalReversed() {

    return this.path.reverseFlag[this.currentIndex]
}
applyOffset(A, g = !1) {

    this.path.applyOffset(this.currentIndex, this.order, A, g)
}
getOffset() {

    return this.path.getOffset(this.currentIndex, this.order)
}
getAngleCCW() {

    return this.path.getAngleCCW(this.currentIndex, this.order)
}
getReverseAngleCCW() {

    return this.path.getAngleCCW(this.currentIndex, this.order > 0 ? -1 : 1)
}
getDistance() {

    return this.path.getDistance(this.currentIndex)
}
getNormal() {

    return this.path.getNormal(this.currentIndex)
}
}
g.OffsetItem = e
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.OffsetGroup = g.EdgeGroupEnum = void 0;
const C = I(0),
e = I(4);
var B;
! function(A) {

    A[A.overlap = 0] = "overlap", A[A.sameStart = 1] = "sameStart", A[A.sameEnd = 2] = "sameEnd", A[A.intersect = 3] = "intersect"
}(B = g.EdgeGroupEnum  ||  (g.EdgeGroupEnum = {
})), g.OffsetGroup = class {

constructor(A) {

    this._items = A
}
get items() {

    return this._items
}
_isItemsOnWall() {

    const A = C.Vector3.Z(1);
    return this._items.some((g => !g.getNormal().isParallel(A)))
}
doOffset() {

    const A = this._getSortedItemGroups();
    A.sort(((A, g) => g.length - A.length));
    const g = e.MapManager.instance().getParticularRouteSetting(this._items[0].path.type),
    I = this._isItemsOnWall() ? g.offsetUnitOnWall : g.offsetUnit,
    C = (A, g) => {

        const C = A[g],
        e = this._getOffsetDistance(C, g, A.length, I);
        C.applyOffset(e, !0)
    },
B = (g, C, e = !0) => {

    let B = 1;
    const t = C.getOffset();
    if (void 0   == =  t) return;
    A.forEach((A => {

        const I = A.findIndex((A => A   == =  g)),
        t = A.findIndex((A => A   == =  C)); - 1  ! ==   I  &&  -1  ! ==   t  &&  (e ? t - I > B  &&  (B = t - I) : I - t > B  &&  (B = I - t))
    }));
const i = e ? t - I * B : t + I * B;
g.applyOffset(i, !0)
};
for (let g = 0; g < A.length; g++) {

    const I = A[g],
    e = [];
    I.forEach(((A, g) => {

        void 0  ! ==   A.getOffset()  &&  (e[g] = g)
    }));
for (let A = 0; A < I.length; A++) {

    if (void 0  ! ==   e[A]) continue;
    const g = e.findIndex((g => g  &&  g > A)),
    t = e[g],
    i = A - 1;
    I[t] ? B(I[A], I[t]) : I[i] ? B(I[A], I[i], !1) : C(I, A)
}
}
}
_getSortedItems(A) {

    const g = [];
    for (let I = 0; I < A.length; I++) {

        const C = A[I],
        e = this.items[C];
        if (0   == =  g.length) g.push(e);
        else {

            let A = !1;
            for (let I = 0; I < g.length; I++) {

                const C = g[I].path;
                if ((this._genOrder(e) ? e.path.rightPath : e.path.leftPath).has(C)) {

                    g.splice(I, 0, e), A = !0;
                    break
                }
        }!A  &&  g.push(e)
}
}
return g
}
_getSortedItemGroups() {

    if (!this._items.length) return [];
    const A = [];
    for (let g = 0; g < this.items.length; g++) {

        A[g] = [];
        const I = this.items[g],
        e = I.getEdge(),
        B = I.order > 0 ? e.curve : e.curve.reversed(),
        t = B.getRange();
        for (let e = 0; e < this.items.length; e++) {

            if (g   == =  e) {

                A[g].push(e);
                continue
            }
        const i = this.items[e];
        if (!I.path.rightPath.has(i.path)  &&  !I.path.leftPath.has(i.path)) continue;
        const Q = i.getStartPt(),
        E = i.getEndPt(),
        o = B.getParamAt(Q),
        s = B.getParamAt(E);
        C.MathUtil.isNearlyBiggerOrEqual(o, t.max)  ||  C.MathUtil.isNearlySmallerOrEqual(s, t.min)  ||  A[g].push(e)
    }
}
const g = [],
I = [];
A.sort(((A, g) => A.length - g.length));
for (let C = 0; C < A.length; C++) {

    const e = A[C];
    if (e.length   == =  this.items.length) continue;
    if (I.find((A => e.every((g => A.includes(this.items[g])))))) continue;
    const B = this._getSortedItems(e);
    if (I.push(B), e.forEach((A => !g.includes(A)  &&  g.push(A))), g.length  >=  this.items.length) break
}
if (0   == =  I.length) {

    const g = this._getSortedItems(A[0]);
    I.push(g)
}
return I
}
sortByGroups() {

    const A = [],
    g = [];
    this._groupingItems(A, g), A.forEach(((A, I) => {

        const C = g[I],
        e = A.map((A => this.items[A]));
        switch (C) {

            case B.sameStart:
            this._recursiveGroupSort(e);
            break;
            case B.sameEnd:
            this._recursiveGroupSort(e, !1);
            break;
            case B.overlap:
            this._recursiveGroupSort(e), this._recursiveGroupSort(e, !1);
            break;
            default:
            e.some((A => A.isBegin())) ? this._recursiveGroupSort(e, !0) : (e.some((A => A.isEnd()))  ||  this._recursiveGroupSort(e, !0), this._recursiveGroupSort(e, !1))
        }
}))
}
checkGroupsSortValid() {

    for (let A = 0; A < this.items.length; A++) {

        const g = this.items[A].path;
        for (let I = A + 1; I < this.items.length; I++) {

            const e = this.items[I].path;
            if (!g.leftPath.has(e)  &&  !g.rightPath.has(e)) {

                const B = this.items[A].getEdge(),
                t = this.items[I].getEdge(),
                i = C.MathAlg.Intersect.curve3ds(B.curve, t.curve);
                if (0   == =  i.length  ||  !i[0].isOverlap) continue;
                g.index > e.index ? this._setOrientation([this.items[A]], [this.items[I]]) : this._setOrientation([this.items[I]], [this.items[A]])
            }
    }
}
}
_groupingItems(A, g) {

    const I = [],
    C = [],
    e = (e, t) => {

        A.push(e);
        const i = A.length - 1;
        g[i] = t, e.forEach((A => {

            switch (t) {

                case B.overlap:
                I[A] = i, C[A] = i;
                break;
                case B.sameStart:
                I[A] = i;
                break;
                case B.sameEnd:
                C[A] = i
            }
    }))
};
for (let A = 0; A < this.items.length; A++) {

    const g = this.items[A],
    t = g.getStartPt(),
    i = g.getEndPt(),
    Q = g.getEdgeStartDir(),
    E = void 0   == =  I[A] ? [A] : void 0,
    o = void 0   == =  C[A] ? [A] : void 0;
    if (E  ||  o) {

        for (let g = A + 1; g < this.items.length; g++) {

            const A = this.items[g].getStartPt(),
            I = this.items[g].getEndPt(),
            C = this.items[g].getEdgeStartDir();
            E  &&  t.equals(A)  &&  Q.dot(C) > 0  &&  E.push(g), o  &&  i.equals(I)  &&  Q.dot(C) > 0  &&  o.push(g)
        }
    if (E  &&  E.length > 1) {

        if (o  &&  o.length   == =  E.length  &&  !E.find((A => !o.includes(A)))) {

            e(E, B.overlap);
            continue
        }
    e(E, B.sameStart)
}
o  &&  o.length > 1  &&  e(o, B.sameEnd)
}
}
const t = [];
I.length   == =  this.items.length  &&  !I.some((A => void 0   == =  A))  ||  C.length   == =  this.items.length  &&  !C.some((A => void 0   == =  A))  ||  (this.items.forEach(((A, g) => t.push(g))), t.length > 1  &&  e(t, B.intersect))
}
_recursiveGroupSort(A, g = !0, I = !0) {

    const C = [],
    e = [];
    g ? A.forEach((A => {

        (A.getAngleCCW()  ||  0) < 0 ? C.push(A) : e.push(A)
    })) : A.forEach((A => {

    const g = A.getReverseAngleCCW();
    g  &&  g < 0 ? e.push(A) : C.push(A)
})), C.length > 0  &&  e.length > 0  &&  this._setOrientation(C, e), I  &&  (this._recursiveSortByLength(C, !1, g), this._recursiveSortByLength(e, !0, g))
}
_recursiveSortByLength(A, g, I = !0) {

    let e = !1;
    if (A.length < 2) return e;
    const B = this.items[0].getEdge(),
    t = I ? B.curve : B.curve.reversed(),
    i = new Map;
    let Q = !1;
    if (!(A.forEach((A => {

        const g = I ? A.getEndPt() : A.getStartPt(),
        e = t.getParamAt(g),
        B = I ? A.getAngleCCW() : A.getReverseAngleCCW();
        i.set(A, {

            angle: B  ||  0,
            distance: e
        }), void 0   == =  B  ||  C.MathUtil.isNearlyEqual(B, 0)  ||  (Q = !0)
})), Q  ||  A.every((A => {

const g = A.getEdge();
return I ? A.order > 0 ? g.endContent : g.beginContent : A.order > 0 ? g.beginContent : g.endContent
})))) return e;
A.sort(((A, e) => {

    const B = i.get(A),
    t = i.get(e);
    if (!C.MathUtil.isNearlyEqual(B.distance, t.distance)) return B.distance - t.distance;
    const Q = B.angle,
    E = t.angle;
    return I  &&  !g  ||  !I  &&  g ? Q - E : E - Q
}));
const E = [];
for (let g = 0; g < A.length; g++)
if (0   == =  E.length) E.push([A[g]]);
else {

    const I = E[E.length - 1],
    e = i.get(I[0]),
    B = i.get(A[g]);
    C.MathUtil.isNearlyEqual(e.distance, B.distance)  &&  C.MathUtil.isNearlyEqual(e.angle, B.angle) ? I.push(A[g]) : E.push([A[g]])
}
if (E.length > 1)
for (let A = 0; A < E.length; A++) {

    for (let I = 0; I < A; I++) {

        const C = g ? E[A] : E[I],
        B = g ? E[I] : E[A];
        this._setOrientation(C, B), e = !0
    }
for (let I = A + 1; I < E.length; I++) {

    const C = g ? E[I] : E[A],
    B = g ? E[A] : E[I];
    this._setOrientation(C, B), e = !0
}
}
return e
}
_genOrder(A) {

    return A.order > 0 ? !A.isNormalReversed() : A.isNormalReversed()
}
_setOrientation(A, g) {

    if (A.length > 0  &&  g.length > 0) {

        const I = A.map((A => A.path)),
        C = g.map((A => A.path));
        A.forEach((A => {

            const g = this._genOrder(A) ? A.path.rightPath : A.path.leftPath;
            C.forEach((I => {

                A.path.rightPath.has(I)  ||  A.path.leftPath.has(I)  ||  g.add(I)
            }))
    })), g.forEach((A => {

    const g = this._genOrder(A) ? A.path.leftPath : A.path.rightPath;
    I.forEach((I => {

        A.path.leftPath.has(I)  ||  A.path.rightPath.has(I)  ||  g.add(I)
    }))
}))
}
}
_getOffsetDistance(A, g, I, C) {

    const e = C,
    B = this._getNeighborOffset(A);
    if (void 0  ! ==   B) return B * A.order;
    let t = 0;
    const i = A.getEdge().singleDir;
    if (i) {

        const C = A.getEdgeStartDir();
        C.vecRotate(A.getNormal(), Math.PI / 2), t = C.dot(i) > 0 ? g * e : -(I - 1 - g) * e
    } else t = (g - (I - 1) / 2) * e;
return t
}
_getDeviceOffset(A, g, I) {

    const B = A.getEdge(),
    t = B.beginContent  ||  B.endContent;
    if (!t) return C.Vector3.O();
    const i = A.getEdgeStartDir();
    if (!i  ||  i.isZero()) return C.Vector3.O();
    const Q = e.MapManager.instance(),
    E = Q.getContentValidJointPt(t, Q.getCompType(A.path.type), i),
    o = B.normal,
    s = i.vecRotated(o, -Math.PI / 2).normalize();
    E.sort(((A, g) => s.dot(A) - s.dot(g)));
    const r = 1   == =  I ? 0 : Math.round(g / (I - 1) * (E.length - 1));
    return new C.Vector3(E[r]).subtract(A.getStartPt())
}
_getNeighborOffset(A) {

    const g = A.currentIndex,
    I = A.getEdge().curve,
    e = A.isNormalReversed();
    if (!I.isLine3d()) return;
    const B = I.getDirection();
    let t = A => {

        if (!A) return;
        let I = A.getEdge();
        if (I  &&  void 0  ! ==   I.offset  &&  I.curve.isLine3d()) {

            const t = I.curve.getDirection().vecRotated(I.normal, Math.PI / 2);
            if (C.MathUtil.isNearlyEqual(B.dot(t), 0)) {

                const C = A.isNormalReversed();
                return A.currentIndex = g, e  ! ==   C ? -I.offset : I.offset
            }
    }
A.currentIndex = g
};
const i = t(A.toPre());
return void 0  ! ==   i ? i : t(A.toNext())
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.MetaDecorator = void 0;
const C = I(13);
g.MetaDecorator = class {

    constructor(A) {

        this._meta = A
    }
get ContentTypeEnum() {

    return C.MiscManager.ins.ContentTypeEnum
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.TubeTreeDecorator = void 0;
const C = I(1),
e = I(7);
g.TubeTreeDecorator = class {

    constructor(A) {

        this._tree = A
    }
getLocatedCircuit(A) {

    const g = new e.SceneDecorator(A).getPowerSystems();
    let I;
    return this._tree.find((A => {

        const e = A.getComponent(C.DeviceComp.Type);
        return !(!e  ||  !e.id)  &&  g.some((A => A.circuits.some((A => (A.relations.includes(e.id)  &&  (I = A), I)))))
    })), I
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.TubePathDecorator = void 0;
const C = I(0),
e = I(26);
g.TubePathDecorator = class {

    constructor(A) {

        this.tube = A
    }
getValidCrossArcLine(A, g) {

    if (1  ! ==   A.route.length) return;
    if (A.route[0].getType()  ! ==   C.EN_GEO_ELEMENT_TYPE.EN_LINE_3D) return;
    const I = A.route[0];
    return C.MathUtil.isNearlyEqual(I.getDirection().z, 0)  &&  (void 0   == =  g  ||  C.MathUtil.isNearlyEqual(I.getOrigin().z, g)) ? new C.Line2d(I.getOrigin(), I.getEndPt()) : void 0
}
calculateCrossArc(A) {

    const g = [],
    I = this.getValidCrossArcLine(this.tube);
    if (!I) return this.tube.route.map((A => A.discreteBySegmentCount(8).map((A => ({

        x: A.x,
        y: A.y
    })))));
const B = this.tube.diameter;
let t = new e.TubeDecorator(this.tube).getIntersectTubes(A);
if (t = t.filter((A => Number(this.tube.id) > Number(A.id))), t.length < 1) return [
    [I.getOrigin(), I.getEndPt()]
];
const i = [];
t.forEach((A => {

    const g = C.MathAlg.CalculateIntersect.curve3ds(A.route[0], this.tube.route[0]);
    g.length > 0  &&  i.push(new C.Vector2(g[0].point))
})), i.sort(((A, g) => I.getParamAt(A) - I.getParamAt(g)));
let Q = I.getDirection();
Q = Q.multiplied(B);
const E = Q.rotated(C.Vector2.O(), Math.PI / 2);
E.dot(new C.Vector2(1, 1)) < 0  &&  E.multiply(-1);
const o = (A, g) => {

    const I = new C.Vector2(A.x - Q.x, A.y - Q.y),
    e = new C.Vector2(g.x + Q.x, g.y + Q.y),
    B = I.midTo(e);
    B.add(E);
    const t = C.Arc2d.makeArcByThreePoints(I, B, e);
    return t ? t.discreteBySegmentCount(16) : []
};
let s = i[0],
r = i[0];
g.push(I.getOrigin());
for (let A = 1; A < i.length; A++) {

    const I = i[A];
    if (n = I, !(((a = r).x - n.x) * (a.x - n.x) + (a.y - n.y) * (a.y - n.y) > B * B * 9)) {

        r = I;
        continue
    }
const C = o(s, r);
g.push(...C), s = I, r = I
}
var n, a;
return g.push(...o(s, r)), g.push(I.getEndPt()), [g]
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.Bom4Decorator = void 0;
const C = I(1),
e = I(48),
B = I(8),
t = I(49),
i = I(7),
Q = I(26);
var E;
! function(A) {

    A.UNKNOWN = "unknown", A.B2L = "boxToLight", A.L2L = "lightToLight", A.L2S = "lightToSwitch", A.S2S = "switchToSwitch", A.LL2LL = "lightLogicToLightLogic"
}(E  ||  (E = {
})), g.Bom4Decorator = class {

constructor(A) {

    this._concealedWork = A
}
getCWBom4Data(A, g) {

    var I, B;
    if (!this._concealedWork) return;
    const t = this._getCWBom4Data(A),
    i = null  ==  t ? void 0 : t.strongElec,
    Q = null  ==  i ? void 0 : i.powerSystems;
    if (i  &&  Q) {

        const A = new Map(Object.entries(C.GBHouseHoldCableTypeEnum)),
        t = new Map(Object.entries(C.GBTotalBreakerTypeEnum));
        i.houseHoldCableType = null  ! ==   (I = A.get(i.houseHoldCableType))  &&  void 0  ! ==   I ? I : "", i.totalBreakerType = null  ! ==   (B = t.get(i.totalBreakerType))  &&  void 0  ! ==   B ? B : "";
        const E = new Map(Object.entries(C.GBCircuitTypeEnum)),
        o = new Map(Object.entries(C.GBBreakerTypeEnum)),
        s = new Map(Object.entries(C.GBTubeTypeEnum)),
        r = new Map(Object.entries(C.GBWireTypeEnum));
        Q.forEach((A => {

            var I, C, B, t;
            for (let i = 0; i < A.circuits.length; ++i) {

                const Q = A.circuits[i],
                {

                    circuitType: n,
                    breakerType: a,
                    circuitTypeNumber: D,
                    roomRange: c,
                    tubeType: h,
                    wireType: w
                } = Q,
            M = {

                circuitType: Number.parseInt(n, 10),
                circuitTypeNumber: D,
                roomRange: c
            };
        Q.displayName = new e.CircuitDecorator(Q).getDisplayName(M, g), Q.circuitType = null  ! ==   (I = E.get(n))  &&  void 0  ! ==   I ? I : "", Q.breakerType = null  ! ==   (C = o.get(a))  &&  void 0  ! ==   C ? C : "", Q.tubeType = null  ! ==   (B = s.get(h))  &&  void 0  ! ==   B ? B : "", Q.wireType = null  ! ==   (t = r.get(w))  &&  void 0  ! ==   t ? t : ""
    }
}))
}
return t
}
_getCWBom4Data(A) {

    if (!this._concealedWork.tubeTrees.length) return;
    const g = this._concealedWork.getUniqueParent();
    if (!g) return;
    const {

        weakElecTrees: I,
        hotWaterTrees: C,
        coldWaterTrees: e
    } = this._concealedWork, B = this._getBom4StrongElecData(A), t = this._getBom4WeakElecData(I), i = this._getBom4ColdWaterData(e, A), Q = this._getBom4HotWaterData(C, A);
return {

    classType: this._concealedWork.Class,
    id: this._concealedWork.id,
    parentId: g.id,
    strongElec: B,
    weakElec: t,
    coldWater: i,
    hotWater: Q
}
}
_getBom4StrongElecData(A) {

    const {

        powerSystems: g,
        strongElecTrees: I
    } = this._concealedWork;
if (!g.length) return;
const e = g[0].getComponent(C.GBPowerSysComp.Type);
if (!e) return;
const {

    houseHoldCableType: B,
    totalBreakerType: t
} = e, i = this._getBom4PowerSystems(A, g), Q = this._getBom4StrongElecParts(I);
return {

    houseHoldCableType: B.toString(),
    totalBreakerType: t.toString(),
    powerSystems: i,
    parts: Q
}
}
_getBom4PowerSystems(A, g) {

    return g.map((g => {

        const I = {

            classType: g.Class,
            id: g.id,
            parentId: this._concealedWork.id,
            circuits: []
        };
    return g.circuits.forEach((C => {

        const e = this._getBom4CircuitData(A, g, C);
        e  &&  I.circuits.push(e)
    })), I
}))
}
_getBom4CircuitData(A, g, I) {

    const B = I.getComponent(C.GBCircuitComp.Type);
    if (!B) return;
    const {

        circuitType: t,
        circuitTypeNumber: Q,
        breakerType: E,
        tubeType: o,
        wireType: s,
        roomRange: r
    } = B, n = new i.SceneDecorator(A);
let a;
const D = new e.CircuitDecorator(I).getStrongElecTrees(A);
if (t   == =  C.GBCircuitTypeEnum.WL) {

    const A = n.getLightControlSystem();
    A  &&  (a = this._getBom4LightControlData(A, D, I.contents))
}
const c = [];
return D.reduce(((A, g) => {

    const I = this._getBom4TubeTreeData(g, void 0, !1);
    return I  &&  A.push(I), A
}), c), {

displayName: "",
classType: I.Class,
id: I.id,
parentId: g.id,
circuitType: t.toString(),
circuitTypeNumber: Q,
breakerType: E.toString(),
tubeType: o.toString(),
wireType: s.toString(),
roomRange: r,
routes: c,
lightControl: a
}
}
_getBom4StrongElecParts(A) {

    const g = new Set;
    return A.forEach((A => {

        A.getPreOrderNodes().forEach((A => {

            const I = A.getComponent(C.DeviceComp.Type),
            e = I  &&  I.content,
            t = new B.ContentDecorator(e);
            e  &&  t.hasJunctionBox()  &&  !g.has(e.id)  &&  g.add(e.id)
        }))
})), {

junctionBox: g.size
}
}
_getBom4WeakElecData(A) {

    const g = new Map;
    return A.forEach((A => {

        const I = this._getBom4TubeTreeData(A);
        if (!I) return;
        let e, t = "";
        if (A.find((A => {

            const g = A.getComponent(C.DeviceComp.Type);
            if (!g  ||  !g.content) return !1;
            const I = new B.ContentDecorator(g.content),
            i = !I.isWeakBox();
            return i  &&  (t = I.getCategory(), e = g.content), i
        })), !e) return;
    const i = g.get(e);
    if (i) i.routes.push(I);
    else {

        const A = {

            routes: [I],
            category: t
        };
    g.set(e, A)
}
})), {

terminals: Array.from(g.values())
}
}
_getBom4ColdWaterData(A, g) {

    const I = {

        routes: [],
        parts: {

            straight: 0,
            tee: 0,
            elbow: 0,
            bridgeElbow: 0
        }
};
return A.forEach((A => {

    const C = this._getBom4TubeTreeData(A, (A => {

        const C = new Q.TubeDecorator(A),
        e = C.getBridgeElbow(g.activeLayer);
        I.parts.bridgeElbow  +=  e;
        const B = C.isJointTube();
        return B  &&  (C.isTwoForkJointTube() ? C.isStraightTwoForkJointTube() ? I.parts.straight  +=  1 : I.parts.elbow  +=  1 : C.isThreeForkJointTube()  &&  (I.parts.tee  +=  1)), !B
    }));
C  &&  I.routes.push(C)
})), I
}
_getBom4HotWaterData(A, g) {

    const I = {

        routes: [],
        parts: {

            straight: 0,
            tee: 0,
            elbow: 0,
            bridgeElbow: 0
        }
};
return A.forEach((A => {

    const C = this._getBom4TubeTreeData(A, (A => {

        const C = new Q.TubeDecorator(A),
        e = C.isJointTube();
        e  &&  (C.isTwoForkJointTube() ? C.isStraightTwoForkJointTube() ? I.parts.straight  +=  1 : I.parts.elbow  +=  1 : C.isThreeForkJointTube()  &&  (I.parts.tee  +=  1));
        const B = C.getBridgeElbow(g.activeLayer);
        return I.parts.bridgeElbow  +=  B, !e
    }));
C  &&  I.routes.push(C)
})), I
}
_getBom4TubeTreeData(A, g, I = !0) {

    if (!A.tubes.length  ||  !A.cworks.length) return;
    const C = A.cworks[0];
    if (I  &&  C  ! ==   this._concealedWork) return;
    const e = [];
    return A.tubes.forEach((A => {

        if (!g  ||  g(A)) {

            const g = this._getBom4TubeData(A);
            g  &&  e.push(g)
        }
})), {

tubes: e,
classType: A.Class,
id: A.id,
parentId: C.id
}
}
_getBom4TubeData(A) {

    if (!A.route.length  ||  !A.tree) return;
    const g = A.route.reduce(((A, g) => A + g.getLength()), 0),
    I = A.diameter,
    e = {

        classType: A.Class,
        id: A.id,
        parentId: A.tree.id,
        size: [g, I, I]
    };
if (A.tree) {

    let g;
    const I = A.tree;
    I.getComponent(C.StrongElecComp.Type) ? g = C.StrongElecComp.Type : I.getComponent(C.WeakElecComp.Type) ? g = C.WeakElecComp.Type : I.getComponent(C.HotWaterComp.Type) ? g = C.HotWaterComp.Type : I.getComponent(C.ColdWaterComp.Type)  &&  (g = C.ColdWaterComp.Type), g  &&  (e.subType = g)
}
return e
}
_getBom4LightControlData(A, g, I) {

    const e = g.slice(),
    i = A.lightLogics.filter((A => A.contents.every((A => I.indexOf(A) > -1)))),
    Q = new Map,
    o = new Map,
    s = new Map;
    for (const A of e) {

        s.set(A, A.tubes.slice());
        for (const g of A.tubes) {

            const A = g.endNode;
            if (!A) continue;
            const I = A.getComponent(C.DeviceComp.Type),
            e = I  &&  I.content;
            e  &&  o.set(A, e)
        }
}
for (const A of o) {

    const g = A[0],
    I = g.tree;
    if (!I) continue;
    const e = s.get(I);
    if (!e) continue;
    const B = this._collectLCTubesData(g, e);
    if (s.set(I, e), 0   == =  B.length) continue;
    const t = B[B.length - 1].startNode;
    if (!t) continue;
    const i = t.getComponent(C.DeviceComp.Type),
    E = i  &&  i.content;
    E  &&  Q.set([E, A[1]], B)
}
const r = [],
n = [];
for (const A of i) {

    const g = A.contents,
    I = Array.from(Q.keys()).filter((A => A.some((A => g.indexOf(A) > -1)))),
    C = [];
    for (const A of I) {

        const I = Q.get(A);
        if (!I) continue;
        const e = [];
        I.forEach((A => {

            const g = this._getBom4TubeData(A);
            g  &&  e.push(g)
        }));
    const t = {

        tubes: e,
        nodesType: E.UNKNOWN,
        nodeIds: A.map((A => A.id))
    };
A.every((A => g.indexOf(A) > -1  ||  new B.ContentDecorator(A).isStrongBox())) ? (t.nodesType = this._getLCTubeNodesType(A, !0), C.push(t)) : (t.nodesType = this._getLCTubeNodesType(A, !1), n.push(t)), Q.delete(A)
}
const e = {

    displayName: A.displayName,
    logicType: new t.LightLogicDecorator(A).getLightLogicType(),
    relations: C
};
r.push(e)
}
return {

    logics: r,
    otherRelations: n
}
}
_collectLCTubesData(A, g) {

    if (0   == =  g.length) return [];
    const I = A.parentNode;
    if (!I) return [];
    let e = g.findIndex((g => g.startNode  &&  g.endNode  &&  g.startNode.id   == =  g.endNode.id  &&  g.endNode.id   == =  A.id)),
    B = [];
    if (-1  ! ==   e) {

        const A = g[e];
        g.splice(e, 1), B.push(A)
    }
if (e = g.findIndex((g => g.startNode  &&  g.endNode  &&  g.startNode.id   == =  I.id  &&  g.endNode.id   == =  A.id)), -1  ! ==   e) {

    const A = g[e];
    g.splice(e, 1), B.push(A)
}
const t = I.getComponent(C.DeviceComp.Type);
return t  &&  t.content  ||  (B = B.concat(this._collectLCTubesData(I, g))), B
}
_getLCTubeNodesType(A, g) {

    const I = new B.ContentDecorator(A[0]),
    C = new B.ContentDecorator(A[1]);
    return I.isCWLighting()  &&  C.isCWLighting() ? g ? E.L2L : E.LL2LL : I.isCWLighting()  &&  C.isSwitch()  ||  C.isCWLighting()  &&  I.isSwitch() ? g ? E.L2S : E.UNKNOWN : I.isStrongBox()  &&  C.isCWLighting()  ||  C.isStrongBox()  &&  I.isCWLighting() ? g ? E.B2L : E.UNKNOWN : I.isSwitch()  &&  C.isSwitch()  &&  g ? E.S2S : E.UNKNOWN
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.BomDiffDecorator = void 0;
const C = I(32),
e = I(10),
B = I(8);
g.BomDiffDecorator = class {

    constructor(A) {

        this._concealedWork = A
    }
getCWDifffData(A, g) {

    return this._getDiffData(A, g)
}
_getDiffData(A, g) {

    const I = new C.AutoPlaceTube(A.activeLayer).computeIncrementRoute(g.origFloorplan, g.diffContents),
    e = [];
    for (const A of I) {

        if (!A.path) continue;
        let g = 0;
        A.path.forEach((A => g  +=  A.getLength()));
        const I = {

            type: A.type,
            srcId: A.src.id,
            destId: A.dest.id,
            path: A.path,
            length: g
        },
    C = {

        destId: I.destId,
        route: I
    };
new B.ContentDecorator(A.dest).isStrongBox()  &&  (C.powerBox = this._getPowBoxData()), e.push(C)
}
return {

    diffItems: e
}
}
_getPowBoxData() {

    if (!this._concealedWork  ||  !this._concealedWork.powerSystems  ||  !this._concealedWork.powerSystems.length) return;
    const {

        powerSystems: A
    } = this._concealedWork, g = A[0], I = g.getComponent(e.GBPowerSysComp.Type);
if (!I) return;
const {

    houseHoldCableType: C,
    totalBreakerType: B
} = I, t = {

houseHoldCableType: C.toString(),
totalBreakerType: B.toString(),
circuits: []
};
return g.circuits.forEach((A => {

    const g = A.getComponent(e.GBCircuitComp.Type);
    if (!g) return;
    const I = {

        displayName: "",
        circuitType: g.circuitType.toString(),
        circuitTypeNumber: g.circuitTypeNumber,
        breakerType: g.breakerType.toString(),
        tubeType: g.tubeType.toString(),
        wireType: g.wireType.toString(),
        roomRange: g.roomRange
    };
t.circuits.push(I)
})), t
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.CWDecorator = void 0;
const C = I(1);
g.CWDecorator = class {

    constructor(A) {

        this._cw = A
    }
getTreesByType(A) {

    switch (A) {

        case C.StrongElecComp.Type:
        return this._cw.strongElecTrees;
        case C.WeakElecComp.Type:
        return this._cw.weakElecTrees;
        case C.HotWaterComp.Type:
        return this._cw.hotWaterTrees;
        case C.ColdWaterComp.Type:
        return this._cw.coldWaterTrees;
        default:
        return
    }
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.DwgDecorator = void 0;
const C = I(13),
e = I(10),
B = I(8),
t = I(118),
i = I(7);
g.DwgDecorator = class {

    constructor(A) {

        this._floorPlan = A
    }
getCWDwgDataForCabinet() {

    const A = [],
    {

        ContentTypeEnum: g
    } = C.MiscManager.ins;
return this._floorPlan.forEachContent((I => {

    const {

        contentType: C
    } = I;
if (I.isFlagOff(e.EntityFlagEnum.hidden)  &&  I.isFlagOff(e.EntityFlagEnum.removed)) {

    let e;
    if (C.isTypeOf(g.StrongSocket) ? e = [g.SocketStrongThreeHoleSocket, g.SocketStrongFourHoleSocket, g.SocketStrongFiveHoleSocket, g.SocketStrongStaggeredFiveHoleSocket, g.SocketStrongSevenHoleSocket, g.SocketStrongThreeHoleSocketWithSwitch, g.SocketStrongFiveHoleSocketWithSwitch, g.SocketStrong16AThreeHoleSocket, g.SocketStrong16AFiveHoleSocket, g.SocketStrong16AThreeHoleSocketWithSwitch] : C.isTypeOf(g.Water)  &&  (e = [g.ColdHotWater, g.ColdWater, g.HotWater]), e  &&  C.isTypeOf(e)) {

        const g = new t.L2CWContent(I);
        A.push(g)
    }
}
})), {

aligntype: "",
contents: A
}
}
getCWWholeDwgData() {

    const A = this._getCWWholeContents(),
    g = this._getCWWholeStrongElec(),
    I = this._getCWWholeWater();
    return {

        aligntype: "",
        contents: A,
        strongElec: g,
        coldWater: null  ==  I ? void 0 : I.coldWater,
        hotWater: null  ==  I ? void 0 : I.hotWater
    }
}
_getCWWholeContents() {

    const A = {

        switches: [],
        sockets: [],
        waterSupply: [],
        waterDrainage: []
    };
return this._floorPlan.forEachContent((g => {

    if (g.isFlagOff(e.EntityFlagEnum.hidden)  &&  g.isFlagOff(e.EntityFlagEnum.removed)) {

        const I = new B.ContentDecorator(g);
        if (I.isSwitch()) A.switches.push(g.id);
        else if (I.isSocket()) A.sockets.push(g.id);
        else if (I.isColdWater()  ||  I.isHotWater()  ||  I.isColdHotWater()  ||  I.isWaterSupply()  ||  I.isColdWaterValve()) A.waterSupply.push(g.id);
        else {

            const {

                FloorDrain: I,
                ToiletHole: e,
                NewToiletHole: B,
                ToiletWallRow: t,
                PlatformDrainage: i,
                BasinWallRow: Q
            } = C.MiscManager.ins.ContentTypeEnum;
        g.contentType.isTypeOf([I, e, B, t, i, Q])  &&  A.waterDrainage.push(g.id)
    }
}
})), A
}
_getCWWholeStrongElec() {

    let A;
    if (new i.SceneDecorator(this._floorPlan.scene).getLightControlSystem()) {

        const g = [];
        this._floorPlan.scene.forEachLayer((A => {

            if (A.concealedWork) {

                const {

                    lightTrees: I
                } = A.concealedWork;
            I.forEach((I => {

                const {

                    lightWires: C
                } = I;
            C.forEach((I => {

                const C = I.nodes.map((A => {

                    var g;
                    const I = A.getComponent(e.DeviceComp.Type);
                    return null   == =  (g = null  ==  I ? void 0 : I.content)  ||  void 0   == =  g ? void 0 : g.id
                })).filter((A => A));
            g.push({

                layerId: A.id,
                contents: C,
                route: I.route
            })
    }))
}))
}
})), A = {

lightControl: {

    lightWires: g
}
}
}
return A
}
_getCWWholeWater() {

    const A = new i.SceneDecorator(this._floorPlan.scene).getConcealedWorks();
    if (!A.length) return;
    const g = [],
    I = [];
    return A.forEach((A => {

        A.coldWaterTrees.forEach((A => {

            g.push({

                tubes: A.tubes.map((A => ({

                    route: A.route.map((A => A.clone()))
                })))
        })
})), A.hotWaterTrees.forEach((A => {

I.push({

    tubes: A.tubes.map((A => ({

        route: A.route.map((A => A.clone()))
    })))
})
}))
})), {

coldWater: g.length ? {

    tubeTrees: g
} : void 0,
hotWater: I.length ? {

    tubeTrees: I
} : void 0
}
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.L2CWContent = void 0;
const C = I(50);
g.L2CWContent = class {

    constructor(A) {

        this._content = A
    }
getId() {

    return this._content.id
}
getL2EntityType() {

    return C.L2CWEntityTypeEnum.CWContent
}
getPosSizeInfo() {

    return {

        x: this._content.x,
        y: this._content.y,
        z: this._content.z,
        xSize: this._content.XSize,
        ySize: this._content.YSize,
        zSize: this._content.ZSize,
        xScale: this._content.XScale,
        yScale: this._content.YScale,
        zScale: this._content.ZScale,
        zRotation: this._content.ZRotation
    }
}
getContentType() {

    return this._content.contentType
}
getCategoryId() {

    const A = this._content.metadata;
    if (!A) return "";
    const {

        categories: g
    } = A;
return g  &&  g.length ? g[0] : ""
}
getCADCategory() {

    return "category_" + this.getCategoryId()
}
}
}, function(A, g, I) {

"use strict";
var C = this  &&  this.__createBinding  ||  (Object.create ? function(A, g, I, C) {

    void 0   == =  C  &&  (C = I);
    var e = Object.getOwnPropertyDescriptor(g, I);
    e  &&  !("get" in e ? !g.__esModule : e.writable  ||  e.configurable)  ||  (e = {

        enumerable: !0,
        get: function() {

            return g[I]
        }
}), Object.defineProperty(A, C, e)
} : function(A, g, I, C) {

void 0   == =  C  &&  (C = I), A[C] = g[I]
}),
e = this  &&  this.__exportStar  ||  function(A, g) {

    for (var I in A) "default"   == =  I  ||  Object.prototype.hasOwnProperty.call(g, I)  ||  C(g, A, I)
};
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.CWContentAlignTypeEnum = void 0;
var B = I(50);
Object.defineProperty(g, "CWContentAlignTypeEnum", {

    enumerable: !0,
    get: function() {

        return B.CWContentAlignTypeEnum
    }
}), e(I(120), g)
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.FaceDecorator = void 0;
const C = I(0),
e = I(1);
g.FaceDecorator = class {

    constructor(A) {

        this._face = A
    }
getCWFaceHoles() {

    return this._face.holes.filter((A => A.type  ! ==   e.FaceHoleType.MoldingHole))
}
get2DFirstValidCurve() {

    return this._face.worldRawPath2d.outer.find((A => C.MathUtil.isNearlyBigger(A.getLength(), 0)))
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.StrongElecTreeApi = void 0;
const C = I(2),
e = I(1),
B = I(29);
class t extends B.ElecTreeApi {

    _isContentOrigin(A) {

        return new C.ContentDecorator(A).isStrongBox()
    }
_isTreeRootOrigin(A) {

    return !!A.root  &&  new C.NodeDecorator(A.root).isStrongBox()
}
_isNodeOrigin(A) {

    return new C.NodeDecorator(A).isStrongBox()
}
_createTreeByType() {

    const A = new e.ConcealedWorkTubeTree;
    return A.addComponent(new e.StrongElecComp), A
}
_createTree(A, g, I) {

    const e = super._createTree(A, g, I);
    if (e) {

        const I = g[0],
        B = g[g.length - 1],
        t = new C.SceneDecorator(A),
        i = t.getContentCircuit(I.content.id)  ||  t.getContentCircuit(B.content.id),
        Q = i  &&  new C.CircuitDecorator(i).getDiameter();
        e.diameter = Q
    }
return e
}
_getExistTreeAndNode(A, g) {

    if (!this._isContentOrigin(g)) return new C.SceneDecorator(A).getExistTubeTreeAndNode(g.id, e.StrongElecComp.Type)
}
}
g.StrongElecTreeApi = t
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.WeakElecTreeApi = void 0;
const C = I(2),
e = I(1),
B = I(29);
class t extends B.ElecTreeApi {

    _isContentOrigin(A) {

        return new C.ContentDecorator(A).isWeakBox()
    }
_isTreeRootOrigin(A) {

    return !!A.root  &&  new C.NodeDecorator(A.root).isWeakBox()
}
_isNodeOrigin(A) {

    return new C.NodeDecorator(A).isWeakBox()
}
_createTreeByType() {

    const A = new e.ConcealedWorkTubeTree;
    return A.addComponent(new e.WeakElecComp), A
}
_getExistTreeAndNode(A, g) {

    if (!this._isContentOrigin(g)) return new C.SceneDecorator(A).getExistTubeTreeAndNode(g.id, e.WeakElecComp.Type)
}
}
g.WeakElecTreeApi = t
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.HotWaterTreeApi = void 0;
const C = I(2),
e = I(1),
B = I(30);
class t extends B.WaterTreeApi {

    _isContentOrigin(A) {

        return !1
    }
_isTreeRootOrigin(A) {

    return !1
}
_isNodeOrigin(A) {

    return !1
}
_createTreeByType() {

    const A = new e.ConcealedWorkTubeTree;
    return A.addComponent(new e.HotWaterComp), A
}
_getExistTreeAndNode(A, g) {

    if (!this._isContentOrigin(g)) return new C.SceneDecorator(A).getExistTubeTreeAndNode(g.id, e.HotWaterComp.Type)
}
}
g.HotWaterTreeApi = t
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.ColdWaterTreeApi = void 0;
const C = I(2),
e = I(1),
B = I(30);
class t extends B.WaterTreeApi {

    _isContentOrigin(A) {

        return new C.ContentDecorator(A).isWaterSupply()
    }
_isTreeRootOrigin(A) {

    return !!A.root  &&  new C.NodeDecorator(A.root).isWaterSupply()
}
_isNodeOrigin(A) {

    return new C.NodeDecorator(A).isWaterSupply()
}
_createTreeByType() {

    const A = new e.ConcealedWorkTubeTree;
    return A.addComponent(new e.ColdWaterComp), A
}
_getExistTreeAndNode(A, g) {

    if (!this._isContentOrigin(g)) return new C.SceneDecorator(A).getExistTubeTreeAndNode(g.id, e.ColdWaterComp.Type)
}
}
g.ColdWaterTreeApi = t
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.CircuitApi = void 0;
const C = I(1);
g.CircuitApi = class {

    addCircuit(A, g) {

        const I = A.circuits,
        e = (Array.isArray(g) ? g : [g]).map((g => {

            const e = new C.ConcealedWorkCircuit,
            B = new C.GBCircuitComp;
            g.relations  &&  (e.relations = g.relations);
            const {

                gbComp: t
            } = g;
        t  &&  this._changeGBComp(B, t);
        const i = I.map((A => A.getComponent(C.GBCircuitComp.Type))),
        Q = this._getAddedCircuitPos(i, B);
        return B.circuitTypeNumber = Q.circuitTypeNumber, e.addComponent(B), I.push(e), A.sortCircuits(I), e
    }));
return A.addCircuit(e), e
}
removeAllCircuit(A) {

    A.removeCircuit(A.circuits)
}
removeCircuit(A) {

    const {

        powerSystem: g
    } = A;
if (!g) return;
g.removeCircuit(A);
const I = A.getComponent(C.GBCircuitComp.Type);
g.circuits.filter((A => {

    const g = A.getComponent(C.GBCircuitComp.Type);
    return g  &&  I  &&  g.circuitType   == =  I.circuitType
})).forEach(((A, g) => {

this.changeProperties(A, {

    gbComp: {

        circuitTypeNumber: g + 1
    }
})
}))
}
addRelation(A, g) {

    const {

        relations: I
    } = A, C = I.slice();
(Array.isArray(g) ? g : [g]).forEach((A => {

    I.find((g => g   == =  A))  ||  C.push(A)
})), A.relations = C
}
removeRelation(A, g) {

    const {

        relations: I
    } = A;
Array.isArray(g) ? A.relations = I.filter((A => !g.includes(A))) : A.relations = I.filter((A => A  ! ==   g))
}
_changeGBComp(A, g) {

    void 0  ! ==   g.breakerType  &&  (A.breakerType = g.breakerType), void 0  ! ==   g.circuitType  &&  (A.circuitType = g.circuitType), void 0  ! ==   g.circuitTypeNumber  &&  (A.circuitTypeNumber = g.circuitTypeNumber), void 0  ! ==   g.tubeType  &&  (A.tubeType = g.tubeType), void 0  ! ==   g.wireType  &&  (A.wireType = g.wireType), g.roomRange  &&  (A.roomRange = g.roomRange)
}
changeProperties(A, g) {

    g.relations  &&  (A.relations = g.relations);
    const {

        gbComp: I
    } = g;
if (I) {

    const g = A.getComponent(C.GBCircuitComp.Type);
    if (!g) return;
    if (void 0  ! ==   I.circuitType  &&  I.circuitType  ! ==   g.circuitType  ||  void 0  ! ==   I.circuitTypeNumber  &&  I.circuitTypeNumber  ! ==   g.circuitTypeNumber  ||  void 0  ! ==   I.breakerType  &&  I.breakerType  ! ==   g.breakerType  ||  void 0  ! ==   I.tubeType  &&  I.tubeType  ! ==   g.tubeType  ||  void 0  ! ==   I.wireType  &&  I.wireType  ! ==   g.wireType  ||  void 0  ! ==   I.roomRange  &&  I.roomRange  ! ==   g.roomRange) {

        const C = g.clone();
        this._changeGBComp(C, I), A.removeComponent(g.type), A.addComponent(C)
    }
}
}
addCircuitConfig(A, g) {

    const I = this._getAddedCircuitPos(A.circuits, g);
    g.circuitTypeNumber = I.circuitTypeNumber, A.circuits.splice(I.index, 0, g)
}
_getAddedCircuitPos(A, g) {

    const I = this._getOrder(g.circuitType);
    let C = -1;
    const e = A.length;
    let B = e;
    for (let t = e - 1; t  >=  0; --t) {

        const e = A[t];
        if (e.circuitType   == =  g.circuitType) {

            C = t;
            break
        }
    this._getOrder(e.circuitType) > I  &&  (B = t)
}
return C  >=  0 ? {

    index: C + 1,
    circuitTypeNumber: A[C].circuitTypeNumber + 1
} : {

index: B,
circuitTypeNumber: 1
}
}
_getOrder(A) {

    let g = -1;
    switch (A) {

        case C.GBCircuitTypeEnum.WL:
        g = 0;
        break;
        case C.GBCircuitTypeEnum.WX:
        g = 1;
        break;
        case C.GBCircuitTypeEnum.WP_K:
        g = 2;
        break;
        case C.GBCircuitTypeEnum.WP:
        g = 3
    }
return g
}
removeCircuitConfig(A, g) {

    A.circuits = A.circuits.filter((A => A  ! ==   g)), A.circuits.filter((A => A.circuitType   == =  g.circuitType)).forEach(((A, g) => {

        A.circuitTypeNumber = g + 1
    }))
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.PowerSysApi = void 0;
const C = I(51),
e = I(2),
B = I(1),
t = I(15);
g.PowerSysApi = class {

    addPowerSys(A, g) {

        const I = new B.ConcealedWorkPowerSys,
        C = new B.GBPowerSysComp;
        g.relation  &&  (I.relation = g.relation);
        const {

            gbComp: e
        } = g;
    return e  &&  this._changeGBComp(C, e), I.addComponent(C), A.addPowerSys(I), I
}
removePowerSys(A) {

    A.removeSelf()
}
_changeGBComp(A, g) {

    void 0  ! ==   g.houseHoldCableType  &&  (A.houseHoldCableType = g.houseHoldCableType), void 0  ! ==   g.totalBreakerType  &&  (A.totalBreakerType = g.totalBreakerType)
}
changeProperties(A, g) {

    g.relation  &&  (A.relation = g.relation);
    const {

        gbComp: I
    } = g;
if (I) {

    const g = A.getComponent(B.GBPowerSysComp.Type);
    if (!g) return;
    if (I.houseHoldCableType  ! ==   g.houseHoldCableType  ||  I.totalBreakerType  ! ==   g.totalBreakerType) {

        const C = g.clone();
        this._changeGBComp(C, I), A.removeComponent(g.type), A.addComponent(C)
    }
}
}
submitPowerConfig(A, g) {

    (new t.ConcealedWorkApi).addConcealedWork(A);
    const {

        powerSystems: I
    } = g, C = I.filter((A => !A.id)), e = I.filter((A => A.id));
this._submitAddedPowerSys(A, g, C), this._submitUpdatedPowerSys(A, g, e)
}
_submitAddedPowerSys(A, g, I) {

    const e = A.activeLayer;
    I.forEach((A => {

        const I = {

            relation: void 0,
            gbComp: {

                houseHoldCableType: g.houseHoldCableType,
                totalBreakerType: A.totalBreakerType
            }
    },
B = this.addPowerSys(e.concealedWork, I),
t = new C.CircuitApi;
A.circuits.forEach((A => {

    const g = {

        gbComp: A
    };
t.addCircuit(B, g)
}))
}))
}
_submitUpdatedPowerSys(A, g, I) {

    const t = new e.SceneDecorator(A);
    I.forEach((A => {

        const I = t.findPowerSystem(A.id);
        if (!I) return;
        if (!I.getComponent(B.GBPowerSysComp.Type)) return;
        const e = {

            gbComp: {

                houseHoldCableType: g.houseHoldCableType,
                totalBreakerType: A.totalBreakerType
            }
    };
this.changeProperties(I, e);
const i = A.circuits.filter((A => !A.id)),
Q = A.circuits.filter((A => A.id)),
E = I.circuits.filter((A => !Q.find((g => g.id   == =  A.id)))),
o = new C.CircuitApi;
i.forEach((A => {

    const g = {

        gbComp: A
    };
o.addCircuit(I, g)
})), Q.forEach((A => {

const g = I.getCircuit(A.id);
if (!g) return;
const C = {

    gbComp: A
};
o.changeProperties(g, C)
})), E.forEach((A => o.removeCircuit(A)))
}))
}
removeRelationsInCircuits(A, g) {

    const I = A.circuits,
    e = new C.CircuitApi;
    for (const A of I) {

        const I = A.relations,
        C = g.filter((A => I.includes(A)));
        C.length > 0  &&  e.removeRelation(A, C)
    }
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.LightLogicApi = void 0;
const C = I(2),
e = I(1),
B = I(54);
g.LightLogicApi = class {

    addLightLogic(A, g) {

        (new B.LightControlSysApi).addLightControlSys(A);
        const I = new C.SceneDecorator(A).getLightControlSystem(),
        t = (Array.isArray(g) ? g : [g]).map((A => {

            const g = new e.ConcealedWorkLightLogic;
            return this.changeProperties(g, A), g
        }));
    return I  &&  I.addLightLogic(t), t
}
removeAllLightLogic(A) {

    const g = new C.SceneDecorator(A).getLightControlSystem();
    g  &&  g.removeLightLogic(g.lightLogics)
}
removeLightLogic(A) {

    const {

        lightControlSystem: g
    } = A;
g  &&  g.removeLightLogic(A)
}
addRelation(A, g) {

    const {

        relations: I
    } = A, C = I.slice();
(Array.isArray(g) ? g : [g]).forEach((A => {

    I.find((g => g   == =  A))  ||  C.push(A)
})), A.relations = C
}
removeRelation(A, g) {

    const {

        relations: I
    } = A;
Array.isArray(g) ? A.relations = I.filter((A => !g.includes(A))) : A.relations = I.filter((A => A  ! ==   g))
}
changeProperties(A, g) {

    g.relations  &&  (A.relations = g.relations), g.displayName  &&  (A.displayName = g.displayName)
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.MirrorApi = void 0;
const C = I(53),
e = I(16);
g.MirrorApi = class {

    mirror(A, g) {

        A.forEachLayer((A => {

            const {

                concealedWork: I
            } = A;
        if (!I) return;
        const {

            tubeTrees: B,
            lightTrees: t
        } = I;
    B.length  &&  (new e.TubeTreeApi).mirror(B, g), t.length  &&  (new C.LightTreeApi).mirror(t, g)
}))
}
}
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
}), g.TubeApi = void 0, g.TubeApi = class {

setTubeCrossSection(A, g) {

    A.crossSection = g
}
}
}, function(A, g, I) {

"use strict";
var C = this  &&  this.__createBinding  ||  (Object.create ? function(A, g, I, C) {

    void 0   == =  C  &&  (C = I);
    var e = Object.getOwnPropertyDescriptor(g, I);
    e  &&  !("get" in e ? !g.__esModule : e.writable  ||  e.configurable)  ||  (e = {

        enumerable: !0,
        get: function() {

            return g[I]
        }
}), Object.defineProperty(A, C, e)
} : function(A, g, I, C) {

void 0   == =  C  &&  (C = I), A[C] = g[I]
}),
e = this  &&  this.__exportStar  ||  function(A, g) {

    for (var I in A) "default"   == =  I  ||  Object.prototype.hasOwnProperty.call(g, I)  ||  C(g, A, I)
};
Object.defineProperty(g, "__esModule", {

    value: !0
}), e(I(132), g), e(I(133), g)
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}, function(A, g, I) {

"use strict";
Object.defineProperty(g, "__esModule", {

    value: !0
})
}]))
}
