/**
 * Module: WallDataProvider
 * Original ID: 53488
 * Exports: WallDataProvider
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallDataProvider = void 0;
const i = o(76563),
n = o(93099),
r = o(41464),
a = o(59145),
s = o(59991),
l = o(16574),
c = o(7031),
d = o(41861);
class h extends i.IDataProvider {

    constructor(e, t) {

        super(),
        this.wall = e,
        this.geometries = t
    }
getFacePath(e, t) {

    const o = this._getWallGeometry();
    if (!o) return [];
    const i = n.WallUtil.isArcWall(this.wall),
    a = this.wall.getFaceType(e),
    s = Object.values(this.wall.getFaces(a)),
    l = s.indexOf(e),
    c = s.length;
    let d;
    switch (a) {

        case r.WallFaceType.top:
        t  ||  (t = {
        }),
    d = i ? this._getArcTopFaceGeometry(o) : this._getTopFaceGeometry(o, t);
    break;
    case r.WallFaceType.bottom:
    t  ||  (t = {
    }),
d = i ? this._getArcBottomFaceGeometry(o) : this._getBottomFaceGeometry(o, t);
break;
case r.WallFaceType.left:
d = i ? this._getArcLeftFaceGeometry(o) : this._getLeftFaceGeometry(o, e, t);
break;
case r.WallFaceType.right:
d = i ? this._getArcRightFaceGeometry(o) : this._getRightFaceGeometry(o, e, t);
break;
case r.WallFaceType.front:
d = this._getFrontFaceGeometry(o, l, l   == =  c - 1, t);
break;
case r.WallFaceType.back:
d = this._getBackFaceGeometry(o, l, l   == =  c - 1, t)
}
return d  ||  []
}
_hasUnderLayer() {

    const e = this.wall.getUniqueParent();
    return l.LayerUtil.getUnderLayer(e)
}
_getSideFaceGeometry(e, t, o = !1) {

    if (!e  ||  !Array.isArray(e)  ||  e.length < 2) return [];
    const i = this.wall.getUniqueParent();
    if (!i) return [];
    let n = 0;
    const r = this.wall.height3d;
    let a = !!t  &&  t.notExtendWall;
    if (a = a  ||  Object.values(i.floorSlabs).some((t => {

        const o = t.baseProfile.toPolygon();
        return e.every((e => HSCore.Util.Math.isPointInPolygon(e, o)))
    }))  ||  !this._hasUnderLayer(), !a) {

    const e = this.wall.getUniqueParent(),
    t = e ? e.slabThickness : 0;
    n = -t
}
const s = e.map((e => new THREE.Vector3(e.x, e.y, n))).reverse(),
l = s.map((e => new THREE.Vector3(e.x, e.y, r))),
c = s.concat(l.slice().reverse());
if (t  &&  void 0  ! ==   t.cutHeight3d  &&  this._cutHeight3D(c, t.cutHeight3d), e.length > 2) {

    const e = function (e, t) {

        let o = e[0],
        i = e[0];
        const n = [];
        n.push(o);
        for (let r = 1; r < e.length; ++r) {

            const a = e[r],
            s = a.distanceTo(i),
            l = (new THREE.Vector3).addVectors(o, t.clone().setLength(s));
            n.push(l),
            i = a,
            o = l
        }
    return n
}(s, (new THREE.Vector3).subVectors(s[s.length - 1], s[0])),
t = e.map((e => new THREE.Vector3(e.x, e.y, r))),
o = s.length,
i = [];
for (let n = 0; n < o - 1; n++) {

    const o = [s[n],
        s[n + 1],
        l[n + 1],
        l[n]],
    r = [e[n],
        e[n + 1],
        t[n + 1],
        t[n]];
    i.push({

        path: o,
        planePath: r
    })
}
const n = {

    path: s.concat(l.slice().reverse()),
    planePath: e.concat(t.slice().reverse()),
    segments: i
};
c.surface = n
}
return c
}
_fixSideFaceGeo(e, t) {

    const o = t.getOuterLoopPolygon(),
    i = n.WallUtil.unshelveredWallGeometry(this.wall);
    if (!i) return;
    const r = e.left().concat(e.right());
    return new Map,
    o.map((e => {

        const t = GeLib.VectorUtils.toTHREEVector3(e),
        o = (GeLib.VectorUtils.toTHREEVector3(e), GeLib.VectorUtils.toTHREEVector3(e));
        return i.find(((e, i) => {

            if (o.z = e.z, GeLib.VectorUtils.isPointEqual(e, o, .001)) {

                const e = r[i];
                return t.x = e.x, t.y = e.y, !0
            }
        return !1
    })), t
}))
}
static _clipFacePolygon(e, t, o) {

    if (!e  ||  !o) return d.Logger.console.assert(!1, "invalid args."),
    [];
    const i = e.map((e => o.to2D(e))),
    n = HSCore.Util.Collision.ClipPolygon([i], t, {

        operation: HSCore.Util.Collision.ClipType.diff
    });
return n  &&  n.length > 0 ? (n.forEach((e => {

    e.area = Math.abs(GeLib.PolygonUtils.getArea(e))
})), n.reduce(((e, t) => e.area < t.area ? t : e)).map((e => o.to3D(e)))) : []
}
_moveBottomPointsDownThickness(e) {

    const t = this.wall.getUniqueParent(),
    o = t ? t.slabThickness : 0;
    0  ! ==   o  &&  e.forEach((e => {

        Math.abs(e.z) < 1e-4  &&  (e.z = -o)
    }))
}
_cutHeight3D(e, t) {

    e.forEach((e => {

        e.z > t  &&  (e.z = t)
    }))
}
_getLeftFaceGeometry(e, t, o) {

    if (!t.validateGeometry()) return [];
    const i = this._fixSideFaceGeo(e, t);
    this._hasUnderLayer()  &&  this._moveBottomPointsDownThickness(i);
    const r = new a.PlaneProjector(this.wall.direction.clone().negate(), new THREE.Vector3(0, 0, 1), i[0]),
    s = n.WallFaceSplitter.getClipCandidateEntities(this.wall),
    l = n.WallFaceSplitter.getIntersectClipPolygons(this.wall, e.left(), s, r).map((e => e.clipPolygon)),
    c = h._clipFacePolygon(i, l, r);
    return o  &&  void 0  ! ==   o.cutHeight3d  &&  this._cutHeight3D(c, o.cutHeight3d),
    c
}
_getRightFaceGeometry(e, t, o) {

    if (!t.validateGeometry()) return [];
    const i = this._fixSideFaceGeo(e, t);
    this._hasUnderLayer()  &&  this._moveBottomPointsDownThickness(i);
    const r = new a.PlaneProjector(this.wall.direction, new THREE.Vector3(0, 0, 1), i[0]),
    s = n.WallFaceSplitter.getClipCandidateEntities(this.wall),
    l = n.WallFaceSplitter.getIntersectClipPolygons(this.wall, e.right(), s, r).map((e => e.clipPolygon)),
    c = h._clipFacePolygon(i, l, r);
    return o  &&  void 0  ! ==   o.cutHeight3d  &&  this._cutHeight3D(c, o.cutHeight3d),
    c
}
_getArcRightFaceGeometry(e) {

    const t = e.right();
    return this._getArcFaceGeometry(t, r.WallFaceType.right)
}
_getArcLeftFaceGeometry(e) {

    const t = e.left();
    return this._getArcFaceGeometry(t, r.WallFaceType.left)
}
_getPathGeometry(e, t) {

    const o = e[0].arcInfo;
    let i;
    if (o) {

        const n = GeLib.ArcUtils.createArcFromPoints(e[0], e[1], o.center, o.radius, o.clockwise);
        i = c.GeometryUtil.getArcPoints(n, {
        }).map((e => new THREE.Vector3(e.x, e.y, t)))
} else i = e.map((e => new THREE.Vector3(e.x, e.y, t)));
return i
}
_getArcFaceGeometry(e, t) {

    const o = this._getPathGeometry(e, 0);
    o.reverse();
    const i = (new THREE.Vector3).subVectors(o[o.length - 1], o[0]),
    n = s.Util.getExtrudeSurfaceGeometry(o, i, 0, this.wall.height3d),
    r = n.path;
    return r.surface = n,
    r
}
_getFrontFaceGeometry(e, t, o, i) {

    const n = e.front();
    return t < 0  ||  t > n.length - 2 ? [] : o ? this._getSideFaceGeometry(n.slice(t), i, o) : this._getSideFaceGeometry(n.slice(t, t + 2))
}
_getBackFaceGeometry(e, t, o, i) {

    const n = e.back();
    return t < 0  ||  t > n.length - 2 ? [] : o ? this._getSideFaceGeometry(n.slice(t), i, o) : this._getSideFaceGeometry(n.slice(t, t + 2))
}
_getTopFaceGeometry(e, t) {

    const o = e.top().reverse();
    let i = this.wall.height3d;
    return t  &&  void 0  ! ==   t.cutHeight3d  &&  i > t.cutHeight3d  &&  (i = t.cutHeight3d),
    o.map((e => {

        const t = e.clone().add(new THREE.Vector3(0, 0, i));
        return e.arcInfo  &&  (t.arcInfo = Object.assign({
        }, e.arcInfo), t.arcInfo.center = new THREE.Vector3(e.arcInfo.x, e.arcInfo.y, i)), t
}))
}
_getArcTopFaceGeometry(e) {

    let t = this._getArcBottomFaceGeometry(e);
    return t.reverse(),
    t = t.map((e => {

        const t = e.clone();
        return t.z = this.wall.height3d, t
    })),
t
}
_getArcBottomFaceGeometry(e) {

    const t = e.left(),
    o = e.right(),
    i = e.front().slice(1, -1),
    n = e.back().slice(1, -1),
    r = this._getPathGeometry(t, 0),
    a = this._getPathGeometry(o, 0);
    return r.concat(n).concat(a).concat(i)
}
_getBottomFaceGeometry(e, t) {

    return e.top().map((e => GeLib.VectorUtils.toTHREEVector3(e)))
}
_getWallGeometry() {

    const e = this.geometries.get(this.wall.id);
    return e.geometry ? {

        getPoint: t => e.geometry[e.indices[t]],
        getRange(t, o) {

            const i = (e.indices[o] - e.indices[t] + e.geometry.length) % e.geometry.length + 1;
            return e.geometry.concat(e.geometry).slice(e.indices[t], e.indices[t] + i)
        },
    left() {

        return [this.getPoint(0),
            this.getPoint(1)]
    },
right() {

    return [this.getPoint(2),
        this.getPoint(3)]
},
front() {

    return this.getRange(3, 0)
},
back() {

    return this.getRange(1, 2)
},
top: () => e.geometry.filter((function (e) {

    return e
}))
} : null
}
}
t.WallDataProvider = h
}
