/**
 * Module: NCustomizedBeamUtil
 * Original ID: 32642
 * Exports: NCustomizedBeamUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedBeamUtil = void 0;
const i = o(55256),
n = o(81711),
r = o(82625),
a = o(73858),
s = o(15602),
l = o(56214),
c = o(71879),
d = o(19353),
h = o(80300),
u = o(20198),
g = o(41861);
var p;
! function (e) {

    e.wall = "wall",
    e.structure = "structure",
    e.beam = "beam"
}(p  ||  (p = {
}));
class f {

    constructor(e, t, o = !1) {

        const n = this.getBeamFaceInfo(e, t);
        this.curves = n.curves,
        this.plane = n.plane,
        this.sameDirWithPlane = n.sameDirWithPlane,
        this.beam = e,
        this.faceType = t,
        this.originLoop = new i.Loop(this.curves.map((e => this.plane.getCurve2d(e)))),
        this.results = [],
        this.holes = [],
        this.isAux = o
    }
getBeamFaceInfo(e, t) {

    const o = e.generateBrep(!0, !0).getFaces().filter((e => e.tag   == =  t))[0],
    i = o.getSurface();
    return {

        curves: o.getCoedge3ds().map((e => e.getCurve())),
        plane: i,
        sameDirWithPlane: o.getSameDirWithSurface()
    }
}
}
class m {

    constructor(e, t, o) {

        this._patchSurface = e,
        this._curves = t,
        this._reverse = o
    }
get patchSurface() {

    return this._patchSurface
}
get curves() {

    return this._curves
}
get reverse() {

    return this._reverse
}
}
class y {

    constructor(e) {

        this.layer = e,
        this.walls = [],
        this.structures = [],
        this.beams = [],
        this.geoms = [],
        this.beamFaceGeomMp = new Map,
        this.wallStructureFaceMp = new Map,
        this.patchedBeamFaceMp = new Map
    }
build() {

    this.clearBeamHoles(this.layer),
    this.extract(this.layer),
    this.clearStructureWallFaces();
    const e = this.exbool();
    this.generate(e),
    this.refreshFaces()
}
clearBeamHoles(e) {

    Object.values(e.faces).forEach((e => {

        e.holes.some((e => e.type   == =  r.FaceHoleType.BeamHole))  &&  (e.holes = e.holes.filter((e => e.type  ! ==   r.FaceHoleType.BeamHole)), e.updateFaceMixpaint(), e.dirtyMaterial())
    }))
}
clearStructureWallFaces() {

    for (const [, e] of this.wallStructureFaceMp) e.holes.some((e => e.type   == =  r.FaceHoleType.BeamHole))  &&  (e.holes = e.holes.filter((e => e.type  ! ==   r.FaceHoleType.BeamHole)), e.updateFaceMixpaint(), e.dirtyMaterial())
}
extract(e) {

    this.geoms = [];
    const t = e.height;
    this.walls = Array.from(Object.values(e.walls)),
    this.structures = Array.from(Object.values(e.structures)),
    this.beams = Array.from(Object.values(e.beams)).filter((e => Math.abs(e.z + e.ZSize - t)  <=  1e-6)),
    this.walls.forEach((e => {

        this.extractGeomFromWall(e)
    })),
this.structures.forEach((e => {

    this.extractGeomFromStructure(e)
})),
this.beams.forEach((e => {

    this.extractGeomFromBeam(e)
})),
this.beams.forEach((e => {

    this.extractFaceGeomFromBeam(e)
}))
}
refreshFaces() {

    const e = (e, t, o) => {

        let r = [];
        if (t.isPlane()) {

            for (let t = 0; t < e.length; t++)
            if (0   == =  t) {

                const o = n.alg.ShellEdit.addEdges(e[t], r, i.Plane.makePlaneByPoints(e[t].map((e => e.getStartPt()))));
                o.addShells  &&  r.push(...o.addShells)
            } else {

            const o = n.alg.ShellEdit.addEdges(e[t], r, i.Plane.makePlaneByPoints(e[t].map((e => e.getStartPt()))));
            o.addShells  &&  r.push(...o.addShells)
        }
    if (e.length > 1) {

        const t = e.slice(1, e.length),
        o = r[0].getFaces().filter((e => e.getWires()[0].getCoedge3ds().map((e => e.getCurve())).some((e => t.flat().some((t => t.equals(e)))))));
        n.alg.ShellEdit.deleteFacesAndEdges(o, [])
    }
} else {

let i = [];
if (o)
for (let t = 0; t < e.length; t++) {

    const o = e[t],
    n = [];
    for (let e = o.length - 1; e  >=  0; e--) n.push(o[e].reversed());
    i.push(n)
} else i = e;
const a = n.alg.ShellBuilder.createFacesFromCurves(t, [i]).addShells;
a  &&  (r = a)
}
return r[0]
},
t = new Map;
for (const [o, n] of this.beamFaceGeomMp) {

    const r = o.split("/")[0],
    a = o.split("/")[1],
    s = n.originLoop.getAllCurves(),
    l = n.holes.map((e => e.getAllCurves())),
    c = y.PolygonTool().different([s], l);
    c.sort(((e, t) => {

        const o = new i.Loop(e[0]),
        n = new i.Loop(t[0]),
        r = o.getCentroidPoint(),
        a = n.getCentroidPoint();
        return r.x < a.x ? -1 : r.x > a.x ? 1 : r.y < a.y ? -1 : r.y > a.y ? 1 : 0
    }));
for (let o = 0; o < c.length; o++) {

    const i = a + "/" + r + "/" + o,
    s = e(c[o].map((e => e.map((e => n.plane.getCurve3d(e))))), n.plane, !1);
    s.userData = {

        beam: this.layer.beams[a],
        isAux: n.isAux
    },
t.set(i, s)
}
}
const o = new Set;
for (const [e, i] of t) {

    if (0   == =  i.getFaces().length) continue;
    const t = i.getFaces()[0];
    e.includes("bottom")  &&  t.reverse(),
    t.userData = {

        beam: i.userData.beam,
        isAux: i.userData.isAux
    },
this.layer.beamBuilder.hasTopoKey(e) ? this.layer.beamBuilder.updateFace(e, t).forEach((e => o.add(e))) : this.layer.beamBuilder.addFace(e, t).forEach((e => o.add(e)))
}
for (const [t, i] of this.patchedBeamFaceMp) {

    const n = this.layer.beams[i],
    r = e([t.curves], t.patchSurface, t.reverse);
    if (!r  ||  0   == =  r.getFaces().length) {

        g.Logger.console.assert(!1, "beam2: generate face failed");
        continue
    }
const a = r.getFaces()[0];
a.userData = {

    beam: n,
    isAux: !0
},
this.layer.beamBuilder.addFace("unknown", a).forEach((e => o.add(e)))
}
const a = new Map(this.layer.beamBuilder.faceMap);
this.layer.beamBuilder.faceMap.forEach(((e, t) => {

    o.has(t)  ||  (a.delete(t), this.layer.removeChild(t))
})),
a.size  ! ==   this.layer.beamBuilder.faceMap.size  &&  (this.layer.beamBuilder.faceMap = a);
for (const [, e] of this.wallStructureFaceMp) e.holes.some((e => e.type   == =  r.FaceHoleType.BeamHole))  &&  e.updateFaceMixpaint()
}
exbool() {

    const e = this.extractPTEdge(),
    t = y.PolygonTool().exbool(e, 1e-6, {

        clean: 1,
        scaleFix: 0
    }),
o = new Map;
return t.list.filter((e => e.outer.length > 0)).forEach((e => {

    const t = [],
    n = new i.Loop(e.outer.map((e => e.isRev ? e.edge.curve.reversed() : e.edge.curve.clone()))),
    r = n.getCentroidPoint();
    this.geoms.forEach((e => {

        if (e.loop.isClosed()  &&  i.MathAlg.PositionJudge.ptToLoop(r, e.loop).type   == =  i.MathAlg.PtLoopPositonType.IN) {

            if (n.getAllCurves().some((t => i.MathAlg.PositionJudge.ptToLoop(t.getMidPt(), e.loop).type   == =  i.MathAlg.PtLoopPositonType.OUT))) return;
            t.push(e)
        }
})), t.some((e => e.type   == =  p.beam))  &&  o.set(e, t)
})),
o
}
extractPTEdge() {

    const e = [];
    return this.geoms.forEach((t => {

        t.curves.forEach((o => {

            e.push({

                curve: o.curve,
                id: t.type   == =  p.beam ? o.id + "/" + t.id : o.id + "-" + t.id
            })
    }))
})),
e
}
generate(e) {

    for (const [t, o] of e) {

        const e = o.filter((e => e.type   == =  p.structure  ||  e.type   == =  p.wall)),
        i = Math.max(...o.filter((e => e.type   == =  p.beam)).map((e => e.height))),
        n = 0   == =  e.length ? 0 : Math.max(...e.map((e => e.height))),
        r = this.layer.height;
        this.handleSideFace(t, o, i, n, r),
        this.handleTopFace(t, o, i, r),
        this.handleBottomFace(t, o, i, r)
    }
}
handleSideFace(e, t, o, n, r) {

    let a = "keep";
    a = 1   == =  t.length ? "keep" : "sub";
    for (const s of e.outer) {

        const e = i.Plane.XOY(this.layer.height).getCurve3d(s.edge.curve),
        l = s.oldId,
        c = l.filter((e => e.toString().includes("/"))).sort(((e, t) => {

            const o = this.layer.beams[e.toString().split("/")[1]],
            i = this.layer.beams[t.toString().split("/")[1]];
            return o.isPrimary()  &&  !i.isPrimary() ? -1 : !o.isPrimary()  &&  i.isPrimary() ? 1 : parseInt(o.id) - parseInt(i.id)
        })),
    d = l.filter((e => e.toString().includes("-")));
    if (l.length  ! ==   c.length)
    if (0  ! ==   c.length) "keep"   == =  a ? this.handleKeepModeSideFaceCase3(c, d, e, o, n, r) : this.handleSubModeSideFaceCase3(c, d, e, o, n, r);
    else {

        const i = t.filter((e => e.type   == =  p.beam)).sort(((e, t) => parseInt(e.id) - parseInt(t.id)))[0].id;
        "keep"   == =  a ? this.handleKeepModeSideFaceCase2(d, e, o, n, r, t[0].id) : this.handleSubModeSideFaceCase2(d, e, o, n, r, i)
    }
else "keep"   == =  a ? this.handleKeepModeSideFaceCase1(c, e, o, r) : this.handleSubModeSideFaceCase1(c, e, o, r, t)
}
}
handleTopFace(e, t, o, n) {

    let a = "keep";
    if (a = 1   == =  t.length ? "keep" : "sub", "keep"   == =  a) return;
    const s = t.filter((e => e.type  ! ==   p.structure  &&  e.type  ! ==   p.wall  ||  !(o < n - e.height)));
    s.sort(((e, t) => {

        if (e.type   == =  p.beam  &&  t.type  ! ==   p.beam) return -1;
        if (e.type  ! ==   p.beam  &&  t.type   == =  p.beam) return 1;
        if (e.type  ! ==   p.beam  &&  t.type  ! ==   p.beam) return 0;
        const o = this.layer.beams[e.id],
        i = this.layer.beams[t.id];
        return o.isPrimary()  &&  !i.isPrimary() ? -1 : !o.isPrimary()  &&  i.isPrimary() ? 1 : parseInt(o.id) - parseInt(i.id)
    }));
const l = Math.max(...s.filter((e => e.type  ! ==   p.beam)).map((e => e.height)))   == =  this.layer.height ? 0 : 1;
let c = s.slice(l, s.length);
c = s.every((e => e.type   == =  p.beam)) ? s.slice(1, s.length) : c.filter((e => e.type   == =  p.beam));
const d = e.outer.map((e => e.isRev ? e.edge.curve.reversed() : e.edge.curve));
c.forEach((e => {

    if (e.type   == =  p.beam) {

        const t = "top/" + e.id,
        o = this.beamFaceGeomMp.get(t);
        if (!o) return;
        const r = d.map((e => i.Plane.XOY(n).getCurve3d(e))).map((e => o.plane.getCurve2d(e))),
        a = new i.Loop(r);
        a.isAnticlockwise()  ||  a.reverse(), o.holes.push(a)
    } else {

    const t = e.type   == =  p.wall ? this.layer.walls[e.id] : this.layer.structures[e.id],
    o = t.faceList.filter((e => "top"   == =  t.getFaceType(e)))[0],
    n = d.map((t => i.Plane.XOY(e.height).getCurve3d(t))),
    a = n[0].getStartTangent().cross(n[1].getStartTangent()),
    s = o.surfaceObj.sameDirWithSurface ? o.surfaceObj.getNormal(n[0].getStartPt()) : o.surfaceObj.getNormal(n[0].getStartPt()).reversed();
    let l = [];
    if (a.dot(s) < 0)
    for (let e = n.length - 1; e  >=  0; e--) l.push(n[e].reversed());
    else l = n.map((e => e.clone()));
    const c = o.holes.slice();
    c.push({

        id: e.id,
        isRaw: !0,
        type: r.FaceHoleType.BeamHole,
        outer: l,
        holes: []
    }), o.holes = c
}
}))
}
handleBottomFace(e, t, o, n) {

    let r = "keep";
    if (r = 1   == =  t.length ? "keep" : "sub", "keep"   == =  r) return;
    const a = t.filter((e => e.type  ! ==   p.structure  &&  e.type  ! ==   p.wall  ||  !(o < n - e.height)));
    a.sort(((e, t) => {

        if (e.type   == =  p.beam  &&  t.type  ! ==   p.beam) return -1;
        if (e.type  ! ==   p.beam  &&  t.type   == =  p.beam) return 1;
        if (e.type  ! ==   p.beam  &&  t.type  ! ==   p.beam) return 0;
        const o = this.layer.beams[e.id],
        i = this.layer.beams[t.id];
        return Math.abs(o.ZSize - i.ZSize)  <=  1e-6 ? o.isPrimary()  &&  !i.isPrimary() ? -1 : !o.isPrimary()  &&  i.isPrimary() ? 1 : parseInt(o.id) - parseInt(i.id) : i.ZSize - o.ZSize
    }));
let s = a.slice(0, a.length);
s = a.every((e => e.type   == =  p.beam)) ? a.slice(1, a.length) : s.filter((e => e.type   == =  p.beam));
const l = e.outer.map((e => e.isRev ? e.edge.curve.reversed() : e.edge.curve));
s.forEach((e => {

    if (e.type   == =  p.beam) {

        const t = "bottom/" + e.id,
        o = this.beamFaceGeomMp.get(t);
        if (!o) return;
        const r = l.map((t => i.Plane.XOY(n - e.height).getCurve3d(t))).map((e => o.plane.getCurve2d(e))),
        a = new i.Loop(r);
        a.isAnticlockwise()  ||  a.reverse(), o.holes.push(a)
    }
}))
}
handleKeepModeSideFaceCase1(e, t, o, n) {

    const r = e.map((e => {

        const t = e.split("/"),
        o = t[t.length - 1];
        return this.beams.find((e => e.id   == =  o))
    })),
a = Math.min(...r.map((e => e.ZSize))),
s = t.getStartPt().clone(),
l = t.getEndPt().clone(),
c = l.transformed(i.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: -a
})),
d = s.transformed(i.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: -a
}));
if (e.length > 1)
for (let t = 0; t < e.length; t++) {

    const o = e[t];
    this.makeHoleForBeamGeom(o, s, l, c, d)
}
}
handleKeepModeSideFaceCase2(e, t, o, i, n, r) {

    let a,
    s = [],
    l = !1;
    for (const c of e) {

        const e = this.makeHoleForWallStructureFace(c, t, o, i, n, r);
        e  &&  (s = e.curves, a = e.surface, l = e.reverse)
    }
if (0   == =  s.length  ||  !a) return;
const c = r,
d = [s[0].reversed(),
    s[3].reversed(),
    s[2].reversed(),
    s[1].reversed()];
this.patchFaceForBeam(c, d, a, l)
}
handleKeepModeSideFaceCase3(e, t, o, n, r, a) {

    const s = t.map((e => e.split("-")[1])).map((e => this.geoms.find((t => t.id   == =  e)))).map((e => e ? e.height : 0)),
    l = Math.max(...s);
    if (a - l > n) return;
    const c = o.getStartPt().transformed(i.Matrix4.makeTranslate({

        x: 0,
        y: 0,
        z: -(a - l)
    })),
d = o.getEndPt().transformed(i.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: -(a - l)
})),
h = d.transformed(i.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: -n
})),
u = c.transformed(i.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: -n
}));
if (e.length > 1)
for (let t = 0; t < e.length; t++) {

    const o = e[t];
    this.makeHoleForBeamGeom(o, c, d, h, u)
}
this.beamFaceGeomMp.get(e[0])  &&  (this.beamFaceGeomMp.get(e[0]).isAux = !0);
for (const i of t) {

    const t = e.map((e => e.split("/")[1])).sort(((e, t) => parseInt(e) - parseInt(t)))[0];
    this.makeHoleForWallStructureFace(i, o, n, r, a, t)
}
}
handleSubModeSideFaceCase1(e, t, o, n, r) {

    const a = r.filter((e => e.type   == =  p.beam)).map((e => e ? e.height : 0)).sort(((e, t) => e - t)),
    s = r.filter((e => e.type  ! ==   p.beam)).map((e => e ? e.height : 0)).sort(((e, t) => t - e));
    let l = !1;
    r.some((e => e.type   == =  p.beam  &&  i.MathAlg.PositionJudge.ptToLoop(new i.Vector2(t.getMidPt().toXY()), e.loop).type   == =  i.MathAlg.PtLoopPositonType.IN))  &&  (l = !0),
    e.sort(((e, t) => {

        const o = this.layer.beams[e.toString().split("/")[1]],
        i = this.layer.beams[t.toString().split("/")[1]];
        return o.isPrimary()  &&  !i.isPrimary() ? -1 : !o.isPrimary()  &&  i.isPrimary() ? 1 : parseInt(o.id) - parseInt(i.id)
    }));
let c = 0;
if (a.length > 1  &&  (c = a[a.length - 2]), 0  ! ==   c) {

    const o = t.getStartPt().transformed(i.Matrix4.makeTranslate({

        x: 0,
        y: 0,
        z: -0
    })),
n = t.getEndPt().transformed(i.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: -0
})),
r = n.transformed(i.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: -c
})),
a = o.transformed(i.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: -c
}));
let s = e;
l  ||  (s = s.slice(1));
for (const e of s) this.makeHoleForBeamGeom(e, o, n, r, a)
}
let d = this.layer.height,
h = this.layer.height;
if (s.length > 0  &&  n - s[0] < o  &&  (d = n - s[0], h = o), d  ! ==   h) {

    const o = t.getStartPt().transformed(i.Matrix4.makeTranslate({

        x: 0,
        y: 0,
        z: -d
    })),
n = t.getEndPt().transformed(i.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: -d
})),
r = n.transformed(i.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: -h
})),
a = o.transformed(i.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: -h
}));
for (const t of e) this.makeHoleForBeamGeom(t, o, n, r, a)
}
}
handleSubModeSideFaceCase2(e, t, o, i, n, r) {

    for (const a of e) this.makeHoleForWallStructureFace(a, t, o, i, n, r)
}
handleSubModeSideFaceCase3(e, t, o, i, n, r) {

    this.handleKeepModeSideFaceCase3(e, t, o, i, n, r)
}
makeHoleForBeamGeom(e, t, o, n, r) {

    const a = this.beamFaceGeomMp.get(e);
    if (!a) return;
    const s = a.plane.getCoord(),
    l = s.getLocalPtAt(t),
    c = s.getLocalPtAt(o),
    d = s.getLocalPtAt(n),
    h = s.getLocalPtAt(r),
    u = new i.Loop([l, c, d, h]);
    u.isAnticlockwise()  ||  u.reverse(),
    a.holes.push(u)
}
patchFaceForBeam(e, t, o, i) {

    const n = new m(o, t, i);
    this.patchedBeamFaceMp.set(n, e)
}
makeHoleForWallStructureFace(e, t, o, n, a, s) {

    const l = e.split("-")[0],
    c = e.split("-")[1],
    d = this.geoms.filter((e => e.id   == =  c))[0];
    if (a - o  >=  d.height) return;
    const h = d.height,
    u = t.transformed(i.Matrix4.makeTranslate({

        x: 0,
        y: 0,
        z: -(a - h)
    })),
g = u.getStartPt().transformed(i.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: -(a - h)
})),
p = u.getEndPt().transformed(i.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: -(a - h)
})),
f = p.transformed(i.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: -(o + h - a)
})),
m = g.transformed(i.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: -(o + h - a)
})),
y = new i.Line3d(p, f),
_ = u.reversed().transform(i.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: -(o + h - a)
})),
C = new i.Line3d(m, g),
S = this.layer.faces[l],
P = u.getStartTangent(),
E = y.getStartTangent(),
M = P.cross(E),
v = S.surfaceObj.sameDirWithSurface ? S.surfaceObj.getNormal(g) : S.surfaceObj.getNormal(g).reversed();
let b = [u,
    y,
    _,
    C];
M.dot(v) < 0  &&  (b = [u.reversed(), C.reversed(), _.reversed(), y.reversed()]);
const T = S.holes.slice();
return T.push({

    id: s,
    isRaw: !0,
    type: r.FaceHoleType.BeamHole,
    outer: b,
    holes: []
}),
S.holes = T,
{

    curves: b,
    surface: S.surfaceObj.surface.clone(),
    reverse: !S.surfaceObj.sameDirWithSurface
}
}
extractGeomFromWall(e) {

    var t;
    const o = [];
    for (const i of e.faceList) {

        if (i.getMaster()  ! ==   e  ||  !["left", "right", "front", "back"].includes(HSCore.Util.Face.getFaceType(i))) continue;
        const n = i.getOuterLoopPolygon();
        if (!n  ||  0   == =  n.length) continue;
        if (n.every((e => e.z   == =  n[0].z))) continue;
        const r = null   == =  (t = i.faceInfo)  ||  void 0   == =  t ? void 0 : t.curve;
        r  &&  (o.push({

            curve: r,
            id: i.id
        }), this.wallStructureFaceMp.set(i.id, i))
}
this.geoms.push({

    curves: o,
    loop: new i.Loop(e.crossPath),
    height: e.height3d,
    id: e.id,
    type: p.wall
})
}
extractGeomFromStructure(e) {

    e instanceof d.NCustomizedCircleColumn ? this.extractGeomFromCircleStructure(e) : (e instanceof s.NCustomizedSquareColumn  ||  e instanceof l.NCustomizedRiser  ||  e instanceof c.NCustomizedFlue)  &&  this.extractGeomFromSquareStructure(e)
}
extractGeomFromCircleStructure(e) {

    var t;
    const o = e.profile[0],
    n = e.faceList.filter((t => e.getFaceType(t)   == =  a.StructureFaceType.circle)),
    r = [];
    for (const e of n) {

        const o = e.getOuterLoopPolygon();
        if (!o  ||  0   == =  o.length) continue;
        if (o.every((e => Math.abs(e.z - o[0].z) < 1e-6))) continue;
        const i = null   == =  (t = e.faceInfo)  ||  void 0   == =  t ? void 0 : t.curve;
        i  &&  (r.push({

            curve: i,
            id: e.id
        }), this.wallStructureFaceMp.set(e.id, e))
}
this.geoms.push({

    curves: r,
    loop: new i.Loop([o]),
    height: e.height3d,
    id: e.id,
    type: p.structure
})
}
extractGeomFromSquareStructure(e) {

    var t;
    const o = [];
    for (const i of e.faceList) {

        if (i.getMaster()  ! ==   e) continue;
        const n = i.getOuterLoopPolygon();
        if (!n  ||  0   == =  n.length) continue;
        if (n.every((e => Math.abs(e.z - n[0].z) < 1e-6))) continue;
        const r = null   == =  (t = i.faceInfo)  ||  void 0   == =  t ? void 0 : t.curve;
        r  &&  (o.push({

            curve: r,
            id: i.id
        }), this.wallStructureFaceMp.set(i.id, i))
}
e.profile  &&  this.geoms.push({

    curves: o,
    loop: new i.Loop(e.profile),
    height: e.height3d,
    id: e.id,
    type: p.structure
})
}
extractGeomFromBeam(e) {

    const t = [];
    for (const o of e.profile) {

        const e = o.userData.curveid;
        t.push({

            curve: o,
            id: e
        })
}
this.geoms.push({

    curves: t,
    loop: new i.Loop(t.map((e => e.curve))),
    height: e.ZSize,
    id: e.id,
    type: p.beam
})
}
extractFaceGeomFromBeam(e) {

    [h.BeamFaceType.top,
        h.BeamFaceType.left,
        h.BeamFaceType.front,
        h.BeamFaceType.right,
        h.BeamFaceType.back,
        h.BeamFaceType.bottom].forEach((t => {

        const o = t + "/" + e.id,
        i = new f(e, t);
        t   == =  h.BeamFaceType.top  &&  (i.isAux = !0), this.beamFaceGeomMp.set(o, i)
    }))
}
static PolygonTool() {

    return u.ServiceManager.getMiscService().PTInstance()
}
}
t.NCustomizedBeamUtil = y
}
