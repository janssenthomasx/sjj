/**
 * Module: WallMode
 * Original ID: 41464
 * Exports: WallSurfaceTypeEnum, WallTypeEnum, WallFlagEnum, WallFaceType, Wall_IO, Wall, WallMode
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__decorate  ||  function (e, t, o, i) {

        var n,
        r = arguments.length,
        a = r < 3 ? t : null   == =  i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
        if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) a = Reflect.decorate(e, t, o, i);
        else
        for (var s = e.length - 1; s  >=  0; s--)(n = e[s])  &&  (a = (r < 3 ? n(a) : r > 3 ? n(t, o, a) : n(t, o))  ||  a);
        return r > 3  &&  a  &&  Object.defineProperty(t, o, a),
        a
    };
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.WallSurfaceTypeEnum = t.WallTypeEnum = t.WallFlagEnum = t.WallFaceType = t.Wall_IO = t.Wall = t.WallMode = void 0;
const n = o(24567),
r = o(97842),
a = o(55256),
s = o(93611),
l = o(82625),
c = o(85492),
d = o(59145),
h = o(386),
u = o(59145),
g = o(59130),
p = o(65581),
f = o(48217),
m = o(41861);
var y,
C,
S,
P;
! function (e) {

    e.Inner = "Inner",
    e.Middle = "Middle",
    e.Outer = "Outer"
}(y = t.WallMode  ||  (t.WallMode = {
})),
function (e) {

    e[e.dimensionOff = 256] = "dimensionOff",
    e[e.hoverOn = 512] = "hoverOn",
    e[e.clickOn = 1024] = "clickOn",
    e[e.heightEditable = 2048] = "heightEditable",
    e[e.transparent = 4096] = "transparent",
    e[e.disableAutoConnect = 8192] = "disableAutoConnect",
    e[e.dragOn = 16384] = "dragOn"
}(C  ||  (C = {
})),
t.WallFlagEnum = C,
function (e) {

    e.left = "left",
    e.right = "right",
    e.top = "top",
    e.bottom = "bottom",
    e.front = "front",
    e.back = "back"
}(S  ||  (S = {
})),
t.WallFaceType = S,
Object.freeze(S),
function (e) {

    e.generic = "generic",
    e.gypsum_generic = "gypsum_generic",
    e.brick_generic = "brick_generic",
    e.concrete = "concrete"
}(P  ||  (P = {
})),
t.WallTypeEnum = P,
Object.freeze(P);
const E = e => {

    if (0   == =  e.length) return [];
    const t = e.map((e => e.getStartPt()));
    return t.push(e[e.length - 1].getEndPt()),
    t
};
var M;
! function (e) {

    e.inner = "inner",
    e.outer = "outer",
    e.top = "top",
    e.bottom = "bottom",
    e.from = "from",
    e.to = "to",
    e.outerfrom = "outerfrom",
    e.outerto = "outerto"
}(M  ||  (M = {
})),
t.WallSurfaceTypeEnum = M,
Object.freeze(M);
class v extends n.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.width = e.width,
    r.height3d = e.height3d,
    e.wallType  ! ==   P.generic  &&  (r.wallType = e.wallType),
    e.isLoadBearing  &&  (r.isLoadBearing = e.isLoadBearing),
    e.curve  &&  (r.curve = e.curve.dump()),
    r.mode = e.mode,
    e.__path  &&  (r.path = e.__path.map((e => ({

        curve: e.dump(),
        userData: e.userData
    })))),
e.__crossPath  &&  (r.crossPath = e.__crossPath.map((e => ({

    curve: e.dump(),
    userData: e.userData
})))),
t  &&  t(n, e),
n
}
load(e, t, o) {

    super.load(e, t, o);
    const i = {

        width: t.width,
        height3d: t.height3d,
        isLoadBearing: !!t.isLoadBearing,
        curve: a.Loader.load(t.curve),
        mode: t.mode
    };
t.path  &&  (i.path = t.path.map((e => {

    const t = a.Loader.load(e.curve);
    return t.userData = e.userData, t
}))),
t.crossPath  &&  (i.crossPath = t.crossPath.map((e => {

    const t = a.Loader.load(e.curve);
    return t.userData = e.userData, t
}))),
t.wallType  &&  (i.wallType = t.wallType),
n.Entity_IO.setEntityFields(e, i)
}
migrateLoad(e, t, o) {

    o  &&  (t.c  ||  t.children  ||  []).forEach((e => {

        const t = o.data  &&  o.data[e],
        i = [HSConstants.ModelClass.NgFace];
        ([HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgFace)].includes(t.l)  ||  i.includes(t.Class))  &&  n.Entity.loadFromDumpById(e, o, o.duringRestore)
    }))
}
}
t.Wall_IO = v;
class b extends n.Entity {

    getIO() {

        return v.instance()
    }
constructor(e = "", t) {

    super(e, t),
    this.wallType = P.generic,
    this.isLoadBearing = !1,
    this.setInternalFields({

        width: this.doc.globalWallWidth,
        height3d: this.doc.global_wall_height3d
    })
}
static createLineWall(e, t, o, i, n, r, s, l = y.Middle) {

    return b.create(new a.Line2d(e, t), o, i, n, r, s, l)
}
static createArcWall(e, t, o, i, n, r, s, l, c, d = y.Middle) {

    return b.create(a.Arc2d.makeArcByStartEndPoints(o, e, t, !i), n, r, s, l, c, d)
}
static create(e, t, o, i, n, r, a = y.Middle) {

    const s = new b,
    l = {

        width: t,
        height3d: o,
        curve: e,
        mode: a
    };
return i  &&  (l.path = i),
n  &&  (l.wallType = n),
void 0  ! ==   r  &&  (l.isLoadBearing = r),
s.setInternalFields(l),
s
}
clone() {

    const e = b.create(this.curve.clone(), this.width, this.height3d, c.TgWallUtil.cloneWallPath(this.path));
    return e.__crossPath = c.TgWallUtil.cloneWallPath(this.crossPath),
    e.copyProperty(this),
    e
}
get positionCurve() {

    return c.TgWallUtil.getPositionCurveByCurve(this, this.curve)
}
get fromPoint() {

    const e = this.positionCurve.getStartPt();
    return this.__fromPoint ? this.__fromPoint  &&  !e.equals(new a.Vector3(this.__fromPoint))  &&  this.__fromPoint.set(e.x, e.y, 0) : (this.__fromPoint = h.Vertex.create(e.x, e.y, 0), this.__fromPoint.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), this.addChild(this.__fromPoint)),
    this.__fromPoint
}
get toPoint() {

    const e = this.positionCurve.getEndPt();
    return this.__toPoint ? this.__toPoint  &&  !e.equals(new a.Vector3(this.__toPoint))  &&  this.__toPoint.set(e.x, e.y, 0) : (this.__toPoint = h.Vertex.create(e.x, e.y, 0), this.__toPoint.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), this.addChild(this.__toPoint)),
    this.__toPoint
}
get midPoint() {

    const e = this.positionCurve.getMidPt();
    return this.isArcWall() ? this.__midPoint ? this.__midPoint  &&  !e.equals(new a.Vector3(this.__midPoint))  &&  this.__midPoint.set(e.x, e.y, 0) : (this.__midPoint = HSCore.Model.Vertex.create(e.x, e.y, 0), this.__midPoint.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), this.addChild(this.__midPoint)) : this.__midPoint  &&  (this.removeChild(this.__midPoint), this.__midPoint = void 0),
    this.__midPoint
}
get faceIds() {

    const e = this.getUniqueParent();
    return e ? e.roomBuilder.faceObjs.filter((e => {

        var t;
        return !e.obj.isAux  &&  (null   == =  (t = e.obj.linkWallInfos)  ||  void 0   == =  t ? void 0 : t.some((e => e.id   == =  this.id)))
    })).map((e => e.id)) : []
}
get auxFaceIds() {

    const e = this.getUniqueParent();
    return e ? e.roomBuilder.faceObjs.filter((e => {

        var t;
        return e.obj.isAux  &&  (null   == =  (t = e.obj.linkWallInfos)  ||  void 0   == =  t ? void 0 : t.some((e => e.id   == =  this.id)))
    })).map((e => e.id)) : []
}
_getFacesObj(e) {

    const t = {
    };
Object.values(S).forEach((e => {

    t[e] = {
    }
}), this);
const o = this.getUniqueParent();
if (!o) return t;
for (const i of o.roomBuilder.faceObjs) {

    const o = i.obj;
    if (!!o.isAux  ! ==   e  ||  !o.linkWallInfos) continue;
    const n = o.linkWallInfos.find((e => e.id   == =  this.id));
    n  &&  t[n.type]  &&  (t[n.type][i.id] = this.doc.getEntityById(i.id))
}
return t
}
get faces() {

    return this._getFacesObj(!1)
}
get auxFaces() {

    return this._getFacesObj(!0)
}
get faceList() {

    return this.faceIds.reduce(((e, t) => {

        const o = this.doc.getEntityById(t);
        return o instanceof l.Face  &&  e.push(o), e
    }), [])
}
get auxFaceList() {

    return this.auxFaceIds.reduce(((e, t) => {

        const o = this.doc.getEntityById(t);
        return o instanceof l.Face  &&  e.push(o), e
    }), [])
}
set from(e) {

    this.from.equals(e)  ||  (this.curve = this._updateCurve(this.curve, e, this.to))
}
get from() {

    const e = this.curve.getStartPt();
    return new a.Vector3(e.x, e.y, 0)
}
set to(e) {

    this.to.equals(e)  ||  (this.curve = this._updateCurve(this.curve, this.from, e))
}
get to() {

    const e = this.curve.getEndPt();
    return new a.Vector3(e.x, e.y, 0)
}
set middle(e) {

    this.curve instanceof a.Arc2d  &&  !this.middle.equals(e)  &&  (this.curve = this._updateCurve(this.curve, this.curve.getStartPt(), this.curve.getEndPt(), e))
}
get middle() {

    const e = this.curve.getMidPt();
    return new a.Vector3(e.x, e.y, 0)
}
get jointCurve() {

    const e = this.doc.wallJointManager,
    t = e.getWallEndJoint(this, g.JointPointType.from),
    o = e.getWallEndJoint(this, g.JointPointType.to);
    let i,
    n;
    return i = t  &&  t.type & p.AllTJoint  &&  this   == =  t.walls[0] ? this.curve.getStartPt() : (null  ==  t ? void 0 : t.point)  ||  this.curve.getStartPt(),
    n = o  &&  o.type & p.AllTJoint  &&  this   == =  o.walls[0] ? this.curve.getEndPt() : (null  ==  o ? void 0 : o.point)  ||  this.curve.getEndPt(),
    this._updateCurve(this.curve, i, n, this.middle)
}
get geometry() {

    return c.TgWallUtil.getVectorsFromCurves(this.path)
}
get rawGeometry() {

    return c.TgWallUtil.getVectorsFromCurves(this.rawPath)
}
updateFromPoint(e) {

    if (e.equals(this.fromPoint)) return;
    const t = this._updateCurve(this.positionCurve, e, this.toPoint);
    this.curve = c.TgWallUtil.getCurveByPositionCurve(this, t)
}
updateToPoint(e) {

    if (e.equals(this.toPoint)) return;
    const t = this._updateCurve(this.positionCurve, this.fromPoint, e);
    this.curve = c.TgWallUtil.getCurveByPositionCurve(this, t)
}
updateMidPoint(e) {

    if (!this.midPoint  ||  e.equals(this.midPoint)) return;
    const t = this._updateCurve(this.positionCurve, this.fromPoint, this.toPoint, e);
    this.curve = c.TgWallUtil.getCurveByPositionCurve(this, t)
}
_updateCurve(e, t, o, i) {

    let n;
    if (e.isLine2d()) n = new a.Line2d(t, o);
    else if (i) n = a.Arc2d.makeArcByThreePoints(t, i, o)  ||  e.clone();
    else {

        const i = a.MathAlg.CalculateDistance.pointToCurve2dSigned(this.middle, new a.Line2d(this.from, this.to)) > 0 ? -a.CONST.PI_2 : a.CONST.PI_2,
        r = new a.Vector2(t, o).rotated(a.Vector2.O(), i).normalize(),
        s = new a.Vector2(t.x + o.x, t.y + o.y).multiplied(.5).added(r.multiply(this.sagitta));
        n = a.Arc2d.makeArcByThreePoints(t, s, o)  ||  e.clone()
    }
return n
}
get parent() {

    return this.getUniqueParent()
}
get leftPath() {

    return this.leftPaths[0]
}
get rightPath() {

    return this.rightPaths[0]
}
get leftPaths() {

    return this.path.filter((e => e.userData.tag   == =  S.left))
}
get rightPaths() {

    return this.path.filter((e => e.userData.tag   == =  S.right))
}
get fromPaths() {

    return this.path.filter((e => e.userData.tag   == =  S.front))
}
get toPaths() {

    return this.path.filter((e => e.userData.tag   == =  S.back))
}
get leftCurve() {

    return this.crossPath.filter((e => e.userData.tag   == =  S.left))[0]
}
get rightCurve() {

    return this.crossPath.filter((e => e.userData.tag   == =  S.right))[0]
}
get fromCurve() {

    return this.crossPath.filter((e => e.userData.tag   == =  S.front))[0]
}
get toCurve() {

    return this.crossPath.filter((e => e.userData.tag   == =  S.back))[0]
}
get fromPoints() {

    return E(this.fromPaths)
}
get toPoints() {

    return E(this.toPaths)
}
get leftFaces() {

    return this.getFaces(S.left)
}
get rightFaces() {

    return this.getFaces(S.right)
}
get topFaces() {

    return this.getFaces(S.top)
}
get bottomFaces() {

    return this.getFaces(S.bottom)
}
get frontFaces() {

    return this.getFaces(S.front)
}
get backFaces() {

    return this.getFaces(S.back)
}
get rotation() {

    return -HSCore.Util.Math.getAngleHorizontaleCCW(this.from, this.to)
}
setContents(e) {

}
addContent(e) {

}
removeContent(e) {

}
hasContent(e, t) {

}
getFaceType(e) {

    return e.getUniqueParent().roomBuilder.getFaceTypeByWall(e.id, this.id)  ||  ""
}
forEachFace(e, t) {

    e  &&  this.faceList.forEach((o => e.call(t, o)))
}
isArcWall() {

    return this.curve.isArc2d()
}
verify() {

    return this.validate()
}
validate() {

    const e = this.parent;
    return e ? (Object.values(P).includes(this.wallType)  ||  (log.error(`${
        this.tag
    }: invalid wallType.`, "HSCore.Verify.Error", !0), this.wallType = P.generic), this.isFlagOff(C.heightEditable)  &&  this.height3d  ! ==   e.height  &&  (this.height3d = e.height), !0) : (log.error(`${
    this.tag
}: invalid parents.`, "HSCore.Verify.Error", !0), !1)
}
refreshBoundInternal() {

    this.boundInternal.reset(),
    this.outline.forEach((e => this.boundInternal.appendPoint(e)))
}
_getPath() {

    this.__path  ||  (this.__path = c.TgWallUtil.cloneWallPath(this.rawPath));
    for (const e of this.__path) e.userData  ||  (e.userData = {
    }, e.userData.tag = "");
return this.__path
}
_getCrossPath() {

    this.__crossPath  ||  (this.__crossPath = c.TgWallUtil.cloneWallPath(this.path));
    for (const e of this.__crossPath) e.userData  ||  (e.userData = {
    }, e.userData.tag = "");
return this.__crossPath
}
_resetRawPath() {

    this.__rawPath = void 0,
    this.dirtyGeometry()
}
get rawPath() {

    return this.__rawPath  ||  (this.__rawPath = c.TgWallUtil.getWallPath(this.curve, this.width)),
    this.__rawPath
}
onChildAdded(e) {

    super.onChildAdded(e),
    e instanceof h.Vertex  &&  this.dirtyGeometry()
}
onChildRemoved(e) {

    super.onChildRemoved(e),
    e instanceof h.Vertex  &&  this.dirtyGeometry()
}
getFaces(e) {

    return this.faces[e]  ||  {
    }
}
splitByPoint(e) {

    if (this.length < .001) return;
    const t = this.curve.getParamAt(e),
    o = this.curve.getRange();
    if (t  <=  o.min  ||  t  >=  o.max) return;
    let i;
    const n = e,
    r = new a.Vector2(this.to);
    this.to = a.Vector3.XY(e),
    this.crossPath = this.rawPath,
    i = this.isArcWall() ? b.createArcWall(n, r, new a.Vector2(this.center), this.clockwise, this.width, this.height3d, void 0, this.wallType, this.isLoadBearing, this.mode) : b.createLineWall(n, r, this.width, this.height3d, void 0, this.wallType, this.isLoadBearing, this.mode),
    i.copyProperty(this);
    const s = this.getUniqueParent();
    s  &&  s.addChild(i);
    const l = this.doc.wallJointManager,
    d = l.getWallBetweenJoints(this),
    h = l.getWallEndJoints(this, g.JointPointType.to);
    g.WallJoint.create(p.JointType.Tangent).wallInfos = [{

            wall: this,
            type: g.JointPointType.to
        },
    {

        wall: i,
        type: g.JointPointType.from
    }];
for (const e of d) {

    const t = e.getLinkWallInfo(this);
    t  &&  t.type  ! ==   g.JointPointType.between  &&  (e.destroy(), c.TgWallUtil.createWallJoint({

        wall: this,
        pointType: g.JointPointType.to
    }, {

    wall: t.wall,
    pointType: t.type
}), c.TgWallUtil.createWallJoint({

wall: i,
pointType: g.JointPointType.from
}, {

wall: t.wall,
pointType: t.type
}))
}
for (const e of h) {

    const t = e.wallInfos.map((e => ({

        wall: e.wall,
        type: e.type
    }))),
o = t.find((e => e.wall   == =  this));
o  &&  (o.wall = i, e.wallInfos = t)
}
return c.TgWallUtil.processWallsJoints([this, i]),
i
}
merge(e) {

    const t = this.curve.clone(),
    o = e.curve;
    if (!t.isLine2d()  ||  !o.isLine2d()) return;
    const i = a.MathAlg.CalculateProject.line1ToLine2(o, t),
    n = a.Interval.merge([t.getRange().clone(), i]),
    r = n.length;
    if (0   == =  r) return;
    const s = new a.Interval(n[0].min, n[r - 1].max),
    l = t.setRange(s);
    this.curve = l,
    this.crossPath = this.rawPath,
    this._postMerge(e)
}
_postMerge(e) {

    const t = this.doc.wallJointManager,
    o = c.TgWallUtil.getTangentJoint(this, e);
    if (!o) return e.remove(),
    t.removeWallJoints(this),
    c.TgWallUtil.createWallJoints(this),
    void c.TgWallUtil.processWallsJoints([this]);
    const i = o.getWallPointType(this),
    n = o.getWallPointType(e),
    r = t.getWallEndJoints(this, i, {

        include: p.JointType.Tangent
    });
for (const e of r) e.destroy();
const a = t.getWallEndJoints(this, i);
for (const e of a) {

    e.type = f.JointUtil.getTType(p.JointType.TUncross);
    const t = e.getLinkWallInfo(this);
    if (!t) continue;
    const o = [{

            wall: this,
            type: g.JointPointType.between
        },
    t];
e.wallInfos = o
}
const s = t.getWallEndJoints(e, n);
for (const t of s) {

    if (a.some((o => {

        var i, n;
        const r = null   == =  (i = t.getLinkWallInfo(e))  ||  void 0   == =  i ? void 0 : i.wall,
        a = null   == =  (n = o.getLinkWallInfo(this))  ||  void 0   == =  n ? void 0 : n.wall;
        return a  &&  !a.isArcWall()  &&  r   == =  a
    }))) {

    t.destroy();
    continue
}
t.type = f.JointUtil.getTType(p.JointType.TUncross);
const o = t.getLinkWallInfo(e);
if (!o) continue;
const i = [{

        wall: this,
        type: g.JointPointType.between
    },
o];
t.wallInfos = i
}
const l = t.getWallJoints(e).filter((e => !s.includes(e)));
for (const t of l) {

    const o = t.wallInfos.map((e => ({

        wall: e.wall,
        type: e.type
    }))),
n = o.find((t => t.wall   == =  e));
n  &&  (n.type  ! ==   g.JointPointType.between  &&  (n.type = i), n.wall = this, t.wallInfos = o)
}
e.remove(),
c.TgWallUtil.processWallsJoints([this])
}
copyProperty(e) {

    e  &&  (this.wallType = e.wallType, this.isLoadBearing = e.isLoadBearing, e.isFlagOn(C.heightEditable) ? this.setFlagOn(C.heightEditable) : this.setFlagOff(C.heightEditable), e.isFlagOn(n.EntityFlagEnum.hidden) ? this.setFlagOn(n.EntityFlagEnum.hidden) : this.setFlagOff(n.EntityFlagEnum.hidden), e.isFlagOn(C.disableAutoConnect) ? this.setFlagOn(C.disableAutoConnect) : this.setFlagOff(C.disableAutoConnect))
}
mirror(e) {

    if (this.__path) {

        const t = [];
        for (const o of this.path) {

            const i = o.clone();
            i.transform(e.matrix3).reverse(),
            i.userData = _.cloneDeep(o.userData),
            i.userData  &&  i.userData.tag   == =  S.left ? i.userData.tag = S.right : i.userData  &&  i.userData.tag   == =  S.right  &&  (i.userData.tag = S.left),
            t.push(i)
        }
    t.reverse(),
    this.path = t
}
if (this.__crossPath) {

    const t = [];
    for (const o of this.crossPath) {

        const i = o.clone();
        i.transform(e.matrix3).reverse(),
        i.userData = _.cloneDeep(o.userData),
        i.userData  &&  i.userData.tag   == =  S.left ? i.userData.tag = S.right : i.userData  &&  i.userData.tag   == =  S.right  &&  (i.userData.tag = S.left),
        t.push(i)
    }
t.reverse(),
this.crossPath = t
}
this.curve = this.curve.clone().transformed(e.matrix3),
this.doc.wallJointManager.getWallLink(this).mirror(),
this.refreshBoundInternal(),
this.dirtyGeometry()
}
translate(e) {

    if (this.__path) {

        const t = [];
        for (const o of this.path) {

            const i = o.clone();
            i.translate(e),
            i.userData = _.cloneDeep(o.userData),
            t.push(i)
        }
    this.path = t
}
if (this.__crossPath) {

    const t = [];
    for (const o of this.crossPath) {

        const i = o.clone();
        i.translate(e),
        i.userData = _.cloneDeep(o.userData),
        t.push(i)
    }
this.crossPath = t
}
this.curve = this.curve.clone().translate(e),
this.doc.wallJointManager.getWallLink(this).resetPath(),
this.refreshBoundInternal(),
this.dirtyGeometry()
}
get radius() {

    return this.curve.isArc2d() ? this.curve.getRadius() : 1 / 0
}
get clockwise() {

    return this.curve.isArc2d()  &&  !this.curve.isCCW()
}
get center() {

    const e = this.curve.isArc2d() ? this.curve.getCenter() : this.middle;
    return new a.Vector3(e.x, e.y, 0)
}
get sagittaLine() {

    const e = new a.Line2d(this.positionCurve.getStartPt(), this.positionCurve.getEndPt()).getMidPt(),
    t = this.positionCurve.getMidPt();
    return new a.Line2d(e, t)
}
get sagitta() {

    return this.sagittaLine.getLength()
}
get sagittaDirection() {

    return this.sagittaLine.getDirection().normalized()
}
get transDirection() {

    return this.wallInfo ? this.wallInfo.outerWallSide   == =  S.left ? this.direction.clone().invert() : this.direction.clone() : this.direction
}
getTransDirection(e) {

    if (this.isArcWall()) {

        const t = this.curve.getParamAt(e),
        o = this.curve.getTangentAt(t);
        return this.wallInfo  &&  this.wallInfo.outerWallSide   == =  S.left  &&  o.reverse(),
        u.Vec2.fromCoordinate(o)
    }
return this.transDirection
}
get transRotation() {

    return 180 * -Math.atan2(this.direction.y, this.direction.x) / Math.PI
}
get outline() {

    return this.geometry.map((e => d.Vec2.fromCoordinate(e)))
}
get direction() {

    return d.Vec2.fromCoordinate(this.to.subtracted(this.from))
}
get openings() {

    const e = {
    },
t = this.getUniqueParent();
return t instanceof s.Layer ? (Object.values(t.openings).forEach((t => {

    var o;
    (null   == =  (o = t.host)  ||  void 0   == =  o ? void 0 : o.id)   == =  this.id  &&  (e[t.id] = t)
})), e) : e
}
get parametricOpenings() {

    const e = new Map,
    t = this.getUniqueParent();
    return t instanceof s.Layer ? (Object.values(t.parametricOpenings).forEach((t => {

        t.relatedWalls.forEach((o => {

            o.id   == =  this.id  &&  e.set(t.id, t)
        }))
})), e) : e
}
get contents() {

    const e = {
    };
this.faceList.forEach((t => Object.assign(e, t.contents))),
Object.assign(e, this.openings);
const t = this.getUniqueParent();
if (!(t instanceof s.Layer)) return e;
for (const [o, i] of Object.entries(t.parametricOpenings))
for (let t = 0; t < i.relatedWalls.length; t++)
if (i.relatedWalls[t].id   == =  this.id) {

    e[o] = i;
    break
}
return e
}
get length() {

    return this.curve.getLength()
}
forEachContent(e, t) {

    e ? Object.values(this.contents).forEach((o => e.call(t, o))) : m.Logger.console.assert(!1, "undefined callback")
}
forEachOpening(e, t) {

    e ? Object.values(this.openings).forEach((o => e.call(t, o))) : m.Logger.console.assert(!1, "undefined callback")
}
forEachParametricOpenings(e, t) {

    if (e) {

        if (this.parametricOpenings.size > 0)
        for (const o of this.parametricOpenings.values()) e.call(t, o)
    } else m.Logger.console.assert(!1, "undefined callback")
}
forEachMolding() {

    m.Logger.console.error("Wall.forEachMolding is not implemented")
}
getParentRoom() {

    return DEBUG  &&  m.Logger.console.error("stop to use Wall.getParentRoom!"),
    null
}
getMaterial(e) {

    const t = Object.values(this.getFaces(e));
    if (t.length < 1) return null;
    const o = t[0];
    return o ? o.material : null
}
getTangent(e) {

    return this.curve.getTangentAt(e)
}
canEdit() {

    return !!super.canEdit()  &&  !this.doc.isWallFreezed  &&  this.isFlagOff(n.EntityFlagEnum.unselectable)
}
canSelect(e = !1) {

    if (e) return super.canSelect();
    for (const e in this.parents)
    if (!1   == =  this.parents[e].canSelect()) return !1;
    return !0
}
get wallInfo() {

    const e = this.getUniqueParent();
    if (e) return this.doc.getLayerInfo(e).getWallInfo(this)
}
get roomInfos() {

    const e = this.getUniqueParent();
    return e  &&  this.doc.getLayerInfo(e).getWallRoomInfos(this)  ||  []
}
get isFullHeight() {

    const e = this.getUniqueParent();
    return !(!e  ||  !(0, d.nearlyEquals)(e.height, this.height3d))
}
}
i([(0, r.EntityField)()], b.prototype, "mode", void 0),
i([(0, r.EntityField)({

        postSet() {

            this._resetRawPath()
        }
})], b.prototype, "width", void 0),
i([(0, r.EntityField)()], b.prototype, "height3d", void 0),
i([(0, r.EntityField)({

        postSet() {

            this._resetRawPath()
        },
    binaryEqual: (e, t) => !1
})], b.prototype, "curve", void 0),
i([(0, r.EntityField)({

        postSet() {

            this.dirtyPreview()
        }
})], b.prototype, "wallType", void 0),
i([(0, r.EntityField)({

        postSet() {

            this.dirtyPreview()
        }
})], b.prototype, "isLoadBearing", void 0),
i([(0, r.EntityField)({

        postSet() {

            this.dirtyGeometry()
        },
    get() {

        return this._getPath()
    },
binaryEqual: (e, t) => !1
})], b.prototype, "path", void 0),
i([(0, r.EntityField)({

        postSet() {

            this.dirtyGeometry()
        },
    get() {

        return this._getCrossPath()
    }
})], b.prototype, "crossPath", void 0),
t.Wall = b,
n.Entity.registerClass(HSConstants.ModelClass.NgWall, b)
}
