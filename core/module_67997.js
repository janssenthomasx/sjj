/**
 * Module: module_67997
 * Original ID: 67997
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        PModel: () => c,
        PModelTypes: () => a,
        PModelValueProperties: () => s,
        PModel_IO: () => l
    }),
o(61227),
o(4968);
var i = o(24567),
n = o(55995),
r = o(97842);
const a = {

    eContent: "content",
    eExtrude: "extrude",
    eMolding: "molding",
    eBox: "box",
    ePAssembly: "passembly",
    ePSlidingDoor: "pslidingdoor",
    ePSlidingDoorLeaf: "pslidingdoorleaf",
    ePSegmentLoft: "psegmentloft"
};
Object.freeze(a);
const s = {

    x: "x",
    y: "y",
    z: "z",
    XLength: "w",
    YLength: "d",
    ZLength: "h"
};
Object.freeze(s);
class l extends i.Entity_IO {

    dump(e, t) {

        let o = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2],
        i = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : {
        },
    n = super.dump(e, void 0, o, i);
    const r = n[0];
    return e.seekId  &&  (r.seekId = e.seekId),
    e.localId  &&  (r.localId = e.localId),
    r.x = e.__x.id,
    r.y = e.__y.id,
    r.z = e.__z.id,
    r.XRotation = e.__XRotation.id,
    r.YRotation = e.__YRotation.id,
    r.ZRotation = e.__ZRotation.id,
    r.XAnimationCenter = e.__XAnimationCenter.id,
    r.YAnimationCenter = e.__YAnimationCenter.id,
    r.ZAnimationCenter = e.__ZAnimationCenter.id,
    r.Axis = e.__Axis.id,
    r.AnimationRotation = e.__AnimationRotation.id,
    r.AnimationOffset = e.__AnimationOffset.id,
    e._host  &&  (r.host = e._host.id),
    e.material  &&  (r.material = e.material.id, (o  ||  this.mustDeepClone(r.material))  &&  (n = n.concat(e.material.dump(t, o, i)))),
    t  &&  t(n, e),
    n
}
load(e, t, o) {

    if (super.load(e, t, o), e.seekId = t.seekId, e.localId = t.localId  ||  "", e.__x = o.states[t.x], e.__y = o.states[t.y], e.__z = o.states[t.z], e.__XRotation = o.states[t.XRotation], e.__YRotation = o.states[t.YRotation], e.__ZRotation = o.states[t.ZRotation], e.__x.bindObjectFieldChanged(e, "x"), e.__y.bindObjectFieldChanged(e, "y"), e.__z.bindObjectFieldChanged(e, "z"), e.__XRotation.bindObjectFieldChanged(e, "XRotation"), e.__YRotation.bindObjectFieldChanged(e, "YRotation"), e.__ZRotation.bindObjectFieldChanged(e, "ZRotation"), e.__XAnimationCenter = o.states[t.XAnimationCenter], e.__YAnimationCenter = o.states[t.YAnimationCenter], e.__ZAnimationCenter = o.states[t.ZAnimationCenter], e.__Axis = o.states[t.Axis], e.__AnimationRotation = o.states[t.AnimationRotation], e.__AnimationOffset = o.states[t.AnimationOffset], t.material) {

        const n = i.Entity.loadFromDumpById(t.material, o);
        e.__material = n,
        HSCore.Util.PaintMaterial.migrateMaterialColor(o, e.__material)
    }
const n = t.host;
if (n) {

    const t = i.Entity.loadFromDumpById(n, o);
    e.assignTo(t)
}
}
}
class c extends i.Entity {

    constructor() {

        super(arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "", arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : void 0),
        this._host = null,
        this.type = void 0,
        this._seekId = "",
        this.localId = "",
        this.defineStateField("x", 0),
        this.defineStateField("y", 0),
        this.defineStateField("z", 0),
        this.defineStateField("XRotation", 0),
        this.defineStateField("YRotation", 0),
        this.defineStateField("ZRotation", 0),
        this.defineStateField("XAnimationCenter", 0),
        this.defineStateField("YAnimationCenter", 0),
        this.defineStateField("ZAnimationCenter", 0),
        this.defineStateField("Axis", 0),
        this.defineStateField("AnimationRotation", 0),
        this.defineStateField("AnimationOffset", 0),
        this.defineField("material", void 0),
        this.signalPositionChanged = new n.Signal(this),
        this.signalMaterialChanged = new n.Signal(this),
        this.signalGeometryChanged = new n.Signal(this),
        this.defineValueProperties(),
        this.outline = []
    }
get seekId() {

    return this._seekId
}
set seekId(e) {

    this._seekId = e
}
defineValueProperties() {

    const e = {
    };
Object.keys(s).forEach((t => {

    const o = "".concat(t, "Value");
    e[o] = {

        initialValue: void 0,
        get: () => this[t]
    }
})),
(0, r.defineFields)(this, e)
}
destroy() {

    this._disposed  ||  (this.signalPositionChanged.dispose(), this.signalPositionChanged = void 0, this.signalMaterialChanged.dispose(), this.signalMaterialChanged = void 0, this.signalGeometryChanged.dispose(), this.signalGeometryChanged = void 0, super.destroy())
}
assignTo(e) {

    this._host = e
}
setMaterial(e, t) {

    let o = e;
    "string"  ==  typeof e  &&  (o = t),
    this.material  ! ==   o  &&  (this.material = o, this.dirtyMaterial())
}
getMaterial() {

    return this.material
}
verify() {

    return !(!this.localId  ||  (this.__x  &&  this.__x.verify() ? this.__y  &&  this.__y.verify() ? this.__z  &&  this.__z.verify() ? this.__XRotation  &&  this.__XRotation.verify() ? this.__YRotation  &&  this.__YRotation.verify() ? this.__ZRotation  &&  this.__ZRotation.verify() ? this.__XAnimationCenter  &&  this.__XAnimationCenter.verify() ? this.__YAnimationCenter  &&  this.__YAnimationCenter.verify() ? this.__ZAnimationCenter  &&  this.__ZAnimationCenter.verify() ? this.__Axis  &&  this.__Axis.verify() ? this.__AnimationRotation  &&  this.__AnimationRotation.verify() ? (!this.__AnimationOffset  ||  !this.__AnimationOffset.verify())  &&  (log.error("".concat(this.tag, ": invalid AnimationOffset."), "HSCore.Verify.Error", !0), 1) : (log.error("".concat(this.tag, ": invalid AnimationRotation."), "HSCore.Verify.Error", !0), 1) : (log.error("".concat(this.tag, ": invalid Axis."), "HSCore.Verify.Error", !0), 1) : (log.error("".concat(this.tag, ": invalid ZAnimation."), "HSCore.Verify.Error", !0), 1) : (log.error("".concat(this.tag, ": invalid YAnimation."), "HSCore.Verify.Error", !0), 1) : (log.error("".concat(this.tag, ": invalid XAnimation."), "HSCore.Verify.Error", !0), 1) : (log.error("".concat(this.tag, ": invalid ZRotation."), "HSCore.Verify.Error", !0), 1) : (log.error("".concat(this.tag, ": invalid YRotation."), "HSCore.Verify.Error", !0), 1) : (log.error("".concat(this.tag, ": invalid XRotation."), "HSCore.Verify.Error", !0), 1) : (log.error("".concat(this.tag, ": invalid z."), "HSCore.Verify.Error", !0), 1) : (log.error("".concat(this.tag, ": invalid y."), "HSCore.Verify.Error", !0), 1) : (log.error("".concat(this.tag, ": invalid x."), "HSCore.Verify.Error", !0), 1)))
}
getIO() {

    return l.instance()
}
refreshBoundInternal() {

}
getHost() {

    return this._host
}
setHost(e) {

    this._host = e
}
update() {

}
forEachState() {

}
onFieldChanged(e, t, o) {

    this.dirty(),
    "x"   == =  e  ||  "y"   == =  e  ||  "z"   == =  e  ||  "XRotation"   == =  e  ||  "YRotation"   == =  e  ||  "ZRotation"   == =  e ? this.signalPositionChanged.dispatch() : "material"   == =  e  &&  this.signalMaterialChanged.dispatch(),
    super.onFieldChanged(e, t, o)
}
flipSelf() {

    this.dirty(),
    this.signalMaterialChanged.dispatch(),
    this.signalPositionChanged.dispatch()
}
forEachMaterial(e, t) {

    this.material  &&  e.call(t, this.material),
    this.forEachChild((function (o) {

        o.forEachMaterial(e, t)
    }))
}
replaceParent(e) {

    if (!HSCore.Util.PAssemblyBody.isContentHasPAssemblyParent(this)) return super.replaceParent(e)
}
canTransactField() {

    return !1
}
}
i.Entity.registerClass(HSConstants.ModelClass.NgPModel, c)
}
