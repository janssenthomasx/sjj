/**
 * Module: ContentUtil
 * Original ID: 64144
 * Exports: ContentUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ContentUtil = void 0;
const i = o(61403),
n = o(76233),
r = o(87281),
a = o(41464),
s = o(94828),
l = o(93611),
c = o(55256),
d = o(41861),
h = o(1966);
t.ContentUtil = {

    getAltitude(e) {

        const t = HSCore.Doc.getDocManager().activeDocument.scene;
        let o = e.getUniqueParent();
        return !o  &&  e instanceof r.Group  &&  e.members.length  &&  (o = e.members[0].getUniqueParent()),
        o  &&  o instanceof l.Layer ? t.getLayerAltitude(o) : 0
    },
getOpeningCenterProfile(e, t = !1) {

    if (!e.profile) return;
    let o = [];
    o = t  &&  e instanceof HSCore.Model.Opening ? HSCore.Util.ProfileParser.parseOpeningProfile(e) : HSCore.Util.ProfileParser.parse(e.profile);
    const n = o.length;
    d.Logger.console.assert(n > 2, "invalid profile!"),
    HSCore.Util.Math.isSamePoint(o[0], o[n - 1])  &&  o.splice(-1, 1);
    const r = new i.Bound;
    o.forEach((e => {

        r.appendPoint(e)
    }));
const a = r.getCenter();
return o.map((e => ({

    x: e.x - a.x,
    y: e.y - a.y
})))
},
isWallOpening(e) {

    if (!e  ||  !(e instanceof HSCore.Model.Opening  ||  e instanceof HSCore.Model.DHole  ||  e instanceof HSCore.Model.DOpening)) return !1;
    const t = e.getHost();
    return e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_wallOpening)  ||  t instanceof a.Wall
},
isRoofOpening: e => !!(e  &&  e instanceof HSCore.Model.Opening)  &&  e.getHost() instanceof h.NCustomizedParametricRoof  &&  (e instanceof HSCore.Model.Window  ||  e instanceof HSCore.Model.Door),
isSlabOpening: e => !!(e  &&  e instanceof HSCore.Model.Opening)  &&  e.metadata  &&  e.metadata.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_slabOpening),
isDoorOpening: e => !!(e  &&  e instanceof HSCore.Model.Opening)  &&  e.metadata  &&  e.metadata.contentType.isTypeOf([HSCatalog.ContentTypeEnum.WallOpening, HSCatalog.ContentTypeEnum.AdjustableArchWallOpening, HSCatalog.ContentTypeEnum.Door]),
isWallHole: e => !!(e  &&  e instanceof HSCore.Model.Hole)  &&  e.metadata  &&  e.metadata.contentType.isTypeOf([HSCatalog.ContentTypeEnum.WallOpening, HSCatalog.ContentTypeEnum.AdjustableArchWallOpening]),
isSlabHole: e => !!(e  &&  e instanceof HSCore.Model.Hole)  &&  e.metadata  &&  e.metadata.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SlabOpening),
isWallNiche: e => !!(e  &&  e instanceof HSCore.Model.Opening)  &&  e.metadata  &&  e.metadata.contentType.isTypeOf([HSCatalog.ContentTypeEnum.WallNiche, HSCatalog.ContentTypeEnum.AdjustableArchWallNiche, HSCatalog.ContentTypeEnum.RoundWallNiche]),
isSlabNiche: e => !!(e  &&  e instanceof HSCore.Model.Opening)  &&  e.metadata  &&  e.metadata.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SlabNiche),
isNiche(e) {

    return !!(e  &&  e instanceof HSCore.Model.Opening)  &&  (this.isWallNiche(e)  ||  this.isSlabNiche(e))
},
isValidWallOpeningHost: (e, t) => e instanceof HSCore.Model.Wall  &&  HSCore.Util.Content.isWallOpening(t),
isValidSlabOpeningHost: (e, t) => e instanceof s.Slab  &&  HSCore.Util.Content.isSlabOpening(t),
isValidRoofOpeningHost(e, t) {

    return e instanceof h.NCustomizedParametricRoof  &&  this.isRoofOpening(t)
},
isValidOpeningHost(e, t) {

    return this.isValidWallOpeningHost(e, t)  ||  this.isValidSlabOpeningHost(e, t)  ||  this.isValidRoofOpeningHost(e, t)
},
isWainscot: e => e  &&  e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot),
getFloorContentIn: (e, t) => HSCore.Util.Room.getRoomsContentIn(e, t)[0],
isContentInFace(e, t, o = !1) {

    if (!e  ||  !t) return !1;
    if (assert(t  &&  t.validateGeometry(), "detect conntent in floor", "HSCore.Util"), !t.validateGeometry()) return !1;
    if (t instanceof HSCore.Model.Floor) return HSCore.Util.Room.isContentInRoom(e, t, o);
    if (HSCore.Util.Room.isContentInRoom(e, t, o)) return !0;
    const i = t.getOuterLoopPolygon();
    return !!i  &&  HSCore.Util.Math.isPointInPolygon(e, i, o)
},
isContentInFloor(e, t, o = !1) {

    return this.isContentInFace(e, t, o)
},
getCoWall(e) {

    const t = e.getHost();
    if (!(t  &&  t instanceof a.Wall)) return null;
    const o = t;
    return o ? n.WallUtil.isLeftSide(o, e) ? {

        wall: o,
        isOuterRoom: !1
    } : {

    wall: o,
    isOuterRoom: !0
} : void 0
},
getContentPosSize(e) {

    if (e.isClipped  &&  void 0  ! ==   e.clippedXOffset  &&  void 0  ! ==   e.clippedYOffset  &&  void 0  ! ==   e.clippedZOffset  &&  void 0  ! ==   e.clippedXLength  &&  void 0  ! ==   e.clippedYLength  &&  void 0  ! ==   e.clippedZLength) {

        const t = new THREE.Vector3(e.clippedXOffset, e.clippedYOffset, e.clippedZOffset),
        o = e.getLocalToWorldMatrix();
        return t.applyMatrix4(o),
        {

            x: t.x,
            y: t.y,
            z: t.z,
            XSize: e.clippedXLength * e.XScale,
            YSize: e.clippedYLength * e.YScale,
            ZSize: e.clippedZLength * e.ZScale,
            offsetLeft: (e.clippedXOffset - e.clippedXLength / 2) * e.XScale + e.XSize / 2
        }
}
return {

    x: e.x,
    y: e.y,
    z: e.z,
    XSize: e.XSize,
    YSize: e.YSize,
    ZSize: e.ZSize,
    offsetLeft: 0
}
},
isCounterTopInloop(e, t) {

    var o;
    if (!HSCore.Util.Layer.isInSameLayer(t, e)) return !1;
    const i = HSCore.Doc.getDocManager().geometryManager.getFaceRoomInfo(t),
    n = i  &&  i.loop,
    r = n  &&  n.loopPath,
    a = null   == =  (o = e.getChild("countertop"))  ||  void 0   == =  o ? void 0 : o.getPaths();
    if (a  &&  a[0]  &&  Array.isArray(a[0])) {

        const t = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(e);
        a[0] = a[0].map((e => new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(t)))
    }
return !!a  &&  !!r  &&  HSCore.Util.Math.isPolygonOverlapped(a[0], r)
},
isMoldingInLoop(e, t) {

    if (!HSCore.Util.Layer.isInSameLayer(t, e)) return !1;
    const o = HSCore.Doc.getDocManager().geometryManager.getFaceRoomInfo(t),
    i = o  &&  o.loop,
    n = i  &&  i.loopPath,
    r = e.getPaths();
    return r.length > 0  &&  !!n  &&  -1   == =  r[0].findIndex((e => !HSCore.Util.Math.isPointInPolygon(e, n, !0)))
},
isContentInLoop(e, o, i = !1) {

    if (!HSCore.Util.Layer.isInSameLayer(o, e)) return !1;
    const n = HSCore.Doc.getDocManager().geometryManager.getFaceRoomInfo(o),
    r = n  &&  n.loop,
    a = r  &&  r.loopPath;
    if (!a) return !1;
    const s = HSCore.Util.Entity.getRootEntity(e);
    if (s instanceof HSCore.Model.DMolding) return t.ContentUtil.isMoldingInLoop(s, o);
    if (s.isCountertop) return t.ContentUtil.isCounterTopInloop(s, o);
    if (s.localId  &&  ("toekick"   == =  s.localId  ||  "topline"   == =  s.localId  ||  "lightline"   == =  s.localId  ||  "wraptoekick"   == =  s.localId)) return t.ContentUtil.isMoldingInLoop(s, o);
    const l = HSCore.Util.Content.getContentPosSize(s);
    return !!HSCore.Util.Math.isPointInPolygon({

        x: l.x,
        y: l.y
    }, a, i)  ||  this.isContentAreaInLoop(s, a)
},
rotateAroundWorldAxis(e, t, o) {

    const i = HSCore.Util.Matrix3DHandler.getMatrix4(e),
    n = new THREE.Vector3,
    r = new THREE.Quaternion,
    a = new THREE.Vector3;
    i.decompose(n, r, a);
    const s = (new THREE.Quaternion).setFromAxisAngle(t, THREE.Math.degToRad(-o));
    s.multiply(r);
    const l = (new THREE.Euler).setFromQuaternion(s, "XYZ");
    e.XRotation = THREE.Math.radToDeg(-l.x),
    e.YRotation = THREE.Math.radToDeg(-l.y),
    e.ZRotation = THREE.Math.radToDeg(-l.z)
},
getContentBoundPaths(e) {

    const t = e.XLength * e.XScale / 2,
    o = e.YLength * e.YScale / 2,
    i = [{

            x: -t,
            y: -o
        },
    {

        x: -t,
        y: o
    },
{

    x: t,
    y: o
},
{

    x: t,
    y: -o
}],
n = (new THREE.Matrix4).makeRotationZ(-e.ZRotation / 180 * Math.PI),
r = i.map((e => {

    const t = new THREE.Vector3(e.x, e.y, 0);
    return t.applyMatrix4(n), t
}));
return r.forEach((t => {

    t.x  +=  e.x, t.y  +=  e.y
})),
[r[0],
    r[1],
    r[2],
    r[3],
    r[0]]
},
getNearWallFace(e, o) {

    let i,
    n = {

        x: o.x,
        y: o.y
    },
r = [n];
const a = t.ContentUtil.getContentBoundPaths(o);
r = r.concat([a[0], a[3]]);
const s = (e, t, o = !1) => {

    const i = o ? t.rawGeometry.outer.slice(0) : t.outerLoop.toPolygon();
    if (!i) return 1 / 0;
    i.length = i.length - 1;
    const n = i.filter((e => HSCore.Util.Math.nearlyEquals(e.z, 0)));
    if (o) {

        let t = 1 / 0;
        for (let o = 0; o < n.length - 1; o++) {

            const i = HSCore.Util.Math.getPerpendicularIntersect(e, n[o], n[o + 1]);
            if (HSCore.Util.Math.isPointInLineSegment(i, n[o], n[o + 1])) {

                const o = HSCore.Util.Math.getDistance(i, e);
                o < t  &&  (t = o)
            }
    }
return t
} {

if (2  ! ==   n.length) return 1 / 0;
const t = HSCore.Util.Math.getPerpendicularIntersect(e, n[0], n[1]);
if (HSCore.Util.Math.isPointInLineSegment(t, n[0], n[1])) return HSCore.Util.Math.getDistance(t, e)
}
return 1 / 0
};
let l = 1 / 0;
for (let t = 0, o = r.length; t < o; t++) n = r[t],
Object.values(e.faces.left).forEach((t => {

    if (t.getMaster()  ! ==   e) return;
    const o = s(n, t, e.curve instanceof c.Arc2d);
    o  >=  l  ||  (i = t, l = o)
})),
Object.values(e.faces.right).forEach((t => {

    if (t.getMaster()  ! ==   e) return;
    const o = s(n, t, e.curve instanceof c.Arc2d);
    o  >=  l  ||  (i = t, l = o)
})),
e.curve instanceof c.Arc2d  ||  (Object.values(e.faces.front).forEach((t => {

    if (t.getMaster()  ! ==   e) return;
    const o = s(n, t);
    o  >=  l  ||  (i = t, l = o)
})), Object.values(e.faces.back).forEach((t => {

if (t.getMaster()  ! ==   e) return;
const o = s(n, t);
o  >=  l  ||  (i = t, l = o)
})));
if (!i) {

    l = 1 / 0;
    let t = Object.values(e.faces.left);
    t = t.concat(Object.values(e.faces.right)),
    t.forEach((t => {

        if (t.getMaster()  ! ==   e) return;
        const o = e.curve instanceof c.Arc2d ? t.rawGeometry.outer.slice(0) : t.outerLoop.toPolygon();
        if (!o) return;
        o.length = o.length - 1;
        const n = o.filter((e => HSCore.Util.Math.nearlyEquals(e.z, 0)));
        if (n.length < 2) return;
        const a = HSCore.Util.Math.getPerpendicularIntersect(n[0], r[1], r[2]),
        s = HSCore.Util.Math.getDistance(n[0], a);
        l > s  &&  (l = s, i = t)
    }))
}
return i
},
isContentAreaInLoop(e, t) {

    var o,
    i;
    if (e instanceof HSCore.Model.DAssembly) {

        const n = null   == =  (i = null   == =  (o = e.getProxyObject())  ||  void 0   == =  o ? void 0 : o.getViewLoop)  ||  void 0   == =  i ? void 0 : i.call(o, e);
        if (n  &&  n.length > 0) {

            const o = (new c.Matrix4).fromArray(HSCore.Util.Matrix3DHandler.getGlobalMatrix4(e).toArray()),
            i = c.MatrixUtil.convertToMatrix3(o),
            r = n.map((e => e.transformed(i))),
            a = c.MathAlg.BoolOperate2d.polygonExIntersect([new c.Loop(r)], [new c.Loop(t)]);
            if (Math.abs(a.reduce(((e, t) => e + t.calcArea()), 0)) / Math.abs(c.MathAlg.LoopArea.areaOfLoop(r)) > .1) return !0
        }
}
return !1
}
}
}
