/**
 * Module: BigXY
 * Original ID: 86998
 * Exports: ProjectionHelper, BigXY
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ProjectionHelper = t.BigXY = void 0;
const i = o(81711),
n = o(55256);
class r {

    constructor(e, t) {

        this._x = e,
        this._y = t
    }
get x() {

    return this._x
}
set x(e) {

    this._x = e
}
get X() {

    return this._x
}
set X(e) {

    this._x = e
}
get y() {

    return this._y
}
set y(e) {

    this._y = e
}
get Y() {

    return this._y
}
set Y(e) {

    this._y = e
}
}
t.BigXY = r;
class a {

    export2DProjection(e, t, o) {

        t = t  ||  a.xyPlane;
        let s = [];
        for (const n of e) {

            const e = i.Continuous.ContinuousUtil.getAllInteractiveFaces(n);
            for (const i of e.faces)
            if (!(o.facetag  &&  i.tag  ! ==   o.facetag  ||  o.excludeFaceTags  &&  o.excludeFaceTags.some((e => e   == =  i.tag))))
            if (i.getSurface().isPlane()) {

                const e = this.projectFace(i, t, {

                    entityTag: o.entityTag,
                    shellTag: n.tag
                });
            e  &&  s.push(e)
        } else {

        const e = this.projectNonPlaneFace(i, t, {

            entityTag: o.entityTag,
            shellTag: n.tag
        });
    e.length  &&  s.push(...e)
}
for (const i of e.contFaces) {

    const e = this.projectContinousFace(i, t, {

        entityTag: o.entityTag,
        shellTag: n.tag
    });
e  &&  s.push(e)
}
}
s.sort(((e, t) => e.hasOwnProperty("distanceWithDirection")  &&  t.hasOwnProperty("distanceWithDirection") ? e.distanceWithDirection - t.distanceWithDirection : e.distance - t.distance)),
s = s.filter((e => e  &&  e.paths.length > 0));
const l = [];
s.forEach((e => {

    e.paths.forEach((({

        paths: e
    }) => {

    const t = new n.Polygon(e);
    t.getLoops().reduce(((e, t) => e + t.calcArea()), 0) > 1e-6  &&  l.push(t)
}))
}));
const c = n.MathAlg.BoolOperate2d.union(l);
return {

    projections: s,
    unioned: n.MathAlg.SearchGraph.polygonToPolygonExes(c).map((e => e.toPaths().map((e => e.map((e => new r(e.x, e.y)))))))
}
}
exportSimple2DProjection(e, t, o) {

    t = t  ||  a.xyPlane;
    let s = [];
    for (const n of e) {

        const e = i.Continuous.ContinuousUtil.getAllInteractiveFaces(n);
        for (const i of e.faces)
        if ((!o.facetag  ||  i.tag   == =  o.facetag)  &&  (i.getSurface().isPlane()  ||  i.getSurface().isCylinder())  &&  i.getCenterNorm().equals(t.getNorm())) {

            const e = this.projectFace(i, t, {

                entityTag: o.entityTag,
                shellTag: n.tag
            });
        e  &&  s.push(e)
    }
}
s.sort(((e, t) => e.hasOwnProperty("distanceWithDirection")  &&  t.hasOwnProperty("distanceWithDirection") ? e.distanceWithDirection - t.distanceWithDirection : e.distance - t.distance)),
s = s.filter((e => e  &&  e.paths.length > 0));
const l = [];
return s.forEach((e => {

    e.paths.forEach((({

        paths: e
    }) => {

    l.push(new n.Polygon(e))
}))
})),
{

    projections: s,
    unioned: l.map((e => e.toPaths().map((e => e.map((e => new r(e.x, e.y)))))))
}
}
getSurffaceArea(e, t) {

    const o = e => {

        for (let o = 0; t  &&  o < t.length; o++)
        if (e.getSurface().isPlane()  &&  this.isTheSamePlane(t[o], e.getSurface())) return !0;
        return !1
    };
let i = 0;
const n = [];
e.forEach((e => {

    n.push(...e.getFaces())
}));
for (let e = 0; e < n.length; e++) {

    const t = n[e];
    if (0  ==  o(t)) {

        const e = t.getWires();
        for (const t of e) i  +=  t.calcLoop().calcArea()
    }
}
return i
}
calcProjectionContours(e, t) {

    if (!e  ||  e.length  <=  0) return [];
    let o = [];
    return t  &&  t.filter((e => e  &&  0  ! ==   e.length)).length > 0 ? o = t : e.forEach((function (e) {

        e.paths.forEach((function (e) {

            e.paths.length > 0  &&  o.push(e.paths)
        }))
})),
o = o.filter((e => !!e)),
o.length  <=  0 ? [] : this.getContours(o)
}
getContours(e) {

    return n.MathAlg.BoolOperate2d.union(this.getPolygons(e)).toPaths().map((e => e.map((e => new r(e.x, e.y)))))
}
getPolygons(e) {

    if (!e.length) return [];
    const t = [];
    return e.forEach((e => {

        const o = new n.Polygon(e);
        t.push(o)
    })),
t
}
isTheSamePlane(e, t) {

    const o = e.getOrigin(),
    i = n.MathAlg.CalculateDistance.pointToSurface(o, t);
    return e.getNorm().clone().normalize().isParallel(t.getNorm().clone().normalize())  &&  Math.abs(i) < 1e-6
}
judgeFacePoseType(e, t) {

    const o = e.getSurface(),
    i = t.getNorm();
    return o.isPlane() ? o.getNorm().isParallel(i) ? "horizontal" : "other" : "smooth"
}
calcFaceDistance(e, t) {

    const o = this.judgeFacePoseType(e, t);
    let i = 0;
    if ("horizontal"   == =  o) {

        const o = e.getEdges()[0].getStartVertex().getPoint(),
        i = n.MathAlg.CalculateDistance.pointToSurfaceSigned(o, t);
        return {

            distance: Math.abs(i),
            distanceWithDirection: i
        }
}
if ("other"   == =  o) {

    const o = new n.Vector3;
    e.getVertexes().forEach((e => o.add(e.getPoint()))),
    o.multiply(1 / e.getVertexes().length);
    const i = n.MathAlg.CalculateDistance.pointToSurfaceSigned(o, t);
    return {

        distance: Math.abs(i),
        distanceWithDirection: i
    }
} {

const o = e.getBoundingBox().getCenter().z,
r = new n.Vector3(0, 0, o);
return i = Math.abs(t.distanceToPoint(r)),
{

    distance: i
}
}
}
calcContinousFaceDistance(e, t) {

    const o = e.getFaces().map((e => e.getBoundingBox())),
    i = o.reduce(((e, t) => e + t.getCenter().z), 0) / o.length,
    r = new n.Vector3(0, 0, i);
    return {

        distance: Math.abs(t.distanceToPoint(r))
    }
}
projectFace(e, t, o) {

    const a = i.alg.BRepCalculateProject.face(e, t.getCoord());
    if (Array.isArray(a)) return;
    const s = this.calcFaceDistance(e, t),
    l = [],
    c = [];
    for (const e of a.getLoops()) {

        const t = [],
        o = e.getAllCurves();
        for (const e of o)
        if (e.isLine2d()) {

            const o = e.getStartPt();
            t.push(new r(o.x, o.y))
        } else {

        const o = e.discrete(n.DiscreteParameter.HIGH).map((e => new r(e.x, e.y)));
        l.push(o),
        t.push(...o)
    }
c.push(t)
}
let d = !0;
const h = e.getSurface();
return h.isPlane()  &&  !t.isParellel(h)  &&  (d = !1),
{

    paths: [{

            graphicsPath: o.entityTag + "/" + o.shellTag + "/" + e.tag,
            isCopyPath: !1,
            paths: c,
            smoothEdgeSet: l,
            realPaths: a.getLoops().map((e => e.getAllCurves()))
        }],
distance: s.distance,
area: a.calcArea(),
normalPathBounds: {

    left: 0,
    top: 0,
    right: 0,
    bottom: 0
},
holePathBounds: {

    left: 0,
    top: 0,
    right: 0,
    bottom: 0
},
normalPathPerimeter: 0,
holePathPerimeter: 0,
docId: e.tag,
distanceWithDirection: s.distanceWithDirection,
isParallel: d,
seekId: e.seekId
}
}
projectContinousFace(e, t, o) {

    const a = [],
    s = new Set;
    e.getFaces().forEach((e => {

        e.getVertexes().forEach((e => s.add(e)));
        const o = i.alg.BRepCalculateProject.face(e, t.getCoord());
        Array.isArray(o)  ||  a.push(o)
    }));
const l = n.MathAlg.BoolOperate2d.union(a),
c = this.calcContinousFaceDistance(e, t),
d = [],
h = l.getAllCurves();
for (const e of h)
if (!e.isLine2d()) {

    const t = e.discrete().map((e => new r(e.x, e.y)));
    d.push(t)
}
return {

    distance: c.distance,
    area: l.calcArea(),
    normalPathBounds: {

        left: 0,
        top: 0,
        right: 0,
        bottom: 0
    },
normalPathPerimeter: 0,
holePathBounds: {

    left: 0,
    top: 0,
    right: 0,
    bottom: 0
},
holePathPerimeter: 0,
docId: e.getFaces()[0].tag,
paths: [{

        graphicsPath: o.entityTag + "/" + o.shellTag + "/" + e.getFaces()[0].tag,
        isCopyPath: !1,
        paths: l.toPaths().map((e => e.map((e => new r(e.x, e.y))))),
        smoothEdgeSet: d,
        realPaths: l.getLoops().map((e => e.getAllCurves()))
    }]
}
}
projectNonPlaneFace(e, t, o) {

    if (e.getSurface().isPlane()  ||  !t.isParellel(n.Plane.XOY())) return [];
    const i = {

        vertices: [],
        faces: [],
        normals: [],
        uvs: []
    },
a = e.tessellate().mesh;
if (!a) return [];
a.vertices.forEach((e => {

    i.vertices.push(e[0]), i.vertices.push(e[1]), i.vertices.push(e[2])
})),
a.faces.forEach((e => {

    i.faces.push(e[0]), i.faces.push(e[1]), i.faces.push(e[2])
})),
a.normals.forEach((e => {

    i.normals.push(e[0]), i.normals.push(e[1]), i.normals.push(e[2])
})),
a.uvs.forEach((e => {

    i.uvs.push(e[0]), i.uvs.push(e[1])
}));
let s = [];
try {

    s = n.MathAlg.MeshUtil.getContour(i)
} catch (e) {

return []
}
let l = new n.Matrix3(n.MatrixUtil.convertToMatrix3(t.getCoord().getWorldToLocalMatrix()));
l.isIdentity()  &&  (l = void 0);
const c = [];
s.forEach((e => {

    const t = l ? e.map((e => e.map((e => new n.Vector2(e).transform(l))))) : e;
    c.push(new n.Polygon(t))
}));
const d = this.calcFaceDistance(e, t);
let h = !0;
e.getCenterNorm().isParallel(t.getNorm())  ||  (h = !1);
const u = [];
return c.forEach((t => {

    const i = [],
    n = t.getAllCurves();
    for (const e of n)
    if (!e.isLine2d()) {

        const t = e.discrete().map((e => new r(e.x, e.y)));
        i.push(t)
    }
u.push({

    distance: d.distance,
    area: t.calcArea(),
    normalPathBounds: {

        left: 0,
        top: 0,
        right: 0,
        bottom: 0
    },
normalPathPerimeter: 0,
holePathBounds: {

    left: 0,
    top: 0,
    right: 0,
    bottom: 0
},
holePathPerimeter: 0,
docId: e.tag,
distanceWithDirection: d.distanceWithDirection,
isParallel: h,
paths: [{

        graphicsPath: o.entityTag + "/" + o.shellTag + "/" + e.tag,
        isCopyPath: !1,
        paths: t.toPaths().map((e => e.map((e => new r(e.x, e.y))))),
        smoothEdgeSet: i,
        realPaths: t.getLoops().map((e => e.getAllCurves()))
    }],
seekId: e.seekId
})
})),
u
}
static getInstance() {

    return this._instance  ||  (this._instance = new a),
    this._instance
}
}
t.ProjectionHelper = a,
a.xyPlane = n.Plane.makePlaneByPointNormal(n.Vector3.O(), new n.Vector3(0, 0, 1), new n.Vector3(1, 0, 0))
}
