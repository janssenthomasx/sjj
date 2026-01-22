/**
 * Module: DMolding_IO
 * Original ID: 2797
 * Exports: DMolding, DMolding_IO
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
t.DMolding = t.DMolding_IO = void 0;
const n = o(20551),
r = o(24567),
a = o(97842),
s = o(19842),
l = o(41500),
c = o(48584);
class d extends n.Content_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0],
    a = e;
    return r.seekId = a.seekId,
    r.localId = a.__localId,
    r.name = a.__name,
    r.customizationContentType = a.__customizationContentType,
    r.isFunctionComponent = a.isFunctionComponent,
    r.imodelParentId = a.imodelParentId,
    r.fixK = a.fixK,
    r.fixS = a.fixS,
    r.XSize = a.__XSize,
    r.YSize = a.__YSize,
    r.paths = a.__paths,
    r.masterId = a.__masterId,
    t  &&  t(n, a),
    n
}
load(e, t, o) {

    super.load(e, t, o);
    const i = e;
    if (i.__seekId = t.seekId, i.__localId = t.localId, i.__customizationContentType = t.customizationContentType  ||  [], i.__isFunctionComponent = t.isFunctionComponent, i.__imodelParentId = t.imodelParentId, i.__fixK = t.fixK, i.__fixS = t.fixS, o.productsMap) {

        const e = o.productsMap.get(t.seekId);
        i.__metadata = e
    }
if (i.__paths = t.paths, t.material) {

    const e = r.Entity.loadFromDumpById(t.material, o);
    e  &&  (i.material = e)
}
i.__masterId = t.masterId
}
}
t.DMolding_IO = d;
class h extends n.Content {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.__paths = [],
        this.__customizationContentType = [],
        this.__isFunctionComponent = !1,
        this.__localId = ""
    }
static create(e) {

    const t = new h;
    return t.metadata = e,
    t.seekId = e.seekId  ||  "",
    t
}
get material() {

    let e = this._materialByComponent.get("");
    return e  ||  (e = HSCore.Material.Material.create(s.defaultMaterialData), this._materialByComponent.set("", e)),
    e
}
set material(e) {

    super.setMaterial("", e)
}
getPaths() {

    const e = JSON.parse(JSON.stringify(this.paths));
    return e.forEach((e => {

        e.reverse()
    })),
e
}
verify() {

    return super.verify()
}
getIO() {

    return d.instance()
}
update(e) {

    const {

        paths: t,
        material: o
    } = e;
t  &&  (this.paths = t),
o  &&  this.setMaterial(o)
}
refreshBoundInternal() {

    var e;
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
}
forEachContent(e, t) {

}
isContentInRoom(e, t = !1) {

    if (!e  ||  !this.paths  ||  !this.paths.length  ||  !this.paths[0].length  ||  this.paths[0].length < 2) return !1;
    if (!(e instanceof HSCore.Model.Face)) return !1;
    if (!HSCore.Util.Layer.isInSameLayer(e, this)) return !1;
    const o = e.getOuterLoopPolygon();
    if (!o) return !1;
    const i = [],
    n = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(this);
    for (let e = 0; e < this.paths[0].length - 1; e++) {

        const t = HSCore.Util.Math.Vec2.lerp(this.paths[0][e], this.paths[0][e + 1], .5),
        o = new THREE.Vector3(t.x, t.y, 0).applyMatrix4(n);
        i.push(o)
    }
return i.some((e => HSCore.Util.Math.isPointInPolygon({

    x: e.x,
    y: e.y
}, o, t)))
}
isContentInLoop(e, t = !1) {

    if (!e  ||  !this.paths  ||  !this.paths.length  ||  !this.paths[0].length  ||  this.paths[0].length < 2) return !1;
    if (!HSCore.Util.Layer.isInSameLayer(e, this)) return !1;
    const o = HSCore.Doc.getDocManager().geometryManager.getFaceRoomInfo(e),
    i = o  &&  o.loop,
    n = i  &&  i.loopPath,
    r = [],
    a = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(this);
    for (let e = 0; e < this.paths[0].length - 1; e++) {

        const t = HSCore.Util.Math.Vec2.lerp(this.paths[0][e], this.paths[0][e + 1], .5),
        o = new THREE.Vector3(t.x, t.y, 0).applyMatrix4(a);
        r.push(o)
    }
return r.some((e => HSCore.Util.Math.isPointInPolygon({

    x: e.x,
    y: e.y
}, n, t)))
}
isSameMolding(e) {

    if (!e  ||  this.seekId  ! ==   e.seekId) return !1;
    const t = this.material,
    o = e.material,
    i = e => e ? e.seekId : "";
    return i(t)   == =  i(o)  &&  !(!HSCore.Util.Math.nearlyEquals(this.XSize, e.XSize)  ||  !HSCore.Util.Math.nearlyEquals(this.YSize, e.YSize))
}
isContentValid() {

    return !this.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  &&  !this.isFlagOn(HSCore.Model.EntityFlagEnum.removed)
}
canTransactField() {

    return !1
}
getUniqueParent() {

    return super.getUniqueParent()  ||  ((0, l.tryFixMultiParentsData)(this) ? super.getUniqueParent() : void 0)
}
getProxyId() {

    return c.EntityProxyTypeEnum.CustomizationProduct
}
getProxyObject() {

    const e = this.getProxyId();
    if (e) return c.EntityProxyFactory.getProxyObject(e)
}
}
i([(0, a.EntityField)()], h.prototype, "paths", void 0),
i([(0, a.EntityField)()], h.prototype, "masterId", void 0),
i([(0, a.EntityField)()], h.prototype, "customizationContentType", void 0),
i([(0, a.EntityField)()], h.prototype, "isFunctionComponent", void 0),
i([(0, a.EntityField)()], h.prototype, "imodelParentId", void 0),
i([(0, a.EntityField)()], h.prototype, "fixK", void 0),
i([(0, a.EntityField)()], h.prototype, "fixS", void 0),
i([(0, a.EntityField)()], h.prototype, "localId", void 0),
t.DMolding = h,
r.Entity.registerClass(HSConstants.ModelClass.DMolding, h)
}
