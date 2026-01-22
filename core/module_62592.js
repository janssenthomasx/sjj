/**
 * Module: module_62592
 * Original ID: 62592
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        PMolding: () => c,
        PMolding_IO: () => l
    }),
o(60537),
o(26551),
o(35633),
o(61227),
o(94448),
o(4968);
var i = o(67997),
n = o(24567),
r = o(40193),
a = o(40747),
s = o(41861);
class l extends i.PModel_IO {

    dump(e, t) {

        let o = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2],
        i = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : {
        };
    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.seekId = e.seekId,
    r.name = e.name,
    r.XSize = e.__XSize.id,
    r.YSize = e.__YSize.id,
    r.paths = e.__paths.id,
    t  &&  t(n, e),
    n
}
load(e, t, o) {

    if (super.load(e, t, o), e.seekId = t.seekId, o.productsMap) {

        const i = o.productsMap.get(t.seekId);
        e.__metadata = i
    }
t.XSize  &&  (e.__XSize = o.states[t.XSize], e.__XSize.bindObjectFieldChanged(e, "XSize")),
t.YSize  &&  (e.__YSize = o.states[t.YSize], e.__YSize.bindObjectFieldChanged(e, "YSize")),
t.paths  &&  (e.__paths = o.states[t.paths], e.__paths.bindObjectFieldChanged(e, "paths"))
}
}
class c extends i.PModel {

    constructor() {

        super(arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "", arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : void 0),
        this.defineStateField("XSize", .1),
        this.defineStateField("YSize", .1),
        this.defineStateField("paths", []),
        this.defineField("metadata", void 0, {

            fieldValueType: r.FieldValueType.Metadata,
            postSet(e, t) {

                this._seekId = ""
            }
    })
}
static create(e) {

    const t = e.resource,
    o = new c;
    o.localId = e.localId,
    o.material = a.Material.create(e.material);
    const i = e.parameters;
    return i  &&  (o.__x.__value = void 0   == =  i.x  ||  null   == =  i.x ? 0 : i.x, o.__y.__value = void 0   == =  i.y  ||  null   == =  i.y ? 0 : i.y, o.__z.__value = void 0   == =  i.z  ||  null   == =  i.z ? 0 : i.z, o.__paths.__value = i.paths ? i.paths : []),
    t  &&  (o.metadata = t, o.__XSize.__value = t.profileSizeX, o.__YSize.__value = t.profileSizeY),
    o
}
get seekId() {

    return this._seekId  ||  (this.metadata ? this.metadata.id : "")
}
set seekId(e) {

    s.Logger.console.assert(!e  ||  !this.metadata  ||  !this.metadata.id  ||  e   == =  this.metadata.id, "seekId should be consistent with metadata!"),
    this._seekId = e
}
get contentType() {

    return this.metadata ? this.metadata.contentType : new HSCatalog.ContentType("")
}
get normalTexture() {

    return this.metadata  &&  this.metadata.normalTexture
}
get profile() {

    return this.metadata  &&  this.metadata.profile
}
getPaths() {

    const e = JSON.parse(JSON.stringify(this.paths));
    return e.forEach((e => {

        e.reverse()
    })),
e
}
verify() {

    return !(!super.verify()  ||  (this.__XSize  &&  this.__XSize.verify() ? this.__YSize  &&  this.__YSize.verify() ? !(this.__paths  &&  this.__paths.verify()  &&  Array.isArray(this.__paths.value)  &&  this.__paths.value.every((e => Array.isArray(e) ? e.every((e => e)) : null  !=  e)))  &&  (log.error("".concat(this.tag, ": invalid path."), "HSCore.Verify.Error", !0), 1) : (log.error("".concat(this.tag, ": invalid YSize."), "HSCore.Verify.Error", !0), 1) : (log.error("".concat(this.tag, ": invalid XSize."), "HSCore.Verify.Error", !0), 1)))
}
getIO() {

    return l.instance()
}
update(e) {

    const {

        paths: t,
        profileMeta: o,
        material: i
    } = e;
t  &&  (this.paths = t),
o  &&  (this.metadata = o),
i  &&  this.setMaterial(i)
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
isContentInRoom(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    return this.getUniqueParent().isContentInRoom(e, t)
}
isContentInLoop(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    return this.getUniqueParent().isContentInLoop(e, t)
}
isSameMolding(e) {

    if (!e  ||  this.seekId  ! ==   e.seekId) return !1;
    const t = this.material,
    o = e.material,
    i = e => e ? e.seekId : "";
    return i(t)   == =  i(o)  &&  !(!HSCore.Util.Math.nearlyEquals(this.XSize, e.XSize)  ||  !HSCore.Util.Math.nearlyEquals(this.YSize, e.YSize))
}
onFieldChanged(e, t, o) {

    "XSize"   == =  e  ||  "YSize"   == =  e  ||  "paths"   == =  e ? (this.dirty(), this.signalGeometryChanged.dispatch()) : "x"   == =  e  ||  "y"   == =  e  ||  "z"   == =  e ? (this.dirty(), this.signalPositionChanged.dispatch()) : "metadata"   == =  e  &&  (this.dirty(), this.signalGeometryChanged.dispatch()),
    super.onFieldChanged(e, t, o)
}
getLightBandData() {

    const e = this._generateLightBandObjStr();
    if (!e) return null;
    const t = [];
    return e.forEach(function (e) {

        e  &&  t.push({

            x: this.x,
            y: this.z,
            z: -this.y,
            rotation: THREE.Math.degToRad(-this.ZRotation),
            XScale: 1,
            YScale: 1,
            ZScale: 1,
            obj: e
        })
}.bind(this)),
t
}
_generateLightBandObjStr() {

    const e = HSCore.Doc.getDocManager().geometryManager.getGeometryObject(this.id)._webCadDocument.getDocumentJSON();
    if (e  &&  e.children) {

        const t = Object.values(e.children)[0];
        if (t) return [WebCADModelAPI.exportObj(t)]
    }
}
}
n.Entity.registerClass(HSConstants.ModelClass.NgPMolding, c)
}
