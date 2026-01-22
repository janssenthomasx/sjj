/**
 * Module: DAssembly_IO
 * Original ID: 16481
 * Exports: DAssembly, DAssembly_IO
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
t.DAssembly = t.DAssembly_IO = void 0;
const n = o(18506),
r = o(97842),
a = o(20551),
s = o(24567),
l = o(48584),
c = o(61439),
d = o(91304),
h = o(60787),
u = o(41500);
class g extends a.Content_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0],
    a = e;
    return r.masterId = a.__masterId,
    r.hiddenByConstrain = a.hiddenByConstrain,
    r.customizationContentType = a.customizationContentType,
    r.isFunctionComponent = a.isFunctionComponent,
    r.imodelParentId = a.imodelParentId,
    r.fixK = a.fixK,
    r.fixS = a.fixS,
    r.materialId = a.materialId,
    r.animationMatrix4 = a.animationMatrix4 ? a.animationMatrix4.toArray() : void 0,
    t  &&  t(n, a),
    n
}
load(e, t, o) {

    super.load(e, t, o);
    const i = e;
    i.__masterId = t.masterId,
    i.__hiddenByConstrain = t.hiddenByConstrain,
    i.__customizationContentType = t.customizationContentType  ||  [],
    i.__isFunctionComponent = t.isFunctionComponent,
    i.__imodelParentId = t.imodelParentId,
    i.__fixK = t.fixK,
    i.__fixS = t.fixS,
    i.__materialId = t.materialId;
    const r = a.Content.getAnimationByType(t.animations, c.AnimationType.rotation),
    s = a.Content.getAnimationByType(t.animations, c.AnimationType.translation);
    if (r  ||  s) {

        const e = new THREE.Matrix4;
        if (r) {

            const t = {

                angle: r.angle,
                anchor: r.anchor,
                anchorAxis: r.axis
            },
        o = n.Matrix3DHandler.getAnimationInfoMatrix({

            rotation: t
        });
    e.multiply(o)
}
if (s) {

    const t = n.Matrix3DHandler.getAnimationInfoMatrix({

        translation: s.translation
    });
e.multiply(t)
}
i.__isOpened = !0,
i.__animationMatrix4 = e
}
t.animationMatrix4  &&  (i.__isOpened = !0, i.__animationMatrix4 = (new THREE.Matrix4).fromArray(t.animationMatrix4)),
r  ||  s  ||  t.animationMatrix4  ||  (i.__isOpened = !1, i.__animationMatrix4 = void 0),
i.dirtyNotFloorChildren(),
r  ||  s  ||  t.animationMatrix4  ||  (i.__isOpened = !1, i.__animationMatrix4 = void 0)
}
}
t.DAssembly_IO = g;
class p extends a.Content {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.__translation = [0,
            0,
            0],
        this.__hiddenByConstrain = !1,
        this.__localId = "",
        this.__customizationContentType = [],
        this.__isFunctionComponent = !1,
        this.__animationMatrix4 = null
    }
get isCountertop() {

    return this.contentType  &&  this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Countertop)
}
isContentInLoop(e, t = !1) {

    return this.isCountertop ? HSCore.Util.Content.isCounterTopInloop(this, e) : HSCore.Util.Content.isContentInLoop(this, e, t)
}
isContentInRoom(e, t = !1) {

    if (!(e  &&  e instanceof HSCore.Model.Face)) return !1;
    if (!HSCore.Util.Layer.isInSameLayer(e, this)) return !1;
    if (this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Countertop)) return this.isContentInLoop(e, t);
    const o = e.getOuterLoopPolygon();
    if (!o) return !1;
    const i = HSCore.Util.Entity.getRootEntity(this),
    n = HSCore.Util.Content.getContentPosSize(i);
    return !!HSCore.Util.Math.isPointInPolygon({

        x: n.x,
        y: n.y
    }, o, t)  ||  HSCore.Util.Content.isContentAreaInLoop(i, o)
}
dirtyNotFloorChildren() {

    Object.values(this.children).forEach((e => {

        e instanceof a.Content  &&  !1   == =  e.followParentAnimation  &&  e.dirtyGeometry()
    }))
}
dirtyRecursive() {

    this.dirtyGeometry(),
    Object.values(this.children).forEach((e => {

        e.dirtyGeometry(), e.Class   == =  HSConstants.ModelClass.DAssembly  &&  Object.values(e.children).forEach((e => {

            e.dirtyGeometry()
        }))
}))
}
dirtyPosition() {

    super.dirtyPosition(),
    this.refreshBoundInternal()
}
getElementPaths(e, t = {

    x: 0,
    y: 0
}) {

const o = (e, o = {

    x: 0,
    y: 0
}, i) => {

e.forEach((e => {

    e.x  *=  this.XScale, e.y  *=  this.YScale;
    const n = void 0   == =  i ? this.ZRotation : i,
    r = HSCore.Util.Math.rotatePointCW(o, e, n);
    e.x = r.x + t.x, e.y = r.y + t.y
}))
};
return function (e, t) {

    let i = [];
    e.forEachChild((e => {

        if (!e.isFlagOn(HSCore.Model.EntityFlagEnum.hidden | HSCore.Model.EntityFlagEnum.removed))
        if (e instanceof h.DExtruding) {

            let t = e.getTopPaths();
            const n = HSCore.Util.DEntityUtils.BoundUtil.getBoundingBox3d(e, !1, !1);
            t = Array.isArray(t[0]) ? t[0] : [t[0]], o(t), i.push({

                z: n.square.maxZ,
                id: e.localId,
                paths: t
            })
    } else if (e instanceof p) {

    const t = e.x;
    let n = e.y;
    Array.isArray(e.translation)  &&  (n  +=  e.translation[1]);
    const r = e.getElementPaths(void 0, {

        x: t,
        y: n
    });
r.forEach((e => {

    o(e)
})), i.push({

z: e.z + e.ZLength,
id: e.localId,
paths: r
})
} else if (e instanceof d.DContent) {

if (e.isFlagOn(HSCore.Model.EntityFlagEnum.hidden | HSCore.Model.EntityFlagEnum.removed)) return;
const t = HSCore.Util.DEntityUtils.BoundUtil.getBoundingBox3d(e, !0, !1),
n = [{

        x: t.square.minX,
        y: t.square.minY
    }, {

    x: t.square.maxX,
    y: t.square.minY
}, {

x: t.square.maxX,
y: t.square.maxY
}, {

x: t.square.minX,
y: t.square.maxY
}];
o(n), i.push({

    z: t.square.maxZ,
    id: e.localId,
    paths: n
})
}
})),
i = i.sort(((e, t) => e.z > t.z ? 1 : e.z < t.z ? -1 : 0)).filter((e => e.paths.length > 0));
let n = [];
return i.forEach((e => {

    Array.isArray(e.paths[0]) ? n = n.concat(e.paths) : n.push(e.paths)
})),
n
}(this)
}
getGlobalBound3dPoints() {

    return HSCore.Util.DEntityUtils.BoundUtil.getGlobalBound3dPoints(this, !1, !1)
}
getGlobalBoundingBox3d() {

    return HSCore.Util.DEntityUtils.BoundUtil.getGlobalBoundingBox3d(this, !1, !1)
}
getBoundingBox3d() {

    return HSCore.Util.DEntityUtils.BoundUtil.getBoundingBox3d(this, !1, !1)
}
getChild(e) {

    let t;
    return this.forEachChild((o => {

        o.localId   == =  e  &&  (t = o)
    })),
t
}
getBound3dPoints() {

    return HSCore.Util.DEntityUtils.BoundUtil.getBound3dPoints(this, !1, !1)
}
getLocalBound3dPoints() {

    return HSCore.Util.DEntityUtils.BoundUtil.getLocalBound3dPoints(this, !1, !1)
}
getLocalBoundBox3d() {

    return HSCore.Util.DEntityUtils.BoundUtil.getLocalBoundBox3d(this, !1, !1)
}
getLocalOutline() {

    return HSCore.Util.DEntityUtils.BoundUtil.getLocalBoundOutline(this, !1, !1)
}
getOutline() {

    return HSCore.Util.DEntityUtils.BoundUtil.getBoundOutline(this, !1, !1)
}
refreshBoundInternal() {

    var e;
    if (this.isCountertop) {

        const t = this.boundInternal,
        o = (null   == =  (e = this.getProxyObject())  ||  void 0   == =  e ? void 0 : e.getWorldBoxPoints(this))  ||  [];
        if (o.length) {

            t.reset();
            for (let e = 0; e < o.length; ++e) t.appendPoint(o[e]);
            this.outline[3] = t.getTopLeft(),
            this.outline[2] = t.getMax(),
            this.outline[1] = t.getBottomRight(),
            this.outline[0] = t.getMin()
        }
} else super.refreshBoundInternal()
}
onAddedToParent(e) {

    super.onAddedToParent(e),
    Object.keys(this.parents).length > 1  &&  this.logger.error("[DModel-Parent]DAssembly multi parents detected.")
}
getIO() {

    return g.instance()
}
getViewPaths() {

    if (!this.isCountertop) return [];
    const e = (e, t) => {

        const o = e.children.find((e => e.localId   == =  t));
        return o ? o.parameters.paths : []
    },
t = this.metadata.userSchema,
o = e(t, "noDripEdge"),
i = e(t, "backsplash");
return e(t, "countertop").concat(o).concat(i)
}
canTransactField() {

    return !1
}
getUniqueParent() {

    return super.getUniqueParent()  ||  ((0, u.tryFixMultiParentsData)(this) ? super.getUniqueParent() : void 0)
}
getProxyId() {

    return l.EntityProxyTypeEnum.CustomizationProduct
}
getCorniceCutterInfo(e) {

    var t;
    const o = {

        cutPath: [],
        replaceSweepCurves: void 0
    };
if (this.host  ! ==   e) return o;
const i = null   == =  (t = this.getProxyObject())  ||  void 0   == =  t ? void 0 : t.getFacePath(this, e);
return i  &&  (o.cutPath = i),
o
}
getBaseboardCutterInfo(e) {

    var t;
    const o = [];
    if (this.host  ! ==   e) return o;
    const i = null   == =  (t = this.getProxyObject())  ||  void 0   == =  t ? void 0 : t.getGroundPath(this);
    return i  &&  i.forEach((e => {

        o.push({

            cutPath: e,
            patchLines: []
        })
})),
o
}
migrateLoad(e, t) {

}
getProxyObject() {

    const e = this.getProxyId();
    if (e) return l.EntityProxyFactory.getProxyObject(e)
}
}
i([(0, r.EntityField)()], p.prototype, "translation", void 0),
i([(0, r.EntityField)()], p.prototype, "masterId", void 0),
i([(0, r.EntityField)()], p.prototype, "hiddenByConstrain", void 0),
i([(0, r.EntityField)()], p.prototype, "localId", void 0),
i([(0, r.EntityField)()], p.prototype, "customizationContentType", void 0),
i([(0, r.EntityField)()], p.prototype, "isFunctionComponent", void 0),
i([(0, r.EntityField)()], p.prototype, "imodelParentId", void 0),
i([(0, r.EntityField)()], p.prototype, "fixK", void 0),
i([(0, r.EntityField)()], p.prototype, "fixS", void 0),
i([(0, r.EntityField)()], p.prototype, "materialId", void 0),
i([(0, r.EntityField)()], p.prototype, "animationMatrix4", void 0),
t.DAssembly = p,
s.Entity.registerClass(HSConstants.ModelClass.DAssembly, p)
}
