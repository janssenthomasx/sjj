/**
 * Module: NCustomizedBeam_IO
 * Original ID: 80300
 * Exports: NCustomizedBeam, BeamFaceType, BeamType, NCustomizedBeam_IO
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
t.NCustomizedBeam = t.BeamFaceType = t.BeamType = t.NCustomizedBeam_IO = void 0;
const n = o(24567),
r = o(20551),
a = o(97842),
s = o(55256),
l = o(81711),
c = o(82625),
d = o(61439),
h = o(55995),
u = o(41861);
class g extends r.Content_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i);
    return n[0].beamType = e.beamType,
    t  &&  t(n, e),
    n
}
load(e, t, o = {
}) {

super.load(e, t, o);
const i = {

    beamType: t.beamType
};
n.Entity_IO.setEntityFields(e, i)
}
}
var p,
f;
t.NCustomizedBeam_IO = g,
function (e) {

    e.primary = "primary",
    e.secondary = "secondary"
}(p = t.BeamType  ||  (t.BeamType = {
})),
function (e) {

    e.left = "left",
    e.right = "right",
    e.top = "top",
    e.bottom = "bottom",
    e.front = "front",
    e.back = "back"
}(f = t.BeamFaceType  ||  (t.BeamFaceType = {
})),
Object.freeze(f);
class m extends r.Content {

    constructor(e = "") {

        super(e),
        this.beamType = p.primary,
        this.signalBeamTypeChanged = new h.Signal(this)
    }
initByMeta(e) {

    super.initByMeta(e)
}
onFieldChanged(e, t, o) {

    super.onFieldChanged(e, t, o),
    ["x",
        "y",
        "z",
        "zrotation"].includes(e.toLocaleLowerCase())  &&  this.dirtyPosition()
}
get faceIds() {

    const e = this.getUniqueParent();
    return e ? Array.from(e.beamBuilder.faceMap.keys()).filter((t => !e.beamBuilder.faceMap.get(t).isAux  &&  e.beamBuilder.faceMap.get(t).masterId   == =  this.id)) : []
}
get faceList() {

    const e = [];
    return this.faceIds.forEach((t => {

        const o = this.doc.getEntityById(t);
        o instanceof c.Face  &&  e.push(o)
    })),
e
}
get auxFaceIds() {

    const e = this.getUniqueParent();
    return e ? Array.from(e.beamBuilder.faceMap.keys()).filter((t => e.beamBuilder.faceMap.get(t).isAux  &&  e.beamBuilder.faceMap.get(t).masterId   == =  this.id)) : []
}
get auxFaceList() {

    const e = [];
    return this.auxFaceIds.forEach((t => {

        const o = this.doc.getEntityById(t);
        o instanceof c.Face  &&  e.push(o)
    })),
e
}
get geometry() {

    const e = this.profile;
    if (!e  ||  0   == =  e.length) return;
    const t = [];
    for (const o of e) {

        const e = o.userData.curveid;
        if (o instanceof s.Line2d) {

            const i = o.getStartPt();
            i.userData = {

                ptid: "p-" + e
            },
        t.push(i)
    } else if (o instanceof s.Arc2d) {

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
get curve() {

    return new s.Line2d({

        x: 0,
        y: -this.YSize / 2
    }, {

    x: 0,
    y: this.YSize / 2
}).transform(this.get2DTransform())
}
get curve3d() {

    const e = this.z + this.ZSize / 2;
    return s.Plane.XOY(e).getCurve3d(this.curve)
}
get middle() {

    const e = this.curve.getMidPt();
    return new s.Vector3(e.x, e.y, 0)
}
get positionCurve() {

    return this.curve
}
setBeamType(e = !0) {

    this.beamType = e ? p.primary : p.secondary,
    this.rebuild(),
    this.signalBeamTypeChanged.dispatch()
}
isPrimary() {

    return this.beamType   == =  p.primary
}
calcProfile(e = !0) {

    const t = new s.Line2d({

        x: -this.XSize / 2,
        y: -this.YSize / 2
    }, {

    x: this.XSize / 2,
    y: -this.YSize / 2
});
t.userData = {

    curveid: "right",
    index: 0
};
const o = new s.Line2d({

    x: this.XSize / 2,
    y: -this.YSize / 2
}, {

x: this.XSize / 2,
y: this.YSize / 2
});
o.userData = {

    curveid: "front",
    index: 0
};
const i = new s.Line2d({

    x: this.XSize / 2,
    y: this.YSize / 2
}, {

x: -this.XSize / 2,
y: this.YSize / 2
});
i.userData = {

    curveid: "left",
    index: 0
};
const n = new s.Line2d({

    x: -this.XSize / 2,
    y: this.YSize / 2
}, {

x: -this.XSize / 2,
y: -this.YSize / 2
});
if (n.userData = {

    curveid: "back",
    index: 0
}, e) {

const e = this.get2DTransform();
t.transform(e),
o.transform(e),
i.transform(e),
n.transform(e)
}
return [
    [t,
        o,
        i,
        n]
]
}
get2DTransform() {

    const e = -this.rotation / 180 * Math.PI,
    t = s.Matrix3.makeRotate(s.Vector2.O(), e),
    o = s.Matrix3.makeTranslate({

        x: this.x,
        y: this.y
    }),
i = s.Matrix3.makeScale(s.Vector2.O(), {

    x: 1,
    y: 1
});
return o.multiply(t).multiply(i)
}
generateBrep(e = !0, t = !1) {

    if (e  &&  (this.brepcache = void 0), this.brepcache) return this.brepcache;
    const o = this.ZSize;
    if (o < 1e-6) return;
    const i = new s.Coordinate3(s.Vector3.O(), s.Vector3.X(), s.Vector3.Y()),
    n = this.calcProfile(t);
    if (!n) return;
    const r = new s.Polygon(new s.Loop(n[0])),
    a = [];
    this.brepcache = l.alg.BodyBuilder.extrude(i, r, s.Vector3.Z(), t ? this.z : 0, t ? this.z + o : o, !0, a),
    a[0].bottomFace.tag = "bottom",
    a[0].topFace.tag = "top";
    for (let e = 0; e < a[0].sideFaces[0].length; e++) a[0].sideFaces[0][e].tag = ["right",
        "front",
        "left",
        "back"][e];
    return this.brepcache
}
get outlinePath() {

    if (this.generateBrep(!0, !0), !this.brepcache) return [];
    const e = this.brepcache.getFaces().map((e => e.getWires()[0].getCoedge3ds())).flat().map((e => e.getEdge()));
    return Array.from(new Set(e)).filter((e => !!e)).map((e => e.getCurve().clone()))
}
getLocalToWorldTransform() {

    const e = this.getRotateQuaternion(),
    t = new THREE.Vector3(this.x, this.y, this.z),
    o = new THREE.Vector3(1, 1, 1),
    i = new THREE.Matrix4;
    return i.compose(t, e, o),
    (new s.Matrix4).fromArray(i.toArray())
}
rebuild(e) {

    e  ||  (e = this.getUniqueParent()),
    e  ||  (e = this.doc.scene.activeLayer),
    e  &&  (HSCore.Util.TgSlab.updateCeilingAfterBeamChanged(e), e.beamBuilder.build())
}
dirtyGeometry() {

    super.dirtyGeometry(),
    this.brepcache = void 0,
    this.faceList.forEach((e => e.dirtyGeometry()))
}
dirtyPosition() {

    super.dirtyPosition(),
    this.faceList.forEach((e => e.dirtyPosition()))
}
newSelf() {

    return new m
}
copy() {

    const e = this.newSelf();
    return e.initByMeta(this.metadata),
    e.x = this.x,
    e.y = this.y,
    e.z = this.z,
    e.XLength = this.XLength,
    e.YLength = this.YLength,
    e.ZLength = this.ZLength,
    e.XScale = this.XScale,
    e.YScale = this.YScale,
    e.ZScale = this.ZScale,
    e.XRotation = this.XRotation,
    e.YRotation = this.YRotation,
    e.ZRotation = this.ZRotation,
    e.beamType = this.beamType,
    e
}
isArcWall() {

    return !1
}
getFaceType(e) {

    const t = new s.Box3(e.realPath[0].outer.map((e => e.getStartPt()))).getCenter(),
    o = this.generateBrep(!0, !0).getFaces();
    for (const e of o)
    if (e.getSurface().containsPoint(t)) return e.tag;
    return ""
}
isContentInRoom(e) {

    if (!e) return !1;
    if (!(e instanceof HSCore.Model.Face)) return assert(!1, `invalid arg ${
        e.tag
    }.`, "HSCore.Model"),
!1;
if (!HSCore.Util.Layer.isInSameLayer(e, this)) return !1;
const t = e.surfaceObj.surface,
o = e.wirePath.outer.map((e => t.getCurve2d(e)));
if (!o) return !1;
const i = new s.Loop(o);
if (!this.profile) return !1;
const n = new s.Loop(this.profile);
return s.MathAlg.PositionJudge.loopToLoop(n, i)  ! ==   s.MathAlg.LoopLoopPositonType.OUT
}
mirror(e) {

    const t = e.transLen;
    e.type   == =  d.MirrorType.Horizontal ? (this.x = t - this.x, this.rotation = -this.rotation) : (this.y = t - this.y, this.rotation = 180 - this.rotation)
}
translate(e) {

    this.x  +=  e.x,
    this.y  +=  e.y,
    this.z  +=  e.z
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
getCorniceCutterInfo(e) {

    let t;
    return e.holes.forEach((e => {

        e.type   == =  c.FaceHoleType.BeamHole  &&  e.id   == =  this.id  &&  (t = e)
    })),
t ? {

    cutPath: t.outer,
    replaceSweepCurves: void 0
} : {

cutPath: [],
replaceSweepCurves: void 0
}
}
getIO() {

    return g.instance()
}
}
i([(0, a.EntityField)()], m.prototype, "beamType", void 0),
t.NCustomizedBeam = m,
n.Entity.registerClass(HSConstants.ModelClass.NCustomizedBeam, m)
}
