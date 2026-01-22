/**
 * Module: DExtruding_IO
 * Original ID: 60787
 * Exports: DExtruding, DExtruding_IO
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
t.DExtruding = t.DExtruding_IO = void 0;
const n = o(55256),
r = o(20551),
a = o(24567),
s = o(97842),
l = o(19842),
c = o(41500),
d = o(48584),
h = "material",
u = "sideMaterial";
class g extends r.Content_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0],
    a = e;
    return r.points = a.points.slice(),
    r.height = a.height,
    r.hiddenByConstrain = a.hiddenByConstrain,
    r.customizationContentType = a.customizationContentType,
    r.isFunctionComponent = a.isFunctionComponent,
    r.imodelParentId = a.imodelParentId,
    r.fixK = a.fixK,
    r.fixS = a.fixS,
    r.materialId = a.materialId,
    a.__localId  &&  (r.localId = a.__localId),
    a.__direction  &&  (r.direction = [a.__direction.x, a.__direction.y, a.__direction.z]),
    a.__segmentPaths  &&  (r.segmentPaths = a.__segmentPaths.map((e => e.map((e => e.dump()))))),
    a.__holePathsWithDirection  &&  (r.holePathsWithDirection = {

        pathsInfo: a.__holePathsWithDirection.pathsInfo.map((e => ({

            path: e.path.map((e => e.dump())),
            from: e.from,
            to: e.to
        }))),
    coordinate3: a.__holePathsWithDirection.coordinate3.dump()
}),
a.__segmentPathsDepth  &&  (r.segmentPathsDepth = a.__segmentPathsDepth),
a.__textureType  &&  (r.textureType = a.__textureType),
a.__sideTextureType  &&  (r.sideTextureType = a.__sideTextureType),
a.__holes  &&  (r.holes = a.__holes.map((e => ({

    depth: e.depth,
    side: e.side,
    paths: e.paths.map((e => e.dump()))
})))),
r.masterId = a.__masterId,
r.modelCutPlanes = a.__modelCutPlanes.map((e => e.dump())),
t  &&  t(n, a),
n
}
load(e, t, o) {

    t.seekId  ||  (t.seekId = "generated"),
    super.load(e, t, o);
    const i = e;
    if (i.__points = t.points, i.__height = t.height, i.__hiddenByConstrain = t.hiddenByConstrain, i.__customizationContentType = t.customizationContentType  ||  [], i.__localId = t.localId  ||  "", i.__sideTextureType = t.sideTextureType  ||  "", i.__textureType = t.textureType  ||  "", i.__isFunctionComponent = t.isFunctionComponent, i.__imodelParentId = t.imodelParentId, i.__fixK = t.fixK, i.__fixS = t.fixS, i.__materialId = t.materialId, "string"  ==  typeof t.material) {

        const e = a.Entity.loadFromDumpById(t.material, o);
        e  &&  i._materialByComponent.set(h, e)
    }
i.__masterId = t.masterId,
t.direction  &&  (i.__direction = new THREE.Vector3(t.direction[0], t.direction[1], t.direction[2]).normalize()),
t.segmentPaths  &&  (i.__segmentPaths = t.segmentPaths.map((e => e.map((e => (0, c.loadSegment3D)(e)))))),
t.holePathsWithDirection ? i.__holePathsWithDirection = {

    pathsInfo: t.holePathsWithDirection.pathsInfo.map((e => ({

        path: e.path.map((e => (0, c.loadSegment2D)(e))),
        from: e.from,
        to: e.to
    }))),
coordinate3: (new n.Coordinate3).load(t.holePathsWithDirection.coordinate3)
} : i.__holePathsWithDirection = void 0,
t.segmentPathsDepth  &&  (i.__segmentPathsDepth = t.segmentPathsDepth),
t.holes  &&  (i.__holes = t.holes.map((e => ({

    depth: e.depth,
    side: e.side,
    paths: e.paths.map((e => (0, c.loadSegment3D)(e)))
})))),
t.modelCutPlanes  &&  (i.__modelCutPlanes = t.modelCutPlanes.map((e => (new n.Coordinate3).load(e))))
}
}
t.DExtruding_IO = g;
class p extends r.Content {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.__points = [],
        this.__height = .018,
        this.__hiddenByConstrain = !1,
        this.__customizationContentType = [],
        this.__isFunctionComponent = !1,
        this.__localId = "",
        this.__segmentPaths = [],
        this.__segmentPathsDepth = {
        },
    this.__modelCutPlanes = [],
    this.__textureType = void 0,
    this.__sideTextureType = void 0,
    this._seekId = "local",
    this.__direction = new THREE.Vector3(0, 0, 1),
    this.__segmentPaths = []
}
get needClip() {

    var e;
    return !!(null   == =  (e = this.modelCutPlanes)  ||  void 0   == =  e ? void 0 : e.length)
}
static create(e) {

    if (!e  ||  !e.contentType) return log.error(`Content.create: invalid input metadata '${
        JSON.stringify(e)
    }'.`, "HSCore.CreateEntity.Error"),
null;
const t = new p;
return t.metadata = e,
t
}
getPaths() {

    return this.segmentPaths.length ? this.segmentPaths.map((e => {

        const t = [],
        o = e.length;
        for (let i = 0; i < o; i++) {

            const o = [];
            e[i].isLine3d() ? o.push(e[i].getStartPt(), e[i].getEndPt()) : e[i].isArc3d()  &&  o.push(...e[i].discreteBySegmentCount(15)), o.forEach((e => {

                0  ! ==   t.length  &&  HSCore.Util.Math.isSamePoint3(t[t.length - 1], e)  ||  t.push(e)
            }))
    }
return t.length > 1  &&  HSCore.Util.Math.isSamePoint3(t[t.length - 1], t[0])  &&  t.pop(), t
})) : this.points
}
getHolePathsWithDirection() {

    if (this.holePathsWithDirection) return {

        paths: this.holePathsWithDirection.pathsInfo.map((e => {

            const t = [];
            return e.path.map((e => {

                e.getType()   == =  n.EN_GEO_ELEMENT_TYPE.EN_LINE_2D ? t.push(e.getStartPt(), e.getEndPt()) : e.getType()   == =  n.EN_GEO_ELEMENT_TYPE.EN_ARC_2D  &&  t.push(...e.discreteBySegmentCount(6))
            })), HSCore.Util.Math.isClockwise(t)  &&  t.reverse(), {

            points: t,
            from: e.from,
            to: e.to
        }
})),
coordinate3: this.holePathsWithDirection.coordinate3
}
}
getTopPaths() {

    return [this._getTopPaths()[0].map((e => ({

            x: e.x,
            y: e.y
        })))]
}
_getTopPaths() {

    const e = this.getPaths();
    return this.__direction ? HSCore.Util.Math.isSamePoint3(this.__direction, {

        x: 0,
        y: 0,
        z: 1
    }) ? [e[0].map((e => ({

        x: e.x + this.x,
        y: e.y + this.y
    })))] : [HSCore.Util.DEntityUtils.BoundUtil.getLocalBoundOutline(this).map((e => ({

    x: e.x + this.x,
    y: e.y + this.y
})))] : e
}
getGlobalBound3dPoints() {

    return HSCore.Util.DEntityUtils.BoundUtil.getGlobalBound3dPoints(this)
}
getGlobalBoundingBox3d() {

    return HSCore.Util.DEntityUtils.BoundUtil.getGlobalBoundingBox3d(this)
}
getBoundingBox3d() {

    return HSCore.Util.DEntityUtils.BoundUtil.getBoundingBox3d(this)
}
getBound3dPoints() {

    return HSCore.Util.DEntityUtils.BoundUtil.getBound3dPoints(this)
}
getLocalBound3dPoints() {

    return HSCore.Util.DEntityUtils.BoundUtil.getLocalBound3dPoints(this)
}
getLocalBoundBox3d() {

    return HSCore.Util.DEntityUtils.BoundUtil.getLocalBoundBox3d(this)
}
get material() {

    let e = this._materialByComponent.get(h);
    return e  ||  (e = HSCore.Material.Material.create(l.defaultMaterialData), this._materialByComponent.set(h, e)),
    e
}
set material(e) {

    super.setMaterial(h, e)
}
get sideMaterial() {

    return this._materialByComponent.get(u)
}
set sideMaterial(e) {

    super.setMaterial(u, e)
}
setMaterial(e, t) {

    "string"  ==  typeof e ? e ? super.setMaterial(e, t) : this.material = t : this.material = e
}
setDirection(e) {

    this.__direction = new THREE.Vector3(e.x, e.y, e.z).normalize(),
    this._invalidateSubgraph()
}
dirtyRecursive() {

    this.dirtyGeometry()
}
onAddedToParent(e) {

    super.onAddedToParent(e),
    Object.keys(this.parents).length > 1  &&  this.logger.error("[DModel-Parent]DExtruding multi parents detected.")
}
isContentInLoop(e, t = !1) {

    const o = Object.values(this._parents).find((e => !(e instanceof HSCore.Model.Layer)));
    return o ? o.isContentInLoop(e, t) : super.isContentInLoop(e, t)
}
isContentInRoom(e) {

    const t = Object.values(this._parents).find((e => !(e instanceof HSCore.Model.Layer)));
    return t ? t.isContentInRoom(e) : super.isContentInRoom(e)
}
getIO() {

    return g.instance()
}
canTransactField() {

    return !1
}
getUniqueParent() {

    return super.getUniqueParent()  ||  ((0, c.tryFixMultiParentsData)(this) ? super.getUniqueParent() : void 0)
}
getProxyId() {

    return d.EntityProxyTypeEnum.CustomizationProduct
}
getProxyObject() {

    const e = this.getProxyId();
    if (e) return d.EntityProxyFactory.getProxyObject(e)
}
}
i([(0, s.EntityField)()], p.prototype, "points", void 0),
i([(0, s.EntityField)()], p.prototype, "height", void 0),
i([(0, s.EntityField)()], p.prototype, "hiddenByConstrain", void 0),
i([(0, s.EntityField)()], p.prototype, "customizationContentType", void 0),
i([(0, s.EntityField)()], p.prototype, "isFunctionComponent", void 0),
i([(0, s.EntityField)()], p.prototype, "imodelParentId", void 0),
i([(0, s.EntityField)()], p.prototype, "fixK", void 0),
i([(0, s.EntityField)()], p.prototype, "fixS", void 0),
i([(0, s.EntityField)()], p.prototype, "materialId", void 0),
i([(0, s.EntityField)()], p.prototype, "localId", void 0),
i([(0, s.EntityField)()], p.prototype, "direction", void 0),
i([(0, s.EntityField)()], p.prototype, "masterId", void 0),
i([(0, s.EntityField)()], p.prototype, "segmentPaths", void 0),
i([(0, s.EntityField)()], p.prototype, "segmentPathsDepth", void 0),
i([(0, s.EntityField)()], p.prototype, "holes", void 0),
i([(0, s.EntityField)()], p.prototype, "holePathsWithDirection", void 0),
i([(0, s.EntityField)()], p.prototype, "modelCutPlanes", void 0),
i([(0, s.EntityField)()], p.prototype, "textureType", void 0),
i([(0, s.EntityField)()], p.prototype, "sideTextureType", void 0),
t.DExtruding = p,
a.Entity.registerClass(HSConstants.ModelClass.DExtruding, p)
}
