/**
 * Module: NCustomizedStructre_IO
 * Original ID: 73858
 * Exports: NCustomizedStructure, StructureFaceType, StructureFlagEnum, StructureMode, NCustomizedStructre_IO, XLength, YLength, ZLength, XScale, YScale, ZScale, XRotation, YRotation, ZRotation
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
t.NCustomizedStructure = t.StructureFaceType = t.StructureFlagEnum = t.StructureMode = t.NCustomizedStructre_IO = void 0;
const n = o(81711),
r = o(55256),
a = o(82625),
s = o(97842),
l = o(20551),
c = o(24567),
d = o(85492),
h = o(61439),
u = o(41861);
class g extends l.Content_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.structureMode = e.structureMode,
    r.syncHeight = e.ZLength,
    r.fIds = e.faceIds,
    t  &&  t(n, e),
    n
}
load(e, t, o = {
}) {

super.load(e, t, o);
const i = {

    structureMode: t.structureMode,
    faceIds: t.fIds,
    ZLength: t.syncHeight
};
c.Entity_IO.setEntityFields(e, i)
}
}
var p,
f,
m;
t.NCustomizedStructre_IO = g,
function (e) {

    e.wallpart = "wallpart",
    e.independent = "independent"
}(p = t.StructureMode  ||  (t.StructureMode = {
})),
(m = t.StructureFlagEnum  ||  (t.StructureFlagEnum = {
}))[m.hoverOn = 16384] = "hoverOn",
m[m.dragOn = 32768] = "dragOn",
function (e) {

    e.left = "left",
    e.right = "right",
    e.top = "top",
    e.bottom = "bottom",
    e.front = "front",
    e.back = "back",
    e.circle = "circle"
}(f = t.StructureFaceType  ||  (t.StructureFaceType = {
})),
Object.freeze(f);
class y extends l.Content {

    constructor(e = "") {

        super(e),
        this.__faceIds = [],
        this.faceIds = [],
        this.structureMode = p.wallpart
    }
onFieldChanged(e, t, o) {

    super.onFieldChanged(e, t, o),
    ["x",
        "y",
        "z",
        "zrotation"].includes(e.toLocaleLowerCase())  &&  this.dirtyPosition()
}
get path() {

    return []
}
get height3d() {

    return 0
}
set height3d(e) {

}
get auxFaceIds() {

    if (this.structureMode   == =  p.wallpart) {

        const e = this.getUniqueParent();
        return e ? e.roomBuilder.faceObjs.filter((e => {

            var t;
            return e.obj.isAux  &&  (null   == =  (t = e.obj.linkWallInfos)  ||  void 0   == =  t ? void 0 : t.some((e => e.id   == =  this.id)))
        })).map((e => e.id)) : []
}
return []
}
get faceList() {

    const e = [];
    return this.faceIds.forEach((t => {

        const o = this.doc.getEntityById(t);
        o instanceof a.Face  &&  e.push(o)
    })),
e
}
get auxFaceList() {

    const e = [];
    return this.auxFaceIds.forEach((t => {

        const o = this.doc.getEntityById(t);
        o instanceof a.Face  &&  e.push(o)
    })),
e
}
isWallPart() {

    return this.structureMode   == =  p.wallpart
}
get geometry() {

    const e = this.profile;
    if (!e  ||  0   == =  e.length) return;
    const t = [];
    for (const o of e) {

        const e = o.userData.curveid;
        if (o instanceof r.Line2d) {

            const i = o.getStartPt();
            i.userData = {

                ptid: "p-" + e
            },
        t.push(i)
    } else if (o instanceof r.Arc2d) {

    const i = o.discrete();
    i.pop();
    for (let t = 0; t < i.length; t++) i[t].userData = {

        ptid: "p-" + e + "-" + t
    };
t.push(...i)
}
}
return t
}
get profile() {

    const e = this.calcProfile(!0);
    if (e) return e[0]
}
get outlinePath() {

    if (this.generateBrep(!0), !this.brepcache) return [];
    const e = this.getLocalToWorldTransform(),
    t = this.brepcache.getFaces().map((e => e.getWires()[0].getCoedge3ds())).flat().map((e => e.getEdge()));
    return Array.from(new Set(t)).filter((e => !!e)).map((e => e.getCurve().clone())).map((t => t.transform(e)))
}
initByMeta(e) {

    super.initByMeta(e)
}
getPathsCoplanarWithFace(e) {

    const t = e.getOuterLoopPolygon();
    if (!t) return [];
    const o = HSCore.Util.Layer.getEntityLayer(e);
    if (!e.parent  ||  !o) return [];
    const i = o.height;
    if (e instanceof HSCore.Model.Ceiling)
    for (let e = 0; e < t.length; e++) t[e].z  +=  i;
    let n = GeLib.VectorUtils.toTHREEVector3(t[0]);
    const a = GeLib.VectorUtils.toTHREEVector3(t[1]),
    s = new THREE.Line3(n, a),
    l = t.find((e => !GeLib.LineUtils.isPointOnLine(new THREE.Vector3(e.x, e.y, e.z), s)));
    if (!l) return [];
    let c = GeLib.VectorUtils.toTHREEVector3(l);
    HSCore.Util.Math.isClockwise(t)  ! ==   HSCore.Util.Math.isClockwise([n, a, c, n])  &&  ([n, c] = [c, n]);
    const d = (new THREE.Plane).setFromCoplanarPoints(n, a, c),
    h = new r.Vector3(d.normal.x, d.normal.y, d.normal.z).multiply(-d.constant);
    let u = new r.Plane((new r.Vector3).translated(h), d.normal);
    if (e instanceof HSCore.Model.Floor) {

        const t = HSCore.Util.Floor.getFaceLayer(e);
        if (t) {

            const e = HSCore.Util.Layer.getAltitude(t);
            u = new r.Plane({

                x: u.getOrigin().x,
                y: u.getOrigin().y,
                z: e
            }, d.normal)
    }
}
return this._getPathsOnPlane(u, .051)
}
_getPathsOnPlane(e, t) {

    const o = [],
    i = this.generateBrep(!0, !0);
    return i  &&  i.getFaces().forEach((i => {

        i.getSurface().isPlane()  &&  e.getNorm().isParallel(i.getSurface().getNorm(), t)  &&  e.containsPoint(i.getSurface().getOrigin(), t)  &&  i.getWires().forEach((e => {

            const t = [];
            e.toPath().forEach(((o, i) => {

                const n = o.discrete();
                i  ! ==   e.getCoedge3ds().length - 1  &&  n.pop(), t.push(...n)
            })), o.push(t)
    }))
})),
[o]
}
setStructureMode(e) {

    const t = e ? p.wallpart : p.independent;
    this.structureMode  ! ==   t  &&  (this.structureMode   == =  p.independent  &&  this.clearRelatedFaces(), this.structureMode = t, this.rebuild())
}
rebuild() {

    this.parent ? (this.structureMode   == =  p.wallpart ? this.parent.roomBuilder.build() : (this.parent.roomBuilder.build(), this.refreshFaces()), this.dirtyGeometry()) : this.clearRelatedFaces()
}
get curve() {

    return new r.Line2d({

        x: -this.XSize / 2,
        y: 0
    }, {

    x: this.XSize / 2,
    y: 0
}).transform(this.get2DTransform())
}
get positionCurve() {

    return this.curve
}
get middle() {

    const e = this.curve.getMidPt();
    return new r.Vector3(e.x, e.y, 0)
}
isArcWall() {

    return !1
}
get relatedContents() {

    const e = Object.assign({
    }, this.contents);
return this.faceList.forEach((t => {

    t.getMaster()   == =  this  &&  Object.assign(e, t.contents)
})),
e
}
forEachContent(e, t) {

    e ? Object.values(this.relatedContents).forEach((o => {

        e.call(t, o)
    })) : u.Logger.console.assert(!1, "undefined callback")
}
getFaceType(e) {

    return e.getUniqueParent().roomBuilder.getFaceTypeByWall(e.id, this.id)
}
get leftPath() {

}
get rightPath() {

}
clearRelatedFaces() {

    this.faceList.forEach((e => {

        var t;
        e  &&  e.getMaster()   == =  this  &&  (Object.values(e.contents).forEach((e => {

            var t;
            return null   == =  (t = e.parent)  ||  void 0   == =  t ? void 0 : t.removeChild(e)
        })), null   == =  (t = e.parent)  ||  void 0   == =  t  ||  t.removeChild(e))
})),
this.auxFaceList.forEach((e => {

    var t;
    e  &&  e.getMaster()   == =  this  &&  (Object.values(e.contents).forEach((e => {

        var t;
        return null   == =  (t = e.parent)  ||  void 0   == =  t ? void 0 : t.removeChild(e)
    })), null   == =  (t = e.parent)  ||  void 0   == =  t  ||  t.removeChild(e))
})),
this.faceIds = []
}
resetFaceHideFlag() {

    this.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  &&  (this.faceList.forEach((e => {

        e  &&  e.getMaster()   == =  this  &&  e.setFlagOn(HSCore.Model.EntityFlagEnum.hidden, !0)
    })), this.auxFaceList.forEach((e => {

    e  &&  e.getMaster()   == =  this  &&  e.setFlagOn(HSCore.Model.EntityFlagEnum.hidden, !0)
})))
}
refreshFaces() {

    const e = this;
    if (this.structureMode   == =  p.wallpart) return;
    this.clearRelatedFaces();
    const t = this.generateBrep();
    t  &&  (t.getFaces().forEach((t => {

        var o;
        const i = d.TgWallUtil.createModelFaceFromBrepFace(t);
        (e instanceof HSCore.Model.NCustomizedCircleColumn  ||  e instanceof HSCore.Model.NCustomizedOutlet)  &&  (i.discreteCount = e.getFaceDiscreteCount(i)), null   == =  (o = this.parent)  ||  void 0   == =  o  ||  o.addChild(i), this.addFaceIds(i.id), HSCore.Util.Paints.updateFaceMixpaint(i)
    })), this.resetFaceHideFlag())
}
generateBrep(e = !1, t = !1) {

    if (e  &&  (this.brepcache = void 0), this.brepcache) return this.brepcache;
    const o = this.ZSize;
    if (o < 1e-6) return;
    const i = new r.Coordinate3(r.Vector3.O(), r.Vector3.X(), r.Vector3.Y()),
    a = this.calcProfile(t);
    if (!a) return;
    const s = a.map((e => new r.Loop(e))),
    l = new r.Polygon(s),
    c = [];
    this.brepcache = n.alg.BodyBuilder.extrude(i, l, r.Vector3.Z(), 0, o, !0, c),
    c[0].bottomFace.tag = "bottom",
    c[0].topFace.tag = "top";
    for (let e = 0; e < c[0].sideFaces[0].length; e++) c[0].sideFaces[0][e].tag = ["right",
        "front",
        "left",
        "back"][e];
    return this.brepcache
}
calcProfile(e = !0) {

}
calcProfile3ds(e) {

    const t = this.calcProfile(e);
    if (!t) return;
    const o = r.Plane.XOY();
    return t.map((e => e.map((e => o.getCurve3d(e)))))
}
addFaceIds(e) {

    const t = Array.isArray(e) ? e : [e];
    this.faceIds = this.faceIds.concat(t)
}
removeFaceIds(e) {

    const t = Array.isArray(e) ? e : [e],
    o = this.faceIds.filter((e => !t.includes(e)));
    o.length  ! ==   this.faceIds.length  &&  (this.faceIds = o)
}
getLocalToWorldTransform() {

    const e = this.getRotateQuaternion(),
    t = new THREE.Vector3(this.x, this.y, this.z),
    o = new THREE.Vector3(1, 1, 1),
    i = new THREE.Matrix4;
    return i.compose(t, e, o),
    (new r.Matrix4).fromArray(i.toArray())
}
get2DTransform() {

    const e = -this.rotation / 180 * Math.PI,
    t = r.Matrix3.makeRotate(r.Vector2.O(), e),
    o = r.Matrix3.makeTranslate({

        x: this.x,
        y: this.y
    }),
i = r.Matrix3.makeScale(r.Vector2.O(), {

    x: 1,
    y: 1
});
return o.multiply(t).multiply(i)
}
getExtrusionProfile(e = !1) {

    const t = this.calcProfile3ds(e);
    if (!t) return;
    const o = [];
    for (const e of t) {

        const t = n.alg.ShellEdit.addEdges(e, o, r.Plane.XOY());
        if (t.errorStr  &&  u.Logger.console.assert(!1, t.errorStr), t.addShells  &&  o.push(...t.addShells), t.evolutionMap)
        for (const [e, i] of t.evolutionMap) {

            if (!(e instanceof r.GeoElement)) continue;
            if (!e.userData  ||  !e.userData.curveid) continue;
            const t = this.tag + "-" + e.userData.curveid;
            1   == =  i.length ? o.forEach((e => {

                const o = e.getEdgeByTag(i[0]);
                o  &&  e.replaceEdgeTag(o.tag, t)
            })) : u.Logger.console.assert(!1, "拉伸面的数量应该唯一")
    }
}
const i = o[0],
a = this.tag + "-bottom",
s = i.getFaces()[0].tag;
return i.replaceFaceTag(s, a),
i
}
executeExtrusion(e) {

    const t = e.getFaces()[0],
    o = this.height3d;
    if (o < 1e-6) return e;
    const i = n.alg.ShellEdit.pullPushFace(t, r.Vector3.Z().multiply(o), [e]);
    return i.errorStr  &&  u.Logger.console.assert(!1, "generateBrep: Brep.alg.ShellEdit.pullPushFace error: " + i.errorStr),
    e.clone()
}
getLayerHeight() {

    const e = this.parent;
    return e ? e.height : void 0
}
syncLayerHeight() {

    const e = this.getLayerHeight();
    e  &&  (this.ZLength = e)
}
isContentInRoom(e) {

    if (!e) return !1;
    if (!(e instanceof HSCore.Model.Face)) return assert(!1, `invalid arg ${
        e.tag
    }.`, "HSCore.Model"),
!1;
if (!HSCore.Util.Layer.isInSameLayer(e, this)) return !1;
const t = e.surfaceObj.surface,
o = e.rawPath.outer.map((e => t.getCurve2d(e))),
i = new r.Loop(o),
n = e.rawPath.holes.map((e => {

    const o = new r.Loop(e.map((e => t.getCurve2d(e))));
    return o.isAnticlockwise()  &&  o.reversed(), o
}));
if (!this.profile) return !1;
const a = new r.Loop(this.profile);
return r.MathAlg.PositionJudge.loopToLoop(a, i)   == =  r.MathAlg.LoopLoopPositonType.OUT ? a.getAllCurves().some((e => o.some((t => r.MathAlg.Overlap.curve2ds(e, t).length > 0)))) : !(n.length > 0  &&  r.MathAlg.PositionJudge.loopToLoop(a, i)   == =  r.MathAlg.LoopLoopPositonType.IN  &&  n.some((e => r.MathAlg.PositionJudge.loopToLoop(a, e)   == =  r.MathAlg.LoopLoopPositonType.IN)))
}
dirtyGeometry(e = {
}) {

super.dirtyGeometry(),
this.brepcache = void 0,
this.faceList.forEach((e => e.dirtyGeometry())),
this.auxFaceList.forEach((e => e.dirtyGeometry()))
}
dirtyPosition() {

    super.dirtyPosition(),
    this.faceList.forEach((e => e.dirtyPosition())),
    this.auxFaceList.forEach((e => e.dirtyPosition()))
}
mirror(e) {

    const t = Object.values(this.relatedContents).map((e => ({

        content: e,
        pos: {

            x: e.x,
            y: e.y
        }
}))),
o = e.transLen;
e.type   == =  h.MirrorType.Horizontal ? (this.x = o - this.x, this.rotation = -this.rotation) : (this.y = o - this.y, this.rotation = 180 - this.rotation),
t.forEach((e => {

    e.content.x = e.pos.x, e.content.y = e.pos.y
}))
}
translate(e) {

    const t = Object.values(this.relatedContents).map((e => ({

        content: e,
        pos: {

            x: e.x,
            y: e.y
        }
})));
this.x  +=  e.x,
this.y  +=  e.y,
this.z  +=  e.z,
t.forEach((e => {

    e.content.x = e.pos.x, e.content.y = e.pos.y
}))
}
delete() {

    const e = this.isWallPart();
    e  ||  this.clearRelatedFaces();
    const t = this.parent;
    if (!t) return;
    t.removeChild(this);
    const o = this.getHost();
    o instanceof HSCore.Model.Face  &&  o.removeContent(this),
    e  &&  t.roomBuilder.build()
}
newSelf() {

    return new y
}
copy() {

    var e;
    const t = this.newSelf();
    return t.initByMeta(this.metadata),
    t.x = this.x,
    t.y = this.y,
    t.z = this.z,
    t.XLength = this.XLength,
    t.YLength = this.YLength,
    t.ZLength = this.ZLength,
    t.XScale = this.XScale,
    t.YScale = this.YScale,
    t.ZScale = this.ZScale,
    t.XRotation = this.XRotation,
    t.YRotation = this.YRotation,
    t.ZRotation = this.ZRotation,
    t.structureMode = this.structureMode,
    null   == =  (e = this.parent)  ||  void 0   == =  e  ||  e.addChild(t),
    t
}
hideFaces() {

    this.faceList.forEach((e => {

        e  &&  e.getMaster()   == =  this  &&  e.setFlagOn(c.EntityFlagEnum.hidden, !0)
    })),
this.auxFaceList.forEach((e => {

    e  &&  e.getMaster()   == =  this  &&  e.setFlagOn(c.EntityFlagEnum.hidden, !0)
}))
}
showFaces() {

    this.faceList.forEach((e => {

        e  &&  e.getMaster()   == =  this  &&  e.setFlagOff(c.EntityFlagEnum.hidden, !0)
    })),
this.auxFaceList.forEach((e => {

    e  &&  e.getMaster()   == =  this  &&  e.setFlagOff(c.EntityFlagEnum.hidden, !0)
}))
}
getIO() {

    return g.instance()
}
}
i([(0, s.EntityField)()], y.prototype, "structureMode", void 0),
i([(0, s.EntityField)()], y.prototype, "__faceIds", void 0),
i([(0, s.EntityField)({

        get() {

            if (this.structureMode   == =  p.wallpart) {

                const e = this.getUniqueParent();
                return e ? e.roomBuilder.faceObjs.filter((e => {

                    var t;
                    return !e.obj.isAux  &&  (null   == =  (t = e.obj.linkWallInfos)  ||  void 0   == =  t ? void 0 : t.some((e => e.id   == =  this.id)))
                })).map((e => e.id)) : []
        }
    return this.__faceIds
},
partialSet(e) {

    this.__faceIds = e
}
})], y.prototype, "faceIds", void 0),
t.NCustomizedStructure = y,
c.Entity.registerClass(HSConstants.ModelClass.NCustomizedStructure, y)
}
