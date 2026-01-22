/**
 * Module: Molding
 * Original ID: 14502
 * Exports: Molding_IO, MoldingTypeEnum, Molding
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
t.Molding_IO = t.MoldingTypeEnum = t.Molding = void 0;
const n = o(24567),
r = o(55995),
a = o(59145),
s = o(97842),
l = o(67171),
c = o(41861);
var d;
! function (e) {

    e.Mitre = "mitre",
    e.Baseboard = "baseboard",
    e.Cornice = "cornice",
    e.Pocket = "pocket",
    e.WallBoardBaseboard = "wallboardbaseboard",
    e.WallBoardWaistLine = "wallboardwaistline",
    e.CustomizedModelMolding = "customizedmodelmolding",
    e.NCustomizedModelMolding = "ncustomizedmodelmolding"
}(d  ||  (d = {
})),
t.MoldingTypeEnum = d;
class h extends n.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    let n = super.dump(e, void 0, o, i);
    const r = n[0],
    a = e.metadata;
    if (i.productsMap  &&  a  &&  a.id) {

        const e = a instanceof l.Meta ? a : HSCatalog.Manager.instance().getProductBySeekIdSync(a.seekId, {

            data: a
        });
    e  &&  i.productsMap.set(e.id, e)
}
return r.seekId = e.seekId,
r.XSize = e.XSize,
r.YSize = e.YSize,
e.material  &&  (r.material = e.material.id, (o  ||  this.mustDeepClone(e.material.id))  &&  (n = n.concat(e.material.dump(t, o, i)))),
t  &&  t(n, e),
n
}
load(e, t, o) {

    super.load(e, t, o);
    const i = e;
    if (i._seekId = t.seekId, o.productsMap  &&  t.seekId) {

        const e = o.productsMap.get(t.seekId);
        e ? i.initByMeta(e) : log.error(`${
            i.tag
        }: failed to load metadata with seek id '${
        i.seekId
    }'`, "HSCore.Load.Error")
}
if (t.XSize  &&  (i.__XSize = t.XSize), t.YSize  &&  (i.__YSize = t.YSize), t.material) {

    const e = n.Entity.loadFromDumpById(t.material, o);
    e ? i.material = e : log.error(`${
        i.tag
    }: failed to load material.`, "HSCore.Load.Error")
}
HSCore.Util.PaintMaterial.migrateMaterialColor(o, i.material)
}
}
t.Molding_IO = h;
class u extends n.Entity {

    constructor(e = "", t) {

        super(e, t),
        this._seekId = "",
        this._host = null,
        this.__XSize = .1,
        this.__YSize = .1,
        this._materialSignalHook = new r.SignalHook(this)
    }
get seekId() {

    return this._seekId
}
set seekId(e) {

    this._seekId = e
}
get contentType() {

    return this.metadata ? this.metadata.contentType : new HSCatalog.ContentType("")
}
get normalTexture() {

    return this.metadata  &&  this.metadata.normalTexture
}
get normalTextureHigh() {

    return this.metadata  &&  this.metadata.normalTextureHigh
}
get profile() {

    return c.Logger.console.assert(this.metadata, `${
        this.tag
    }.profile: invalid metadata!`),
this.metadata  &&  this.metadata.profile
}
get profileHigh() {

    return c.Logger.console.assert(this.metadata, `${
        this.tag
    }.profileHigh: invalid metadata!`),
this.metadata  &&  this.metadata.profileHigh
}
get XLength() {

    return this.metadata ? this.metadata.profileSizeX : 0
}
get YLength() {

    return this.metadata ? this.metadata.profileSizeY : 0
}
initByMeta(e) {

    c.Logger.console.assert(e, `${
        this.tag
    }.initByMeta: invalid metadata!`),
this.metadata = e,
this._seekId = e ? e.id : "",
this.__XSize = e ? e.profileSizeX : 0,
this.__YSize = e ? e.profileSizeY : 0
}
getMetadataFilterKeys() {

    return new Set(["id", "contentType", "profile", "profileSizeX", "profileSizeY", "normalTexture"])
}
getHost() {

    return this.host
}
assignTo(e) {

    this.host = e
}
getMaterial() {

    return this.material
}
setMaterial(e) {

    this.material = e
}
_onSizeChanged(e, t) {

    this.dirtyGeometry(),
    this.dirtyMaterial()
}
_onMaterialChanged(e, t) {

    this._materialSignalHook.unlistenAll(),
    this.dirtyMaterial(),
    t  &&  this._materialSignalHook.listen(t.signalDirty, this.dirtyMaterial)
}
getPaths() {

    return []
}
getWholePaths() {

    return this.getPaths()
}
getIO() {

    return h.instance()
}
refreshBoundInternal() {

}
_copyFrom(e) {

    this.initByMeta(e.metadata),
    e.material  &&  (this.material = e.material.clone()),
    this.__XSize = e.XSize,
    this.__YSize = e.YSize
}
isSameMolding(e) {

    if (!e  ||  this.seekId  ! ==   e.seekId) return !1;
    const t = this.material,
    o = e.material,
    i = function (e) {

        return e ? e.seekId : ""
    };
return i(t)   == =  i(o)  &&  t.rotation   == =  o.rotation  &&  !(!(0, a.nearlyEquals)(this.XSize, e.XSize)  ||  !(0, a.nearlyEquals)(this.YSize, e.YSize))
}
verify() {

    return !!this.metadata  &&  super.verify()
}
destroy() {

    this._disposed  ||  (this._materialSignalHook.dispose(), this._materialSignalHook = void 0, super.destroy())
}
canSelect() {

    return this.isFlagOff(HSCore.Model.EntityFlagEnum.removed)  &&  this.isFlagOff(HSCore.Model.EntityFlagEnum.unselectable)
}
}
i([(0, s.EntityField)({

        prefix: "_"
    })], u.prototype, "host", void 0),
i([(0, s.EntityField)({

        postSet(e, t) {

            this._onMaterialChanged(e, t)
        }
})], u.prototype, "material", void 0),
i([(0, s.EntityField)({

        postSet(e, t) {

            this._onSizeChanged(e, t)
        }
})], u.prototype, "XSize", void 0),
i([(0, s.EntityField)({

        postSet(e, t) {

            this._onSizeChanged(e, t)
        }
})], u.prototype, "YSize", void 0),
t.Molding = u,
n.Entity.registerClass(HSConstants.ModelClass.NgMolding, u)
}
