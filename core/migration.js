/**
 * Module: Migration
 * Original ID: 78835
 * Exports: Migration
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
t.Migration = void 0;
const n = o(20926),
r = o(99338),
a = o(24567),
s = o(10726),
l = o(55256),
c = o(53488),
d = o(10932),
h = o(43874),
u = o(44029),
g = o(70190),
p = o(17808),
f = o(46385),
m = o(34877),
y = o(17135),
_ = o(41881),
C = o(18059),
S = o(93413),
P = o(72132),
E = o(21770),
M = o(11440),
v = o(86583),
b = o(96102),
T = o(20799),
x = o(41464),
I = o(59256),
w = o(7031),
D = o(74007),
H = o(20927),
O = o(36084),
L = o(29354),
F = o(9619),
R = o(12137),
A = o(7325),
B = o(33171),
U = o(85492),
k = o(62372),
W = o(30817),
j = o(12139),
z = o(82657),
N = o(59130),
V = o(65581),
G = o(48217),
Y = o(20198),
X = o(93932),
q = o(41861);
class Z {

    static get disableDiyJoint() {

        return Z._disableDiyJoint
    }
static set disableDiyJoint(e) {

    Z._disableDiyJoint = e
}
static migrate(e, t, o) {

    var a;
    return i(this, void 0, void 0, (function* () {

        q.Logger.console.time("migrate.....");
        const i = h.DocManager.instance();
        i.clear();
        const d = {

            version: t.version,
            data: t.data,
            materialsData: t.materialsData,
            statesData: t.statesData,
            constraintsData: t.constraintsData,
            productsMap: t.productsMap,
            entities: {
            },
        materials: new Map,
        states: {
        },
    constraints: {
    },
cameras: {
},
invalidIds: [],
clear() {

    this.data = {
    }, this.materialsData.clear(), this.statesData = {
}, this.constraintsData.clear(), this.productsMap.clear(), this.entities = {
}, this.materials.clear(), this.states = {
}, this.constraints = {
}, this.cameras = {
}, this.invalidIds = []
}
},
u = HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.Scene),
g = new Map,
f = new Map,
m = new Map,
y = new Set,
_ = new Map,
C = new Map,
S = o;
if (e.data.forEach((e => {

    const o = e.l  ||  e.Class,
    n = e.id;
    switch (o) {

        case u:
        case HSConstants.ModelClass.Scene:
        i.scene = r.Entity.loadFromDumpById(n, d, !1, t)
    }
})), !i.scene) return;
n.AssociationManager.instance().load(e.associations, d), i.scene.verify(), this.assignHost(d);
const P = S.scene;
S.scene = HSCore.Model.Scene.create();
const E = new Map,
M = i.scene.rootLayer,
v = S.scene.rootLayer;
v.height = M.height, v.slabThickness = M.slabThickness, E.set(M.id, v), g.set(M.id, v);
let x = M.prev,
I = M;
for (; x;) {

    const e = HSCore.Model.Layer.create(void 0, void 0, x.height, x.slabThickness);
    S.scene.addLayer(e, !0), E.set(x.id, e), g.set(x.id, e), I = x, x = x.prev
}
for (x = M, I = M.next; I;) {

    const e = S.scene.ceilingLayer;
    e.height = I.height, e.slabThickness = I.slabThickness, S.scene.addLayer(e, !1), S.scene.ceilingLayer = HSCore.Model.Layer.create(), E.set(I.id, e), g.set(I.id, e), x = I, I = I.next
}
g.set(i.scene.ceilingLayer.id, S.scene.ceilingLayer), E.set(i.scene.ceilingLayer.id, S.scene.ceilingLayer), g.set(i.scene.outdoorLayer.id, S.scene.outdoorLayer), E.set(i.scene.outdoorLayer.id, S.scene.outdoorLayer);
const w = Z._getSortedLayers(i.scene),
D = new Map;
w.forEach((e => {

    const t = [];
    e.forEachWall((e => {

        t.push(e)
    })), D.set(e.id, t)
}));
const H = {

    database: i.wallCachedData
};
for (const [e, t] of D) {

    if (0   == =  t.length) continue;
    t.forEach((e => {

        const t = new s.WallProfile(e, H);
        i.geometries.set(e.id, t)
    })), t.forEach((e => {

    const t = new c.WallDataProvider(e, i.geometries);
    i.wallProviderMap.set(e.id, t)
}));
const o = new Map,
n = [],
r = new Map,
h = Z._getOldWallDatas(t, i);
let u = h.useWalls;
const S = h.unuseWalls;
if (Z.disableDiyJoint) {

    const e = [],
    t = [];
    for (; u.length;) {

        const o = u.shift(),
        i = u.filter((e => e  ! ==   o  &&  e.line.isLine2d()  &&  o.line.isLine2d()  &&  e.line.isParallelTo(o.line)));
        i.length ? (e.push(o, ...i), u = u.filter((e => !i.includes(e)))) : t.push(o)
    }
for (let t = 0; t < e.length; t++) {

    const i = Z._createNewWall(e[t], o, g, _);
    U.TgWallUtil.createWallJoints(i, n), n.push(i)
}
Z._createJointsByParallelWalls(n, o, _);
for (let e = 0; e < t.length; e++) {

    const i = Z._createNewWall(t[e], o, g, _);
    U.TgWallUtil.createWallJoints(i, n), Z._setTJointOrder(i), U.TgWallUtil.processWallsJoints([i]), n.push(i)
}
if (S.length) {

    const e = n.map((e => ({

        outer: e.crossPath
    }))),
t = Y.ServiceManager.getClipperService().clip(e, [], Y.ClipMode.Union).map((e => new l.Loop(e.outer)));
S.filter((e => {

    const o = new l.PolyCurve([e.line]);
    return l.MathAlg.BoolOperate2d.polylineDifference(o, t, !1).length > 0
})).forEach((e => {

const t = Z._createNewWall(e, o, g, _);
U.TgWallUtil.createWallJoints(t, n), Z._setTJointOrder(t), U.TgWallUtil.processWallsJoints([t]), n.push(t)
}))
}
} else {

for (let e = 0; e < u.length; e++) {

    const t = Z._createNewWall(u[e], o, g, _, r);
    n.push(t)
}
Z._createDiyJoints(n, _, g, r)
}
const P = HSCore.Util.TgWall.mapWall2Faces(E.get(e), n),
M = i.scene.layers[e],
v = E.get(e);
if (Z.disableDiyJoint) {

    const t = Array.from(o.values()).map((e => e.oldWall)),
    i = [],
    n = [];
    t.forEach((e => {

        const t = [];
        Object.values(e.leftFaces).forEach((e => t.push(e))), Object.values(e.rightFaces).forEach((e => t.push(e))), Object.values(e.backFaces).forEach((e => t.push(e))), Object.values(e.frontFaces).forEach((e => t.push(e))), t.forEach((e => {

            const t = Z._getWallVerticalFaceLine(e);
            t  &&  i.push(t)
        })), Object.values(e.topFaces).forEach((e => {

        n.push(e)
    }))
}));
const r = E.get(e).roomBuilder,
a = Object.values(E.get(e).faces).filter((e => e.rawPath.outer.length  &&  r.faceMap.has(e.id))).filter((e => l.MathUtil.isNearlyEqual(e.surfaceObj.getNormal(e.rawPath.outer[0].getStartPt()).z, 0))),
s = [];
a.forEach((e => {

    const t = Z._getVerticalTgFaceCurve(e);
    if (t) {

        const o = [];
        e.outerLoop.forEachVertex((e => {

            o.push({

                x: e.x,
                y: e.y,
                z: e.z
            })
    })), s.push({

    line: t,
    face: e,
    newPolygon: o
})
}
})), s.forEach((e => {

const {

    face: t,
    newPolygon: o
} = e, n = i.filter((t => Z._isCurveOverlap(t.line, e.line)));
if (n[0]) {

    const e = n[0],
    {

        face: i,
        facePath: r
    } = e;
if (f.has(i.id) ? f.get(i.id).push(t) : f.set(i.id, [t]), !g.has(i.id)) {

    g.set(i.id, t), (m.get(i.id)  ||  r.length   == =  o.length)  &&  T.MathUtil.isSamePolygon(r, o, .001, !1)  ||  m.set(i.id, !0);
    const e = d.data[i.id],
    n = e  &&  (e.c  ||  e.children);
    n  &&  n.forEach((e => {

        const o = d.data[e],
        i = o  &&  (o.l  ||  o.Class);
        i  ! ==   HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgLoop)  &&  i  ! ==   HSConstants.ModelClass.NgLoop  ||  g.set(e, t.outerLoop)
    }))
}
}
}))
} else
for (const [e] of P) {

    const t = o.get(e).oldWall,
    i = n.find((t => t.id   == =  e)),
    r = Object.values(Object.assign(Object.assign({
    }, i.topFaces), i.bottomFaces)),
a = Object.values(Object.assign(Object.assign(Object.assign(Object.assign({
}, i.leftFaces), i.rightFaces), i.frontFaces), i.backFaces)),
s = new Map;
for (const e of Object.keys(t.leftFaces)) {

    const o = Z._mapVerticalFaceToNewFace(t.leftFaces[e], a, g, m, d);
    o ? s.set(o.id, o) : q.Logger.console.warn("migrate face failed, faceId = " + e + ", wallId = " + t.id)
}
for (const e of Object.keys(t.rightFaces)) {

    const o = Z._mapVerticalFaceToNewFace(t.rightFaces[e], a, g, m, d);
    o ? s.set(o.id, o) : q.Logger.console.warn("migrate face failed, faceId = " + e + ", wallId = " + t.id)
}
for (const e of Object.keys(t.frontFaces)) {

    const o = Z._mapVerticalFaceToNewFace(t.frontFaces[e], a, g, m, d);
    o ? s.set(o.id, o) : q.Logger.console.warn("migrate face failed, faceId = " + e + ", wallId = " + t.id)
}
for (const e of Object.keys(t.backFaces)) {

    const o = Z._mapVerticalFaceToNewFace(t.backFaces[e], a, g, m, d);
    o ? s.set(o.id, o) : q.Logger.console.warn("migrate face failed, faceId = " + e + ", wallId = " + t.id)
}
for (const e of Object.keys(t.topFaces)) {

    const o = Z.mapHorFaceToNewFace(t.topFaces[e], r, g, d);
    o ? s.set(o.id, o) : q.Logger.console.warn("migrate face failed, faceId = " + e + ", wallId = " + t.id)
}
for (const e of Object.keys(t.bottomFaces)) {

    const o = Z.mapHorFaceToNewFace(t.bottomFaces[e], r, g, d);
    o ? s.set(o.id, o) : q.Logger.console.warn("migrate face failed, faceId = " + e + ", wallId = " + t.id)
}
const l = o.get(e).newWall,
c = [];
l.forEachChild((e => {

    e instanceof p.Face  &&  !s.get(e.id)  &&  c.push(e)
})), c.forEach((e => {

l.removeChild(e, !1)
})), C.set(l.id, Array.from(s.values()))
}
this.migrateSlab(M, v, g), this.migrateFloor(M, v, i, g), this.migrateSlabFaces(M, i, g), Z.disableDiyJoint  &&  (Z._mappingFloorCeiling(M, i, g, f, m), Z._mappingSlabSideFace(M, v, f)), yield this.migrateCornerWindow(M, v, g, d);
const x = this.migrateOpening(M, v, g, d),
I = this.migrateDOpening(M, v, g, d),
w = null   == =  (a = v.prev)  ||  void 0   == =  a ? void 0 : a.holeBuilder.holes.map((e => e.source)).filter((e => HSCore.Util.Opening.isOpeningPartialInLayer(e, v)));
v.holeBuilder.buildAllWallHole(w), v.holeBuilder.buildAllSlabHole(), this.migrateDOpeningDoorStone(I);
for (const [e, t] of x.openings) {

    const o = new b.HoleDataProvider(t);
    e.topFaces.forEach((e => {

        t.topFaces.forEach((t => {

            let i = o.getFacePath(t);
            i = i.slice(0, i.length - 1);
            const n = e.rawGeometry.outer;
            i  &&  n  &&  i.length   == =  n.length  &&  T.MathUtil.isSamePolygon(i, n, .001, !1)  &&  (g.set(t.id, e), g.set(t.outerLoop.id, e.outerLoop))
        }))
})), e.bottomFaces.forEach((e => {

t.bottomFaces.forEach((t => {

    let i = o.getFacePath(t);
    i = i.slice(0, i.length - 1);
    const n = e.rawGeometry.outer;
    i  &&  n  &&  i.length   == =  n.length  &&  T.MathUtil.isSamePolygon(i, n, .001, !1)  &&  (g.set(t.id, e), g.set(t.outerLoop.id, e.outerLoop))
}))
}));
const i = Z._matchArcHoleSideFaces(e, t, o, g);
e.sideFaces.forEach((e => {

    i.has(e)  ||  t.sideFaces.forEach((t => {

        let i = o.getFacePath(t);
        i = i.slice(0, i.length - 1);
        const n = e.rawGeometry.outer;
        i  &&  n  &&  i.length   == =  n.length  &&  T.MathUtil.isSamePolygon(i, n, .001, !1)  &&  (g.set(t.id, e), g.set(t.outerLoop.id, e.outerLoop))
    }))
}))
}
Z.disableDiyJoint  &&  Object.values(v.faces).forEach((e => {

    if (!y.has(e)) {

        const t = e.getMaster();
        (t instanceof HSCore.Model.Wall  ||  t instanceof HSCore.Model.NCustomizedStructure)  &&  ["bottom", "top"].includes(t.getFaceType(e))  &&  y.add(e)
    }
})), v.roomBuilder.dirty()
}
this.migrateOutdoorLayer(i, g), o.scene = P;
for (const [, e] of E) e.clearParents();
const O = new Map;
for (const [e, t] of g) O.set(t.id, e);
Array.from(f.keys()).forEach((e => {

    t.data[e]  ||  f.delete(e)
}));
let L = !1;
return Z.disableDiyJoint  &&  (f.forEach(((e, t) => {

    e.length  >=  2  &&  m.set(t, !0)
})), L = !0), q.Logger.console.timeEnd("migrate....."), {

migrateEntitiesMap: g,
wall2FaceMap: C,
migrateEntityIdsMap: O,
migrateWallFaceChangedMap: m,
migrateFaceMapping: f,
migrateMustUpdateFace: y,
migrateSkipMixpaint: L
}
}))
}
static migrateSlabFaces(e, t, o) {

    if (!t  ||  !t.scene) return;
    const i = h.DocManager.instance().slabProviderMap;

    function n(e, t, i) {

        for (let n = 0; n < t.length; n++) {

            const r = t[n];
            let a = e.getFacePath(r);
            if (a) {

                a = HSCore.Util.Math.simplifyPolygon(a);
                for (let e = 0; e < i.length; e++) {

                    const t = i[e],
                    n = t.rawGeometry.outer;
                    if (T.MathUtil.isSamePolygon(a, n, .001, !0)) {

                        o.set(r.id, t),
                        i.splice(e, 1);
                        break
                    }
            }
    }
}
}
Object.values(e.slabs).forEach((e => {

    const t = i.get(e.id);
    if (!t) return;
    const r = o.get(e.id);
    r  &&  (n(t, Object.values(e.topFaces).filter((e => e.Class   == =  HSConstants.ModelClass.NgFace)), Object.values(r.topFaces).filter((e => e.Class   == =  HSConstants.ModelClass.NgFace))), n(t, Object.values(e.bottomFaces).filter((e => e.Class   == =  HSConstants.ModelClass.NgFace)), Object.values(r.bottomFaces).filter((e => e.Class   == =  HSConstants.ModelClass.NgFace))))
}))
}
static migrateOutdoorLayer(e, t) {

    const o = t.get(e.scene.outdoorLayer.id);
    e.scene.outdoorLayer.forEachSlab((e => {

        const t = new d.SlabDataProvider(e);
        e.forEachFace((e => {

            if (e instanceof D.Floor) {

                let o = t.getFacePath(e);
                if (!o  ||  o.length  <=  1) return;
                o = HSCore.Util.Math.simplifyPolygon(o);
                const i = o.length,
                n = [];
                for (let e = 0; e < i; e++) {

                    const t = e   == =  i - 1 ? 0 : e + 1;
                    n.push({

                        from: {

                            x: o[e].x,
                            y: o[e].y
                        },
                    to: {

                        x: o[t].x,
                        y: o[t].y
                    }
            })
    }
HSCore.Util.Slab.updateOutdoorLayerSlabs(n)
}
}))
})),
e.scene.outdoorLayer.forEachFloor((e => {

    let i = e.outerLoop.toPolygon();
    i  &&  (i = i.map((e => ({

        x: e.x,
        y: e.y
    }))), o.forEachFloor((o => {

    let n = o.rawGeometry.outer;
    n  &&  (n = n.map((e => ({

        x: e.x,
        y: e.y
    }))), HSCore.Util.Math.isPolygonInSidePolygon(n, i, !0)  &&  (t.set(e.id, o), t.set(e.outerLoop.id, o.outerLoop)))
})))
})),
this.migrateSlab(e.scene.outdoorLayer, o, t)
}
static simplifyLine(e, t = HSCore.Util.Math.defaultTolerance) {

    if (e.length < 3) return e;
    const o = e.length,
    i = [];
    i.push(e[0]);
    for (let n = 1; n < o - 1; n++) {

        const o = e[n],
        r = i[i.length - 1],
        a = e[n + 1];
        HSCore.Util.Math.isSameLine(r, o, o, a, t)  ||  i.push(o)
    }
return i.push(e[e.length - 1]),
i
}
static getEdgeType(e, t, o) {

    const i = h.DocManager.instance().wallProviderMap.get(e.id),
    n = .001,
    r = e => {

        let r = i.getFacePath(e);
        if (r.length < 4) return !1;
        r = r.map((e => ({

            x: e.x,
            y: e.y
        }))),
    r = HSCore.Util.Math.removeDuplicatePoints(r),
    2  ! ==   r.length  &&  (r = this.simplifyLine(r));
    for (let e = 0; e < r.length - 1; e++)
    if (HSCore.Util.Math.isPointInLine(r[e], t, o, n)  &&  HSCore.Util.Math.isPointInLine(r[e + 1], t, o, n)) return !0;
    return !!(t.arcInfo  &&  o.arcInfo  &&  HSCore.Util.Math.isPointInLine(r[0], t, o, n)  &&  HSCore.Util.Math.isPointInLine(r[r.length - 1], t, o, n))
};
let a = Object.values(e.leftFaces);
for (let e = 0; e < a.length; e++)
if (r(a[e])) return x.WallFaceType.left;
a = Object.values(e.rightFaces);
for (let e = 0; e < a.length; e++)
if (r(a[e])) return x.WallFaceType.right;
a = Object.values(e.frontFaces);
for (let e = 0; e < a.length; e++)
if (r(a[e])) return x.WallFaceType.front;
a = Object.values(e.backFaces);
for (let e = 0; e < a.length; e++)
if (r(a[e])) return x.WallFaceType.back;
const s = e.unshelveredWallGeometry();
if (!s) return;
if (HSCore.Util.Math.isPointInLine(s[0], t, o, n)  &&  HSCore.Util.Math.isPointInLine(s[1], t, o, n)) return x.WallFaceType.left;
if (HSCore.Util.Math.isPointInLine(s[2], t, o, n)  &&  HSCore.Util.Math.isPointInLine(s[3], t, o, n)) return x.WallFaceType.right;
const l = HSCore.Util.Math.getPerpendicularIntersect(e.from, t, o),
c = HSCore.Util.Math.getDistance(e.from, l),
d = HSCore.Util.Math.getPerpendicularIntersect(e.to, t, o);
return c < HSCore.Util.Math.getDistance(e.to, d) ? x.WallFaceType.front : x.WallFaceType.back
}
static _setTJointOrderByType(e, t) {

    const o = e.doc.wallJointManager.getWallEndJoints(e, t).filter((e => e.type   == =  V.JointType.TCross));
    if (o.length  >=  2) {

        const t = o.map((t => {

            const o = [],
            i = t.wallInfos.find((t => t.wall   == =  e));
            if (i) {

                let e = i.wall.curve.clone();
                i.type   == =  N.JointPointType.from  &&  e.reverse(), e = new l.Line2d(e.getEndPt(), e.getDirection(), [0, 100]);
                const n = t.wallInfos.find((e => e  ! ==   i));
                if (n) {

                    const t = n.wall.curve;
                    if (t) {

                        const i = [t.clone(), t.clone()];
                        i[0].offset(n.wall.width), i[1].offset(-n.wall.width), i.forEach((t => {

                            l.MathAlg.CalculateIntersect.curve2ds(t, e).forEach((t => {

                                o.push(t.point.distanceTo(e.getStartPt()))
                            }))
                    }))
            }
    }
}
return {

    tJoint: t,
    dist: o.length ? Math.max(...o) : 0
}
}));
t.sort(((e, t) => e.dist - t.dist)),
t.forEach(((e, t) => {

    e.tJoint.order = t
}))
}
}
static assignHost(e) {

    for (const [t, o] of Object.entries(e.entities)) {

        if (!(o instanceof P.Content)) continue;
        if (!o.getUniqueParent()) continue;
        const i = o,
        n = e.data[t];
        try {

            let t = null;
            const o = n.host;
            if (o  &&  !(e  &&  e.invalidIds  &&  e.invalidIds.includes(o))) {

                const i = r.Entity.loadFromDumpById(o, e);
                i  &&  i.verify()  &&  (t = i)
            }
        i.assignTo(t)
    } catch (e) {

    try {

        i.remove()
    } catch (e) {

    q.Logger.console.error(e)
}
}
}
}
static _getWallVerticalFaceLine(e) {

    const t = e.getUniqueParent();
    if (!t) return;
    const o = h.DocManager.instance().wallProviderMap.get(t.id).getFacePath(e);
    if (o.length < 3) return;
    HSCore.Util.Math.isSamePoint3(o[0], o[o.length - 1])  &&  (o.length = o.length - 1);
    let i = o.filter((e => HSCore.Util.Math.nearlyEquals(e.z, 0)));
    if (2   == =  i.length  ||  0   == =  i.length) {

        const e = Math.min.apply(null, o.map((e => e.z))),
        t = e < 0 ? o.filter((t => HSCore.Util.Math.nearlyEquals(t.z, e))) : [];
        if (0   == =  i.length) i = t;
        else if (2   == =  t.length)
        for (let e = 0; e < t.length; e++) {

            const o = HSCore.Util.Math.getLerpNumber(i[0], i[1], t[e]);
            if (o > 1  ||  o < 0) {

                const o = HSCore.Util.Math.getDistance(t[e], i[0]),
                n = HSCore.Util.Math.getDistance(t[e], i[1]);
                o < n ? i[0] = t[e] : n < o  &&  (i[1] = t[e])
            }
    }
}
if (3   == =  i.length  &&  HSCore.Util.Math.isPointInLineSegment(i[1], i[0], i[2])  &&  (i = [i[0], i[2]]), t.arcInfo  ||  2   == =  i.length) {

    if (!(i.length < 2)) return {

        facePath: o,
        line: new l.Line2d(new l.Vector3(i[0]), new l.Vector3(i[i.length - 1])),
        wall: t,
        face: e
    };
{

    const t = `Incorrect conversion of old wall face data, old wall face id: ${
        e.id
    }`;
Z.logWarning(t)
}
}
}
static _mapVerticalFaceToNewFace(e, t, o, i, n) {

    const a = Z._getWallVerticalFaceLine(e);
    if (!a) return;
    const {

        facePath: s,
        line: c,
        wall: d
    } = a;
for (let a = 0; a < t.length; a++) {

    const h = t[a],
    u = [];
    if (h.outerLoop.forEachVertex((e => {

        u.push({

            x: e.x,
            y: e.y,
            z: e.z
        })
})), u.length < 3) continue;
const g = [];
for (let e = 0; e < u.length; e++) {

    const t = new l.Vector3(u[e].x, u[e].y, 0);
    g.some((e => new l.Vector3(e).equals(t)))  ||  g.push(t)
}
let p = [];
if (2   == =  g.length) p = g;
else if (g.length > 2) {

    p = g.slice(0, 2);
    const e = g.slice(2);
    for (let t = 0; t < e.length; t++) {

        const o = HSCore.Util.Math.getLerpNumber(p[0], p[1], e[t]);
        if (o > 1  ||  o < 0) {

            const o = HSCore.Util.Math.getDistance(e[t], p[0]),
            i = HSCore.Util.Math.getDistance(e[t], p[1]);
            o < i ? p[0] = e[t] : i < o  &&  (p[1] = e[t])
        }
}
}
if (p.length < 2) {

    const e = "Migrating wall vertical face data is wrong",
    t = `Incorrect conversion of new wall face data, new wall face id: ${
        h.id
    }`,
o = {

    newPolygon: l.Log.toString(u.map((e => new l.Vector3(e))))
};
Z.logError(t, t, e, o);
continue
}
const f = new l.Line2d(new l.Vector3(p[0]), new l.Vector3(p[1]));
if (Z._isCurveOverlap(c, f)) {

    e.isFlagOn(r.EntityFlagEnum.removed)  &&  h.setFlagOn(HSCore.Model.EntityFlagEnum.removed),
    e.isFlagOn(r.EntityFlagEnum.hidden)  &&  h.setFlagOn(HSCore.Model.EntityFlagEnum.hidden),
    o.set(e.id, h),
    s.length   == =  u.length  &&  T.MathUtil.isSamePolygon(s, u, .001, !1)  ||  i.set(e.id, !0),
    d.arcInfo  &&  h.outerLoop.getLoopCurves().some((e => e instanceof l.Arc3d))  &&  (h.discreteCount = s.length / 2 - 1);
    const t = n.data[e.id],
    a = t  &&  (t.c  ||  t.children);
    return a  &&  a.forEach((e => {

        const t = n.data[e],
        i = t  &&  (t.l  ||  t.Class);
        i  ! ==   HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgLoop)  &&  i  ! ==   HSConstants.ModelClass.NgLoop  ||  o.set(e, h.outerLoop)
    })),
h
}
}
}
static mapHorFaceToNewFace(e, t, o, i) {

    const n = e.getUniqueParent();
    if (!n) return;
    let a = h.DocManager.instance().wallProviderMap.get(n.id).getFacePath(e);
    if (a.length < 3) return;
    const s = a[0].z;
    a = a.map((e => ({

        x: e.x,
        y: e.y
    }))),
a = HSCore.Util.Math.simplifyPolygon(a);
for (let n = 0; n < t.length; n++) {

    const l = t[n];
    let c = l.outerLoop.toPolygon();
    if (!c) continue;
    if (c.filter((e => HSCore.Util.Math.nearlyEquals(e.z, 0))).length > 0  &&  c.filter((e => !HSCore.Util.Math.nearlyEquals(e.z, 0))).length > 0) continue;
    const d = c[0].z;
    if (c = c.map((e => ({

        x: e.x,
        y: e.y
    }))), c = HSCore.Util.Math.simplifyPolygon(c), HSCore.Util.Math.isPolygonInSidePolygon(c, a, !0)  &&  HSCore.Util.Math.nearlyEquals(s, d)) {

    e.isFlagOn(r.EntityFlagEnum.removed)  &&  l.setFlagOn(HSCore.Model.EntityFlagEnum.removed),
    e.isFlagOn(r.EntityFlagEnum.hidden)  &&  l.setFlagOn(HSCore.Model.EntityFlagEnum.hidden),
    o.set(e.id, l);
    const t = i.data[e.id],
    n = t  &&  (t.c  ||  t.children);
    return n  &&  n.forEach((e => {

        const t = i.data[e],
        n = t  &&  (t.l  ||  t.Class);
        n  ! ==   HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgLoop)  &&  n  ! ==   HSConstants.ModelClass.NgLoop  ||  o.set(e, l.outerLoop)
    })),
l
}
}
}
static migrateFloor(e, t, o, i) {

    if (!o  ||  !o.scene) return;
    const n = h.DocManager.instance().slabProviderMap,
    a = new Map,
    s = new Map;
    e.forEachFloor((e => {

        const o = e.getUniqueParent();
        if (!o) return;
        const i = n.get(o.id);
        if (!i) return;
        let r = i.getFacePath(e);
        if (!r) return;
        r = HSCore.Util.Math.simplifyPolygon(r);
        const a = HSCore.Util.Math.AreaOfPolygon(r);
        r  &&  r.length > 0  &&  t.forEachFloor((t => {

            let o;
            if (t.outerLoop.getLoopCurves().some((e => e instanceof l.Arc3d))) {

                const e = this._createOldLoop(t.outerLoop);
                o = w.GeometryUtil.getLoopPoints(e)
            } else o = t.rawGeometry.outer.slice(0);
        o = HSCore.Util.Math.simplifyPolygon(o);
        const i = HSCore.Util.Math.AreaOfPolygon(o);
        if (!HSCore.Util.Math.isPolygonOverlapped(r, o)) return;
        let n = HSCore.Util.Math.isPolygonInSidePolygon(r, o, !0);
        if (!n) {

            const e = HSCore.Util.Collision.ClipPolygon([r], [o], {

                operation: HSCore.Util.Collision.ClipType.inter
            });
        if (e.length > 0) {

            const t = HSCore.Util.Math.getMassProperties(r)[0];
            HSCore.Util.Math.getMassProperties(e[0])[0] / t > .9  &&  (n = !0)
        }
}
n  &&  (s.get(t)  ||  s.set(t, []), s.get(t).push({

    floor: e,
    area: a,
    facePath: r,
    newFacePath: o,
    newArea: i
}))
}))
}));
for (const [e, t] of s)
if (1   == =  t.length) {

    const o = t[0].floor;
    o.isFlagOn(r.EntityFlagEnum.removed)  &&  e.setFlagOn(HSCore.Model.EntityFlagEnum.removed),
    o.isFlagOn(r.EntityFlagEnum.hidden)  &&  e.setFlagOn(HSCore.Model.EntityFlagEnum.hidden),
    i.set(o.id, e),
    i.set(o.outerLoop.id, e.outerLoop)
} else t.forEach((t => {

const o = t.floor,
i = t.facePath,
n = t.newFacePath,
r = t.area;
void 0   == =  a.get(e)  &&  a.set(e, []), a.get(e).push({

    floor: o,
    facePath: i,
    newFacePath: n,
    area: r
})
}));
for (const [e, o] of a) {

    const i = [],
    n = e.wirePath.outer.map((e => l.Plane.XOY().getCurve2d(e))),
    r = [e.wirePath.outer,
        ...e.wirePath.holes].reduce(((e, t) => (t.forEach((t => {

        t instanceof l.Arc3d  &&  e.push(l.Plane.XOY().getCurve2d(t))
    })), e)), []);
o.forEach((e => {

    const t = e.newFacePath,
    o = e.facePath;
    for (let e = 0; e < o.length; e++) {

        const a = e + 1   == =  o.length ? 0 : e + 1;
        if (!HSCore.Util.Math.isLineSegmentInPolygonsOutline(o[e], o[a], [t])  &&  n.every((t => {

            const i = o[e],
            n = o[a];
            return !(t.containsPoint(i)  &&  t.containsPoint(n))
        }))) {

        const t = o[e],
        n = o[a],
        s = new l.Line2d(t, n);
        if (r.length > 0) {

            const e = {

                x: (t.x + n.x) / 2,
                y: (t.y + n.y) / 2
            },
        o = r.find((e => l.MathAlg.Distance.pointToCurve2d(t, e) < 1e-5)),
        i = r.find((e => l.MathAlg.Distance.pointToCurve2d(n, e) < 1e-5));
        if (o  &&  o   == =  i  &&  l.MathAlg.Distance.pointToCurve2d(e, o) < .05) continue;
        if (r.some((e => l.MathAlg.CalculateIntersect.curve2ds(s, e).some((e => e.point  &&  !e.point.equals(t, 1e-5)  &&  !e.point.equals(n, 1e-5)))))) continue
    }
i.push(s)
}
}
})),
new j.SplitHelper(t).splitWholeRegionsByMigrate(e, i)
}
t.slabBuilder.clearCache(),
HSCore.Util.Layer.dirtyLayerInfo(t);
for (const [, e] of a) e.forEach((e => {

    const o = e.facePath,
    n = e.area,
    a = e.floor;
    t.forEachFloor((e => {

        let t = e.rawGeometry.outer.slice(0);
        t = HSCore.Util.Math.simplifyPolygon(t);
        const s = HSCore.Util.Math.AreaOfPolygon(t);
        let l = !1;
        if (HSCore.Util.Math.isPolygonInSidePolygon(o, t, !0)  &&  HSCore.Util.Math.nearlyEquals(Math.abs(n), Math.abs(s), .001)) l = !0;
        else if (HSCore.Util.Math.isPolygonOverlapped(o, t)) {

            const e = HSCore.Util.Collision.ClipPolygon([o], [t], {

                operation: HSCore.Util.Collision.ClipType.inter
            });
        if (e.length > 0) {

            const t = HSCore.Util.Math.getMassProperties(o)[0];
            HSCore.Util.Math.getMassProperties(e[0])[0] / t > .9  &&  (l = !0)
        }
}
l  &&  (a.isFlagOn(r.EntityFlagEnum.removed)  &&  e.setFlagOn(HSCore.Model.EntityFlagEnum.removed), a.isFlagOn(r.EntityFlagEnum.hidden)  &&  e.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), i.set(a.id, e), i.set(a.outerLoop.id, e.outerLoop))
}))
}));
e.forEachCeilingSlab((e => {

    const t = e.getFaces(f.SlabFaceType.bottom);
    for (const e of Object.keys(t)) {

        const o = t[e];
        if (!(o instanceof g.Ceiling)) return;
        const a = o.getUniqueParent();
        if (!a) return;
        const s = n.get(a.id);
        if (!s) return;
        const c = s.getFacePath(o);
        if (c  &&  c.length > 0) {

            const e = i.get(a.id);
            if (!e) return;
            const t = Object.values(e.getFaces(HSCore.Model.SlabFaceType.bottom)).filter((e => e instanceof HSCore.Model.Ceiling)),
            n = [],
            s = Math.abs(new l.Loop(c).calcArea());
            t.forEach((e => {

                let t = e.rawGeometry.outer;
                if (t = HSCore.Util.Math.simplifyPolygon(t), HSCore.Util.Math.isPolygonInSidePolygon(t, c, !0)  ||  HSCore.Util.Math.isPolygonInSidePolygon(c, t, !0)) {

                    o.isFlagOn(r.EntityFlagEnum.removed)  &&  e.setFlagOn(HSCore.Model.EntityFlagEnum.removed), o.isFlagOn(r.EntityFlagEnum.hidden)  &&  e.setFlagOn(HSCore.Model.EntityFlagEnum.hidden);
                    const i = Math.abs(new l.Loop(t).calcArea());
                    n.push({

                        diffArea: Math.abs(s - i),
                        info: {

                            cId: o.id,
                            nc: e,
                            oId: o.outerLoop.id,
                            nco: e.outerLoop
                        }
                })
        }
})), n.sort(((e, t) => e.diffArea - t.diffArea));
const d = n[0];
if (d) {

    const e = d.info;
    i.set(e.cId, e.nc), i.set(e.oId, e.nco)
}
}
}
}))
}
static _getSortedLayers(e) {

    const t = [];
    e.forEachLayer((e => {

        t.push(e)
    }));
const o = [];
let i = t.find((t => void 0   == =  t.prev  &&  t  ! ==   e.outdoorLayer  &&  t  ! ==   e.ceilingLayer));
for (; i;) o.push(i),
i = i.next;
return t.forEach((e => {

    o.includes(e)  ||  o.push(e)
})),
o
}
static _createOldLoop(e) {

    let t = e.root;
    const o = new H.Loop;
    for (; t;) {

        let i,
        n;
        const r = y.Vertex.create(t.from.x, t.from.y, t.from.z),
        a = y.Vertex.create(t.to.x, t.to.y, t.to.z),
        s = t.arcInfo;
        if (s) {

            const e = F.ArcCurve.create(s.center, s.clockwise),
            t = O.Edge.create(r, a);
            t.curve = e,
            i = L.CoEdge.createFromEdge(t)
        } else i = L.CoEdge.create(r, a);
    if (o.appendCoEdge(i, n), n = i, t = t.next, t   == =  e.root) break
}
return o
}
static _createLoop(e) {

    let t = e.root;
    const o = [];
    for (; t;) {

        if (t.arcInfo) {

            const e = Math.sqrt(Math.pow(t.from.x - t.arcInfo.center.x, 2) + Math.pow(t.from.y - t.arcInfo.center.y, 2)),
            i = l.Arc3d.makeArcByStartEndPoints(t.arcInfo.center, e, {

                x: 0,
                y: 0,
                z: 1
            }, t.from, t.to, !t.arcInfo.clockwise);
        o.push(i)
    } else o.push(new l.Line3d(t.from, t.to));
if (t = t.next, t   == =  e.root) break
}
return HSCore.Model.Loop.createFromCurves(o)
}
static migrateSlab(e, t, o) {

    const i = h.DocManager.instance().slabProviderMap;
    e.forEachSlab((e => {

        const t = new d.SlabDataProvider(e);
        i.set(e.id, t)
    }));
const n = new Map;
for (const i of Object.keys(e.floorSlabs)) {

    let r = e.floorSlabs[i].baseProfile.toPolygon();
    r = HSCore.Util.Math.simplifyPolygon(r);
    for (const e of Object.keys(t.floorSlabs)) {

        const a = t.floorSlabs[e];
        let s = a.baseProfile.toPolygon();
        if (s = HSCore.Util.Math.simplifyPolygon(s), HSCore.Util.Math.isPolygonOverlapped(r, s)) {

            const t = n.get(e);
            t ? t.push(i) : n.set(e, [i]),
            o.set(i, a)
        }
}
}
n.forEach(((o, i) => {

    const n = t.floorSlabs[i],
    r = o.map((t => e.floorSlabs[t])),
    a = I.TgSlabUtil.getStructuresInSlab(n, t).map((e => e instanceof x.Wall ? e.crossPath : e.profile  ||  [])),
    s = r.map(((e, t) => {

        const o = this._createLoop(e.baseProfile);
        return 0   == =  t  &&  (n.baseProfile = o), o.getLoopCurves2d()
    })),
l = U.TgWallUtil.PTInstance().union(s, a).map((e => ({

    outer: e[0],
    holes: e.slice(1)
})))[0];
l  &&  0   == =  l.holes.length  &&  I.TgSlabUtil.updateSlabProfile(n, l.outer)
}));
for (const i of Object.keys(e.ceilingSlabs)) {

    const n = e.ceilingSlabs[i].baseProfile.toPolygon();
    for (const e of Object.keys(t.ceilingSlabs)) {

        const r = t.ceilingSlabs[e];
        let a = r.baseProfile.toPolygon();
        a = HSCore.Util.Math.simplifyPolygon(a),
        HSCore.Util.Math.isPolygonOverlapped(n, a)  &&  o.set(i, r)
    }
}
I.TgSlabUtil.updateLayerSlabFaces(t, z.SpaceSlabFitType.Deprecated)
}
static migrateDOpeningDoorStone(e) {

    e.forEach((e => {

        e.setBottomFaceMaterial(e.bottomFaceMaterial)
    }))
}
static migrateDOpening(e, t, o, i) {

    const n = Object.values(i.data).filter((t => {

        if (0  !=  (t.flag & HSCore.Model.EntityFlagEnum.removed)  ||  0  !=  (t.flag & HSCore.Model.EntityFlagEnum.hidden)) return q.Logger.console.log(`migrate ignore ${
            t.id
        }`), !1;
    if ("DAssembly"   == =  t.l  &&  t.customizationContentType  &&  (t.customizationContentType.includes(HSConstants.CustomizationContentType.RoomDoor)  ||  t.customizationContentType.includes(HSConstants.CustomizationContentType.RoomWindow))) {

        const o = i.data[e.id];
        return (o.c  ||  o.children  ||  []).includes(t.id)
    }
return !1
})),
r = [];
return n.forEach((e => {

    const n = e.c  ||  e.children;
    let s;
    n.map((e => i.data[e])).forEach((e => {

        if ("DHole"   == =  e.l)
        for (let t = n.length - 1; t  >=  0; t--)
        if (n[t]   == =  e.id) {

            n.splice(t, 1), s = e.id;
            break
        }
})), e.l = "DOpening";
const l = a.Entity.buildEntityFromDump(e, i);
if (l) {

    try {

        if (t.addChild(l), new R.OpeningSnapHelper(l, t, !0, !0).snapToWall(), s) {

            l.doorStoneMaterialEnabled = i.data[s]._isDoorStoneMaterialEnabled;
            const e = i.data[s].bottomFaceMaterial;
            if (e) {

                const t = a.Entity.loadFromDumpById(e, i);
                l.migrationBottomFaceMaterial(t)
            }
    }
r.push(l)
} catch (e) {

q.Logger.console.info("migrate snap fail"), q.Logger.console.info(e)
}
q.Logger.console.log(`migrate success ${
    e.id
} new Id ${
l.id
}`), o.set(e.id, l)
}
})),
r
}
static migrateCornerWindow(e, t, o, n) {

    return i(this, void 0, void 0, (function* () {

        const i = {

            "e22238df-bd8a-468c-9d76-6d5a848e3014": "7310d06c-993c-45cc-b375-071640c6c368",
            "ff367fc0-8e9e-48a5-b82d-9e0eaad2c5e2": "3c966d5c-bd84-4858-af32-1c2ad731e2e7",
            "ff367fc0-8e9e-48a5-b82d-9e0eaad2c5e8": "5c5523c7-fc70-4775-825c-c8b8b1ac0c8b",
            "ae135459-299f-46d5-b0fd-feee01764ef9": "437be1dc-054e-45ec-9d8e-dee8fd521c6d",
            "97c63f17-3a22-46bb-98bd-15310f8d79b5": "5e824767-deef-49c6-8785-e7cd4e9a3cf4",
            "72e58465-01c2-46de-ac81-22bc900ce05c": "55f844be-611d-4a3c-9186-54998eed6b97",
            "ff367fc0-8e9e-48a5-b82d-9e0eaad2c5e4": "bf32d97d-4881-48f2-ac5f-dca69f409312",
            "ef267fc0-8e9e-48a5-b82d-9e0eaad2c5e1": "4030320e-ac58-4da6-ab02-142ca3df5f4c",
            "ff367fc0-8e9e-48a5-b82d-9e0eaad2c5e1": "96287e41-80b3-48e6-8104-ab50f992d40d",
            "5eea3d02-7068-476a-8035-8f54d32fec95": "a7eb3f1f-d395-4bac-b14f-f363648389dd",
            "ff367fc0-8e9e-48a5-b82d-9e0eaad2c5e3": "0680b488-edcf-493c-908b-aa136129c6b7",
            "ee4c0d03-517e-4363-91f0-729163b84a88": "dc78a018-50b7-47aa-9767-d8742e323bf1",
            "ff267fc0-8e9e-48a5-b82d-9e0eaad2c5e1": "96287e41-80b3-48e6-8104-ab50f992d40d"
        },
    r = Object.values(n.data).filter((t => {

        if (0  !=  (t.flag & HSCore.Model.EntityFlagEnum.removed)  ||  0  !=  (t.flag & HSCore.Model.EntityFlagEnum.hidden)) return q.Logger.console.log(`migrate ignore ${
            t.id
        }`), !1;
    if ("POrdWindow"   == =  t.l  ||  "BayWindow"   == =  t.l  ||  "CorFWindow"   == =  t.l  ||  "CorWindow"   == =  t.l  ||  i[t.seekId]) {

        const o = n.data[e.id];
        return (o.c  ||  o.children  ||  []).includes(t.id)
    }
return !1
})),
a = HSCatalog.Manager.instance(),
s = r.map((e => {

    const t = i[e.seekId],
    o = n.productsMap.get(t) ? n.productsMap.get(t) : a.getBuildingProductMeta(t);
    if (o) return A.ParametricOpening.preFetchDependentMeta(o)
})),
l = yield Promise.all(s);
r.forEach(((e, r) => {

    var s, c, d, h;
    const u = i[e.seekId],
    g = n.productsMap.get(u) ? n.productsMap.get(u) : a.getBuildingProductMeta(u);
    if (!g) return;
    const p = (e.c  ||  e.children).map((e => n.data[e])),
    f = A.ParametricOpening.create(g),
    m = l[r];
    f.buildOpening(g, m), t.addChild(f);
    const y = new Map;
    f.x = e.x, f.y = e.y;
    const _ = e.parameters;
    let C, S, P;
    try {

        const e = p.find((e => "ParmWinSill"   == =  e.l));
        C = n.materialsData.get(e.parameters.materialData)  ||  n.data.get(e.parameters.materialData), null   == =  (s = f.metaInfo)  ||  void 0   == =  s  ||  s.dependentMetaDates.push(C);
        const t = p.find((e => "ParmWinPoc"   == =  e.l));
        S = n.materialsData.get(t.parameters.materialData)  ||  n.data.get(t.parameters.materialData), null   == =  (c = f.metaInfo)  ||  void 0   == =  c  ||  c.dependentMetaDates.push(S), P = p.find((e => "ParmWindow"   == =  e.l))
    } catch (e) {

    q.Logger.console.info("migrate get material property fail")
}
try {

    const t = void 0   == =  _.showSill  ||  _.showSill,
    i = void 0  ! ==   _.showPocket  &&  !!_.showPocket,
    n = o.get(e.host),
    r = Object.values(n.faces.left).some((e => !!e.roomInfo)) ? n.curve.getEndPt() : n.curve.getStartPt();
    Number.isFinite(Number.parseFloat(e.z))  &&  y.set(HSConstants.ParametricDoorWindowSystemVariablesName.SingleDoorGroundClearance, e.z), Number.isFinite(Number.parseFloat(e.ZLength))  &&  y.set(HSConstants.ParametricDoorWindowSystemVariablesName.SingleDoorHeight, e.ZLength), "POrdWindow"   == =  e.l  ||  e.Class   == =  HSConstants.ModelClass.NgPOrdinaryWindow ? (Number.isFinite(Number.parseFloat(_.sideB))  &&  y.set(HSConstants.ParametricDoorWindowSystemVariablesName.OrdinaryWindowWidth, 1e3 * _.sideB), Number.isFinite(Number.parseFloat(_.height))  &&  y.set(HSConstants.ParametricDoorWindowSystemVariablesName.OrdinaryWindowHeight, 1e3 * _.height), Number.isFinite(Number.parseFloat(_.indent))  &&  y.set(HSConstants.ParametricDoorWindowSystemVariablesName.Indent, 1e3 * _.indent), y.set("ct", i), y.set("cts", t), (null  ==  C ? void 0 : C.seekId)  &&  y.set("ctsCZ", C.seekId), (null  ==  S ? void 0 : S.seekId)  &&  y.set(HSConstants.ParametricDoorWindowSystemVariablesName.OrdinaryWindowMaterial, S.seekId), (null   == =  (h = null   == =  (d = null  ==  P ? void 0 : P.parameters)  ||  void 0   == =  d ? void 0 : d.frame)  ||  void 0   == =  h ? void 0 : h.equalparts)  &&  y.set("dys", P.parameters.frame.frameNumber)) : "BayWindow"   == =  e.l  ||  e.Class   == =  HSConstants.ModelClass.NgBayWindow ? (Number.isFinite(Number.parseFloat(_.sideB))  &&  y.set(HSConstants.ParametricDoorWindowSystemVariablesName.BayWindowWidth, 1e3 * _.sideB), Number.isFinite(Number.parseFloat(_.height))  &&  y.set(HSConstants.ParametricDoorWindowSystemVariablesName.BayWindowHeight, 1e3 * _.height), Number.isFinite(Number.parseFloat(_.sideC))  &&  y.set(HSConstants.ParametricDoorWindowSystemVariablesName.BayWindowDepth, 1e3 * _.sideC), y.set("ct", i), y.set("cts", t), (null  ==  C ? void 0 : C.seekId)  &&  y.set("ctscz", C.seekId), (null  ==  S ? void 0 : S.seekId)  &&  y.set(HSConstants.ParametricDoorWindowSystemVariablesName.BayWindowMaterial, S.seekId)) : "CorFWindow"   == =  e.l  ||  e.Class   == =  HSConstants.ModelClass.NgCornerFlatWindow ? (r  &&  (f.x = r.x, f.y = r.y), Number.isFinite(Number.parseFloat(_.sideB))  &&  y.set(HSConstants.ParametricDoorWindowSystemVariablesName.CornerWindowLeftWidth, 1e3 * _.sideB), Number.isFinite(Number.parseFloat(_.sideC))  &&  y.set(HSConstants.ParametricDoorWindowSystemVariablesName.CornerWindowRightWidth, 1e3 * _.sideC), Number.isFinite(Number.parseFloat(_.height))  &&  y.set(HSConstants.ParametricDoorWindowSystemVariablesName.CornerWindowHeight, 1e3 * _.height), y.set("CT", i), y.set("CTS", t), (null  ==  C ? void 0 : C.seekId)  &&  y.set("ctsCZ", C.seekId), (null  ==  S ? void 0 : S.seekId)  &&  y.set(HSConstants.ParametricDoorWindowSystemVariablesName.CornerWindowMaterial, S.seekId)) : "CorWindow"  ! ==   e.l  &&  e.Class  ! ==   HSConstants.ModelClass.NgCornerWindow  ||  (r  &&  (f.x = r.x, f.y = r.y), Number.isFinite(Number.parseFloat(_.sideA))  &&  y.set(HSConstants.ParametricDoorWindowSystemVariablesName.CornerBayWindowLeftDepth, 1e3 * _.sideA), Number.isFinite(Number.parseFloat(_.sideB))  &&  y.set(HSConstants.ParametricDoorWindowSystemVariablesName.CornerBayWindowLeftWidth, 1e3 * _.sideB), Number.isFinite(Number.parseFloat(_.sideC))  &&  y.set(HSConstants.ParametricDoorWindowSystemVariablesName.CornerBayWindowRightWidth, 1e3 * _.sideC), Number.isFinite(Number.parseFloat(_.sideD))  &&  y.set(HSConstants.ParametricDoorWindowSystemVariablesName.CornerBayWindowRightDepth, 1e3 * _.sideD), Number.isFinite(Number.parseFloat(_.height))  &&  y.set(HSConstants.ParametricDoorWindowSystemVariablesName.CornerBayWindowHeight, 1e3 * _.height), y.set("ct", i), y.set("cts", t), (null  ==  C ? void 0 : C.seekId)  &&  y.set("cstCZ", C.seekId), (null  ==  S ? void 0 : S.seekId)  &&  y.set(HSConstants.ParametricDoorWindowSystemVariablesName.CornerBayWindowMaterial, S.seekId)), f.z = _.elevation
} catch (e) {

q.Logger.console.info("migrate property fail")
}
f.storeProperty = y;
try {

    new R.OpeningSnapHelper(f, t, !0, !0).snapToWall()
} catch (e) {

q.Logger.console.info("migrate snap fail"), q.Logger.console.info(e)
}
q.Logger.console.log(`migrate success ${
    e.id
} new Id ${
f.id
}`), o.set(e.id, f)
}))
}))
}
static migrateOpening(e, t, o, i) {

    const n = {

        openings: new Map,
        wallHoleInfo: {

            holes: [],
            walls: []
        },
    slabHoleInfo: {

        holes: [],
        floors: []
    }
};
e.forEachOpening((e => {

    var a;
    if (e.isFlagOn(r.EntityFlagEnum.removed)  ||  !e.getHost()) return;
    if (e.XScale  <=  0  ||  e.YScale  <=  0  ||  e.ZScale  <=  0) return;
    const s = i.data[e.id];
    if (null   == =  s.x  ||  null   == =  s.y  ||  null   == =  s.z) return;
    let l;
    if (e instanceof S.Window ? l = new HSCore.Model.Window : e instanceof _.Door ? l = new HSCore.Model.Door : e instanceof C.Hole  &&  (l = new HSCore.Model.Hole), l) {

        const i = l;
        i.__profile = s.profile, i.initByMeta(e.metadata, void 0, !0), i.seekId = s.seekId  ||  i.seekId, i.__variationId = s.variationId  ||  i.seekId, i.__x = s.x, i.__y = s.y, i.__z = s.z, i.__XRotation = s.XRotation  ||  0, i.__YRotation = s.YRotation  ||  0, i.__ZRotation = s.ZRotation  ||  0, i.__XScale = s.XScale  ||  1, i.__YScale = s.YScale  ||  1, i.__ZScale = s.ZScale  ||  1, i.__isScalable = !!s.isScalable, i.__flip = s.flip  ||  0, i.__displayName = s.displayName  ||  (null   == =  (a = i.metadata)  ||  void 0   == =  a ? void 0 : a.name), isFinite(s.XLength)  &&  (i.__XLength = s.XLength), isFinite(s.YLength)  &&  (i.__YLength = s.YLength), isFinite(s.ZLength)  &&  (i.__ZLength = s.ZLength), i.topView = s.topView  ||  i.topView, i.modelTexture = s.modelTexture  ||  i.modelTexture, i.model3d = s.model3d  ||  i.model3d;
        const r = P.Content.getAnimationByType(s.animations, M.AnimationType.rotation);
        if (r ? (i.__isOpened = !0, i.__angle = r.angle, i.__anchor = r.anchor, i.__anchorAxis = r.axis) : (i.__isOpened = !1, i.__angle = 0, i.__anchor = [0, 0, 0], i.__anchorAxis = [0, 0, 1]), i.subCategory = s.subCategory  ||  i.subCategory, void 0  ! ==   s.swing  &&  (i.__swing = s.swing), i.__doorStoneMaterialEnabled = !!s._isDoorStoneMaterialEnabled, i._isDefaultAlign = !!s._isDefaultAlign, i.__thickness = s.thickness  ||  i.__thickness, s.host  &&  (E.ContentUtil.isNiche(e)  ||  (e.host instanceof u.Wall ? i.__thickness = e.host.width : e.host instanceof f.Slab  &&  (i.__thickness = e.host.thickness))), i.__indent = s.indent, i.__archHeight = s.archHeight  ||  0, e instanceof S.Window) i.__indent  ||  (i.__indent = i.__thickness / 2);
        else if (e instanceof _.Door) i.updateOpenStatus();
        else if (i.supportPM()) i.updateByPM();
        else if (s.paramData) i.getIO().setParams(i, s.paramData);
        else {

            const e = [{

                    id: "w",
                    value: i.XLength
                }, {

                id: "h",
                value: i.ZLength
            }];
    i.getIO().setParams(i, e)
}
const c = o.get(s.host),
d = v.OpeningUtil.getHostFaces(e),
h = [],
g = [];
d.forEach((e => {

    const t = o.get(e.id);
    t  &&  (h.push(t.id), g.push(t))
})), e.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  &&  i.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), n.openings.set(i, e), t.addChild(i), i.assignTo(c), o.set(e.id, i)
}
}));
const a = [];
return t.forEachOpening((e => a.push(e))),
B.OpeningFixer.ins.fixOpenings(a),
n
}
static _matchArcHoleSideFaces(e, t, o, i) {

    const n = new Set,
    r = e.getHost();
    if (r instanceof HSCore.Model.Wall  &&  r.isArcWall()) {

        const a = r.curve,
        s = [];
        e.sideFaces.forEach((e => {

            const t = e.rawGeometry.outer[0];
            t  &&  s.push({

                face: e,
                point: t,
                normalZ: e.surfaceObj.getNormal().z
            })
    }));
const c = [];
t.sideFaces.filter((e => {

    const t = o.getFacePath(e);
    t.length  >=  3  &&  c.push({

        face: e,
        point: t[0],
        normalZ: (0, W.getNormal)(t[0], t[1], t[2]).z
    })
}));
const d = s.filter((e => l.MathUtil.isNearlyEqual(e.normalZ, 0))),
h = c.filter((e => l.MathUtil.isNearlyEqual(e.normalZ, 0)));
d.sort(((e, t) => a.getParamAt(e.point) - a.getParamAt(t.point))),
h.sort(((e, t) => a.getParamAt(e.point) - a.getParamAt(t.point))),
d.forEach(((e, t) => {

    h[t]  &&  (i.set(h[t].face.id, e.face), i.set(h[t].face.outerLoop.id, e.face.outerLoop), n.add(e.face))
}));
const u = s.filter((e => l.MathUtil.isNearlyEqual(e.normalZ, -1))),
g = c.filter((e => l.MathUtil.isNearlyEqual(e.normalZ, -1)));
1   == =  u.length  &&  1   == =  g.length  &&  (i.set(g[0].face.id, u[0].face), i.set(g[0].face.outerLoop.id, u[0].face.outerLoop), n.add(u[0].face));
const p = s.filter((e => l.MathUtil.isNearlyEqual(e.normalZ, 1))),
f = c.filter((e => l.MathUtil.isNearlyEqual(e.normalZ, 1)));
1   == =  p.length  &&  1   == =  f.length  &&  (i.set(f[0].face.id, p[0].face), i.set(f[0].face.outerLoop.id, p[0].face.outerLoop), n.add(p[0].face))
}
return n
}
static _setTJointOrder(e) {

    e.isArcWall()  ||  (Z._setTJointOrderByType(e, N.JointPointType.from), Z._setTJointOrderByType(e, N.JointPointType.to))
}
static _hasTangent(e, t, o) {

    return !(o  ! ==   N.JointPointType.from  &&  o  ! ==   N.JointPointType.to  ||  !e.getWallEndJoints(t, o).some((e => e.type   == =  V.JointType.Tangent)))
}
static _getOldWallDatas(e, t) {

    const o = [],
    i = [];
    return e.forEach((e => {

        let n;
        n = e.curve ? l.Arc2d.makeArcByStartEndPoints(e.center, e.from, e.to, !e.clockwise) : new l.Line2d(e.from, e.to);
        const r = t.geometries.get(e.id);
        let a = r.geometry ? r.geometry.slice(0) : void 0;
        if (!a) return void i.push({

            wall: e,
            line: n
        });
    if (a.every((e => !e.arcInfo))  &&  (a = HSCore.Util.Math.simplifyPolygon(a)), !a  ||  a.length < 3) return void i.push({

        wall: e,
        line: n
    });
let s = !1;
HSCore.Util.Math.isClockwise(a)  &&  (a = a.reverse(), s = !0);
const c = [];
for (let t = 0, o = a.length - 1; t < a.length; o = t++) {

    let i;
    i = a[t].arcInfo  &&  a[o].arcInfo  &&  HSCore.Util.Math.nearlyEquals(a[t].arcInfo.radius, a[o].arcInfo.radius)  &&  HSCore.Util.Math.isSamePoint(a[t].arcInfo.center, a[o].arcInfo.center) ? l.Arc2d.makeArcByStartEndPoints(a[t].arcInfo.center, a[o], a[t], s ? a[t].arcInfo.clockwise : !a[t].arcInfo.clockwise) : new l.Line2d(a[o], a[t]), i  &&  !i.userData  &&  (i.userData = {
    }), i.userData.tag = this.getEdgeType(e, a[t], a[o]), c.push(i)
}
o.push({

    wall: e,
    line: n,
    geomLines: c
})
})),
{

    useWalls: o,
    unuseWalls: i
}
}
static _createJointsByParallelWalls(e, t, o) {

    const i = HSCore.Doc.getDocManager().activeDocument.wallJointManager,
    n = i.wallJointList.filter((t => t.wallInfos.length  &&  t.wallInfos.every((t => e.includes(t.wall)))));
    n.forEach((e => {

        if (G.JointUtil.isLType(e.type)) {

            const [t, o] = e.wallInfos;
            (Z._hasTangent(i, t.wall, t.type)  ||  Z._hasTangent(i, o.wall, o.type))  &&  (e.type = G.JointUtil.getDefaultTType())
        }
}));
const r = [];
if (n.forEach((e => {

    if (G.JointUtil.isTType(e.type)) {

        const [t, o] = e.wallInfos;
        if (!Z._hasTangent(i, t.wall, t.type)  &&  Z._hasTangent(i, o.wall, o.type)) {

            e.wallInfos = e.wallInfos.slice().reverse();
            const [t, o] = e.wallInfos;
            if (t.wall.id > o.wall.id) {

                const e = r.findIndex((e => e   == =  t.wall)),
                i = r.findIndex((e => e   == =  o.wall));
                if (e  >=  0  &&  i  >=  0) {

                    const t = r[e];
                    r[e] = r[i], r[i] = t
                } else e  >=  0 ? r.xInsert(e + 1, o.wall) : i  >=  0 ? r.xInsert(i, t.wall) : r.push(t.wall, o.wall)
        }
}
}
})), r.length) {

const e = r.map((e => parseInt(e.id))).sort(((e, t) => e - t)),
i = new Map(t),
n = new Map(o);
r.forEach(((r, a) => {

    const s = r.id,
    l = `${
        e[a]
    }`;
r.setIdByMigrate(l), t.set(l, i.get(s)), o.set(l, n.get(s))
}))
}
e.forEach((e => Z._setTJointOrder(e))),
U.TgWallUtil.processWallsJoints(e)
}
static _createDiyJoints(e, t, o, i) {

    const r = new Map;
    for (const [, e] of n.AssociationManager.instance().associations) e.forEach((e => {

        e instanceof m.PointOnLineAssociation  &&  e.entity instanceof u.Wall  &&  e.targets.forEach((t => {

            t instanceof y.Vertex  &&  r.set(t, e.entity)
        }))
}));
const a = [],
s = [];
e.forEach((e => {

    const o = t.get(e.id);
    s.includes(o.from)  ||  s.push(o.from), s.includes(o.to)  ||  s.push(o.to)
})),
s.forEach((e => {

    const t = Object.values(e.parents),
    i = new Map;
    if (t.forEach((t => {

        const n = o.get(t.id);
        n  &&  (t.from   == =  e ? i.set(n, HSCore.Model.JointPointType.from) : t.to   == =  e  &&  i.set(n, HSCore.Model.JointPointType.to))
    })), r.get(e)) {

    const t = r.get(e);
    o.get(t.id)  &&  i.set(o.get(t.id), HSCore.Model.JointPointType.between)
}
a.push(i)
})),
HSCore.Util.Joint.createDIYJoints(a, i)
}
static _createNewWall(e, t, o, i, n) {

    const {

        wall: r,
        line: a,
        geomLines: s
    } = e,
l = HSCore.Model.Wall.create(a, r.width, r.height3d, void 0, r.wallType, r.isLoadBearing);
return r.isFlagOn(x.WallFlagEnum.heightEditable)  &&  l.setFlagOn(HSCore.Model.WallFlagEnum.heightEditable),
r.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  &&  l.setFlagOn(HSCore.Model.EntityFlagEnum.hidden),
l.userDefined = r.userDefined,
t.set(l.id, {

    oldWall: r,
    newWall: l
}),
o.set(r.id, l),
i.set(l.id, r),
n  &&  n.set(l, s  ||  []),
l
}
static _needFaceMatch(e, t) {

    for (const [, o] of t)
    if (o.includes(e)) return !1;
    return !0
}
static _mappingFloorCeiling(e, t, o, i, n) {

    if (!t  ||  !t.scene) return;
    const r = h.DocManager.instance().slabProviderMap;

    function a(e, t, o, r) {

        const a = [];
        t.forEach((t => {

            const o = e.getFacePath(t);
            if (!o) return;
            r  &&  o.reverse();
            const i = [{

                    outer: Y.ServiceManager.getMathService().getLinesFromVectors(o),
                    holes: []
                }];
        a.push({

            face: t,
            paths: i
        })
})),
o.forEach((e => {

    if (Z._needFaceMatch(e, i)) {

        const t = [{

                outer: e.worldRawPath2d.outer,
                holes: []
            }],
    o = [];
    a.forEach((e => {

        const {

            paths: i,
            face: r
        } = e, a = X.TgUtil.clip(t, i, Y.ClipMode.Inter).reduce(((e, t) => e + new l.Polygon([t.outer].concat(t.holes  ||  []).map((e => new l.Loop(e)))).calcArea()), 0);
    a > 0  &&  (n.get(r.id)  ||  U.TgWallUtil.isSame2D(t, i, 1e-4)  ||  n.set(r.id, !0), o.push({

        oldFaceId: r.id,
        area: a
    }))
})), o.length  &&  (o.sort(((e, t) => t.area - e.area)), i.has(o[0].oldFaceId) ? i.get(o[0].oldFaceId).push(e) : i.set(o[0].oldFaceId, [e]))
}
}))
}
Object.values(e.slabs).forEach((e => {

    const t = r.get(e.id);
    if (!t) return;
    const i = o.get(e.id);
    i  &&  (a(t, Object.values(e.topFaces).filter((e => e.Class   == =  HSConstants.ModelClass.NgFloor)), Object.values(i.topFaces).filter((e => e.Class   == =  HSConstants.ModelClass.NgFloor))), a(t, Object.values(e.bottomFaces).filter((e => e.Class   == =  HSConstants.ModelClass.NgCeiling)), Object.values(i.bottomFaces).filter((e => e.Class   == =  HSConstants.ModelClass.NgCeiling)), !0))
}))
}
static _getVerticalTgFaceCurve(e) {

    const t = U.TgWallUtil.getVerticalFaceCurve(e.rawPath.outer, e.surfaceObj.surface, e.surfaceObj.sameDirWithSurface);
    return t  &&  !t.isLine2d() ? new l.Line2d(t.getStartPt(), t.getEndPt()) : t
}
static _mappingSlabSideFace(e, t, o) {

    const i = [];
    Object.values(t.floorSlabs).forEach((e => {

        Object.values(e.sideFaces).forEach((e => {

            const t = Z._getVerticalTgFaceCurve(e);
            t  &&  i.push({

                face: e,
                line: t
            })
    }))
})),
Object.values(e.walls).forEach((e => {

    Object.values(e.leftFaces).concat(Object.values(e.rightFaces)).concat(Object.values(e.backFaces)).concat(Object.values(e.frontFaces)).forEach((e => {

        if (!o.has(e.id)) return;
        const t = Z._getWallVerticalFaceLine(e);
        t  &&  i.forEach((i => {

            if (Z._needFaceMatch(i.face, o)) {

                const n = t.line;
                let r = i.line;
                i.line.isArc2d()  &&  (r = new l.Line2d(r.getStartPt(), r.getEndPt())), Z._isCurveOverlap(n, r)  &&  o.get(e.id).push(i.face)
            }
    }))
}))
}))
}
static _isCurveOverlap(e, t) {

    const o = l.MathAlg.PositionJudge.curveCurveOverlap(e, t, 1e-4);
    return Z._curvePositionOverlapType.includes(o)
}
static logError(e, t, o, i) {

    k.BuilderUtil.logError("HSCore.Migration", e, t, o, i)
}
static logWarning(e) {

    k.BuilderUtil.logWarning("HSCore.Migration", e)
}
}
t.Migration = Z,
Z._curvePositionOverlapType = [l.MathAlg.CurveCuvePositonType.OVERLAP,
    l.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP],
Z._disableDiyJoint = !0
}
