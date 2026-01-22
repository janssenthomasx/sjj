/**
 * Module: module_118926
 * Original ID: 118926
 */

(e, t, n) => {

    var o = n(739465),
    r = n(382490),
    a = n(410651),
    i = {

        getPolygonNormal: function(e) {

            var t = i.getPlaneFromPolygon(e);
            if (t) return t.normal
        },
    getPlaneFromPolygon: function(e, t) {

        var n = i._getThreeQualifiedPoints(e);
        if (n) {

            t = !1  ! ==   t;
            var o = n[0],
            r = n[1],
            s = n[2],
            c = new THREE.Plane;
            if (c.setFromCoplanarPoints(o, r, s), t) {

                var l = a.worldToPlaneLocalMatrix(c),
                d = e.map((function(e) {

                    return e.clone().applyMatrix4(l)
                }));
            i.isCounterClockwise(d)  ||  c.negate()
        }
    var u = new THREE.Vector3;
    return u.subVectors(o, r),
    c.xRay = u.normalize(),
    c
}
},
_getThreeQualifiedPoints: function(e) {

    for (var t = e[0], n = void 0, r = void 0, a = 1; a < e.length; a++)
    if (!o.isPointEqual(t, e[a])) {

        n = e[a];
        break
    }
if (n) {

    for (a = 2; a < e.length; a++) {

        var i = e[a];
        if (!o.isPointEqual(t, i)  &&  !o.isPointEqual(n, i)) {

            var s = i.clone().sub(t),
            c = i.clone().sub(n),
            l = n.clone().sub(t);
            if (!o.isParallel(s, c)  ||  !o.isParallel(s, l)) {

                r = i;
                break
            }
    }
}
if (r) return [t,
    n,
    r]
}
},
getArea: function(e) {

    var t = e.length;
    if (t < 3) return 0;
    for (var n = 0, o = 0, r = t - 1; o < t; ++o) n  +=  (e[r].x + e[o].x) * (e[r].y - e[o].y),
    r = o;
    return .5 * -n
},
isCounterClockwise: function(e) {

    var t = i.getArea(e);
    return r.larger(t, 0)
},
pointInPolygon: function(e, t, n) {

    var o = 0,
    a = t.length;
    if (a < 3) return 0;
    for (var i = t[0], s = 1; s  <=  a; ++s) {

        var c = s  ==  a ? t[0] : t[s];
        if (r.nearlyEqual(c.y, e.y, n)  &&  (r.nearlyEqual(c.x, e.x, n)  ||  r.nearlyEqual(i.y, e.y, n)  &&  r.larger(c.x, e.x, n)  ==  r.smaller(i.x, e.x, n))) return -1;
        if (r.smaller(i.y, e.y, n)  !=  r.smaller(c.y, e.y, n))
        if (r.largerOrEqual(i.x, e.x, n))
        if (r.larger(c.x, e.x, n)) o = 1 - o;
        else {

            var l = (i.x - e.x) * (c.y - e.y) - (c.x - e.x) * (i.y - e.y);
            if (r.isZero(l, n)) return -1;
            r.larger(l, 0, n)  ==  r.larger(c.y, i.y, n)  &&  (o = 1 - o)
        }
    else if (r.larger(c.x, e.x, n)) {

        l = (i.x - e.x) * (c.y - e.y) - (c.x - e.x) * (i.y - e.y);
        if (r.isZero(l, 0, n)) return -1;
        r.larger(l, 0, n)  ==  r.larger(c.y, i.y, n)  &&  (o = 1 - o)
    }
i = c
}
return o
},
closestPointToPolygon: function(e, t) {

    for (var n, a, i, s, c = Number.MAX_VALUE, l = void 0, d = o.toTHREEVector3(e), u = 0, h = t.length; u < h; u++) {

        var f,
        g = o.toTHREEVector3(t[u]),
        p = o.toTHREEVector3(t[(u + 1) % h]);
        o.isPointEqual(g, p) ? f = g : (n = new THREE.Line3(g, p), a = d, i = void 0, s = void 0, i = n.closestPointToPoint(a), s = n.closestPointToPointParameter(i), f = r.larger(s, 1) ? n.end : r.smaller(s, 0) ? n.start : i);
        var y = d.distanceToSquared(f);
        y < c  &&  (c = y, l = f)
    }
return l
},
getPolygonBoundingBox: function(e) {

    if (e  &&  !(e.length  <=  2)) {

        for (var t = maxy = -1 / 0, n = miny = 1 / 0, o = {
        }, r = 0, a = e.length; r < a; r++) t = Math.max(e[r].x, t),
    n = Math.min(e[r].x, n),
    maxy = Math.max(e[r].y, maxy),
    miny = Math.min(e[r].y, miny);
    return o.square = {

        maxX: t,
        maxY: maxy,
        minX: n,
        minY: miny,
        minZ: 0,
        maxZ: 0
    },
o.center = {

    x: (n + t) / 2,
    y: (maxy + miny) / 2
},
o.area = (t - n) * (maxy - miny),
o.lefttop = {

    x: n,
    y: maxy
},
o.XSize = t - n,
o.YSize = maxy - miny,
o
}
},
SimplifyPolygons: function(e) {

    if (!ClipperLib) return console.assert(!1, "The collision detection expected Clipper library."),
    [];
    var t = function(e) {

        return e.map((function(e) {

            return e.map((function(e) {

                return {

                    X: e.x,
                    Y: e.y
                }
        }))
}))
}(e),
n = 1e6;
return ClipperLib.JS.ScaleUpPaths(t, n),
ClipperLib.Clipper.SimplifyPolygons(t, ClipperLib.PolyFillType.pftEvenOdd).map((function(e) {

    return e.map((function(e) {

        return {

            x: e.X / n,
            y: e.Y / n
        }
}))
}))
},
getPolygonBoundingBox3d: function(e) {

    if (e  &&  !(e.length  <=  2)) {

        for (var t = maxy = maxz = -1 / 0, n = miny = minz = 1 / 0, o = {
        }, r = 0, a = e.length; r < a; r++) t = Math.max(e[r].x, t),
    n = Math.min(e[r].x, n),
    maxy = Math.max(e[r].y, maxy),
    miny = Math.min(e[r].y, miny),
    maxz = Math.max(e[r].z, maxz),
    minz = Math.min(e[r].z, minz);
    return o.square = {

        maxX: t,
        maxY: maxy,
        minX: n,
        minY: miny,
        minZ: minz,
        maxZ: maxz
    },
o.center = {

    x: (n + t) / 2,
    y: (maxy + miny) / 2,
    z: (maxz + minz) / 2
},
o.XSize = t - n,
o.YSize = maxy - miny,
o.ZSize = maxz - minz,
o
}
},
projection2DPaths: function(e, t) {

    var n = e.normal.clone().multiplyScalar(e.constant),
    o = e.xRay.clone().normalize(),
    r = e.normal.clone().normalize(),
    a = r.clone().cross(o).normalize();
    o = a.clone().cross(r).normalize();
    for (var i = new THREE.Vector3(0, 0, 0), s = new THREE.Ray(i, o), c = new THREE.Ray(i, a), l = new THREE.Ray(i, r), d = [], u = 0; u < t.length; u++) {

        for (var h = t[u], f = [], g = 0; g < h.length; g++) {

            var p = h[g].clone().add(n),
            y = s.directionDistance(p),
            m = c.directionDistance(p),
            b = l.directionDistance(p);
            p = new THREE.Vector3(y, m, b);
            f.push(p)
        }
    d.push(f)
}
return d
},
isRayIntersectPolygon: function(e, t) {

    var n = i.getPlaneFromPolygon(t),
    o = e.intersectPlane(n),
    r = i.projection2DPaths(n, [t])[0],
    a = i.projection2DPaths([
        [o]
    ])[0][0];
return i.isPointInPolygon2D(a, r)
},
isPolygon2DInPolygon2D: function(e, t) {

    if (!t  ||  t.length < 3) return !1;
    if (!e  ||  e.length < 3) return !1;
    for (let n = 0; n < e.length; n++)
    if (!i.isPointInPolygon2D(e[n], t)) return !1;
    return !0
},
createCirclePath: function(e, t, n, r, a) {

    let i = [];
    if (a = a  ||  16, !(t  &&  e  &&  n  &&  r)) return i;
    let s = n / r,
    c = t.xRay;
    if (c) {

        var l = e.clone().add(c.clone().normalize().multiplyScalar(n));
        let o = (new THREE.Vector3).subVectors(l, e);
        i.push(l);
        let d = 0,
        u = 0,
        h = -Math.PI / a;
        const f = [],
        g = [];
        for (let i = 0; i < a; i++) {

            let a = o.clone(),
            i = o.applyAxisAngle(t.normal, h).normalize();
            u = d,
            d  +=  h;
            let c = Math.tan(d),
            l = n * r / Math.sqrt(r * r + c * c * n * n),
            p = c * l;
            if (s > 1  &&  Math.abs(c) < 1  ||  s < 1  &&  Math.abs(c) > 1) {

                let o = 2;
                s  >=  5  &&  Math.abs(c) < .57735  &&  (o = 4),
                s  >=  10  &&  Math.abs(c) < .36397  &&  (o = 6),
                s  <=  .2  &&  Math.abs(c) > 1.73205  &&  (o = 4),
                s  <=  .1  &&  Math.abs(c) > 2.7474  &&  (o = 4);
                let i = h / o,
                l = u + i;
                for (let s = 0; s < o; s++) {

                    let o = a.applyAxisAngle(t.normal, i).normalize(),
                    s = Math.tan(l);
                    l  +=  i;
                    let c = n * r / Math.sqrt(r * r + s * s * n * n),
                    d = s * c,
                    u = Math.sqrt(c * c + d * d),
                    h = new THREE.Vector3(e.x, e.y, e.z).add(o.clone().multiplyScalar(u)),
                    p = new THREE.Vector3(e.x, e.y, e.z).add(o.clone().multiplyScalar(-u));
                    f.push(h),
                    g.push(p)
                }
        } else {

        let t = Math.sqrt(l * l + p * p),
        n = new THREE.Vector3(e.x, e.y, e.z).add(i.clone().multiplyScalar(t)),
        o = new THREE.Vector3(e.x, e.y, e.z).add(i.clone().multiplyScalar(-t));
        f.push(n),
        g.push(o)
    }
}
i = i.concat(f).concat(g)
}
return o.isPointEqual(i[0], i[i.length - 1])  ||  i.push(i[0]),
{

    points: i,
    smoothDatas: [i]
}
},
isPointInPolygon2D: function(e, t) {

    if (!t  ||  t.length < 3) return !1;
    for (var n = !1, o = t.length, r = 0, a = o - 1; r < o; a = r++) t[r].y > e.y  !=  t[a].y > e.y  &&  e.x < (t[a].x - t[r].x) * (e.y - t[r].y) / (t[a].y - t[r].y) + t[r].x  &&  (n = !n);
    return n
},
getFilletPathFromPath3d: function(e, t, n) {

    const a = [];
    if (e  &&  e.length  &&  (t  ||  (t = i.getPlaneFromPolygon(e)), t)) {

        if (!n) return {

            points: e
        };
    for (let s = 0, c = e.length - 1; s < c; s++) {

        let c = e[s],
        l = e[s + 1],
        d = s + 2 < e.length ? e[s + 2] : e[1],
        u = (new THREE.Vector3).subVectors(c.clone(), l.clone()),
        h = u.length();
        u = u.normalize();
        let f = (new THREE.Vector3).subVectors(d.clone(), l.clone()),
        g = f.length();
        f = f.normalize();
        const p = u.angleTo(f),
        y = n  ||  (h < g ? h : g) / 12,
        m = (new THREE.Vector3).addVectors(u, f).normalize();
        let b = r.nearlyEqual(p, Math.PI / 2) ? 12 : Math.ceil(48 * p / (2 * Math.PI)),
        v = r.nearlyEqual(p, Math.PI / 2) ? y * Math.sqrt(2) : y / Math.cos(p / 2),
        T = l.clone().add(m.multiplyScalar(v));
        const _ = o.projection2DPoint(t, T),
        C = i.projection2DPaths(t, [e]),
        E = l.clone().add(u.multiplyScalar(y)),
        x = (new THREE.Vector3).subVectors(E, T);
        let S;
        S = i.isPointInPolygon2D(_, C[0]) ? (Math.PI - p) / b : -(Math.PI - p) / b,
        a.push(E);
        for (let e = 0; e < b - 1; e++) {

            let e = x.applyAxisAngle(t.normal, S);
            const n = T.clone().add(e);
            a.push(n)
        }
}
return a[0]  ! ==   a[a.length - 1]  &&  a.push(a[0].clone()),
{

    points: a
}
}
}
};
e.exports = i
}
