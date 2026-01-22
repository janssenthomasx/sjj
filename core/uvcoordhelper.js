/**
 * Module: UVCoordHelper
 * Original ID: 24422
 * Exports: UVCoordHelper
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UVCoordHelper = void 0;
const i = o(55256);
t.UVCoordHelper = class {

    constructor(e) {

        this.globalCoordinateSystem = e
    }
getUVLocalXY(e, t, o, n, r) {

    let a = new i.Vector3(t.xRay[0], t.xRay[1], t.xRay[2]);
    const s = this.get3DPath(e, o),
    l = new i.Vector3(e.targetNormal[0], e.targetNormal[1], e.targetNormal[2]),
    c = this.needReverseProjectionPlane(l, r) ? l.clone().reverse() : l.clone();
    a = this.getReasonableXRay(c, s[0]);
    let d = !0,
    h = s[0][0];
    const u = this.getReasonablePlane(l, s[0], r);
    if (u) {

        u.getCoord().setDx(a);
        const e = this.projectTo2dPath(u, t.plane.constant, s),
        o = this.getPolygonBoundingBox(e[0]);
        if (o) {

            const e = new THREE.Vector3(o.lefttop.x, o.lefttop.y, 0);
            h = this.projection3DPoint(u, t.plane.constant, e)
        }
}
if (e.customData  &&  e.customData.uvBasePoint) a = new i.Vector3(t.xRay[0], t.xRay[1], t.xRay[2]),
d = !1,
h = e.customData.uvBasePoint;
else if (this.isSmoothFace(e)) {

    const t = e.customData.smoothEdge;
    h = o[t[0]],
    d = !1;
    const i = o[t[1]];
    h  &&  i  &&  (a = i.clone().subtract(h).normalize())
}
n  &&  n.uvBasePoint  &&  (a = new i.Vector3(t.xRay), h = n.uvBasePoint, d = !1),
n  &&  n.floor  &&  (a = new i.Vector3(1, 0, 0));
let g = c.clone().cross(a).normalize();
d  &&  g.reverse(),
n  &&  n.floor  &&  (g = new i.Vector3(0, -1, 0));
const p = new THREE.Ray(new THREE.Vector3(h.x, h.y, h.z), new THREE.Vector3(g.x, g.y, g.z));
return e.customData  &&  e.customData.xDirection  &&  (a = e.customData.xDirection),
n  &&  n.xDirection  &&  (a = n.xDirection),
{

    xAxis: new THREE.Ray(new THREE.Vector3(h.x, h.y, h.z), new THREE.Vector3(a.x, a.y, a.z)),
    yAxis: p
}
}
get3DPath(e, t) {

    const o = [];
    for (const i of e.subPaths) {

        const e = [];
        for (const o of i.indices) e.push(t[o]);
        o.push(e)
    }
return o
}
needReverseProjectionPlane(e, t) {

    return t  &&  t.includes("ceiling")  &&  e.isSameDirection(new i.Vector3(0, 0, -1))
}
isSmoothFace(e) {

    return !!(e.customData  &&  1  ==  e.customData.isSmoothFace  &&  e.customData.smoothEdge  &&  e.customData.smoothEdge.length > 0)
}
projection3DPoint(e, t, o) {

    const n = e.getNorm().clone().multiply(-t);
    let r = e.getCoord().getDx().clone().normalize();
    const a = e.getNorm().clone().normalize(),
    s = a.clone().cross(r).normalize();
    r = s.clone().cross(a).normalize();
    const l = new THREE.Vector3(o.x, o.y, 0),
    c = n.x + l.x * r.x + l.y * s.x + l.z * a.x,
    d = n.y + l.x * r.y + l.y * s.y + l.z * a.y,
    h = n.z + l.x * r.z + l.y * s.z + l.z * a.z;
    return new i.Vector3(c, d, h)
}
projectTo2dPath(e, t, o) {

    return this.projection2DPaths(e, t, o, this.globalCoordinateSystem)
}
projection2DPaths(e, t, o, n) {

    const r = e.getNorm().clone().multiply(t);
    let a = e.getCoord().getDx().clone().normalize();
    const s = e.getCoord().getDz().clone().normalize(),
    l = s.clone().cross(a).normalize();
    a = l.clone().cross(s).normalize();
    const c = new THREE.Vector3(0, 0, 0),
    d = new THREE.Ray(c, new THREE.Vector3(a.x, a.y, a.z)),
    h = new THREE.Ray(c, new THREE.Vector3(l.x, l.y, l.z)),
    u = new THREE.Ray(c, new THREE.Vector3(s.x, s.y, s.z)),
    g = [];
    for (let e = 0; e < o.length; e++) {

        const t = o[e],
        n = [];
        for (let e = 0; e < t.length; e++) {

            const o = t[e].clone().add(r),
            a = this.directionDistance(d, new THREE.Vector3(o.x, o.y, o.z)),
            s = this.directionDistance(h, new THREE.Vector3(o.x, o.y, o.z)),
            l = this.directionDistance(u, new THREE.Vector3(o.x, o.y, o.z)),
            c = new i.Vector3(a, s, l);
            n.push(c)
        }
    g.push(n)
}
return g
}
directionDistance(e, t, o) {

    const i = o  ||  new THREE.Vector3;
    return i.subVectors(t, e.origin),
    i.dot(e.direction)
}
getReasonablePlane(e, t, o) {

    let i = this.getPlaneFromPolygon(t);
    if (i) return i = i.clone(),
    i.getNorm().isSameDirection(e)  ||  i.reverse(),
    this.needReverseProjectionPlane(e, o)  &&  i.reverse(),
    i
}
getReasonableXRay(e, t) {

    const o = [
        [new THREE.Vector3(1, 0, 0),
            new THREE.Vector3(0, 1, 0)],
        [new THREE.Vector3(-1, 0, 0),
            new THREE.Vector3(0, -1, 0)],
        [new THREE.Vector3(0, 1, 0),
            new THREE.Vector3(-1, 0, 0)],
        [new THREE.Vector3(0, -1, 0),
            new THREE.Vector3(1, 0, 0)],
        [new THREE.Vector3(0, 0, 1),
            new THREE.Vector3(1, 0, 0)],
        [new THREE.Vector3(0, 0, -1),
            new THREE.Vector3(-1, 0, 0)]
    ].reduce(((t, o) => e.dot(t[0]) < e.dot(o[0]) ? o : t));
let n = e.cross(o[1]).cross(e).normalize();
if (t) {

    const o = this.getPlaneFromPolygon(t);
    if (o) {

        o.getNorm().isSameDirection(e)  ||  o.reverse();
        const r = this.getPolygonBoundingBox3d(t).center,
        a = new i.Vector3(r).clone().add(n);
        n = o.getProjectedPtBy(a).clone().subtract(r).normalize()
    }
}
return n
}
getPolygonBoundingBox(e) {

    if (!e  ||  e.length  <=  2) return;
    let t = -1 / 0,
    o = -1 / 0,
    i = 1 / 0,
    n = 1 / 0;
    for (let r = 0, a = e.length; r < a; r++) t = Math.max((e[r].x, e[r].x), t),
    i = Math.min((e[r].x, e[r].x), i),
    o = Math.max((e[r].y, e[r].y), o),
    n = Math.min((e[r].y, e[r].y), n);
    return {

        square: {

            maxX: t,
            maxY: o,
            minX: i,
            minY: n,
            minZ: 0,
            maxZ: 0
        },
    center: {

        x: (i + t) / 2,
        y: (o + n) / 2
    },
area: (t - i) * (o - n),
lefttop: {

    x: i,
    y: o
}
}
}
getPolygonBoundingBox3d(e) {

    if (!e  ||  e.length  <=  2) return;
    let t = -1 / 0,
    o = -1 / 0,
    i = -1 / 0,
    n = 1 / 0,
    r = 1 / 0,
    a = 1 / 0;
    for (let s = 0, l = e.length; s < l; s++) t = Math.max(e[s].x, t),
    n = Math.min(e[s].x, n),
    o = Math.max(e[s].y, o),
    r = Math.min(e[s].y, r),
    i = Math.max(e[s].z, i),
    a = Math.min(e[s].z, a);
    return {

        square: {

            maxX: t,
            maxY: o,
            minX: n,
            minY: r,
            minZ: a,
            maxZ: i
        },
    center: {

        x: (n + t) / 2,
        y: (o + r) / 2,
        z: (i + a) / 2
    },
XSize: t - n,
YSize: o - r,
ZSize: i - a
}
}
getPlaneFromPolygon(e) {

    const t = this._getThreeQualifiedPoints(e);
    if (!t) return;
    const o = t[0],
    n = t[1],
    r = t[2],
    a = i.Plane.makePlaneByTreePoints(o, n, r);
    let s = new i.Vector3;
    s = o.clone().subtract(n);
    const l = a.getNorm().clone().cross(s),
    c = new i.Coordinate3(a.getOrigin(), s, l);
    return a.setCoord(c),
    a
}
_getThreeQualifiedPoints(e) {

    const t = e[0];
    let o,
    i;
    for (let i = 1; i < e.length; i++)
    if (!t.equals(e[i])) {

        o = e[i];
        break
    }
if (o) {

    for (let n = 2; n < e.length; n++) {

        const r = e[n];
        if (!t.equals(r)  &&  !o.equals(r)) {

            const e = r.clone().subtract(t),
            n = r.clone().subtract(o),
            a = o.clone().subtract(t);
            if (!e.isParallel(n)  ||  !e.isParallel(a)) {

                i = r;
                break
            }
    }
}
if (i) return [t,
    o,
    i]
}
}
}
}
