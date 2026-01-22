/**
 * Module: WallMolding
 * Original ID: 99856
 * Exports: WallMolding
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__awaiter  ||  function (e, t, o, i) {

        return new (o  ||  (o = Promise))((function (n, r) {

            function a(e) {

                try {

                    l(i.next(e))
                } catch (e) {

                r(e)
            }
    }

function s(e) {

    try {

        l(i.throw(e))
    } catch (e) {

    r(e)
}
}

function l(e) {

    var t;
    e.done ? n(e.value) : (t = e.value, t instanceof o ? t : new o((function (e) {

        e(t)
    }))).then(a, s)
}
l((i = i.apply(e, t  ||  [])).next())
}))
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.WallMolding = void 0;
const n = o(75312),
r = o(63372),
a = o(62193),
s = o(30522),
l = o(8013),
c = o(14502),
d = o(23462),
h = o(62266),
u = o(55256);
Object.freeze({

    left: "left",
    right: "right"
}),
Object.freeze({

    subtractPocketWidth: "subtractPocketWidth",
    sameLenghtWithWall: "sameLenghtWithWall",
    needConnection: "needConnection",
    needDrawInnerSide: "needDrawInnerSide"
});
class g extends n.BaseObject {

    constructor(e, t, o) {

        super(e, t, o),
        this._distances = [],
        this._webCadDocument = new d.WebCadDocument,
        this.DISTANCE_TOLERENCE = 1e-7,
        e instanceof HSCore.Model.Mitre  ||  (this.face = this.entity.getHost(), this.face  &&  (this.wall = this.face.getMaster())),
        this.moldingType = this.entity.type,
        (this.wall  ||  e instanceof HSCore.Model.Mitre)  &&  this.signalHook.listen(e.signalMaterialChanged, this.onEntityDirty)
    }
onEntityDirty(e) {

    super.onEntityDirty(e),
    e  &&  e.data  &&  (this.geometryDirty = this.geometryDirty  ||  e.data.type   == =  s.EntityEventType.Geometry)
}
needGenerateHighResolutionData() {

    return this.entity  &&  this.entity.profileHigh  &&  this.entity.profileHigh  ! ==   this.entity.profile
}
toGraphicsData() {

    if (this._molding) {

        const e = {

            entityId: this.entity.id,
            type: HSConstants.GraphicsObjectType.Mesh,
            visible: this.entity.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)  &&  this.wall  &&  this.wall.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)
        };
    return this._molding.toGraphicsData(e)
}
return {

    objects: [],
    meshDefs: []
}
}
toGraphicsDataAsync(e) {

    return i(this, void 0, void 0, (function* () {

        if (this._molding) {

            const t = {

                entityId: this.entity.id,
                type: HSConstants.GraphicsObjectType.Mesh,
                visible: this.entity.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)  &&  this.wall  &&  this.wall.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)
            };
        return this._molding.toGraphicsDataAsync(t, e)
    }
return {

    objects: [],
    meshDefs: []
}
}))
}
updateWorldMatrix() {

    if (!this.needUpdateMatrix) return;
    const e = this._matrixLocal.clone();
    let t,
    o = this.parent;
    for (; o;) {

        if (o instanceof a.Layer) {

            t = o;
            break
        }
    o = o.parent
}
t  &&  t.matrix  &&  e.premultiply(t.matrix),
this._matrixWorld = e,
this.needUpdateMatrix = !1
}
onUpdate() {

    this._webCadDocument = new d.WebCadDocument,
    this._molding  &&  (this._molding.clear(), this._molding = null),
    this.entity  &&  (this.face  ||  this.entity instanceof HSCore.Model.Mitre)  &&  this.entity.profile  &&  !HSCore.Util.Math.isZero(this.entity.height)  &&  (this.entity instanceof HSCore.Model.WallBoardBaseboard  ||  this.entity instanceof HSCore.Model.WallBoardWaistLine ? this._buildWebCadDocumentForWallBoard() : this.entity instanceof HSCore.Model.Mitre ? this._buildMitreWebCadDocument() : this._buildStructureMoldingWebCadDocument())
}
_isPointOnDoor(e, t) {

    if (t.length < 1  ||  void 0   == =  e) return !1;
    for (let o = 0; o < t.length; o++)
    if (HSCore.Util.Math.isSamePoint(e, t[o])) return !0;
    return !1
}
_isPointsOnSamePolygon(e, t, o) {

    if (void 0   == =  o  ||  void 0   == =  t  ||  void 0   == =  e  ||  e.length < 2  ||  t.length < 2  ||  o.length < 1) return !1;
    let i = 0,
    n = 0;
    for (let r = 0; r < o.length; r++) {

        const a = o[r];
        i = 0,
        n = 0;
        for (let o = 0; o < a.length; o++) HSCore.Util.Math.isSamePoint(e, a[o])  &&  (i = 1),
        HSCore.Util.Math.isSamePoint(t, a[o])  &&  (n = 1);
        if (1   == =  i  &&  1   == =  n) return !0
    }
return !1
}
_isPointOnPolygons(e, t) {

    if (void 0   == =  e  ||  void 0   == =  t  ||  e.length < 1  ||  t.length < 1) return !1;
    for (let o = 0; o < t.length; o++)
    if (HSCore.Util.Math.isPointOnPolygon(e, t[o])) return !0;
    return !1
}
_isPointOnFlue(e, t) {

    if (void 0   == =  e  ||  e.length  <=  1  ||  void 0   == =  t) return !1;
    for (let o = 0; o < t.desc.length; o++)
    if ("Flue"   == =  t.desc[o]) {

        const i = t.object[o];
        for (let t = 0; t < i.length; t++)
        if (HSCore.Util.Math.isSamePoint(e, i[t])) return !0
    }
return !1
}
_getObjectProfile(e) {

    if (!this.wall) return [];
    if (void 0   == =  e) return [];
    const t = [],
    o = e.getPathsCoplanarWithWall(this.wall);
    if (!(void 0  ! ==   o  &&  o.length > 0)) return [];
    {

        const e = [];
        if (this.moldingType   == =  c.MoldingTypeEnum.Baseboard)
        for (let t = 0, i = o.length; t < i; t++) {

            const i = o[t],
            n = [];
            for (let e = 0, t = i.length; e < t; e++) {

                const t = i[e];
                for (let e = 0, o = t.length; e < o; e++) t[e].z < .001  &&  n.push(t[e])
            }
        HSCore.Util.Math.isSamePoint(n[0], n[n.length - 1])  &&  n.pop(),
        n.length  >=  2  &&  e.push(n)
    }
const i = this.wall.curve.getEndPt().subtract(this.wall.curve.getStartPt()),
n = new THREE.Vector3(i.x, i.y, 0),
r = new THREE.Vector3((this.wall.to.x + this.wall.from.x) / 2, (this.wall.to.y + this.wall.from.y) / 2, 0),
a = -(this.wall.to.x - this.wall.from.x) / (this.wall.to.y - this.wall.from.y - 1e-6),
s = r.y - a * r.x,
l = new THREE.Vector3(0, s, 0),
d = (new THREE.Vector3).subVectors(l, r).normalize();
GeLib.VectorUtils.isOnLeft(d, (new THREE.Vector3).copy(n))  ||  d.multiplyScalar(-1),
d.multiplyScalar(.1);
const h = (e, t, o) => {

    const i = [];
    return i.push(e),
    i.push((new THREE.Vector3).addVectors(e, o)),
    i.push((new THREE.Vector3).addVectors(t, o)),
    i.push(t),
    i
};
e.forEach((e => {

    if (e.length % 2  ==  0)
    for (let o = 0, i = e.length; o < i; o  +=  2) t.push(h(e[o], e[o + 1], d));
    else
    for (let o = 0, i = e.length; o + 1 < i; o++) t.push(h(e[o], e[o + 1], d))
}));
for (let e = 0, o = t.length; e < o; e++) THREE.ShapeUtils.isClockWise(t[e])  ||  t[e].reverse()
}
return t
}
_getOpeningProfile(e, t, o, i, n) {

    if (void 0   == =  e) return;
    const r = e.profile,
    a = HSCore.Util.ProfileParser.parse(r);
    let s = [];
    if (a.forEach((e => {

        e.y < .001  &&  s.push(e)
    })), HSCore.Util.Math.isSamePoint(s[0], s[s.length - 1])  &&  s.pop(), s.length  <=  1) return [];
if (s.length > 2) {

    let e = -1 / 0,
    t = 1 / 0,
    o = 0,
    i = 0;
    s.forEach((n => {

        n.x > e  &&  (e = n.x, o = n.y), n.x < t  &&  (t = n.x, i = n.y)
    })),
s = [{

        x: t,
        y: i
    },
{

    x: e,
    y: o
}]
}
3  ! ==   e.swing  &&  2  ! ==   e.swing  ||  (s[s.length - 1].x = -s[s.length - 1].x, s[0].x = -s[0].x);
const l = Math.sqrt((s[0].x - s[s.length - 1].x) * (s[0].x - s[s.length - 1].x) + (s[0].y - s[s.length - 1].y) * (s[0].y - s[s.length - 1].y));
let c = s[s.length - 1],
d = s[0];
c = y(e, {

    x: c.x,
    y: 0
}),
d = y(e, {

    x: d.x,
    y: 0
});
const h = {

    x: (c.x + d.x) / 2,
    y: (c.y + d.y) / 2,
    z: 0,
    rotation: e.rotation
};
let u,
g,
p,
f,
m;

function y(e, t) {

    const o = t.x  ||  0,
    i = t.y  ||  0,
    n = t.z  ||  0,
    r = HSCore.Util.Math.rotatePointCW({

        x: 0,
        y: 0
    }, {

    x: o,
    y: i
}, e.rotation);
return {

    x: e.x + r.x,
    y: e.y + r.y,
    z: e.z + n
}
}
if (null   == =  t  &&  e.canAddPocket()) g = y(h, {

    x: -l * e.XScale / 2,
    y: o / 2
}),
p = y(h, {

    x: -l * e.XScale / 2,
    y: -o / 2
}),
f = y(h, {

    x: l * e.XScale / 2,
    y: o / 2
}),
m = y(h, {

    x: l * e.XScale / 2,
    y: -o / 2
});
else {

    let r = 0;
    t  &&  (r = e.instanceOf(HSConstants.ModelClass.DHole)  ||  !t.instanceOf(HSConstants.ModelClass.NgParametricWindowPocket) ? t.XSize : t.parameters.profileData.profileSizeX),
    ([HSCore.Model.WallFaceType.left, HSCore.Model.WallFaceType.right].includes(n)  ||  e.instanceOf(HSConstants.ModelClass.NgHole))  &&  (g = y(h, {

        x: -l * e.XScale / 2 - r,
        y: o / 2
    }), p = y(h, {

    x: -l * e.XScale / 2 - r,
    y: -o / 2
}), f = y(h, {

x: l * e.XScale / 2 + r,
y: o / 2
}), m = y(h, {

x: l * e.XScale / 2 + r,
y: -o / 2
})),
i.push(g),
i.push(p),
i.push(f),
i.push(m)
}
return void 0  ! ==   g  &&  void 0  ! ==   p  &&  void 0  ! ==   m  &&  void 0  ! ==   f  &&  (u = [g, p, m, f], THREE.ShapeUtils.isClockWise(u)  ||  u.reverse()),
u
}
_getValidHole(e, t, o, i, n) {

    const r = [];
    for (const a in e)
    if (Object.prototype.hasOwnProperty.call(e, a)) {

        const s = e[a];
        let l = null;
        if (HSCore.Util.Math.nearlyEquals(s.z, 0)  &&  i  ! ==   c.MoldingTypeEnum.Cornice) {

            if ((s.instanceOf(HSConstants.ModelClass.NgOpening)  ||  s.instanceOf(HSConstants.ModelClass.DHole))  &&  (l = s.getPocket()), s.instanceOf(HSConstants.ModelClass.NgParametricWindowHole)) {

                let e;
                for (const t in s.parents)
                if (Object.prototype.hasOwnProperty.call(s.parents, a)  &&  (e = s.parents[t], e.instanceOf(HSConstants.ModelClass.NgCornerWindow))) break;
                e  &&  e.showPocket  &&  (l = e.getWindowPockets()[0])
            }
        const e = this._getOpeningProfile(s, l, t, o, n);
        e  &&  r.push(e)
    }
}
return r
}
_getPathIndexOnStructure(e, t, o) {

    if (void 0   == =  e  ||  void 0   == =  t  ||  e.length < 1  ||  t.length  <=  1) return null;
    const i = t[0],
    n = t[1];
    THREE.ShapeUtils.isClockWise(e.concat(e.slice(0, 1)))  ||  e.reverse(),
    e.forEach((e => {

        const t = e;
        return this.moldingType   == =  c.MoldingTypeEnum.Cornice ? t.z = o : t.z = 0, t
    }), this);
const r = e.map((function (e, t) {

    return HSCore.Util.Math.isPointInLineSegment(e, i, n) ? t : void 0
})).filter((function (e) {

return void 0  ! ==   e
}));
if (r.length  <=  1) return r;
const a = r[0];
for (; 1  ! ==   Math.abs(r[0] - r[1]);) {

    const e = r.shift();
    if (r.push(e), r[0]   == =  a) break
}
return r
}
filterHoleForSplittedWallFace(e, t) {

    return e.length  >=  1  &&  void 0  ! ==   e[0]  &&  t  &&  t.length  >=  2 ? e.filter((e => e  &&  e.some((e => {

        const o = HSCore.Util.Math.getPerpendicularIntersect(e, t[0], t[1]);
        return HSCore.Util.Math.isPointInLineSegment(o, t[0], t[1])
    })))) : e
}
pathGenerateForSplittedWallFace(e, t, o, i) {

    const n = e[t[0]],
    r = o.find((t => HSCore.Util.Math.isPointOnPolygon(t, e, .001)));
    if (!r) return;
    const a = [r,
        GeLib.VectorUtils.toTHREEVector3(n)];
    let s,
    l = (t[0] + 1) % e.length;
    const c = new THREE.Line3(o[0], o[1]);
    GeLib.LineUtils.isPointOnLineSegment(GeLib.VectorUtils.toTHREEVector3(e[l]), c)  ||  HSCore.Util.Math.isParallel(o[0], o[1], e[l], n) ? (l = 0   == =  t[0] ? e.length - 1 : t[0] - 1, GeLib.LineUtils.isPointOnLineSegment(GeLib.VectorUtils.toTHREEVector3(e[l]), c)  ||  HSCore.Util.Math.isParallel(o[0], o[1], e[l], n)  ||  (s = e[l])) : s = e[l],
    s  &&  a.push(GeLib.VectorUtils.toTHREEVector3(s)),
    i.wholePaths.push(a.slice(0)),
    i.paths.push(a.slice(0))
}
pathGenerate(e, t, o, i, n, r, a, s) {

    if (!this.wall) return;
    const l = s[0],
    c = s[s.length - 1];
    for (let d = 0; d + 1 < e.length; d++) {

        const h = [],
        u = [];
        if (1   == =  Math.abs(e[d] - e[d + 1])  ||  Math.abs(e[d] - e[d + 1])   == =  t.length - 1) {

            if (e[d] - e[d + 1] < -1  &&  e.reverse(), h.push(t[e[d]]), h.push(t[e[d + 1]]), u.push(t[e[d]]), u.push(t[e[d + 1]]), this._isPointsOnSamePolygon(h[0], h[h.length - 1], o)) continue;
            if (n   == =  HSCore.Model.WallFaceType.left) {

                if (!this._isPointOnDoor(h[0], i)  &&  !HSCore.Util.Math.isSamePoint(h[0], l)) {

                    const i = t[(e[d] - 1 + t.length) % t.length];
                    if (this._isPointOnPolygons(i, o)) this._isPointOnFlue(h[0], a);
                    else {

                        h.splice(0, 0, i),
                        u.splice(0, 0, i);
                        const o = this.wall.getFaces(HSCore.Model.WallFaceType.right),
                        n = Object.values(o)[0].getMolding("baseboard");
                        if (n) {

                            n.dirtyGeometry();
                            const o = ((e[d] - 1 + t.length) % t.length - 1 + t.length) % t.length;
                            u.splice(0, 0, t[o])
                        }
                }
        }
    if (!this._isPointOnDoor(h[h.length - 1], i)  &&  !HSCore.Util.Math.isSamePoint(h[h.length - 1], c)) {

        const i = t[(e[d + 1] + 1) % t.length];
        if (this._isPointOnPolygons(i, o)) this._isPointOnFlue(h[h.length - 1], a);
        else {

            h.push(i),
            u.push(i);
            const o = this.wall.getFaces(HSCore.Model.WallFaceType.right),
            n = Object.values(o)[0].getMolding("baseboard");
            if (n) {

                n.dirtyGeometry();
                const o = ((e[d + 1] + 1) % t.length + 1) % t.length;
                u.push(t[o])
            }
    }
}
} else if (n   == =  HSCore.Model.WallFaceType.right) {

if (!this._isPointOnDoor(h[0], i)  &&  !HSCore.Util.Math.isSamePoint(h[0], l)) {

    const i = t[(e[d] - 1 + t.length) % t.length];
    if (!this._isPointOnPolygons(i, o)) {

        u.splice(0, 0, i);
        const o = this.wall.getFaces(HSCore.Model.WallFaceType.left),
        n = Object.values(o)[0].getMolding("baseboard");
        if (n) {

            n.dirtyGeometry();
            const o = ((e[d] - 1 + t.length) % t.length - 1 + t.length) % t.length;
            u.splice(0, 0, t[o])
        }
}
}
if (!this._isPointOnDoor(h[h.length - 1], i)  &&  !HSCore.Util.Math.isSamePoint(h[h.length - 1], c)) {

    const i = t[(e[d + 1] + 1) % t.length];
    if (!this._isPointOnPolygons(i, o)) {

        u.push(i);
        const o = this.wall.getFaces(HSCore.Model.WallFaceType.left),
        n = Object.values(o)[0].getMolding("baseboard");
        if (n) {

            n.dirtyGeometry();
            const o = ((e[d + 1] + 1) % t.length + 1) % t.length;
            u.push(t[o])
        }
}
}
}
r.paths.push(h),
r.wholePaths.push(u)
} else HSCore.Util.Math.isSamePoint(s[0], t[e[d]])  &&  HSCore.Util.Math.isSamePoint(s[s.length - 1], t[e[d + 1]])  &&  (r.paths.push([l, c]), r.wholePaths.push([l, c]))
}
}
_findIndex(e, t) {

    if (e.length  <=  1) return;
    let o,
    i;
    for (let n = 0; n < t.length; n++) {

        const r = t[n];
        for (let t = 0; t < r.length; t++) HSCore.Util.Math.isSamePoint(e[0], r[t])  &&  (o = [n, t]),
        HSCore.Util.Math.isSamePoint(e[e.length - 1], r[t])  &&  (i = [n, t])
    }
return void 0   == =  o  &&  (o = i),
void 0   == =  i  &&  (i = o),
void 0  ! ==   o  ||  void 0  ! ==   i ? [o,
    i] : void 0
}
_findFirstLastPointIndex(e, t) {

    if (e.length  <=  1) return;
    let o,
    i;
    const n = e[0],
    r = e[e.length - 1];
    for (let e = 0; e < t.length; e++) {

        const a = t[e];
        for (let t = 0; t < a.length; t++) {

            const s = a[t];
            HSCore.Util.Math.isSamePoint(n, s)  &&  (o = {

                pathIndex: e,
                pointIndex: t,
                point: s
            }),
        HSCore.Util.Math.isSamePoint(r, s)  &&  (i = {

            pathIndex: e,
            pointIndex: t,
            point: s
        })
}
}
return o  ||  i ? {

    first: o,
    last: i
} : void 0
}
_getArcWallWholeMoldingPaths(e, t, o, i, n, r) {

    var a,
    s;

    function d(e) {

        return new THREE.Vector3(e.x, e.y, r)
    }
const h = n   == =  HSCore.Model.WallFaceType.right,
u = t.radius - t.width / 2,
g = t.radius + t.width / 2,
p = GeLib.VectorUtils.toTHREEVector3(t.from);
let f = o.slice(0, 1);
const m = o.slice(o.length - 1, o.length),
y = t.center,
_ = (new THREE.Vector2).subVectors(o[0], y).length(),
C = {

    center: y,
    radius: _,
    clockwise: h ? !t.clockwise : t.clockwise
};
f[0].arcInfo = C;
const S = this.entity.type;
if ([HSCore.Model.WallFaceType.left, HSCore.Model.WallFaceType.right].includes(n)) {

    e = Object.values(t.openings).filter((function (e) {

        return HSCore.Util.Math.nearlyEquals(e.z, 0)  &&  S  ! ==   c.MoldingTypeEnum.Cornice
    })).map((function (e) {

    const o = e.profile,
    i = HSCore.Util.ProfileParser.parse(o).reduce((function (e, t) {

        return HSCore.Util.Math.nearlyEquals(t.y, 0)  &&  (e.max = Math.max(e.max, t.x), e.min = Math.min(e.min, t.x)), e
    }), {

    max: -1 / 0,
    min: 1 / 0
}),
n = (new THREE.Vector2).subVectors(e, y).normalize(),
r = n.clone().multiplyScalar(u).add(y),
a = n.clone().multiplyScalar(g).add(y);
return {

    from: [r.clone().rotateAround(y, i.min * e.XScale / u), a.clone().rotateAround(y, i.min * e.XScale / g)],
    to: [r.clone().rotateAround(y, i.max * e.XScale / u), a.clone().rotateAround(y, i.max * e.XScale / g)],
    pos: GeLib.ArcUtils.createArcFromPoints(p, (new THREE.Vector3).copy(e), y, t.radius, t.clockwise).getLength()
}
})).sort((function (e, t) {

return h ? t.pos - e.pos : e.pos - t.pos
})).reduce((function (e, t) {

if (h) {

    const e = t.to.slice(1);
    t.to = t.from.slice(1), t.from = e
}
const o = l.GeometryUtil.getPoints(f.concat(t.from.map(GeLib.VectorUtils.toTHREEVector3)), !1).map(d);
return f = t.to.map(GeLib.VectorUtils.toTHREEVector3), f[0].arcInfo = C, f.reverse(), e.paths.push(o), e.wholePaths.push(o), e
}), {

paths: [],
wholePaths: []
});
const n = l.GeometryUtil.getPoints(f.concat(m), !1).map(d);
e.paths.push(n),
e.wholePaths.push(n.slice(0));
const r = {

    prev: null   == =  (a = i.wallFaceInfo)  ||  void 0   == =  a ? void 0 : a.prev,
    next: null   == =  (s = i.wallFaceInfo)  ||  void 0   == =  s ? void 0 : s.next
},
_ = r.prev  ||  void 0,
P = r.next  ||  void 0;
if (_  &&  _.getMolding(this.moldingType)) {

    const t = e.wholePaths.find((function (e) {

        return HSCore.Util.Math.isSamePoint(e[0], o[0])
    }));
if (t) {

    const e = this._getMoldingPath(_),
    o = e[e.length - 2];
    t.splice(0, 0, o)
}
}
if (P  &&  P.getMolding(this.moldingType)) {

    const t = e.wholePaths.find((function (e) {

        return HSCore.Util.Math.isSamePoint(e[e.length - 1], o[o.length - 1])
    }));
if (t) {

    const e = this._getMoldingPath(P)[1];
    t.push(e)
}
}
} else (e = {

paths: [],
wholePaths: []
}).paths.push(o.map(d)),
e.wholePaths.push(o.map(d));
return e
}
_getGeneralWallMoldingPaths(e, t, o, i, n, r, a) {

    if ("left"   == =  o  ||  "right"   == =  o)
    if (t.length  >=  1  &&  void 0  ! ==   t[0]) {

        let s = HSCore.Util.Collision.ClipPolygon(i, t, {

            operation: HSCore.Util.Collision.ClipType.diff
        });
    s = HSCore.Util.Collision.FixPolygon(s, 1e-4, {

        miterLimit: .02,
        arcTolerance: .01
    });
for (let t = 0; t < s.length; t++) {

    const i = s[t].slice(0),
    l = this._getPathIndexOnStructure(i, n, a);
    1   == =  l.length ? this.pathGenerateForSplittedWallFace(i, l, n, e) : (i.length > 4  ||  l[0] - l[1]  !=  -1  &&  l.reverse(), this.pathGenerate(l, i, r._featureWall, r._doorpoint, o, e, r._objectonWall, n))
}
} else if (r._featureWall.length  >=  1)
for (let t = 0; t < i.length; t++) {

    const s = i[t].slice(0),
    l = this._getPathIndexOnStructure(s, n, a);
    this.pathGenerate(l, s, r._featureWall, r._doorpoint, o, e, r._objectonWall, n)
}
}
_getContentsOnWall() {

    if (!this.wall) return [];
    const e = Object.values(this.wall.contents);
    return [...(this.wall.parent  &&  this.wall.parent.contents ? Object.values(this.wall.parent.contents) : []).filter((e => e.getHost()   == =  this.wall  ||  this.wall.faceList.includes(e.getHost()))),
        ...e]
}
_getObjectsOnWall(e, t, o, i, n, r) {

    const a = [];
    let s = [];
    const l = this._getContentsOnWall();
    for (const e of l) a.push(e.id);
    for (let o = 0; o < a.length; o++)
    if (a[o].contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFeaturewall)  &&  a[o] instanceof HSCore.Model.CustomizedModel  &&  ("inner"   == =  i  ||  "outer"   == =  i))
    if (this.moldingType   == =  c.MoldingTypeEnum.Cornice) {

        if (HSCore.Util.Math.nearlyEquals(a[o].ZLength + a[o].z, n)  ||  a[o].ZLength + a[o].z > n) {

            const i = this._getObjectProfile(a[o]);
            for (let o = 0; o < i.length; o++) void 0  ! ==   i[o]  &&  (e.push(i[o]), t.object.push(i[o]), t.desc.push(void 0))
        }
} else if (this.moldingType   == =  c.MoldingTypeEnum.Baseboard  &&  HSCore.Util.Math.nearlyEquals(a[o].z, 0)) {

const i = this._getObjectProfile(a[o]);
for (let o = 0; o < i.length; o++) void 0  ! ==   i[o]  &&  (e.push(i[o]), t.object.push(i[o]), t.desc.push(void 0))
}
return e.length < 1 ? s.push(o) : (s = HSCore.Util.Collision.ClipPolygon([o], e, {

    operation: HSCore.Util.Collision.ClipType.union
}), s = HSCore.Util.Collision.FixPolygon(s, -1e-4, {

miterLimit: .02,
arcTolerance: .01
})),
s
}
_buildMitreWebCadDocument() {

    const e = this.entity.sweepPaths;
    if (0   == =  e.length) return;
    const t = e.map((e => e.discrete().map((e => new THREE.Vector3(e.x, e.y, e.z))))),
    o = this.entity.material.dump()[0],
    i = {

        paths: t,
        wholePaths: t
    },
n = Object.create(this.entity, {

    material: {

        get: () => o,
        set() {

        }
},
bKeepProfileCordinate: {

    get: () => !0
},
dirType: {

    get: () => 1
}
});
n.getPaths = function () {

    return i.paths
},
n.getWholePaths = function () {

    return i.wholePaths
},
this._molding = new r.GeometryMolding(n, void 0),
this._molding.update()
}
_buildStructureMoldingWebCadDocument() {

    const e = this.entity.getHost();
    if (!(this.face  &&  e instanceof HSCore.Model.Face)) return;
    const t = this.entity.type,
    o = this.entity.sweepPath;
    if (0   == =  o.length) return;
    const i = o.map((e => e.discrete().map((e => new THREE.Vector3(e.x, e.y, e.z))))),
    n = this.face.parent,
    a = [];
    n  &&  n instanceof HSCore.Model.Layer  &&  n.forEachFace((e => {

        Object.values(e.moldings).forEach((e => e  &&  e.forEach((e => {

            e  ! ==   this.entity  &&  e instanceof HSCore.Model.WallMolding  &&  e.type   == =  t  &&  a.push(e)
        }))))
}));
const s = [];
for (const e of a) {

    const t = e.sweepPath;
    t.forEach((t => t.userData = {

        molding: e
    })),
s.push(...t)
}
const l = [];
for (let e = 0; e < i.length; e++) {

    l.push(i[e].map((e => e.clone())));
    let t = i[e][0].clone(),
    o = i[e][i[e].length - 1].clone();
    const n = 0   == =  e ? void 0 : i[e - 1],
    r = n ? n[n.length - 1] : void 0,
    a = e   == =  i.length - 1 ? void 0 : i[e + 1],
    c = a ? a[0] : void 0;
    if (r  &&  r.distanceTo(t) < 1e-6) {

        const o = n[n.length - 2];
        l[e].unshift(new THREE.Vector3(o.x, o.y, o.z)),
        t = o
    }
if (c  &&  c.distanceTo(o) < 1e-6) {

    const t = a[1];
    l[e].push(new THREE.Vector3(t.x, t.y, t.z)),
    o = t
}
for (const i of s) {

    const n = i.discrete(),
    r = i.getStartPt();
    if (i.getEndPt().distanceTo(t) < 1e-6) {

        const t = n[n.length - 2],
        o = new THREE.Vector3(t.x, t.y, t.z);
        l[e][0].equals(o)  ||  l[e].unshift(o)
    } else if (r.distanceTo(o) < 1e-6) {

    const t = n[1],
    o = new THREE.Vector3(t.x, t.y, t.z);
    l[e][l[e].length - 1].equals(o)  ||  l[e].push(o)
}
}
}
const c = this.entity.material.dump()[0],
d = {

    paths: o.map((e => e.discrete().map((e => new THREE.Vector3(e.x, e.y, e.z))))),
    wholePaths: l
},
h = Object.create(this.entity, {

    material: {

        get: () => c,
        set() {

        }
},
bKeepProfileCordinate: {

    get: () => !0
},
dirType: {

    get: () => 1
}
});
h.getPaths = function () {

    return d.paths
},
h.getWholePaths = function () {

    return d.wholePaths
},
this._molding = new r.GeometryMolding(h, void 0),
this._molding.update()
}
_buildWebCadDocument() {

    var e,
    t;
    const o = this.entity.getHost();
    if (!(o instanceof HSCore.Model.Face)) return;
    if (!this.wall) return;
    const i = this.wall,
    n = i.getFaceType(o),
    a = this.entity.type;
    let s = 0;
    if (a   == =  HSCore.Model.MoldingTypeEnum.Cornice) {

        s = i.height3d - (this.entity.offset  ||  0);
        const e = i.getUniqueParent();
        e  &&  i.height3d > e.height  &&  (s = e.height - (this.entity.offset  ||  0))
    }
const l = this._getMoldingPath(o);
if (!l  ||  l.length < 1) return;
this._initDistances(HSCore.Util.ProfileParser.parse(this.entity.profile));
const c = this.entity.material.dump()[0];
let d = {

    paths: [],
    wholePaths: []
};
const h = Object.create(this.entity, {

    material: {

        get: () => c,
        set() {

        }
},
bKeepProfileCordinate: {

    get: () => !0
},
dirType: {

    get: () => 1
}
});
if (h.getPaths = function () {

    return d.paths
}, h.getWholePaths = function () {

return d.wholePaths
}, HSCore.Util.Wall.isArcWall(i)) return d = this._getArcWallWholeMoldingPaths(d, i, l, o, n, s),
this._molding = new r.GeometryMolding(h, void 0),
void this._molding.update();
const u = this._getWholePathForOpening(i, l, n, s, a);
if (!u) return;
if (u.paths.length > 0) d.paths = u.paths;
else {

    const e = l.map((e => e.clone()));
    d.paths.push(e)
}
if (u.wholePaths.length > 0) d.wholePaths = u.wholePaths;
else {

    const e = l.map((e => e.clone()));
    d.wholePaths.push(e)
}
const g = {

    prev: null   == =  (e = o.faceInfo)  ||  void 0   == =  e ? void 0 : e.prev,
    next: null   == =  (t = o.faceInfo)  ||  void 0   == =  t ? void 0 : t.next
},
p = HSCore.Doc.getDocManager().geometryManager.entityId2GeomObject.get(o.id);
"baseboard"   == =  this.moldingType  &&  p.ignoredneighbourFaces  &&  (g.prev  &&  p.ignoredneighbourFaces.has(g.prev)  &&  (g.prev = void 0), g.next  &&  p.ignoredneighbourFaces.has(g.next)  &&  (g.next = void 0)),
void 0  ! ==   g.prev  &&  this._updatePathBasedOnNeighbour(d, g, !0, a, s),
void 0  ! ==   g.next  &&  this._updatePathBasedOnNeighbour(d, g, !1, a, s);
const f = e => new THREE.Vector3(e.x, e.y, s);
for (let e = 0; e < d.paths.length; e++) d.paths[e] = d.paths[e].map(f);
for (let e = 0; e < d.wholePaths.length; e++) d.wholePaths[e] = d.wholePaths[e].map(f);
this._molding = new r.GeometryMolding(h, void 0),
this._molding.update()
}
_findCandidateIndexForWholePath(e, t) {

    if (!e  ||  !e.length  ||  !t) return -1;
    let o = -1;
    for (let i = 0, n = e.length; i < n; i++) {

        const n = e[i];
        if (!n  ||  !n.length) continue;
        const r = n[0],
        a = n[n.length - 1];
        if (GeLib.VectorUtils.isPointEqual(t, r, .001)  &&  (o = i), -1  ! ==   o) break;
        if (GeLib.VectorUtils.isPointEqual(t, a, .001)  &&  (o = i), -1  ! ==   o) break
    }
return o
}
_updatePathBasedOnNeighbour(e, t, o, i, n) {

    if (!this.face) return;
    const r = o ? t.prev : t.next;
    if (!r) return;
    if (!r.getMolding(i)) return;
    const a = r.getMaster();
    if (!a) return;
    const s = a.getFaceType(r),
    l = this._getMoldingPath(r),
    c = this._getWholePathForOpening(a, l, s, n, i);
    if (!c) return;
    let d = -1;
    if (!r.faceInfo  ||  !this.face.faceInfo) return;
    const {

        curve: h
    } = this.face.faceInfo,
{

    curve: u
} = r.faceInfo;
if (!h  ||  !u) return;
let g = h.getStartPt();
g.equals(u.getStartPt())  ||  g.equals(u.getEndPt())  ||  (g = h.getEndPt());
const p = new THREE.Vector3(g.x, g.y, 0);
let f = this._findCandidateIndexForWholePath(c.wholePaths, p),
m = 0;
if (o) {

    m = c.wholePaths.length - 1;
    const t = c.wholePaths[-1  ! ==   f ? f : m];
    if (d = this._findCandidateIndexForWholePath(e.wholePaths, p), t) {

        f = -1  ! ==   d  &&  d  ||  0;
        const o = function (e, t) {

            const o = e.findIndex((e => HSCore.Util.Math.isSamePoint(e, t, .001)));
            if (!(o < 0)) return o  >=  1 ? e[o - 1] : void 0
        }(t, p);
    o  &&  e.wholePaths[f].unshift(o)
} else
for (let t = 0, o = l.length; t < o; t++) {

    const i = l[o - t - 1],
    n = new THREE.Vector3(i.x, i.y, 0);
    if (!GeLib.VectorUtils.isPointEqual(p, n, .001)) {

        f = -1  ! ==   d ? d : e.wholePaths.length - 1,
        e.wholePaths[f].unshift(i);
        break
    }
}
} else {

const t = c.wholePaths[-1  ! ==   f ? f : m];
if (d = this._findCandidateIndexForWholePath(e.wholePaths, p), t) {

    f = -1  ! ==   d  &&  d  ||  0;
    const o = function (e, t) {

        const o = e.findIndex((e => HSCore.Util.Math.isSamePoint(e, t, .001)));
        if (!(o < 0)) return o + 1 < e.length ? e[o + 1] : void 0
    }(t, p);
o  &&  e.wholePaths[f].push(o)
} else
for (let t = 0, o = l.length; t < o; t++) {

    const o = new THREE.Vector3(l[t].x, l[t].y, 0);
    if (!GeLib.VectorUtils.isPointEqual(p, o, .001)) {

        f = -1  ! ==   d ? d : 0,
        e.wholePaths[f].push(l[t]);
        break
    }
}
}
}
_clipBottomFaceOutline(e, t) {

    if (!t  ||  2  ! ==   t.length  ||  !e  ||  4  ! ==   e.length) return e;
    const o = e.filter((e => !HSCore.Util.Math.isPointInLine(e, t[0], t[1], .001)));
    if (2  ! ==   o.length) return e;
    const i = [];
    return i.push(t[0]),
    i.push(t[1]),
    i.push(HSCore.Util.Math.getPerpendicularIntersect(t[1], o[0], o[1])),
    i.push(HSCore.Util.Math.getPerpendicularIntersect(t[0], o[0], o[1])),
    i
}
_getWholePathForOpening(e, t, o, i, n) {

    if (!t  ||  0   == =  t.length) return;
    const r = this._clipBottomFaceOutline(e.geometry, t);
    if (!this.face) return;
    const a = HSCore.Doc.getDocManager().geometryManager.entityId2GeomObject.get(this.face.id);
    if (a  &&  a.fixedPointToUnchangedPoint)
    for (const e of r)
    for (const [t, o] of a.fixedPointToUnchangedPoint) HSCore.Util.Math.isSamePoint(t, e)  &&  (e.x = o.x, e.y = o.y);
    let s = [];
    const l = [];
    let c = [];
    const d = [],
    h = {

        object: [],
        desc: []
    };
s = this._getObjectsOnWall(l, h, r, o, i, n),
c = this._getValidHole(e.openings, e.width, d, n, o),
c = this.filterHoleForSplittedWallFace(c, t);
const u = {

    _featureWall: l,
    _doorpoint: d,
    _objectonWall: h
},
g = {

    paths: [],
    wholePaths: []
};
return this._getGeneralWallMoldingPaths(g, c, o, s, t, u, i),
(c.length  >=  1  ||  u._featureWall.length  >=  1)  &&  g.paths.length < 1 ? void 0 : g
}
_getMoldingPath(e) {

    var t;
    if (!e) return [];
    const o = null   == =  (t = e.faceInfo)  ||  void 0   == =  t ? void 0 : t.curve,
    i = e.getUniqueParent();
    if (o  &&  i instanceof h.Layer) {

        const e = o.getStartPt(),
        t = o.getEndPt(),
        n = [new THREE.Vector3(t.x, t.y, i.height),
            new THREE.Vector3(e.x, e.y, i.height)];
        return this.moldingType   == =  c.MoldingTypeEnum.Baseboard  &&  n.reverse(),
        n
    }
const n = e.wirePath.outer.map((e => {

    const t = e.getStartPt();
    return new THREE.Vector3(t.x, t.y, t.z)
}));
if (!n  ||  n.length < 4) return [];
let r = 0;
r = this.moldingType   == =  c.MoldingTypeEnum.Baseboard ? 0 : Math.max(...e.wirePath.outer.map((e => e.getStartPt())).map((e => e.z)));
const a = n.filter((e => HSCore.Util.Math.nearlyEquals(e.z, r, .001)));
return this.moldingType   == =  c.MoldingTypeEnum.Baseboard  &&  a.reverse(),
a.length > 1 ? [a[0],
    a[a.length - 1]] : []
}
_WholePathUpdateForWallBoard(e, t, o) {

    var i,
    n;
    const r = {

        prev: null   == =  (i = o.faceInfo)  ||  void 0   == =  i ? void 0 : i.prev,
        next: null   == =  (n = o.faceInfo)  ||  void 0   == =  n ? void 0 : n.next
    },
a = r  &&  r.prev ? r.prev : void 0,
s = r  &&  r.next ? r.next : void 0;
if (0   == =  e.wholePaths.length) {

    const i = this._getMoldingPath(o);
    e.wholePaths.push(i),
    e.paths.push(t)
}
const l = (e, t) => !(!e  ||  e.length < 2  ||  !t  ||  t.length < 2)  &&  HSCore.Util.Math.isSameLine(e[0], e[e.length - 1], t[0], t[t.length - 1]),
c = e.wholePaths;
if (a  &&  a.getMolding(this.moldingType)) {

    const e = this._getMoldingPath(a);
    if (!l(e, t)) {

        const t = this._findFirstLastPointIndex(e, c);
        if (t  &&  t.last) {

            const o = t.last.point,
            i = e[0],
            n = new THREE.Vector3(i.x, i.y, o.z);
            c[t.last.pathIndex].splice(0, 0, n)
        }
}
}
if (s  &&  s.getMolding(this.moldingType)) {

    const e = this._getMoldingPath(s);
    if (!l(e, t)) {

        const t = this._findFirstLastPointIndex(e, c);
        if (t  &&  t.first) {

            const o = t.first.point,
            i = e[e.length - 1],
            n = new THREE.Vector3(i.x, i.y, o.z);
            c[t.first.pathIndex].push(n)
        }
}
}
}
_buildWebCadDocumentForWallBoard() {

    if (!this.face) return;
    const e = this.face;
    let t = this._getMoldingPathForWallboard(e);
    if (!t  ||  t.length < 1) return;
    this._initDistances(HSCore.Util.ProfileParser.parse(this.entity.profile));
    const o = this.entity.material.dump()[0],
    i = this._getProfileDistance();
    o.tileSize_x = (o.tileSize_x  ||  1) * i / (o.tileSize_y  ||  1),
    o.tileSize_y = i;
    const n = {

        paths: [],
        wholePaths: []
    },
a = Object.create(this.entity, {

    material: {

        get: () => o,
        set() {

        }
},
bKeepProfileCordinate: {

    get: () => !0
},
dirType: {

    get: () => 1
}
});
a.getPaths = function () {

    return n.paths
},
a.getWholePaths = function () {

    return n.wholePaths
},
n.paths = JSON.parse(JSON.stringify(t)),
n.wholePaths = t,
t = this._getMoldingPath(e),
this._WholePathUpdateForWallBoard(n, t, e),
this._molding = new r.GeometryMolding(a, void 0),
this._molding.update()
}
_getMoldingPathForWallboard(e) {

    if (!this.face) return;
    const t = this._getMoldingPath(e);
    if (!t  ||  t.length < 2) return;
    const o = [],
    i = [];
    if (this._getContentsOnWall().forEach((e => {

        if (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)) {

            const t = e.getHost();
            t  &&  t   == =  this.face  &&  o.push(e)
        } else e instanceof HSCore.Model.CustomizedModel  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFeaturewall)  &&  i.push(e)
})), 0   == =  o.length) return;
const n = function () {

    const e = GeLib.VectorUtils.toTHREEVector3(t[0]),
    o = GeLib.VectorUtils.toTHREEVector3(t[1]).clone().sub(e);
    return function (t) {

        const i = (t = GeLib.VectorUtils.toTHREEVector3(t)).clone().sub(e);
        return o.dot(i) / o.dot(o)
    }
}(),
r = function () {

    const e = GeLib.VectorUtils.toTHREEVector3(t[0]),
    o = GeLib.VectorUtils.toTHREEVector3(t[1]);
    return function (t) {

        const i = e.clone().multiplyScalar(1 - t.len).add(o.clone().multiplyScalar(t.len));
        return i.z = t.posZ,
        i
    }
}(),
a = this._getWallBoardPaths(n, o);
let s = [],
l = [];
for (const e of o) {

    const o = this._getMoldingPosZ(e),
    r = this._getOpeningPaths(this.face.openings, n, o, this.face),
    a = this._getCustomizedModelPaths(i, n, t, o);
    s = s.concat(r),
    l = l.concat(a)
}
s = s.concat(l);
const c = function (e, t) {

    return function (e, t) {

        let o = e;
        return t.forEach((e => {

            o = function (e, t) {

                let o = [];
                return e.forEach((e => {

                    o = o.concat(function (e, t) {

                        const o = e[0].posZ,
                        i = e[1].posZ;
                        if (o  ! ==   i) return [];
                        const n = t.map((function (e) {

                            return {

                                len: e,
                                posZ: o
                            }
                    }));
                return e[0].len < n[0].len  &&  n[1].len < e[1].len ? [
                    [e[0], n[0]],
                    [n[1], e[1]]
                ] : n[1].len  <=  e[0].len  ||  e[1].len  <=  n[0].len ? [e] : n[0].len  <=  e[0].len  &&  n[1].len < e[1].len ? [
                [n[1], e[1]]
            ] : e[0].len < n[0].len  &&  e[1].len  <=  n[1].len ? [
            [e[0], n[0]]
        ] : []
}(e, t))
})), o
}(o, e)
})),
o
}(t, e).map((e => [r(e[0]), r(e[1])]))
}(s, a);
return this._cutSegementsByParametricOpening(c, e)
}
_cutSegementsByParametricOpening(e, t) {

    if (0   == =  e.length) return e;
    if (0   == =  t.parametricOpenings.length) return e;
    const o = [];
    if (t.parametricOpenings.forEach((e => {

        const i = HSCore.Doc.getDocManager().geometryManager.entityId2GeomObject.get(e.ID);
        if (!i) return;
        const n = i.getOpeningOuter(t);
        if (!n  ||  n.points.length < 3) return;
        const r = new u.Loop(n.points.map((e => t.surfaceObj.getVector2(e))));
        r.isAnticlockwise()  ||  r.reverse(), o.push(r)
    })), 0   == =  o.length) return e;
const i = [];
return e.forEach((e => {

    const n = t.surfaceObj.getVector2(new u.Vector3(e[0])),
    r = t.surfaceObj.getVector2(new u.Vector3(e[1])),
    a = new u.PolyCurve([n, r]);
    u.MathAlg.BoolOperate2d.polylineDifference(a, o, !0).forEach((e => {

        e.getAllCurves().forEach((e => {

            const o = t.surfaceObj.getVector3(e.getStartPt()),
            n = t.surfaceObj.getVector3(e.getEndPt());
            i.push([new THREE.Vector3(o.x, o.y, o.z), new THREE.Vector3(n.x, n.y, n.z)])
        }))
}))
})),
i
}
_getMoldingPosZ(e) {

    let t = 0;
    const o = this.entity  &&  this.entity.metadata  &&  this.entity.metadata.heightOffset ? this.entity.metadata.heightOffset / 100 : 0;
    return this.moldingType   == =  c.MoldingTypeEnum.WallBoardWaistLine  &&  (t = e.ZSize + e.z - o),
    t
}
_getMergePaths(e) {

    const t = e => Object.assign({
    }, e),
o = e.length;
if (o  <=  0) return [];
let [i,
    n] = e[0].map((function (e) {

    return t(e)
}));
const r = [
    [i,
        n]
];
for (let a = 1; a < o; a++) {

    if ([i, n] = e[a].map((function (e) {

        return t(e)
    })), void 0   == =  i.len  ||  void 0   == =  n.len) continue;
const o = r[r.length - 1][1];
Math.abs(o.len - i.len)  <=  this.DISTANCE_TOLERENCE  &&  Math.abs(o.posZ - i.posZ)  <=  this.DISTANCE_TOLERENCE ? o.len = n.len : r.push([i, n])
}
return r
}
_getWallBoardPaths(e, t) {

    function o(e, t) {

        const o = t.x  ||  0,
        i = t.y  ||  0,
        n = t.z  ||  0,
        r = HSCore.Util.Math.rotatePointCW({

            x: 0,
            y: 0
        }, {

        x: o,
        y: i
    }, e.rotation);
return {

    x: e.x + r.x,
    y: e.y + r.y,
    z: e.z + n
}
}
let i = [],
n = {
},
r = {
};
return t.forEach((t => {

    const a = t.XLength * t.XScale,
    s = t.YLength * t.YScale,
    l = t.ZLength * t.ZScale,
    c = {

        x: t.x,
        y: t.y,
        z: t.z,
        rotation: t.rotation
    };
n = o(c, {

    x: -a / 2,
    y: s / 2,
    z: l / 1
}), r = o(c, {

x: a / 2,
y: s / 2,
z: l / 1
});
let d = e(n),
h = e(r);
const u = this._getMoldingPosZ(t);
if (d > h) {

    const e = d;
    d = h, h = e
}
h > 1 ? h = 1 : h  <=  0  &&  (h = void 0), d < 0 ? d = 0 : d  >=  1  &&  (d = void 0), void 0  ! ==   d  &&  void 0  ! ==   h  &&  i.push([{

        len: d,
        posZ: u
    }, {

    len: h,
    posZ: u
}])
})),
i = i.sort(((e, t) => {

    const o = e[0].len - t[0].len;
    return Math.abs(o)  <=  this.DISTANCE_TOLERENCE ? -1 : e[0].len - t[0].len
})),
this._getMergePaths(i)
}
_calculateTransform(e, t) {

    const o = (new THREE.Vector2).addVectors(e, t).multiplyScalar(.5),
    i = (new THREE.Vector2).subVectors(t, e),
    n = i.length(),
    r = Math.atan2(i.y, i.x);
    return {

        position: {

            x: o.x,
            y: o.y
        },
    length: n,
    rotation: r
}
}
_initDistances(e) {

    for (let t = 0, o = e.length - 1; t < o; t++) {

        const o = e[t],
        i = e[t + 1],
        n = Math.hypot((i.y - o.y) * this.entity.height, (i.x - o.x) * this.entity.thickness);
        this._distances[t] = n
    }
}
_getProfileDistance() {

    return this._distances.reduce((function (e, t) {

        return e + t
    }), 0)
}
_getOpeningPaths(e, t, o, i) {

    const n = [];
    return e.forEach((e => {

        const r = this._getOpeningPath(e, t, o, i);
        r  &&  n.push(r)
    })),
n
}
_getOpeningPath(e, t, o, i) {

    const n = l.GeometryUtil.getOpeningLoop(e, i);
    if (!n) return;
    n.push(n[0]);
    const r = o - e.z,
    a = [];
    for (let e = 0, t = n.length - 1; e < t; e++) {

        const t = n[e],
        o = n[e + 1];
        if (o.y   == =  r) a.push(o);
        else if (t.y  <=  r  &&  o.y > r  ||  t.y  >=  r  &&  o.y < r) {

            const e = (r - t.y) / (o.y - t.y),
            i = t.x * (1 - e) + o.x * e;
            a.push(new THREE.Vector2(i, r))
        }
}
if (a.length < 2) return;

function s(e, t) {

    const o = t.x  ||  0,
    i = t.y  ||  0,
    n = HSCore.Util.Math.rotatePointCW({

        x: 0,
        y: 0
    }, {

    x: o,
    y: 0
}, e.rotation);
return {

    x: e.x + n.x,
    y: e.y + n.y,
    z: e.z + i
}
}
a.sort(((e, t) => e.x - t.x));
let c = a[0],
d = a[a.length - 1];
c = s(e, c),
d = s(e, d);
let h = t(c),
u = t(d);
if (h > u) {

    const e = h;
    h = u,
    u = e
}
return [h,
    u]
}
_getCustomizedModelPaths(e, t, o, i) {

    const n = [(new THREE.Vector3).copy(o[0]),
        (new THREE.Vector3).copy(o[1])];
    n[0].z  +=  i,
    n[1].z  +=  i;
    const r = [];
    return e.forEach((e => {

        const o = this._getCustomizedModelPath(e, n);
        o  &&  o.length  &&  o.forEach((e => {

            if (!e  ||  e.length  <=  1) return;
            const o = (new THREE.Vector3).subVectors(e[0], n[0]).length(),
            i = (new THREE.Vector3).subVectors(e[1], n[1]).length();
            if (GeLib.MathUtils.nearlyEqual(o, i)) return;
            const a = o > i ? e[0] : e[1],
            s = o > i ? e[1] : e[0];
            let l = t(a),
            c = t(s);
            if (l > c) {

                const e = l;
                l = c, c = e
            }
        r.push([l, c])
    }))
})),
r
}
_getCustomizedModelPath(e, t) {

    const o = [],
    i = e.getPathsCoplanarWithWall(this.wall);
    if (!i  ||  !i.length) return;
    let n = [];
    return i.forEach((e => {

        const i = e[0],
        r = new THREE.Line3(t[0], t[1]);
        n = [];
        for (let e = 0, t = i.length; e + 1 < t; e++) {

            const t = new THREE.Line3(i[e], i[e + 1]),
            o = GeLib.LineUtils.getIntersectionInfo(r, t, !1);
            !o  ||  "between"  ! ==   o.positionType2  &&  "start"  ! ==   o.positionType2  &&  "end"  ! ==   o.positionType2  ||  n.push(o.intersect)
        }
    o.push(n)
})),
o
}
}
t.WallMolding = g
}
