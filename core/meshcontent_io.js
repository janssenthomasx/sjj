/**
 * Module: MeshContent_IO
 * Original ID: 77121
 * Exports: MeshContent, MeshContent_IO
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
t.MeshContent = t.MeshContent_IO = void 0;
const n = o(20551),
r = o(24567),
a = o(97842),
s = o(19842),
l = o(41500),
c = o(44873),
d = o(77996),
h = o(41861),
u = "material";
class g extends n.Content_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0],
    a = e;
    return r.hiddenByConstrain = a.hiddenByConstrain,
    a.__localId  &&  (r.localId = a.__localId),
    a.__textureType  &&  (r.textureType = a._textureType),
    t  &&  t(n, a),
    n
}
load(e, t, o) {

    t.seekId  ||  (t.seekId = "generated"),
    super.load(e, t, o);
    const i = e;
    if (i.__hiddenByConstrain = t.hiddenByConstrain, i.__localId = t.localId  ||  "", i.__textureType = t.textureType  ||  "", "string"  ==  typeof t.material) {

        const e = r.Entity.loadFromDumpById(t.material, o);
        e  &&  i._materialByComponent.set(u, e)
    }
}
}
t.MeshContent_IO = g;
class p extends n.Content {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.__hiddenByConstrain = !1,
        this.__localId = "",
        this.__textureType = void 0,
        this._materialById = new Map,
        this._metaId = "",
        this._seekId = "local"
    }
_initByOriginData(e) {

    h.Logger.console.log("initByOriginData"),
    e  &&  (0, d.resolveZoweeOriginData)(this, e)
}
static create(e) {

    if (!e  ||  !e.contentType) return log.error(`DMeshContent.create: invalid input metadata '${
        JSON.stringify(e)
    }'.`, "HSCore.CreateEntity.Error"),
null;
const t = new p;
return t.metadata = e,
t.__XLength = e.XLength  ||  1,
t.__YLength = e.YLength  ||  1,
t.__ZLength = e.ZLength  ||  1,
t._initByOriginData(e),
t
}
initByMeta(e) {

    this.metadata = e,
    this._initByOriginData(e)
}
get metaId() {

    return this._metaId  ||  (this._metaId = this.metadata.id  ||  this.metadata.jid),
    this._metaId
}
set mesh(e) {

    c.cacheManager.setMesh(this.metaId, e)
}
get mesh() {

    return c.cacheManager.getMesh(this.metaId)
}
set metaInfo(e) {

    c.cacheManager.setMeta(this.id, e)
}
get metaInfo() {

    return c.cacheManager.getMeta(this.id)
}
getMaterialInfo(e) {

    var t;
    return null   == =  (t = c.cacheManager.getMeshMaterial(this.metaId))  ||  void 0   == =  t ? void 0 : t.get(e)
}
set materialInfo(e) {

    c.cacheManager.setMeshMaterial(this.metaId, e)
}
getMaterial(e) {

    let t = this._materialById.get(e);
    if (!t) {

        const o = this.getMaterialInfo(e);
        t = o ? HSCore.Material.Material.create(o) : HSCore.Material.Material.create(s.defaultMaterialData),
        this._materialById.set(e, t)
    }
return t
}
get material() {

    let e = this._materialById.get(u);
    return e  ||  (e = HSCore.Material.Material.create(s.defaultMaterialData), this._materialById.set(u, e)),
    e
}
getMaterialList() {

    return Array.from(this._materialById.entries())
}
getPaths() {

}
getTopPaths() {

    return [{

            x: 0,
            y: 0
        }]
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
dirtyRecursive() {

    this.dirtyGeometry()
}
onAddedToParent(e) {

    super.onAddedToParent(e),
    Object.keys(this.parents).length > 1  &&  this.logger.error("[DMeshModel-Parent] multi parents detected.")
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

    return super.getUniqueParent()  ||  ((0, l.tryFixMultiParentsData)(this) ? super.getUniqueParent() : void 0)
}
}
i([(0, a.EntityField)()], p.prototype, "hiddenByConstrain", void 0),
i([(0, a.EntityField)()], p.prototype, "localId", void 0),
i([(0, a.EntityField)()], p.prototype, "textureType", void 0),
t.MeshContent = p,
r.Entity.registerClass(HSConstants.ModelClass.MeshContent, p)
}
