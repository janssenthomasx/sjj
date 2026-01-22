/**
 * Module: BeamBuilder_IO
 * Original ID: 27445
 * Exports: BeamBuilder, BeamBuilder_IO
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
t.BeamBuilder = t.BeamBuilder_IO = void 0;
const n = o(24567),
r = o(97842),
a = o(85492),
s = o(93932),
l = o(98790),
c = o(82625),
d = o(68123),
h = o(55256),
u = o(80300),
g = o(12139),
p = o(32642),
f = o(62372),
m = o(81936);
class y extends n.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0],
    a = [];
    return e.faceMap.forEach(((e, t) => a.push({

        fId: t,
        record: e.dump()
    }))),
a.length  &&  (r.fM = a),
t  &&  t(n, e),
n
}
load(e, t, o) {

    super.load(e, t, o);
    const {

        fM: i
    } = t,
r = {
};
if (i) {

    const e = new Map;
    i.forEach((t => {

        e.set(t.fId, (0, d.loadRecordFace)(t.record))
    })),
r.faceMap = e
}
n.Entity_IO.setEntityFields(e, r)
}
}
t.BeamBuilder_IO = y;
class _ extends n.Entity {

    constructor(e = "", t) {

        super(e),
        this._layer = t,
        this.faceMap = new Map
    }
hasTopoKey(e) {

    return Array.from(this.faceMap.values()).filter((t => t.originKey   == =  e)).length > 0
}
build() {

    const e = [];
    if (Object.values(this._layer.beams).forEach((t => {

        const o = t.calcProfile(!0);
        o  &&  e.push({

            path: o[0],
            beam: t
        })
})), e.length) new p.NCustomizedBeamUtil(this._layer).build();
else {

    for (const [e] of this._layer.beamBuilder.faceMap) this._layer.removeChild(e);
    this._layer.beamBuilder.faceMap = new Map,
    this._layer.getFaceQuery().forEach((e => {

        e.holes.some((e => e.type   == =  c.FaceHoleType.BeamHole))  &&  (e.holes = e.holes.filter((e => e.type  ! ==   c.FaceHoleType.BeamHole)), e.updateFaceMixpaint())
    }))
}
this.cleanFreeFaces(),
HSCore.Util.Layer.dirtyLayerInfo(this._layer)
}
_getTrimmed(e) {

    const {

        outerPath: t,
        innerPaths: o,
        surface: i,
        sameDirWithSurface: n
    } = s.TgUtil.getFaceBaseInfo(e);
return h.TrimmedSurface.createByBoundary3d(i, [t].concat(o), n)
}
addFace(e, t) {

    let o;
    const i = t.userData.isAux,
    n = t.userData.beam.id;
    if (i) o = [{

            brepFace: t
        }];
else {

    const i = this._getTrimmed(t),
    n = this._getSplitFaces(e, i);
    this._isVertical(e)  &&  new g.SplitHelper(this._layer).sortVerticalTrimmedSurface(i, n),
    o = n.map(((e, t) => ({

        brepFace: e,
        extraKey: 0   == =  t ? void 0 : `${
            t
        }`
})))
}
return this._handleChangeData(o, e, n, i)
}
cleanFreeFaces() {

    f.BuilderUtil.cleanFreeFaces(this._layer, this)
}
updateFace(e, t) {

    var o,
    i,
    n,
    r,
    a,
    s;
    let l;
    const c = t.userData.isAux,
    h = t.userData.beam.id;
    let u = [];
    if (this.faceMap.forEach(((t, o) => {

        t.originKey   == =  e  &&  u.push(this.doc.getEntityById(o))
    })), (null   == =  (r = null   == =  (n = null   == =  (i = null   == =  (o = this._layer.roomBuilder.ctx)  ||  void 0   == =  o ? void 0 : o.spaceOptions)  ||  void 0   == =  i ? void 0 : i.splitData)  ||  void 0   == =  n ? void 0 : n.ignoreMatchFaceId)  ||  void 0   == =  r ? void 0 : r.size)  &&  (u = u.filter((e => {

    var t, o, i, n;
    return !(null   == =  (n = null   == =  (i = null   == =  (o = null   == =  (t = this._layer.roomBuilder.ctx)  ||  void 0   == =  t ? void 0 : t.spaceOptions)  ||  void 0   == =  o ? void 0 : o.splitData)  ||  void 0   == =  i ? void 0 : i.ignoreMatchFaceId)  ||  void 0   == =  n ? void 0 : n.has(e.id))
}))), c) l = [{

    brepFace: t,
    face: u[0]
}];
else {

    const o = this._getTrimmed(t),
    i = this._getSplitFaces(e, o);
    if (!i.length) return [];
    const n = new g.SplitHelper(this._layer);
    1   == =  i.length ? l = [{

            brepFace: i[0],
            face: u.find((t => {

                var o;
                return (null   == =  (o = this.faceMap.get(t.id))  ||  void 0   == =  o ? void 0 : o.finalKey)   == =  (0, d.getRecordFaceFinalKey)(e)
            }))
    }] : this._isVertical(e) ? (n.sortVerticalTrimmedSurface(o, i), l = (null   == =  (s = null   == =  (a = this._layer.roomBuilder.ctx)  ||  void 0   == =  a ? void 0 : a.spaceOptions)  ||  void 0   == =  s ? void 0 : s.splitData) ? n.matchMaterial(u, i) : i.map(((t, o) => {

const i = 0   == =  o ? void 0 : `${
    o
}`,
n = u.find((t => {

    var o;
    return (null   == =  (o = this.faceMap.get(t.id))  ||  void 0   == =  o ? void 0 : o.finalKey)   == =  (0, d.getRecordFaceFinalKey)(e, i)
}));
return {

    brepFace: t,
    extraKey: i,
    face: n
}
}))) : l = n.matchMaterial(u, i)
}
return this._handleChangeData(l, e, h, c)
}
_isVertical(e) {

    return [u.BeamFaceType.left,
        u.BeamFaceType.right,
        u.BeamFaceType.back,
        u.BeamFaceType.front].some((t => e.includes(t)))
}
_getSplitFaces(e, t) {

    let o;
    return o = [u.BeamFaceType.left,
        u.BeamFaceType.right,
        u.BeamFaceType.back,
        u.BeamFaceType.front].some((t => e.includes(t))) ? new g.SplitHelper(this._layer).getBeamSideFaceSplitCurves(t) : new g.SplitHelper(this._layer).getBeamBottomFaceSplitCurves(t),
    a.TgWallUtil.splitBrepFace(t, o)
}
_handleChangeData(e, t, o, i) {

    var n;
    const r = [],
    c = !!(null   == =  (n = this._layer.roomBuilder.ctx)  ||  void 0   == =  n ? void 0 : n.spaceOptions),
    h = new Map(this.faceMap);
    return e.forEach((e => {

        const {

            brepFace: n,
            extraKey: u,
            face: g,
            material: p,
            oldFaceInfo: f
        } = e;
    let y, _ = !0;
    if (g) {

        y = g;
        const {

            wirePath: e,
            surfaceObj: t
        } = y, o = {

        s: t.surface,
        o: e.outer,
        i: e.holes,
        d: t.sameDirWithSurface
    }, {

    outerPath: i,
    innerPaths: r,
    surface: c,
    sameDirWithSurface: d
} = s.TgUtil.getFaceBaseInfo(n);
a.TgWallUtil.isSameBrepFace(o, {

    s: c,
    o: i,
    i: r,
    d
}) ? _ = !1 : l.FaceUtil.updateFace(y, i, r, c, d)
} else y = a.TgWallUtil.createModelFaceFromBrepFace(n), this._layer.addChild(y);
_  &&  (c ? (p  &&  f  &&  f.material  &&  (f.material.mixpaint  &&  (f.material.mixpaint.faceEntity = y), y.material = f.material), m.SplitSpaceMixpaintUtil.updateFaceMixpaint(y, f)) : (p  &&  a.TgWallUtil.cloneMaterial(y, p), HSCore.Util.Paints.updateFaceMixpaint(y))), h.set(y.id, new d.BeamRecordFace({

    masterId: o,
    originKey: t,
    isAux: i,
    extraKey: u
})), r.push(y.id)
})),
this.faceMap = h,
r
}
mirror(e) {

    this.mirrorFaceMap()
}
mirrorFaceMap() {

    const e = e => {

        const t = Array.from(this.faceMap.values()).filter((t => t.originKey  &&  t.originKey.startsWith(e))).map((e => {

            const t = e.originKey.split("/");
            return parseInt(t[2])
        }));
    return t.sort(((e, t) => t - e)),
    t[0]
},
t = new Map;
for (const [, o] of this.faceMap) {

    const i = o.originKey.split("/"),
    n = i[0] + "/" + i[1] + "/";
    if (t.has(n)) continue;
    const r = e(n);
    t.set(n, r)
}
const o = new Map;
for (const [e, i] of this.faceMap) {

    const n = i.originKey.split("/"),
    r = n[0] + "/" + n[1] + "/";
    "back"   == =  n[1] ? n[1] = "front" : "front"   == =  n[1]  &&  (n[1] = "back"),
    n[2] = (t.get(r) - parseInt(n[2])).toString();
    let a = n[0];
    for (let e = 1; e < n.length; e++) a  +=  "/",
    a  +=  n[e];
    const s = i.clone();
    s.originKey = a,
    o.set(e, s)
}
this.faceMap = o
}
isRoot() {

    return !0
}
getIO() {

    return y.instance()
}
}
i([(0, r.EntityField)({

        postSet(e, t) {

            f.BuilderUtil.validateFaceMap(this._layer, t, "beamBuilder", this._id)
        }
})], _.prototype, "faceMap", void 0),
t.BeamBuilder = _
}
