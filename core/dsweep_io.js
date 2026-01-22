/**
 * Module: DSweep_IO
 * Original ID: 88429
 * Exports: DSweep, DSweep_IO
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
t.DSweep = t.DSweep_IO = void 0;
const n = o(55256),
r = o(8202),
a = o(24567),
s = o(40193),
l = o(40747),
c = o(97842),
d = o(41500),
h = o(48584),
u = o(41861);
class g extends r.ContentBase_IO {

    dump(e, t, o = !0, i = {
    }) {

    var n;
    let r = super.dump(e, void 0, o, i);
    const a = r[0],
    s = e,
    l = s.metadata;
    return i.productsMap  &&  l  &&  l.id  &&  (i.productsMap.set(l.id, l), a.seekId = s.seekId),
    s.localId  &&  (a.localId = s.__localId),
    a.name = s._name,
    a.customizationContentType = s.__customizationContentType,
    a.isFunctionComponent = s.isFunctionComponent,
    a.imodelParentId = s.imodelParentId,
    a.fixK = s.fixK,
    a.fixS = s.fixS,
    s.__paths  &&  (a.paths = s.__paths.map((e => e.map((e => e.dump()))))),
    s.material  &&  (a.material = s.material.ID, s.material.metadata  &&  i.productsMap  &&  i.productsMap.set(s.material.metadata.seekId, s.material.metadata), (o  ||  this.mustDeepClone(a.material))  &&  (r = r.concat(s.material.dump(t)))),
    s.__profileRefYDir  &&  (a.profileRefYDir = {

        x: s.__profileRefYDir.x,
        y: s.__profileRefYDir.y,
        z: s.__profileRefYDir.z
    }),
a.profileTransform = null   == =  (n = s.profileTransform)  ||  void 0   == =  n ? void 0 : n.dump(),
a.modelCutPlanes = s.__modelCutPlanes.map((e => e.dump())),
a.masterId = s.__masterId,
t  &&  t(r, s),
r
}
load(e, t, o) {

    this._migrateOldData(t, o),
    super.load(e, t, o);
    const i = e;
    if (i.seekId = t.seekId  ||  i.seekId, i.__localId = t.localId  ||  "", i.__customizationContentType = t.customizationContentType  ||  [], i.__isFunctionComponent = t.isFunctionComponent, i.__imodelParentId = t.imodelParentId, i.__fixK = t.fixK, i.__fixS = t.fixS, o.productsMap) {

        const e = o.productsMap.get(t.seekId);
        i._metadata = e
    }
if (i.__paths = t.paths.map((e => e.map((e => (0, d.loadSegment3D)(e))))), t.material) {

    const e = (null  ==  o ? void 0 : o.data) ? null  ==  o ? void 0 : o.data[t.material] : void 0;
    if (e) {

        const t = i.loadEntity(e, o);
        if (t  &&  t.seekId  &&  o.productsMap) {

            const e = o.productsMap.get(t.seekId);
            t.__metadata = e
        }
    i.__material = t
}
}
t.profileRefYDir  &&  (i.__profileRefYDir = t.profileRefYDir),
t.profileTransform  &&  (i.__profileTransform = n.Matrix3.make(t.profileTransform)),
t.modelCutPlanes  &&  (i.__modelCutPlanes = t.modelCutPlanes.map((e => (new n.Coordinate3).load(e)))),
i.__masterId = t.masterId
}
_migrateOldData(e, t) {

    const o = e;
    if (this._isOldDump(e)  &&  !t.customizationVersion) {

        let i,
        r;
        if (e.profileTransform  ||  "right"  ! ==   e.profileDir  ||  (o.profileTransform = new n.Matrix3([
            [-1, 0, 0],
            [0, 1, 0],
            [0, 0, 1]
        ]).dump()), t.productsMap  &&  (i = t.productsMap.get(e.seekId)), i  &&  i.profile  &&  (r = HSCore.Util.DEntityUtils.ProfileUtil.calcProfileScaleMatrix(i.profile, {

        x: e.XSize  ||  i.profileSizeX,
        y: e.YSize  ||  i.profileSizeY
    })), r)
if (e.profileTransform) {

    const t = n.Matrix3.make(e.profileTransform);
    o.profileTransform = r.preMultiply(t).dump()
} else o.profileTransform = r.dump()
} !this._isOldPathsDump(e)  ||  t.customizationVersion  &&  !HSCore.Util.Version.isEarlierThan(t.customizationVersion, "0.2")  ||  (o.paths = e.paths.map((e => (0, d.pointsToLine3ds)(e))).map((e => e.map((e => e.dump())))))
}
_isOldDump(e) {

    const t = e;
    return "number"  ==  typeof t.XSize  &&  "number"  ==  typeof t.YSize
}
_isOldPathsDump(e) {

    const t = e;
    return t.paths  &&  t.paths.length > 0  &&  t.paths[0].length > 0  &&  "number"  ==  typeof t.paths[0][0].x
}
}
t.DSweep_IO = g;
class p extends r.ContentBase {

    constructor(e = "", t = void 0) {

        super(e, t),
        this._seekId = "",
        this._metadata = null,
        this.__customizationContentType = [],
        this.__isFunctionComponent = !1,
        this.__paths = [],
        this.__localId = "",
        this.__name = "",
        this.outline = [],
        this.__modelCutPlanes = [],
        this.__host = void 0
    }
static create(e) {

    const t = e.resource,
    o = new p;
    o.__localId = e.localId,
    o.__material = l.Material.create(e.material);
    const i = e.parameters;
    if (i) {

        if (o.__x = void 0   == =  i.x  ||  null   == =  i.x ? 0 : i.x, o.__y = void 0   == =  i.y  ||  null   == =  i.y ? 0 : i.y, o.__z = void 0   == =  i.z  ||  null   == =  i.z ? 0 : i.z, o.__paths = i.paths ? i.paths : [], i.profileRefYDir) {

            const {

                x: e,
                y: t,
                z: n
            } = i.profileRefYDir;
        o.__profileRefYDir = {

            x: e,
            y: t,
            z: n
        }
}
i.profileTransform  &&  (o.__profileTransform = i.profileTransform),
o.__modelCutPlanes = i.modelCutPlanes  ||  []
}
return t  &&  (o._metadata = t),
o
}
get contentType() {

    return this.metadata ? this.metadata.contentType : new HSCatalog.ContentType("")
}
get normalTexture() {

    return this.metadata  &&  this.metadata.normalTexture
}
get profile() {

    return this.metadata  &&  this.metadata.profileHigh  ||  this.metadata.profile
}
getPaths() {

    const e = this.paths.map((e => (e => {

        const t = [];
        return e.forEach(((e, o) => {

            const i = e.discrete();
            o > 0  &&  i.shift(), t.push(...i)
        })), t
})(e)));
return e.forEach((e => {

    e.reverse()
})),
e
}
verify() {

    return !!this.seekId  &&  super.verify()
}
getIO() {

    return g.instance()
}
update(e) {

    const {

        paths: t,
        profileMeta: o,
        material: i,
        profileTransform: n,
        modelCutPlanes: r
    } = e;
t  &&  (this.paths = t),
o  &&  (this.metadata = o),
n  &&  (this.profileTransform = n),
(t  ||  o  ||  n)  &&  this.dirtyGeometry(),
r  &&  (this.modelCutPlanes = r),
i  &&  this.setMaterial("", i)
}
setMaterial(e, t) {

    let o = e;
    "string"  ==  typeof e  &&  (o = t),
    this.material  ! ==   o  &&  (this.material = l.Material.create(o), this.dirtyMaterial())
}
getMaterial() {

    return this.__material
}
refreshBoundInternal() {

    const e = this.getPaths();
    if (0   == =  e.length) return;
    const t = HSCore.Util.Collision.getPolygonBound(e[0]);
    this.outline[3] = {

        x: t.minx,
        y: t.maxy
    },
this.outline[2] = {

    x: t.maxx,
    y: t.maxy
},
this.outline[1] = {

    x: t.maxx,
    y: t.miny
},
this.outline[0] = {

    x: t.minx,
    y: t.miny
},
this.boundInternal.reset();
for (let e = 0; e < 4; ++e) this.boundInternal.appendPoint(this.outline[e])
}
isContentInRoom(e, t = !1) {

    const o = this.getUniqueParent();
    return null  ==  o ? void 0 : o.isContentInRoom(e, t)
}
isContentInLoop(e, t = !1) {

    const o = this.getUniqueParent();
    return null  ==  o ? void 0 : o.isContentInLoop(e, t)
}
canTransactField() {

    return !1
}
getUniqueParent() {

    return super.getUniqueParent()  ||  ((0, d.tryFixMultiParentsData)(this) ? super.getUniqueParent() : void 0)
}
getProxyId() {

    return h.EntityProxyTypeEnum.CustomizationProduct
}
getProxyObject() {

    const e = this.getProxyId();
    if (e) return h.EntityProxyFactory.getProxyObject(e)
}
}
i([(0, c.EntityField)({

        get() {

            return this._seekId  ||  (this.metadata ? this.metadata.id : "")
        },
    partialSet(e) {

        u.Logger.console.assert(!e  ||  !this.metadata  ||  !this.metadata.id  ||  e   == =  this.metadata.id, "seekId should be consistent with metadata!"), this._seekId = e
    }
})], p.prototype, "seekId", void 0),
i([(0, c.EntityField)({

        fieldValueType: s.FieldValueType.Metadata,
        get() {

            return this._metadata
        },
    partialSet(e) {

        this._metadata = e, this._seekId = ""
    }
})], p.prototype, "metadata", void 0),
i([(0, c.EntityField)()], p.prototype, "customizationContentType", void 0),
i([(0, c.EntityField)()], p.prototype, "isFunctionComponent", void 0),
i([(0, c.EntityField)()], p.prototype, "imodelParentId", void 0),
i([(0, c.EntityField)()], p.prototype, "fixK", void 0),
i([(0, c.EntityField)()], p.prototype, "fixS", void 0),
i([(0, c.EntityField)()], p.prototype, "paths", void 0),
i([(0, c.EntityField)()], p.prototype, "profileRefYDir", void 0),
i([(0, c.EntityField)()], p.prototype, "localId", void 0),
i([(0, c.EntityField)()], p.prototype, "name", void 0),
i([(0, c.EntityField)()], p.prototype, "material", void 0),
i([(0, c.EntityField)()], p.prototype, "host", void 0),
i([(0, c.EntityField)()], p.prototype, "profileTransform", void 0),
i([(0, c.EntityField)()], p.prototype, "modelCutPlanes", void 0),
i([(0, c.EntityField)()], p.prototype, "masterId", void 0),
t.DSweep = p,
a.Entity.registerClass(HSConstants.ModelClass.DSweep, p)
}
