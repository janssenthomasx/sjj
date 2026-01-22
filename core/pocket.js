/**
 * Module: Pocket
 * Original ID: 79668
 * Exports: Pocket
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Pocket = void 0;
const i = o(75312),
n = o(63372),
r = o(64144),
a = o(23462),
s = o(87861),
l = o(9742),
c = o(41464),
d = o(12239),
h = o(58224),
u = o(55256),
g = o(41861),
p = o(92910),
f = o(1966),
m = {

    left: "left",
    right: "right",
    inner: "inner",
    outer: "outer"
};
Object.freeze(m);
class y extends i.BaseObject {

    constructor(e, t, o, i) {

        super(e, o, i),
        this._frameThickness = HSConstants.Constants.POCKET_FRAME_THICKNESS,
        this._webCadDocument = t  ||  new a.WebCadDocument;
        const n = e.getFirstParentOfNonTypes([HSCore.Model.Layer]);
        g.Logger.console.assert(n, `${
            e.tag
        } unexpected parent!`),
    this.signalHook.listen(e.signalMaterialChanged, this.onEntityDirty),
    n  &&  this.signalHook.listen(n.signalFlagChanged, this.onEntityDirty)
}
updateRoomCustomAttrs() {

    const e = this.entity.getFirstParentOfNonTypes([HSCore.Model.Layer]);
    let t = "none";
    return e  &&  (t = p.RoomUtil.getContentRoomType(e)),
    {

        roomType: t
    }
}
toGraphicsData() {

    const e = {

        objects: [],
        meshDefs: []
    };
if (!this._webCadDocument) return e;
const t = this.entity,
o = t.getFirstParentOfNonTypes([HSCore.Model.Layer]);
if (!o) return e;
const i = o.getHost();
if (!i) return e;
const n = "none";
let r;
o  &&  o.metadata  &&  o.metadata.extension  &&  o.metadata.extension.objInfo  &&  o.metadata.extension.objInfo.pocketMaterial  &&  (r = o.metadata.extension.objInfo.pocketMaterial.refNodeName);
const a = s.Util.getSeekIdSortByArea(t.material);
this._webCadDocument.getGraphicsData().forEach((i => {

    const l = s.Util.getMaterialObject(i.customData.material);
    l.moldingMaterialRotation = t.material ? t.material.rotation : 0, l.refNodeName = r, e.meshDefs.push(s.Util.getFgiMeshDef(i));
    const c = s.Util.getPocketSideFaceUvTransform(i.customData.material);
    c  &&  (l.diffuseMapUvTransform = c.diffuseMapUvTransform, l.normalMapUvTransform = c.normalMapUvTransform), e.objects.push({

        entityId: t.ID,
        customAttrs: {

            seekIds: a,
            type: "Pocket",
            roomType: n,
            openingSeekId: o ? o.seekId : void 0
        },
    graphicsPath: t.ID + "/" + i.meshKey,
    type: HSConstants.GraphicsObjectType.Mesh,
    bounding: new Float32Array(i.bounding),
    position: new Float32Array([0, 0, 0]),
    rotation: new Float32Array([0, 0, 0, 1]),
    scale: new Float32Array([1, 1, 1]),
    mesh: i.meshKey,
    material: l
})
}), this);
const l = {

    entityId: t.ID,
    type: HSConstants.GraphicsObjectType.Mesh,
    visible: t.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)  &&  i.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)
};
if (this._moldingfront) {

    const t = this._moldingfront.toGraphicsData(l);
    t.objects  &&  t.objects.forEach((e => {

        e.material.refNodeName = r, e.customAttrs.openingSeekId = o ? o.seekId : void 0, e.customAttrs.roomType = n, e.customAttrs.type = "Pocket"
    })),
e.meshDefs = e.meshDefs.concat(t.meshDefs),
e.objects = e.objects.concat(t.objects)
}
if (this._moldingouter) {

    const t = this._moldingouter.toGraphicsData(l);
    t.objects  &&  t.objects.forEach((e => {

        e.material.refNodeName = r, e.customAttrs.openingSeekId = o ? o.seekId : void 0, e.customAttrs.roomType = n, e.customAttrs.type = "Pocket"
    })),
e.meshDefs = e.meshDefs.concat(t.meshDefs),
e.objects = e.objects.concat(t.objects)
}
return {

    objects: e.objects,
    meshDefs: e.meshDefs
}
}
onUpdate() {

    this._buildWebCadDocument()
}
_offsetPath(e, t, i, n = !1) {

    const r = [];
    if (o.g.ClipperLib) {

        const i = new o.g.ClipperLib.Paths;
        i[0] = [];
        for (let t = 0; t < e.length; t++) i[0].push({

            X: e[t].x,
            Y: e[t].y
        });
    const n = new o.g.ClipperLib.Paths,
    a = 15e3;
    o.g.ClipperLib.JS.ScaleUpPaths(i, a);
    const s = new o.g.ClipperLib.ClipperOffset(2, .25);
    if (s.AddPaths(i, o.g.ClipperLib.JoinType.jtRound, o.g.ClipperLib.EndType.etClosedPolygon), s.Execute(n, t * a), o.g.ClipperLib.JS.ScaleDownPaths(i, a), o.g.ClipperLib.JS.ScaleDownPaths(n, a), 0   == =  n.length) return r;
    for (let e = 0; e < n[0].length; e++) r.push({

        x: n[0][e].X,
        y: n[0][e].Y
    })
}
if (n) return r;
for (let e = 0; e < r.length; e++)(HSCore.Util.Math.isZero(r[e].y + t + i, HSConstants.Constants.TOLERANCE)  ||  r[e].y + t + i < 0)  &&  (r[e].y = 0);
return r
}
_buildWebCadDocument() {

    var e;
    const t = this.entity;
    if (!t.profile) return;
    const o = t.getFirstParentOfNonTypes([HSCore.Model.Layer]);
    if (!o) return;
    if (!o.getHost) return void log.error(`${
        t.tag
    }: parent ${
    o.tag  ||  o.constructor.name
} is not a valid opening!`, "HSCore.Build.WebCadDocument");
const i = o.getHost();
if (!i) return;
let {

    side: r
} = t,
s = 0;
s = i instanceof f.NCustomizedParametricRoof ? (null  ! ==   (e = i.getThickness(o.getHostRoofFaceId()))  &&  void 0  ! ==   e ? e : 0) / 1e3 : i.width;
let g = HSCore.Util.ProfileParser.parseOpeningProfile(o),
p = !1;
if (o.instanceOf(HSConstants.ModelClass.NgHole)) {

    if (HSCore.Util.Content.isWallNiche(o)) {

        s = o.YLength;
        const e = new d.OpeningHelper(o),
        t = e.getFrontFace(i),
        n = null  ==  t ? void 0 : t.getMaster();
        let a = "right",
        g = !0;
        if (t  &&  (a = h.FaceUtil.getFaceType(t), g = i.roomInfos.length > 0), g) {

            const t = Object.values(i.leftFaces),
            n = Object.values(i.rightFaces),
            r = i.roomInfos.map((e => e.faces)).flat();
            if (r.some((e => t.includes(e)))  &&  r.some((e => n.includes(e)))) a = "right";
            else {

                const t = i.roomInfos.map((e => e._rawRoomInfo.path.outer)).flat(),
                n = o.outline.length > 0 ? new u.Loop(o.outline).getAllCurves() : new u.Loop(e.getBottomProfile(i)).getAllCurves();
                a = "right";
                for (const e of n)
                for (const o of t) o instanceof u.Line2d  &&  e instanceof u.Line2d  &&  u.MathAlg.CalculateOverlap.curve2ds(e, o).length > 0  &&  (a = "right")
            }
    } else n  &&  n instanceof c.Wall  &&  (e => {

    if (e instanceof u.Line2d) {

        const t = e.getDirection();
        if (Math.abs(t.x) < 1e-6  &&  t.y < 0) return !0;
        if (t.x < -1e-6) return !0
    } else if (e instanceof u.Arc2d  &&  e.isCCW()) return !0;
return !1
})(n.curve)  &&  (a = "right"   == =  a ? "left" : "right");
r = "right"   == =  a ? l.PocketSideType.Inner : l.PocketSideType.Outer
}
i.instanceOf(HSConstants.ModelClass.Slab)  &&  (p = !0, g = new u.Loop(new HSCore.Model.OpeningHelper(o).getFinalFrontProfile(o.frontProfile).outer.map((e => e.curve))).getAllPoints(), s = i.thickness, o.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SlabNiche)  &&  (s = o.ZLength, r = 0   == =  o.swing ? l.PocketSideType.Inner : l.PocketSideType.Outer))
}
const y = s / 2;
if ("innerSide"   == =  r  &&  HSCore.Util.Wall.isArcWall(i)  &&  (r = "outerSide"), !i.instanceOf(HSConstants.ModelClass.Slab)) {

    const e = HSCore.Util.Content.isWallOpening(o) ? o.ZScale : o.YScale;
    g = g.map((t => (t.x = t.x * o.XScale, t.y = t.y * e, t)))
}
let _ = this._offsetPath(g, -this._frameThickness, o.z, p);
if (_ = HSCore.Util.ProfileParser.simplifyProfile(_), !_  ||  0   == =  _.length) return;
let C = !1,
S = 0;
(o.instanceOf(HSConstants.ModelClass.NgHole)  &&  !i.instanceOf(HSConstants.ModelClass.Slab)  &&  HSCore.Util.Math.isZero(o.z, HSConstants.Constants.TOLERANCE)  ||  o.contentType.isTypeOf(HSCatalog.ContentTypeEnum.FloorBasedWindow)  ||  o instanceof HSCore.Model.Door)  &&  (C = !0),
o instanceof HSCore.Model.Window  &&  o.isShowSill()  &&  (C = !0, S = 0);
let P = this._setPathCounerClockWise(_, C, S);
P = P.map((e => ({

    x: e.x,
    y: e.y,
    z: 0
})));
const E = e => {

    const t = (new THREE.Matrix4).makeRotationX(Math.PI / 2);
    return o instanceof HSCore.Model.Window  &&  t.premultiply((new THREE.Matrix4).makeTranslation(0, o.indent - y, 0)),
    e.map((e => new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(t)))
};
i.instanceOf(HSConstants.ModelClass.Slab)  &&  (P = ((e, t, o) => e.map((e => {

    const i = new u.Vector2(e);
    return i.rotate(t, o * Math.PI / 180), e.x = i.x - t.x, e.y = i.y - t.y, e
})))(P, new u.Vector3(o), o.ZRotation));
const M = new THREE.Vector3(0, 0, 1);
if (r   == =  l.PocketSideType.Both  ||  r   == =  l.PocketSideType.Inner) {

    let e = {
    };
const r = HSCore.Util.Content.isWallOpening(o) ? -y : y;
let a = P.map((e => new THREE.Vector3(e.x, e.y, r)));
HSCore.Util.Content.isWallOpening(o) ? (THREE.ShapeUtils.isClockWise(a)  &&  a.reverse(), e = {

    verticalLine: new THREE.Vector3(0, 1, 0),
    dir: m.left
}) : HSCore.Util.Content.isSlabOpening(o)  &&  (THREE.ShapeUtils.isClockWise(a)  ||  a.reverse(), e = {

verticalLine: new THREE.Vector3(0, 0, 1),
dir: m.left
}),
HSCore.Util.Content.isWallOpening(o)  &&  !i.instanceOf(HSConstants.ModelClass.Slab)  &&  (a = E(a));
const s = Object.create(t, {
});
s.getPaths = function () {

    return [a]
},
s.getWholePaths = function () {

    return [a]
},
this._moldingfront = new n.GeometryMolding(s, void 0),
this._moldingfront.update([a], [a], e)
} else this._moldingfront = new n.GeometryMolding(Object.create(t, {
}), void 0),
this._moldingfront.update([], [], void 0);
if (r   == =  l.PocketSideType.Both  ||  r   == =  l.PocketSideType.Outer) {

    let e = {
    };
const i = HSCore.Util.Content.isWallOpening(o) ? y : -y;
let r = P.slice(0).reverse().map((e => new THREE.Vector3(e.x, e.y, i)));
HSCore.Util.Content.isWallOpening(o) ? (THREE.ShapeUtils.isClockWise(r)  ||  r.reverse(), e = {

    verticalLine: new THREE.Vector3(0, -1, 0),
    dir: m.left
}) : HSCore.Util.Content.isSlabOpening(o)  &&  (THREE.ShapeUtils.isClockWise(r)  &&  r.reverse(), e = {

verticalLine: new THREE.Vector3(0, 0, -1),
dir: m.left
}),
HSCore.Util.Content.isWallOpening(o)  &&  (r = E(r));
const a = Object.create(t, {
});
a.getPaths = function () {

    return [r]
},
a.getWholePaths = function () {

    return [r]
},
o instanceof HSCore.Model.Hole  ||  (t.outerThickness  &&  (a.XSize = t.outerThickness), t.outerHeight  &&  (a.YSize = t.outerHeight)),
this._moldingouter = new n.GeometryMolding(a, void 0),
this._moldingouter.update([r], [r], e)
} else this._moldingouter = new n.GeometryMolding(Object.create(t, {
}), void 0),
this._moldingouter.update([], [], void 0);
const v = (t.material  &&  t.material.dump()  ||  [])[0];
this._webCadDocument = new a.WebCadDocument;
let b = -y,
T = y;
if (o instanceof HSCore.Model.Door) {

    let e = o.indent ? o.indent - y : 0;
    e  -=  o.getDoorOffset(),
    e > y ? e = y : e < -y  &&  (e = -y),
    b = r   == =  l.PocketSideType.Outer ? e : -y,
    T = r   == =  l.PocketSideType.Inner ? e : y
}
for (let e = 0, t = P.length; e + 1 < t; e++) {

    let t = (new THREE.Vector3).addVectors(P[e + 1], (new THREE.Vector3).copy(M).multiplyScalar(b)),
    n = (new THREE.Vector3).addVectors(P[e], (new THREE.Vector3).copy(M).multiplyScalar(b)),
    r = [t,
        n,
        (new THREE.Vector3).addVectors(P[e], (new THREE.Vector3).copy(M).multiplyScalar(T)),
        (new THREE.Vector3).addVectors(P[e + 1], (new THREE.Vector3).copy(M).multiplyScalar(T))];
    HSCore.Util.Content.isWallOpening(o)  &&  !i.instanceOf(HSConstants.ModelClass.Slab)  &&  (r = E(r)),
    t = r[0],
    n = r[1];
    const a = (new THREE.Plane).setFromCoplanarPoints(r[0], r[1], r[2]),
    s = (new THREE.Vector3).subVectors(t, n).normalize();
    this._webCadDocument.addPath({

        xRay: s,
        plane: a,
        paths: [r],
        planeOption: {

            noSimplify: !0
        },
    customData: {

        uvBasePoint: n,
        material: v
    }
})
}
}
_setPathCounerClockWise(e, t, o) {

    const i = HSCore.Util.Math.getBounds(e);
    if (!i) return;
    let n = i[1];
    if (t  &&  o > 0) {

        const t = i[0],
        r = i[0] + i[2],
        a = [{

                x: t - .001,
                y: n
            },
        {

            x: r + .001,
            y: n
        },
    {

        x: r + .001,
        y: n + o
    },
{

    x: t - .001,
    y: n + o
}],
s = HSCore.Util.Collision.ClipPolygon([e], [a], {

    operation: HSCore.Util.Collision.ClipType.diff
});
s  &&  s.length > 0  &&  (e = s[0], n = o + n)
}
let r = 0;
if (t) {

    const t = e.length;
    for (let o = 0; o < t; o++) HSCore.Util.Math.isZero(e[o].y - n, HSConstants.Constants.TOLERANCE)  &&  HSCore.Util.Math.isZero(e[(o + 1) % t].y - n, HSConstants.Constants.TOLERANCE)  &&  (r = o)
}
const a = e.slice(0, r + 1),
s = e.slice(r + 1).concat(a),
l = s[0],
c = s[s.length - 1];
return t  &&  HSCore.Util.Math.isZero(l.y - n, HSConstants.Constants.TOLERANCE)  &&  HSCore.Util.Math.isZero(c.y - n, HSConstants.Constants.TOLERANCE)  ||  s.push(s[0]),
s
}
onCleanup() {

    super.onCleanup(),
    this._webCadDocument = void 0,
    this._moldingfront  &&  (this._moldingfront.clear(), this._moldingfront = void 0),
    this._moldingouter  &&  (this._moldingouter.clear(), this._moldingouter = void 0)
}
onUpdatePosition() {

    const e = new THREE.Matrix4,
    t = this.entity.getFirstParentOfNonTypes([HSCore.Model.Layer]);
    t  &&  e.makeScale(1 / t.XScale, 1 / t.YScale, 1 / t.ZScale),
    r.ContentUtil.isWallNiche(t)  &&  e.premultiply((new THREE.Matrix4).makeRotationZ(Math.PI)),
    this._matrixLocal = e
}
}
t.Pocket = y
}
