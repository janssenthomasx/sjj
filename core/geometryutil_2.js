/**
 * Module: GeometryUtil
 * Original ID: 8013
 * Exports: GeometryUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GeometryUtil = void 0;
const i = o(59145),
n = o(76233),
r = o(35665),
a = {
};
t.GeometryUtil = a,
a.getWallGeometryInfo = function (e) {

    if (!e) return;
    const t = HSCore.Doc.getDocManager().geometryManager,
    o = t.getGeometry(e);
    if (!o) return;
    const i = o.geometry,
    n = o.indices;
    if (!i  ||  !n) return;
    let r = {

        borderlinePath: i,
        innerFrom: i[n[0]],
        innerTo: i[n[1]],
        outerFrom: i[n[2]],
        outerTo: i[n[3]],
        geometry: i,
        indices: n
    };
if (e.instanceOf(HSConstants.ModelClass.NgWall)) {

    const o = t.getWallInfo(e);
    o  &&  o.outerWallSide   == =  HSCore.Model.WallFaceType.left  &&  (r = {

        borderlinePath: i,
        innerFrom: i[n[2]],
        innerTo: i[n[3]],
        outerFrom: i[n[0]],
        outerTo: i[n[1]],
        geometry: i,
        indices: n
    })
}

function s(e, t) {

    const o = this.indices[e],
    i = this.indices[t];
    return o < i ? this.geometry.slice(o, i + 1) : this.geometry.slice(o).concat(this.geometry.slice(0, i + 1))
}
return Object.create(r, {

    innerPath: {

        get() {

            return a.getPoints([this.innerFrom, this.innerTo], !1)
        }
},
outerPath: {

    get() {

        return a.getPoints([this.outerFrom, this.outerTo], !1)
    }
},
fromPath: {

    get() {

        return s.call(this, 3, 0)
    }
},
toPath: {

    get() {

        return s.call(this, 1, 2)
    }
}
})
},
a.getWallDimension = function (e) {

    const t = a.findWallsInLine(e),
    o = a.getInnerDimension(t);
    return o ? (Object.assign(o, {

        walls: t
    }), o) : void 0
},
a.findWallsInLine = function () {

    const e = function (e, t) {

        if (!e  ||  !t) return !1;
        if (GeLib.VectorUtils.isPointEqual(e.innerFrom, e.innerTo)  ||  GeLib.VectorUtils.isPointEqual(t.innerFrom, t.innerTo)) return !0;
        const o = new THREE.Line3(e.innerFrom, e.innerTo),
        i = new THREE.Line3(t.innerFrom, t.innerTo);
        return GeLib.LineUtils.isSameLines(o, i)
    };
return function (t) {

    if (!t) return [];
    let o,
    i,
    n,
    r,
    s,
    l,
    c,
    d,
    h;
    for (r = a.getWallGeometryInfo(t), n = t, c = [n]; n.prev  &&  n.prev  ! ==   t;) c.push(n.prev),
    n = n.prev;
    for (d = 0, h = c.length; d < h; d++) {

        if (n = c[d], HSCore.Util.Wall.isArcWall(n)) {

            d > 0  &&  (d  -=  1);
            break
        }
    const t = a._getPrevCowalls(n);
    if (1  ! ==   t.length) break;
    const o = t[0];
    if (HSCore.Util.Wall.isArcWall(o)) break;
    if (s = a.getWallGeometryInfo(o), !e(r, s)) break;
    for (; n.prev  ! ==   o  &&  d < h - 1;) d++,
    n = c[d]
}
for (o = c[d % h], n = t, c = [n]; n.next  &&  n.next  ! ==   t;) c.push(n.next),
n = n.next;
for (d = 0, h = c.length; d < h; d++) {

    if (n = c[d], HSCore.Util.Wall.isArcWall(n)) {

        d > 0  &&  (d  -=  1);
        break
    }
const t = a._getNextCowalls(n);
if (1  ! ==   t.length) break;
const o = t[0];
if (HSCore.Util.Wall.isArcWall(o)) break;
if (l = a.getWallGeometryInfo(o), !e(r, l)) break;
for (; n.next  ! ==   o  &&  d < h - 1;) d++,
n = c[d]
}
i = c[d % h];
const u = [];
let g = 0;
for (n = o; n  ! ==   i  &&  g < 20; n = n.next) u.push(n),
g++;
return u.push(i),
g < 20 ? u : [t]
}
}(),
a.getInnerDimension = function (e) {

    if (!e  ||  0   == =  e.length) return;
    let t,
    o;
    for (let o = 0, i = e.length; o < i; o++)
    if (!n.WallUtil.isWallWrapped(e[o])) {

        t = e[o];
        break
    }
if (!t) return;
for (let i = e.length - 1; i  >=  0; i--) {

    const r = e[i];
    if (r   == =  t  ||  !n.WallUtil.isWallWrapped(r)) {

        o = r;
        break
    }
}
const i = a.getWallGeometryInfo(t),
r = t   == =  o ? i : a.getWallGeometryInfo(o);
return !i  ||  i.geometry.length  <=  0  ||  !r  ||  r.geometry.length  <=  0 ? void 0 : {

    from: i.innerFrom,
    to: r.innerTo
}
},
a._filterNerghborWalls = function (e, t, o) {

    const n = o ? o.toPolygon() : void 0;
    return e.filter((e => !t.includes(e)  &&  function (e, t, o) {

        return t ? e.getParentRoom()   == =  t  ||  i.isPointOnPolygon(e.from, o)  &&  i.isPointOnPolygon(e.to, o) : !e.getParentRoom()
    }(e, o, n)))
},
a._getPrevCowalls = function (e) {

    return []
},
a._getNextCowalls = function (e) {

    return []
},
a.getPoints = function (e, t) {

    if (!e  ||  !e.length) return null;
    t = void 0   == =  t  ||  t,
    e = e.filter((function (e) {

        return e
    })),
i.isSamePoint(e[0], e[e.length - 1])  &&  (t = !1);
const o = e.length,
n = [],
r = [];
let s = t ? e[e.length - 1] : void 0;
for (let t = 0; t < o; ++t) {

    const o = e[t];
    if (s  &&  s.arcInfo) {

        const e = s.arcInfo;
        let t = s,
        i = o;
        null  !=  e.center.z  &&  (t = new THREE.Vector3(s.x, s.y, e.center.z), i = new THREE.Vector3(o.x, o.y, e.center.z));
        const l = GeLib.ArcUtils.createArcFromPoints(t, i, e.center, e.radius, e.clockwise);
        let c = a.getArcPoints(l);
        c = c.filter((e => e)),
        r.push(c);
        for (let e = 1; e < c.length; e++) n.push(c[e])
    } else n.push((new THREE.Vector2).copy(o));
s = o
}
return Object.create(n, {

    arcPaths: {

        writable: !1,
        value: r
    }
})
},
a.getArcPoints = function (e, t) {

    let o = (t  ||  {
    }).segments;
return o  ||  (o = Math.round(2.4 * Math.round(10 * e.xRadius)), o < 48 ? o = 48 : o > 72  &&  (o = 72), o = Math.round(o * e.getLength() / (2 * Math.PI * e.xRadius)), o = Math.max(3, o)),
e.getPoints(o)
},
a.getMassProperties = function (e) {

    const t = a.getPoints(e);
    return !t  ||  !t.length  ||  t.length < 3 ? [] : (i.isSamePoint(t[0], t[t.length - 1])  ||  t.push(t[0]), i.getMassProperties(t))
},
a.getPathPerimeter = function (e) {

    i.isSamePoint(e[0], e[e.length - 1])  ||  e.push(e[0]);
    let t = 0;
    const o = new THREE.Vector2;
    for (let i = 1, n = e.length; i < n; ++i) {

        const n = e[i - 1],
        r = e[i];
        if (n  &&  n.arcInfo) {

            const e = n.arcInfo;
            t  +=  GeLib.ArcUtils.createArcFromPoints(n, r, e.center, e.radius, e.clockwise).getLength()
        } else t  +=  o.subVectors(n, r).length()
}
return t
},
a.getContentBaseWallScope = function (e, t) {

    const o = function (e) {

        const t = HSCore.Doc.getDocManager().geometryManager.getGeometry(e);
        if (!t) return;
        const o = {

            from: t.geometry[t.indices[0]],
            to: t.geometry[t.indices[1]]
        },
    i = {

        from: t.geometry[t.indices[3]],
        to: t.geometry[t.indices[2]]
    };
return {

    innerPoints: {

        topLeft: new THREE.Vector3(o.to.x, o.to.y, e.height3d),
        bottomLeft: new THREE.Vector3(o.to.x, o.to.y, 0),
        bottomRight: new THREE.Vector3(o.from.x, o.from.y, 0),
        topRight: new THREE.Vector3(o.from.x, o.from.y, e.height3d)
    },
outerPoints: {

    topLeft: new THREE.Vector3(i.from.x, i.from.y, e.height3d),
    bottomLeft: new THREE.Vector3(i.from.x, i.from.y, 0),
    bottomRight: new THREE.Vector3(i.to.x, i.to.y, 0),
    topRight: new THREE.Vector3(i.to.x, i.to.y, e.height3d)
}
}
}(t);
if (!o) return;
const i = o.innerPoints,
n = (new THREE.Plane).setFromCoplanarPoints(i.topLeft, i.bottomLeft, i.bottomRight),
r = i.bottomLeft.clone().sub(i.bottomRight).clone().normalize(),
a = function (e, o, i) {

    const n = o.clone().projectOnVector(i),
    r = e.bottomLeft.clone().sub(n).dot(i),
    a = e.bottomRight.clone().sub(n).dot(i);
    return [{

            x: r,
            y: 0
        },
    {

        x: a,
        y: 0
    },
{

    x: a,
    y: t.height3d
},
{

    x: r,
    y: t.height3d
}]
}(i, n.projectPoint((new THREE.Vector3).copy(e)), r);
return a
},
a.getOpeningLoop = function (e, t) {

    const o = e.profile;
    let i = r.parse(o);
    if (!i  ||  0   == =  i.length) return;
    i.forEach((t => {

        t.x  *=  e.XScale, t.y  *=  e.ZScale
    }));
let n = 0;
if (e.getPocket) {

    const o = e.getPocket();
    if (n = o ? o.XSize : 0, o  &&  t  &&  e instanceof HSCore.Model.Door) {

        let e = t.roomInfos.length > 0;
        if (t.roomInfos.length > 0) {

            const i = o.parent instanceof HSCore.Model.Opening ? o.parent.host : void 0;
            if (i instanceof HSCore.Model.Wall) {

                const o = HSCore.Util.Face.getFaceType(t),
                n = Object.values(i.leftFaces),
                r = Object.values(i.rightFaces),
                a = i.roomInfos.map((e => e.faces)).flat();
                a.some((e => n.includes(e)))  &&  a.some((e => r.includes(e)))  &&  (e = "left"   == =  o)
            }
    }
const i = "inner"   == =  o.side ? 0 : o.outerThickness  ||  0,
r = "outer"   == =  o.side ? 0 : o.thickness  ||  0;
let a = e ? r : i;
o.parent instanceof HSCore.Model.Hole  &&  (a = o.thickness),
n = a
}
}
if (e.instanceOf(HSConstants.ModelClass.NgParametricWindowHole)  &&  e.getUniqueParent().instanceOf(HSConstants.ModelClass.NgPOrdinaryWindow)  &&  e.getUniqueParent().showPocket) {

    const t = e.getUniqueParent().getWindowPockets();
    t.length > 0  &&  (n = t[0] ? t[0].parameters.profileData.profileSizeX : 0)
}
return n  &&  (i = HSCore.Util.Collision.OffsetPolygon([i], n)[0], e.instanceOf(HSConstants.ModelClass.NgHole)  &&  i.forEach((e => {

    GeLib.MathUtils.smallerOrEqual(e.y, n)  &&  (e.y = 0)
})), i.push(i[0])),
i = i.map((e => new THREE.Vector2(e.x, e.y))),
i
},
a._getOffsetContentBase = function (e, t, o) {

    const i = new THREE.Vector2(e.x - o.x, e.y - o.y),
    n = new THREE.Vector2(t.to.x - t.from.x, t.to.y - t.from.y);
    return n.normalize(),
    {

        offsetX: i.dot(n),
        offsetY: e.z - o.z
    }
},
a._getOpeningClipLoop = function (e, t, o) {

    const i = a.getOpeningLoop(e),
    {

        offsetX: n,
        offsetY: r
    } = a._getOffsetContentBase(e, t, o);
return i.forEach((e => {

    e.x  +=  n, e.y  +=  r
})),
i
},
a._getCornerWindowClipLoops = function (e, t, o) {

    const i = [];
    return e.getWindowHoles().forEach((e => {

        const n = a._getOpeningClipLoop(e, t, o);
        i.push(n)
    })),
i
},
a.getVerticalToWall = function (e) {

    const t = new THREE.Vector3(e.from.x, e.from.y, e.from.z),
    o = new THREE.Vector3(e.to.x, e.to.y, e.to.z),
    i = (new THREE.Vector3).subVectors(o, t),
    n = -(o.x - t.x) / (o.y - t.y - 1e-6),
    r = {

        x: (o.x + t.x) / 2,
        y: (o.y + t.y) / 2,
        z: (o.z + t.z) / 2
    },
a = {

    x: 0,
    y: r.y - n * r.x,
    z: r.z
};
let s = (new THREE.Vector3).subVectors(a, r).normalize();
return GeLib.VectorUtils.isPointEqual(s, new THREE.Vector3(0, 0, 0))  &&  (s = new THREE.Vector3(a.x, a.y, a.z).normalize()),
GeLib.VectorUtils.isOnLeft(s, (new THREE.Vector3).copy(i))  ||  s.multiplyScalar(-1),
s
},
a._getCustomizedClipLoops = function (e, t, o) {

    const i = HSCore.Doc.getDocManager().getGeometry(t);
    if (!i  ||  !i.geometry) return;
    const n = i.geometry[i.indices[0]],
    r = i.geometry[i.indices[1]],
    s = [],
    l = (new THREE.Vector3).subVectors(r, n).normalize(),
    c = a.getVerticalToWall(t),
    d = e.getPathsCoplanarWithWall(t, void 0);
    if (!d  ||  0   == =  d.length) return;
    const {

        offsetX: h,
        offsetY: u
    } = a._getOffsetContentBase(e, t, o),
g = .5 * e.ZSize;
return d.forEach((e => {

    const t = e[0],
    o = GeLib.PolygonUtils.getPlaneFromPolygon(t);
    if (o) {

        o.xRay = l.clone().negate(), o.normal = c;
        let i = GeLib.PlaneUtils.getProjected2DPath(o, t);
        const n = GeLib.PolygonUtils.getPolygonBoundingBox(i);
        i = i.map((e => e.clone().sub(n.center).add({

            x: h,
            y: u + g
        }))), s.push(i);
    for (let t = 1; t < e.length; t++) {

        let i = GeLib.PlaneUtils.getProjected2DPath(o, e[t]);
        const n = GeLib.PolygonUtils.getPolygonBoundingBox(i);
        i = i.map((e => e.clone().sub(n.center).add({

            x: h,
            y: u + g
        }))), s.push(i)
}
}
})),
s
},
a.getContentBaseObstacleLoops = function (e, t, o) {

    let i = [];
    const n = t;
    return n  &&  n.length > 0  &&  n.forEach((t => {

        if (t.instanceOf(HSConstants.ModelClass.NgOpening)) {

            const n = a._getOpeningClipLoop(t, o, e);
            n  &&  i.push(n)
        } else if (t.instanceOf(HSConstants.ModelClass.NgCornerWindow)) {

        const n = a._getCornerWindowClipLoops(t, o, e);
        n  &&  n.length > 0  &&  (i = i.concat(n))
    } else if (t.instanceOf(HSConstants.ModelClass.NgCustomizedModel)) {

    const n = a._getCustomizedClipLoops(t, o, e);
    n  &&  n.length > 0  &&  (i = i.concat(n))
}
})),
i
},
a.getWallSideFaceProfile = function (e) {

    const t = HSCore.Doc.getDocManager().geometryManager.getGeometryObject(e.id).provider.getFacePath(e);
    if (!t  ||  t.length < 4) return;
    let o,
    i;
    const n = t.findIndex((e => HSCore.Util.Math.isZero(e.z, .001)));
    if (n  >=  0) {

        o = t[n];
        for (let e = n + 1; e < n + t.length; ++e) {

            const o = t[e % t.length];
            if (!HSCore.Util.Math.isZero(o.z, .001)) break;
            i = o
        }
    if (o  &&  i) return {

        from: i,
        to: o
    }
}
},
a.getLoopPoints = function (e) {

    if (!e) return [];
    const t = [];
    return e.forEachCoEdge((e => {

        const o = GeLib.VectorUtils.toTHREEVector3(e.from),
        i = e.arcInfo;
        i  &&  (o.arcInfo = i), t.push(o)
    })),
a.getPoints(t)
}
}
