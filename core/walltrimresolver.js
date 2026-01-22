/**
 * Module: WallTrimResolver
 * Original ID: 48753
 * Exports: WallTrimResolver
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallTrimResolver = void 0;
const i = o(12220),
n = o(93099);
t.WallTrimResolver = class {

    constructor(e, t, o, i, n, r) {

        this.sourceWall = e,
        this.targetWall = i,
        this.sourcePoint = t,
        this.targetPoint = n,
        this.sourceGeom = o,
        this.targetGeom = r,
        this.sourceGeomNew = [],
        this.targetGeomNew = []
    }
execute() {

    let e;
    e = n.WallUtil.isArcWall(this.sourceWall)  &&  n.WallUtil.isArcWall(this.targetWall) ? this._arcWallTrimArcWall() : !n.WallUtil.isArcWall(this.sourceWall)  &&  n.WallUtil.isArcWall(this.targetWall) ? this._lineWallTrimArcWall() : n.WallUtil.isArcWall(this.sourceWall)  &&  !n.WallUtil.isArcWall(this.targetWall) ? this._arcWallTrimLineWall() : this._lineWallTrimLineWall(),
    this.sourceGeomNew = e.sourceGeom,
    this.targetGeomNew = e.targetGeom
}
_lineWallTrimLineWall() {

    const e = i.WallIntersectResolver.calcWallAngle(this.sourceWall, this.sourcePoint, this.targetWall, this.targetPoint),
    t = i.WallIntersectResolver.overlapAngle;
    if (GeLib.MathUtils.largerOrEqual(e, Math.PI - t)) return this._calcLineTrimLineWithBisector();
    const o = n.WallUtil.getWallDirection(this.sourceWall, void 0),
    r = n.WallUtil.getWallDirection(this.targetWall, void 0);
    if (GeLib.VectorUtils.isNormalParallel(o, r)) return {

        sourceGeom: this.sourceGeom,
        targetGeom: this.targetGeom
    };
const a = new THREE.Line3(this.sourceGeom[0], this.sourceGeom[1]),
s = new THREE.Line3(this.sourceGeom[2], this.sourceGeom[3]),
l = new THREE.Line3(this.targetGeom[0], this.targetGeom[1]),
c = new THREE.Line3(this.targetGeom[2], this.targetGeom[3]),
d = GeLib.LineUtils.getIntersection(a, l),
h = GeLib.LineUtils.getIntersection(a, c),
u = GeLib.LineUtils.getIntersection(s, l),
g = GeLib.LineUtils.getIntersection(s, c);
this.targetPoint  ! ==   this.targetWall.from  &&  r.negate();
const p = GeLib.VectorUtils.isOnLeft(r, o),
f = [],
m = [];
return this.sourcePoint   == =  this.sourceWall.from ? (f.push(this.sourceGeom[1]), f.push(this.sourceGeom[2]), p ? this.targetPoint   == =  this.targetWall.from ? (f.push(u), f.push(d), m.push(h), m.push(d), m.push(this.targetGeom[1]), m.push(this.targetGeom[2])) : (f.push(g), f.push(h), m.push(d), m.push(h), m.push(this.targetGeom[3]), m.push(this.targetGeom[0])) : this.targetPoint   == =  this.targetWall.from ? (f.push(g), f.push(h), m.push(g), m.push(u), m.push(this.targetGeom[1]), m.push(this.targetGeom[2])) : (f.push(u), f.push(d), m.push(u), m.push(g), m.push(this.targetGeom[3]), m.push(this.targetGeom[0]))) : (f.push(this.sourceGeom[3]), f.push(this.sourceGeom[0]), p ? this.targetPoint   == =  this.targetWall.from ? (f.push(h), f.push(g), m.push(h), m.push(d), m.push(this.targetGeom[1]), m.push(this.targetGeom[2])) : (f.push(d), f.push(u), m.push(d), m.push(h), m.push(this.targetGeom[3]), m.push(this.targetGeom[0])) : this.targetPoint   == =  this.targetWall.from ? (f.push(d), f.push(u), m.push(g), m.push(u), m.push(this.targetGeom[1]), m.push(this.targetGeom[2])) : (f.push(h), f.push(g), m.push(u), m.push(g), m.push(this.targetGeom[3]), m.push(this.targetGeom[0]))),
{

    sourceGeom: f,
    targetGeom: m
}
}
_calcLineTrimLineWithBisector() {

    const e = new i.WallIntersectResolver(this.sourceWall, !0, this.sourcePoint, this.targetWall, this.targetPoint   == =  this.targetWall.from, [this.targetPoint]).calcIntersection(),
    t = new i.WallIntersectResolver(this.sourceWall, !1, this.sourcePoint, this.targetWall, this.targetPoint  ! ==   this.targetWall.from, [this.targetPoint]).calcIntersection(),
    o = n.WallUtil.unshelveredWallGeometry(this.sourceWall),
    r = n.WallUtil.unshelveredWallGeometry(this.targetWall);
    return o  &&  r  &&  (this.sourcePoint   == =  this.sourceWall.from ? (o[0] = e.intersect, o[3] = t.intersect, this.targetPoint   == =  this.targetWall.from ? (r[0] = t.intersect, r[3] = e.intersect) : (r[1] = e.intersect, r[2] = t.intersect)) : (o[1] = e.intersect, o[2] = t.intersect, this.targetPoint   == =  this.targetWall.from ? (r[0] = e.intersect, r[3] = t.intersect) : (r[1] = t.intersect, r[2] = e.intersect))),
    {

        sourceGeom: o,
        targetGeom: r
    }
}
_lineWallTrimArcWall() {

    return {

        sourceGeom: this.sourceGeom,
        targetGeom: this.targetGeom
    }
}
_arcWallTrimLineWall() {

    return {

        sourceGeom: this.sourceGeom,
        targetGeom: this.targetGeom
    }
}
_arcWallTrimArcWall() {

    return {

        sourceGeom: this.sourceGeom,
        targetGeom: this.targetGeom
    }
}
}
}
