/**
 * Module: GussetSurface
 * Original ID: 47847
 * Exports: GussetSurface
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GussetSurface = void 0;
const i = o(24567),
n = o(8066),
r = o(55995),
a = o(62786),
s = o(73196),
l = o(20198),
c = o(4061),
d = o(55256),
h = o(41861);
class u extends i.Entity {

    constructor(e, t) {

        super(),
        this.setFlagOn(HSCore.Model.EntityFlagEnum.unselectable | HSCore.Model.EntityFlagEnum.freezed),
        this._faceEntity = e,
        this._faceId = t,
        this._isCustomizedModel = e instanceof HSCore.Model.CustomizedModel  ||  e instanceof HSCore.Model.NCustomizedFeatureModel,
        this._modelInstanceMap = new Map,
        this._signalHook = new r.SignalHook(this),
        this._signalHook.listen(e.signalDirty, this.onFaceEntityDirty.bind(this)).listen(e.signalFieldChanged, this._onFaceEntityFieldChanged.bind(this)).listen(e.signalFlagChanged, this._onFaceEntityFlagChanged.bind(this))
    }
destroy() {

    this._disposed  ||  (this._signalHook.dispose(), super.destroy())
}
needDump() {

    return !1
}
canTransact() {

    return !1
}
onFaceEntityDirty(e) {

    e = e instanceof r.SignalEvent ? e.data : e,
    this.dirty(e, e  &&  e.options)
}
_onFaceEntityFieldChanged(e) {

    const t = e  &&  e.data  &&  e.data.fieldName;
    "x"  ! ==   t  &&  "y"  ! ==   t  &&  "z"  ! ==   t  &&  "XRotation"  ! ==   t  &&  "YRotation"  ! ==   t  &&  "ZRotation"  ! ==   t  &&  "XScale"  ! ==   t  &&  "YScale"  ! ==   t  &&  "ZScale"  ! ==   t  ||  this.dirtyPosition(void 0)
}
_onFaceEntityFlagChanged(e) {

    const t = e  &&  e.data  &&  e.data.flag;
    t   == =  HSCore.Model.EntityFlagEnum.hidden  &&  (this.faceEntity.isFlagOn(t) ? this.setFlagOn(t) : this.setFlagOff(t))
}
get mixpaint() {

    return u.getMixPaint(this._faceEntity, this._faceId)
}
get faceEntity() {

    return this._faceEntity
}
get faceId() {

    return this._faceId
}
get faceMatrix() {

    return this._faceMatrix
}
get modelInstanceMap() {

    return this._modelInstanceMap
}
get isCustomizedModel() {

    return this._isCustomizedModel
}
isValid() {

    return void 0  ! ==   this.mixpaint
}
equalsSurface(e, t) {

    if (this._faceEntity  ! ==   e) return !1;
    if (this._faceId   == =  t) return !0;
    if (this._isCustomizedModel) {

        const o = this.mixpaint,
        i = u.getMixPaint(e, t);
        if (!o  ||  !i) return !1;
        if (o   == =  i  ||  o.faceGroupId  &&  i.faceGroupId  &&  o.faceGroupId   == =  i.faceGroupId) return !0
    }
return !1
}
equalsMixPaint(e) {

    return e  &&  e   == =  this.mixpaint
}
static getMixPaint(e, t) {

    const o = a.PaintsUtil.getMaterial(e, t);
    return o  &&  o.mixpaint
}
findHost(e) {

    const t = e ? this.doc.getEntityById(e) : this.faceEntity;
    return t instanceof HSCore.Model.Ceiling  ||  t instanceof HSCore.Model.CustomizedModel  ||  t instanceof HSCore.Model.NCustomizedFeatureModel  ||  t instanceof HSCore.Model.Floor ? t : t  &&  t instanceof HSCore.Model.Face ? t.getMaster() : t
}
_computeBrickPositions(e, t, o) {

    const i = [],
    n = t.pattern.pavingOption,
    r = d.MathUtil.degreeToRadius(n  &&  n.rotation  ||  0),
    a = {

        globalCenters: i,
        rotation: r
    },
s = o.tileSize_x,
h = o.tileSize_y;
if (!s  ||  !h) return a;
const u = l.ServiceManager.getMathService().getBoxFromPath(t.path),
g = null  ==  n ? void 0 : n.point,
p = new d.Vector2((g ? g.x : 0) + u.min.x, (g ? g.y : 0) + u.max.y),
f = d.Vector2.X(s),
m = d.Vector2.Y(h);
0  ! ==   r  &&  (f.vecRotate(r), m.vecRotate(r));
const y = p.added(f.multiplied(.5).subtract(m.multiplied(.5)));
let _ = t.path;
e.path.holes  &&  e.path.holes.length > 0  &&  (_ = {

    outer: _.outer,
    holes: _.holes ? _.holes.concat(e.path.holes) : e.path.holes
});
let C = p;
t.pattern.pavingOption  &&  t.pattern.pavingOption.point  &&  (C = p.subtracted(t.pattern.pavingOption.point));
const S = l.ServiceManager.getClipperService(),
P = {

    pattern: t.pattern,
    point: C
},
E = S.getClipLocation(_, P, c.ClipPathMode.Complete);
for (let e = 0, t = E.length; e < t; ++e) {

    const t = E[e],
    o = new THREE.Vector2(y.x + f.x * t.column + m.x * t.row, y.y + f.y * t.column + m.y * t.row);
    (u.containsPoint(o)  ||  0  ! ==   S.getPathByLocation(P, [E[e]], [_]).length)  &&  i.push(o)
}
return a
}
update() {

    const e = HSCore.Util.Layer.getEntityLayer(this._faceEntity);
    this._faceMatrix = u.computeFaceMatrix(e, this._faceEntity, this._faceId);
    const t = this._modelInstanceMap;
    t.clear();
    const o = this.mixpaint;
    if (!o) return;
    const i = new s.MixPaintDecorator(o).findGussetModelRegions();
    if (0   == =  i.size) return;
    const r = !!o.faceGroupId  &&  !this._isCustomizedModel,
    a = o.faceGroup.getPaveBoundingBox(this.faceId  ||  this.faceEntity.id);
    let l = 0;
    i.forEach(((e, o) => {

        for (let i = 0, s = e.length; i < s; ++i) {

            const s = e[i],
            c = s.pattern.patternUnits[0].materials[0].seekId,
            d = HSCatalog.MetaManager.instance().getBuildingProductMeta(c);
            if (!d) continue;
            const h = this._computeBrickPositions(o, s, d),
            u = h.rotation,
            g = h.globalCenters;
            if (0   == =  g.length) continue;
            let p = t.get(c);
            p  ||  (p = new n.GussetModelInstance(d), t.set(c, p));
            for (let e = 0, t = g.length; e < t; ++e) {

                const t = n.GussetBrick.toLocalCenter(g[e], a, r);
                if (!t) continue;
                const o = this._faceEntity.id + "/" + this.id + "/" + l++,
                i = new n.GussetBrick(o, p.metaDecorator);
                i.setViewTransfrom(t, u, this.faceEntity), p.bricks.push(i)
            }
    }
}))
}
static computeFaceMatrix(e, t, o) {

    let i;
    if (!t) return h.Logger.console.error("Invalid face entity"),
    i;
    const n = HSCore.Doc.getDocManager().geometryManager,
    r = e => {

        const t = e  &&  n.getGeometryObjectWithoutUpdate(e.id);
        if (t) return t.positionDirty  &&  t.onUpdatePosition(),
        t.needUpdateMatrix  &&  t.updateWorldMatrix(),
        t.matrixWorld
    },
a = new THREE.Matrix4,
s = (new THREE.Matrix4).fromArray([1, 0, 0, 0, 0, 0, -1, 0, 0, 1, 0, 0, 0, 0, 0, 1]);
if (t instanceof HSCore.Model.CustomizedModel  ||  t instanceof HSCore.Model.NCustomizedFeatureModel) {

    if (!o) return h.Logger.console.error("Invalid faceId"),
    i;
    const n = HSCore.Paint.PaintsUtil.getCustomizedModelFacePaintInfo(t, o, void 0);
    if (!n) return i;
    const l = HSCore.Util.Matrix3DHandler.getMatrix4(t);
    let c;
    i = (new THREE.Matrix4).getInverse(n.projMatrix),
    i.premultiply(l),
    i.premultiply(s);
    const d = r(e);
    d  &&  !d.equals(a)  &&  (c = new THREE.Matrix4, c.getInverse(d));
    const u = r(t.getUniqueParent());
    u  &&  !u.equals(a)  &&  (c = c ? c.multiply(u) : u.clone()),
    c  &&  (HSCore.Util.Transform.revertMatrixUnit(c), c = HSCore.Util.Transform.toTHREEMatrix(c), i.premultiply(c))
} else if (t instanceof HSCore.Model.CustomizedPMModel) {

if (!o) return i;
const e = t.getFaceMaterial(o),
n = t.getFaceInstanceEntity(o);
if (!e  ||  !n) return i;
const r = n.getTransformMatrix();
i = e.paveTo3dMatrix.clone(),
i.premultiply(r),
i.premultiply(s)
} else {

const e = t.surfaceObj.localToWorld,
o = (new THREE.Matrix4).fromArray(e.toArray());
if (!o) return h.Logger.console.error("Invalid face geometry : " + t.id),
i;
o.multiply(s),
i = o,
i = HSCore.Util.Transform.toTHREEMatrix(i)
}
return i
}
}
t.GussetSurface = u,
i.Entity.registerClass(HSConstants.ModelClass.GussetSurface, u)
}
