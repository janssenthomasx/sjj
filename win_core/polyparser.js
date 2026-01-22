/**
 * Module: PolyParser
 * Original ID: 321
 * Exports: PolyParser
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.PolyParser = void 0;
var i = r(n(0))
,
o = n(11)
,
a = n(2)
,
s = n(17);
l.parse = function(e) {

    switch (e.type) {

        case s.PolyType.regular:
        return this.parseRegular(e);
        case s.PolyType.circle:
        return this.parseCircle(e);
        case s.PolyType.diamond:
        return this.parseDiamond(e);
        case s.PolyType.trapezoid:
        return this.parseTrapezoid(e);
        case s.PolyType.hollow:
        return this.parseHollow(e);
        case s.PolyType.hollow2:
        return this.parseHollow2(e);
        case s.PolyType.hollowSize:
        return this.parseHollowSize(e);
        case s.PolyType.convex:
        return this.parseConvex(e);
        case s.PolyType.gothic:
        return this.parseGothic(e);
        case s.PolyType.isoscelesTriangle:
        return this.parseIsoscelesTriangle(e);
        case s.PolyType.parallelogram:
        return this.parseParallelogram(e);
        case s.PolyType.quarterCircle:
        return this.parseQuarterCircle(e);
        case s.PolyType.quatrefoil:
        return this.parseQuatrefoil(e);
        case s.PolyType.springline:
        return this.parseSpringline(e);
        case s.PolyType.threeDimensionalArc:
        return this.parseThreeDimensionalArc(e);
        case s.PolyType.halfCircle:
        return this.parseHalfCircle(e);
        case s.PolyType.ear:
        return this.parseEar(e);
        case s.PolyType.ear2:
        return this.parseEar2(e);
        case s.PolyType.pointedEar:
        return this.parsePointedEar(e);
        case s.PolyType.singleTrack:
        return this.parseSingleTrack(e);
        case s.PolyType.doubleEars:
        return this.parseDoubleEars(e);
        case s.PolyType.wave:
        return this.parseWave(e);
        case s.PolyType.onion:
        return this.parseOnion(e);
        case s.PolyType.mosque:
        return this.parseMosque(e);
        case s.PolyType.halfKfc:
        return this.parseHalfKfc(e);
        case s.PolyType.halfKfc2:
        return this.parseHalfKfc2(e);
        case s.PolyType.kfc:
        return this.parseKfc(e);
        case s.PolyType.kfc2:
        return this.parseKfc2(e);
        case s.PolyType.kfc3:
        return this.parseKfc3(e);
        case s.PolyType.kfc4:
        return this.parseKfc4(e);
        case s.PolyType.door:
        return this.parseDoor(e);
        case s.PolyType.peakPentagon:
        return this.parsePeakPentagon(e);
        case s.PolyType.angledPentagon:
        return this.parseAngledPentagon(e);
        case s.PolyType.angledHexagon:
        return this.parseAngledHexagon(e);
        case s.PolyType.angledHexagon2:
        return this.parseAngledHexagon2(e);
        case s.PolyType.roundedRectanglePolygon:
        return this.parseRoundedRectanglePolygon(e)
    }
return this.parsePolygon(e)
}
,
l.parseEdges = function(e) {

    var t = [];
    return e.polygon[0].forEach((function(e) {

        "segment"   == =  e.name ? t.push(a.Utils.parseSegment(e)) : t.push(a.Utils.parseArc(e))
    }
)),
t
}
,
l.parsePolygon = function(e) {

    var t = new s.WinPolygon(this.parseEdges(e));
    return t.editTool = e.editTool,
    t
}
,
l.parseEar = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y)
    ,
    n = this.parseEdges(e);
    return 6   == =  n.length  &&  n.push(i.default.segment(n[5].end, n[0].start)),
    t = new s.EarPolygon(t, !!e.isVertical  &&  e.isVertical, !!e.xFlip  &&  e.xFlip, !!e.yFlip  &&  e.yFlip, n),
    t.hasBase = void 0  ! ==   e.hph ? !e.hph : void 0   == =  e.hb  ||  e.hb,
    t.pullingHeight = e.ph  ||  Array(n.length).fill(0),
    t.editTool = e.editTool,
    t
}
,
l.parseEar2 = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y)
    ,
    n = this.parseEdges(e);
    t = new s.Ear2Polygon(t, e.isVertical, e.xFlip, e.yFlip, n);
    return t.editTool = e.editTool,
    t.hasBase = void 0  ! ==   e.hph ? !e.hph : void 0   == =  e.hb  ||  e.hb,
    t.pullingHeight = e.ph  ||  Array(n.length).fill(0),
    t
}
,
l.parsePointedEar = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y)
    ,
    n = this.parseEdges(e);
    t = new s.PointedEarPolygon(t, e.ep  ||  o.Direction.Right, !!e.fr  &&  e.fr, n);
    return t.hasBase = void 0  ! ==   e.hph ? !e.hph : void 0   == =  e.hb  ||  e.hb,
    t.pullingHeight = e.ph  ||  Array(n.length).fill(0),
    t.editTool = e.editTool,
    t
}
,
l.parseSingleTrack = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    t = new s.SingleTrackPolygon(t, e.ep  ||  o.Direction.Right, this.parseEdges(e));
    return t.pullingHeight = void 0   == =  e.ph ? new Map : new Map(e.ph),
    t.editTool = e.editTool,
    t
}
,
l.parseDoubleEars = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y)
    ,
    n = this.parseEdges(e);
    t = new s.DoubleEarsPolygon(t, e.ep  ||  o.Direction.Up, n);
    return t.editTool = e.editTool,
    t.hasBase = void 0  ! ==   e.hph ? !e.hph : void 0   == =  e.hb  ||  e.hb,
    t.pullingHeight = e.ph  ||  Array(n.length).fill(0),
    t
}
,
l.parseWave = function(e) {

    var t = i.default.point(e.position.x, e.position.y)
    ,
    n = i.default.point(e.tangentPoint.x, e.tangentPoint.y);
    n = new s.WavePoly(t, n, e.width, e.height, this.parseEdges(e));
    return n.editTool = e.editTool,
    n
}
,
l.parseMosque = function(e) {

    var t = i.default.point(e.position.x, e.position.y)
    ,
    n = i.default.point(e.tangentPoint.x, e.tangentPoint.y);
    n = new s.MosquePoly(t, n, e.width, e.smArcRadius, e.fixedHeight, this.parseEdges(e));
    return n.editTool = e.editTool,
    n
}
,
l.parseHalfKfc = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    t = new s.HalfKfcPolygon(t, e.xFlip, e.profileSize, this.parseEdges(e));
    return t.editTool = e.editTool,
    t
}
,
l.parseHalfKfc2 = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    t = new s.HalfKfc2Polygon(t, e.xFlip, e.profileSize, this.parseEdges(e));
    return t.editTool = e.editTool,
    t
}
,
l.parseKfc = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y)
    ,
    n = this.parseEdges(e);
    return n[3].start.y < n[3].end.y  &&  (n[3] = n[3].reverse(),
    n[5] = n[5].reverse()),
    n = new s.KfcPolygon(t, n),
    n.editTool = e.editTool,
    void 0   == =  e.bid ? n.bottomInnerDim = !1 : n.bottomInnerDim = e.bid,
    n
}
,
l.parseKfc2 = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y)
    ,
    n = this.parseEdges(e);
    t = new s.Kfc2Polygon(t, n);
    return t.editTool = e.editTool,
    t.pullingHeight = e.ph  ||  Array(n.length).fill(0),
    t
}
,
l.parseKfc3 = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    t = new s.Kfc3Polygon(t, this.parseEdges(e));
    return t.editTool = e.editTool,
    t.bottomInnerDim = e.bid,
    t.hiddenSides = e.hs,
    t
}
,
l.parseKfc4 = function(e) {

    var t = new s.Kfc4Polygon(this.parseEdges(e));
    return t.editTool = e.editTool,
    t
}
,
l.parseHollow2 = function(e) {

    var t = new s.Hollow2Polygon(this.parseEdges(e));
    return t.editTool = e.editTool,
    t
}
,
l.parseDoor = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    t = new s.DoorPolygon(t, [o.Direction.Down], this.parseEdges(e));
    return t.pullingHeight = void 0   == =  e.ph ? new Map : new Map(e.ph),
    t.editTool = e.editTool,
    t
}
,
l.parsePeakPentagon = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    return new s.PeakPentagonPoly(t, e.width, e.height, e.triangleHeight, this.parseEdges(e))
}
,
l.parseAngledPentagon = function(e) {

    return new s.AngledPentagonPoly(this.parseEdges(e))
}
,
l.parseAngledHexagon = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    return new s.AngledHexagonPoly(t, e.width, e.height, e.rw, e.rh)
}
,
l.parseAngledHexagon2 = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    return new s.AngledHexagon2Poly(t, e.width, e.height, e.rh, e.rw, e.la, e.ra, e.it, this.parseEdges(e))
}
,
l.parseRoundedRectanglePolygon = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    return new s.RoundedRectanglePolygon(t, e.width, e.height, e.br, e.it, this.parseEdges(e))
}
,
l.parseRegular = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    t = new s.RegularPoly(t, e.radius, e.edgeCount, this.parseEdges(e));
    return t.editTool = e.editTool,
    t
}
,
l.parseCircle = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    t = new s.CirclePoly(t, e.radius, this.parseEdges(e));
    return t.editTool = e.editTool,
    t
}
,
l.parseDiamond = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    t = new s.DiamondPoly(t, e.width, e.height, this.parseEdges(e));
    return t.editTool = e.editTool,
    t
}
,
l.parseTrapezoid = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    t = new s.TrapezoidPoly(t, e.direction  ||  o.Direction.Up, e.width, e.leftHeight, e.rightHeight, this.parseEdges(e));
    return t.editTool = e.editTool,
    t
}
,
l.parseHollow = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    t = new s.HollowPoly(t, e.direction, e.width, e.height, this.parseEdges(e));
    return t.editTool = e.editTool,
    t
}
,
l.parseHollowSize = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    t = new s.HollowSidePoly(t, e.direction, e.width, e.height, this.parseEdges(e));
    return t.editTool = e.editTool,
    t
}
,
l.parseConvex = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    t = new s.ConvexPoly(t, e.direction, e.width, e.height, this.parseEdges(e));
    return t.editTool = e.editTool,
    t
}
,
l.parseGothic = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    t = new s.GothicPoly(t, e.radius, this.parseEdges(e));
    return t.editTool = e.editTool,
    t
}
,
l.parseOnion = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    t = new s.OnionPoly(t, e.radius, this.parseEdges(e));
    return t.editTool = e.editTool,
    t
}
,
l.parseIsoscelesTriangle = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    t = new s.IsoscelesTrianglePoly(t, e.width, e.height, this.parseEdges(e));
    return t.editTool = e.editTool,
    t
}
,
l.parseParallelogram = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    t = new s.ParallelogramPoly(t, e.width, this.parseEdges(e));
    return t.editTool = e.editTool,
    t
}
,
l.parseQuarterCircle = function(e) {

    var t = i.default.point(e.position.x, e.position.y);
    t = new s.QuarterCirclePoly(t, e.radius, this.parseEdges(e));
    return t.editTool = e.editTool,
    t
}
,
l.parseQuatrefoil = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    t = new s.QuatrefoilPoly(t, e.rectWidth, this.parseEdges(e));
    return t.editTool = e.editTool,
    t
}
,
l.parseSpringline = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    t = new s.SpringlinePoly(t, e.width  ||  e.height / 3 * 5, e.height, e.arcHeight  ||  e.height / 3, this.parseEdges(e));
    return t.editTool = e.editTool,
    t
}
,
l.parseThreeDimensionalArc = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    t = new s.ThreeDimensionalArcPoly(t, e.height, this.parseEdges(e));
    return t.editTool = e.editTool,
    t
}
,
l.parseHalfCircle = function(e) {

    var t = i.default.point(e.cpt.x, e.cpt.y);
    t = new s.HalfCirclePoly(t, e.radius, void 0  ! ==   e.bottomHidden  &&  e.bottomHidden, this.parseEdges(e));
    return t.editTool = e.editTool,
    t
}
,
n = l;
function l() {
}
t.PolyParser = n
}
