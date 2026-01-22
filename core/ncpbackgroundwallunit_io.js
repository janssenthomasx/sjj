/**
 * Module: NCPBackgroundWallUnit_IO
 * Original ID: 64530
 * Exports: NCPBackgroundWallUnit, NCPBackgroundWallUnit_IO
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCPBackgroundWallUnit = t.NCPBackgroundWallUnit_IO = void 0;
const i = o(24567),
n = o(46973),
r = o(39989),
a = o(55256),
s = o(82625),
l = o(47264),
c = o(11577);
class d extends n.NCPBackgroundWallBase_IO {

}
t.NCPBackgroundWallUnit_IO = d;
class h extends n.NCPBackgroundWallBase {

    constructor(e = "", t) {

        super(e, t),
        this.selfHostCosmeticMoldings = [],
        this._singleHooKOnHost = new HSCore.Util.SignalHook(this)
    }
getOpenDocumentExtra(e, t) {

    const o = this.getInfoByTargetFace(e),
    i = this.doc.designMetadata.get("sizeLimitUnlock");
    return this.useMinMax = t ? this.useMinMax : !i,
    {

        wdh: o.wdh,
        unitScale: .001,
        wallLine: o.wallLine,
        dontCalcPosition: !1,
        calcPosWithWDH: !0,
        useMinMax: this.useMinMax
    }
}
updateModelFromData(e, t) {

    var o,
    i,
    n;
    if (e.systemParams) {

        if (!t) {

            (null   == =  (o = this.parameters.targetFaceInfo)  ||  void 0   == =  o ? void 0 : o.outer)  &&  Array.isArray(null   == =  (i = this.parameters.targetFaceInfo)  ||  void 0   == =  i ? void 0 : i.outer)  &&  (null   == =  (n = this.parameters.targetFaceInfo)  ||  void 0   == =  n ? void 0 : n.outer.length) > 0  &&  this.updatePositionFromMeta(e.meta, t);
            const {

                W: r,
                D: a,
                H: s
            } = e.systemParams;
        this.XLength = r / 1e3,
        this.YLength = a / 1e3,
        this.ZLength = s / 1e3,
        this.XScale = 1,
        this.YScale = 1,
        this.ZScale = 1
    }
} else e.meta  &&  (this.updatePositionFromMeta(e.meta, t), this.updateSizeFromMeta(e.meta));
t  ||  this.updateSelfMoldingPosition()
}
generateSelfMolding(e, t) {

    const o = `parametricBackgroundWallUnitAddMolding-${
        e.selfMoldingType
    }-${
    this.id
}`,
i = this.selfHostCosmeticMoldings.filter((e => e.moldingId   == =  o));
if (0  ! ==   i.length) {

    const o = i[0],
    {

        relyerId: n,
        pathCoedge3dsTags: r,
        faceTag: a
    } = this.calcSelfMoldingSweepPath(e);
return o.parameters = Object.assign(Object.assign({
}, o.parameters), {

coord: e.coord,
relyerId: n,
pathCoedge3dsTags: r,
faceTag: a,
seekId: t.seekId,
profile: t.profile,
previewProfile: t.profile,
profileHeight: e.profileHeight,
profileWidth: e.profileWidth,
materialData: e.materialData,
normalTexture: t.normalTexture,
normalTextureHigh: t.normalTextureHigh,
iconSmall: t.iconSmallURI,
contentType: t.contentType.getTypeString(),
offset: e.offset
}),
o.metadata = t,
this.addChild(o),
void o.dirtyGeometry()
}
const n = new r.NCustomizedModelMolding,
{

    relyerId: a,
    pathCoedge3dsTags: s,
    faceTag: l
} = this.calcSelfMoldingSweepPath(e),
c = {

    seekId: t.seekId,
    profile: t.profile,
    previewProfile: t.profile,
    relyerId: a,
    profileHeight: e.profileHeight,
    profileWidth: e.profileWidth,
    flipHorizontal: e.flipX,
    flipVertical: e.flipY,
    flip: e.flip,
    offsetX: e.offsetX,
    offsetY: e.offsetY,
    pathCoedge3dsTags: s,
    faceTag: l,
    materialData: e.materialData,
    normalTexture: t.normalTexture,
    normalTextureHigh: t.normalTextureHigh,
    iconSmall: t.iconSmallURI,
    contentType: t.contentType.getTypeString(),
    coord: e.coord,
    offset: e.offset
};
n.init(Object.assign(Object.assign({
}, t), {

contentTypeStr: t.contentType.getTypeString()
}), c),
n.moldingId = o;
const d = this.selfHostMoldings.findIndex((e => e.moldingId   == =  n.moldingId));
- 1  ! ==   d ? this.selfHostCosmeticMoldings.splice(d, 1, n) : this.selfHostCosmeticMoldings.push(n),
this.addChild(n)
}
calcSelfMoldingSweepPath(e) {

    return {

        relyerId: this.id,
        pathCoedge3dsTags: e.path,
        faceTag: e.faceTag
    }
}
clearSelfMoldingByType(e) {

    const t = Object.values(this.children);
    for (const o of t) o instanceof r.NCustomizedModelMolding  &&  "parametricBackgroundWallUnitAddMolding"   == =  o.moldingId.split("-")[0]  &&  o.moldingId.split("-")[1]   == =  e  &&  this.removeChild(o)
}
findSelfMoldingByType(e) {

    return Object.values(this.children).find((t => t instanceof r.NCustomizedModelMolding  &&  "parametricBackgroundWallUnitAddMolding"   == =  t.moldingId.split("-")[0]  &&  t.moldingId.split("-")[1]   == =  e))
}
updateSelfMoldingPosition() {

    const e = Object.values(this.children);
    for (const t of e)
    if (t instanceof r.NCustomizedModelMolding  &&  t.moldingId) {

        const e = t.moldingId.split("-");
        if (e[0]  &&  "parametricBackgroundWallUnitAddMolding"   == =  e[0]) {

            const {

                XSize: o,
                YSize: i,
                ZSize: n
            } = this,
        r = e[1];
        "left"   == =  r ? t.parameters = Object.assign(Object.assign({
        }, t.parameters), {

        coord: new a.Coordinate3({

            x: -o / 2,
            y: -i / 2,
            z: n
        }, {

        x: 1,
        y: 0,
        z: 0
    }, {

    x: 0,
    y: -1,
    z: 0
}),
pathCoedge3dsTags: [new a.Line3d({

        x: -o / 2,
        y: -i / 2,
        z: n
    }, {

    x: -o / 2,
    y: -i / 2,
    z: 0
})]
}) : "right"   == =  r  &&  (t.parameters = Object.assign(Object.assign({
}, t.parameters), {

coord: new a.Coordinate3({

    x: o / 2,
    y: -i / 2,
    z: n
}, {

x: -1,
y: 0,
z: 0
}, {

x: 0,
y: -1,
z: 0
}),
pathCoedge3dsTags: [new a.Line3d({

        x: o / 2,
        y: -i / 2,
        z: 0
    }, {

    x: o / 2,
    y: -i / 2,
    z: n
})]
})),
t.dirtyGeometry()
}
}
}
getOutlineIncludeMolding() {

    var e,
    t,
    o,
    i;
    const n = this.findSelfMoldingByType("left"),
    r = this.findSelfMoldingByType("right");
    let s = 0,
    l = 0;
    n  &&  (s = (null   == =  (e = n.parameters)  ||  void 0   == =  e ? void 0 : e.offset) ? (null   == =  (t = n.parameters)  ||  void 0   == =  t ? void 0 : t.offset) / 1e3 : 0),
    r  &&  (l = (null   == =  (o = r.parameters)  ||  void 0   == =  o ? void 0 : o.offset) ? (null   == =  (i = r.parameters)  ||  void 0   == =  i ? void 0 : i.offset) / 1e3 : 0);
    const c = this.getEntireBoundVertexes();
    c[0] = new a.Vector2(c[0].x - s, c[0].y),
    c[3] = new a.Vector2(c[3].x - s, c[3].y),
    c[1] = new a.Vector2(c[1].x + l, c[1].y),
    c[2] = new a.Vector2(c[2].x + l, c[2].y);
    const d = new a.Vector2,
    h = new a.Vector2(this.x, this.y),
    u = THREE.Math.degToRad(this.rotation  ||  0);
    return c.map((e => {

        const t = new a.Vector2(e.x * this.XScale, e.y * this.YScale);
        return t.rotate(d, -u), t.add(h), t
    }))
}
getLoopOnWallFace() {

    var e,
    t;
    const o = this.findSelfMoldingByType("left"),
    i = this.findSelfMoldingByType("right"),
    n = o  &&  (null   == =  (e = o.parameters)  ||  void 0   == =  e ? void 0 : e.offset) ? o.parameters.offset / 1e3 : 0,
    r = i  &&  (null   == =  (t = i.parameters)  ||  void 0   == =  t ? void 0 : t.offset) ? i.parameters.offset / 1e3 : 0,
    s = [{

            x: -(this.XSize / 2 + n),
            y: this.YSize / 2,
            z: 0
        },
    {

        x: this.XSize / 2 + r,
        y: this.YSize / 2,
        z: 0
    },
{

    x: this.XSize / 2 + r,
    y: this.YSize / 2,
    z: this.ZSize
},
{

    x: -(this.XSize / 2 + n),
    y: this.YSize / 2,
    z: this.ZSize
}],
l = new a.Vector3(this.x, this.y, this.z),
c = a.Matrix4.makeRotateZ(-a.MathUtil.degreeToRadius(this.rotation)).applyTranslate(l),
d = [];
s.forEach((e => {

    const t = new a.Vector3(e).transform(c);
    d.push({

        x: t.x,
        y: t.y,
        z: t.z
    })
}));
const h = this.host;
if (!(h  &&  h instanceof HSCore.Model.Face)  ||  h instanceof HSCore.Model.Ceiling  ||  h instanceof HSCore.Model.Floor) return;
const u = (new a.Matrix4).fromArray(h.surfaceObj.localToWorld.toArray()).inverse();
if (!u) return;
const g = [];
return d.forEach((e => {

    const t = new a.Vector3(e).transform(u);
    g.push({

        x: t.x,
        y: t.y
    })
})),
new a.Loop(g)
}
getIO() {

    return d.instance()
}
getBaseboardCutterInfo(e) {

    const t = this.host instanceof s.Face ? this.host : e;
    return super.getBaseboardCutterInfo(t)
}
_setHost(e) {

    super._setHost(e),
    this._listenSignalOnHost(e)
}
_listenSignalOnHost(e) {

    this._singleHooKOnHost.unlistenAll(),
    e  &&  e instanceof s.Face  &&  !(e instanceof l.Floor)  &&  c.NCPBackgroundWallBaseUtil.getSameLineFaceForClip(e).forEach((e => {

        this._singleHooKOnHost.listen(e.signalDirty, (e => {

            "geometry"   == =  e.data.type  &&  (this.dirtyClipGeometry(), this.dirtyMaterial(), this.dirtyChildModels(!0, !0, !0))
        }))
}))
}
mirror(e) {

    var t;
    super.mirror(e);
    const o = null   == =  (t = this.parameters.targetFaceInfo)  ||  void 0   == =  t ? void 0 : t.outer;
    if (!(Array.isArray(o)  &&  o.length > 0)) {

        const t = new a.Vector3(this);
        t.transform(e.matrix4),
        this.x = t.x,
        this.y = t.y,
        this.z = t.z
    }
}
}
t.NCPBackgroundWallUnit = h,
i.Entity.registerClass(HSConstants.ModelClass.NCPBackgroundWallUnit, h)
}
