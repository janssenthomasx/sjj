/**
 * Module: XRotation
 * Original ID: 90413
 * Exports: XRotation, YRotation, ZRotation, Axis, XLength, YLength, ZLength, XScale, YScale, ZScale
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        PContent: () => u,
        PContent_IO: () => h
    }),
o(10501),
o(60537),
o(35633),
o(61227),
o(77805),
o(86352),
o(4968);
var i = o(67997),
n = o(24567),
r = o(20551),
a = o(50856),
s = o(40747),
l = o(41861);

function c(e, t) {

    var o = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function (t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    o.push.apply(o, i)
}
return o
}

function d(e, t, o) {

    return (t = function (e) {

        var t = function (e, t) {

            if ("object"  !=  typeof e  ||  !e) return e;
            var o = e[Symbol.toPrimitive];
            if (void 0  ! ==   o) {

                var i = o.call(e, "string");
                if ("object"  !=  typeof i) return i;
                throw new TypeError("@@toPrimitive must return a primitive value.")
            }
        return String(e)
    }(e);
return "symbol"  ==  typeof t ? t : t + ""
}(t)) in e ? Object.defineProperty(e, t, {

value: o,
enumerable: !0,
configurable: !0,
writable: !0
}) : e[t] = o,
e
}
class h extends i.PModel_IO {

    dump(e, t) {

        let o = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2],
        i = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : {
        },
    n = super.dump(e, void 0, o, i);
    const r = n[0];
    return e.forEachChild((e => {

        n = n.concat(e.dump(t, o, i))
    })),
r.XLength = e.__XLength.id,
r.YLength = e.__YLength.id,
r.ZLength = e.__ZLength.id,
r.layoutInfo = e.layoutInfo,
r.content = e._content.id,
t  &&  t(n, e),
n
}
load(e, t, o) {

    if (super.load(e, t, o), e.__XLength = o.states[t.XLength], e.__YLength = o.states[t.YLength], e.__ZLength = o.states[t.ZLength], e.layoutInfo = t.layoutInfo, !e.__XLength  ||  !e.__YLength  ||  !e.__ZLength) return log.error("".concat(e.tag, " undefined state values."), "HSCore.Load.Error"),
    void (o  &&  o.invalidIds  &&  o.invalidIds.push(e.id));
    e.__XLength.bindObjectFieldChanged(e, "XLength"),
    e.__YLength.bindObjectFieldChanged(e, "YLength"),
    e.__ZLength.bindObjectFieldChanged(e, "ZLength");
    const i = e.children ? e.children[Object.keys(e.children)[0]] : void 0;
    i instanceof HSCore.Model.PAssembly  ||  i instanceof HSCore.Model.Content ? e._content = i : (log.error("".concat(e.tag, " is a pcontent while some of its children are not content."), "HSCore.Load.Error"), o  &&  o.invalidIds  &&  o.invalidIds.push(e.id))
}
}
class u extends i.PModel {

    constructor() {

        super(arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "", arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : void 0),
        this.defineStateField("XLength", 0),
        this.defineStateField("YLength", 0),
        this.defineStateField("ZLength", 0),
        this._content = null,
        this.layoutInfo = void 0
    }
getHost() {

    return this._content  &&  this._content.getHost()
}
static create(e) {

    const t = new u;
    t.localId = e.localId;
    const o = e.parameters;
    return o  &&  (t.__x.__value = void 0   == =  o.x  ||  null   == =  o.x ? 0 : o.x, t.__y.__value = void 0   == =  o.y  ||  null   == =  o.y ? 0 : o.y, t.__z.__value = void 0   == =  o.z  ||  null   == =  o.z ? 0 : o.z, t.__XRotation.__value = void 0   == =  o.XRotation  ||  null   == =  o.XRotation ? 0 : o.XRotation, t.__YRotation.__value = void 0   == =  o.YRotation  ||  null   == =  o.YRotation ? 0 : o.YRotation, t.__ZRotation.__value = void 0   == =  o.ZRotation  ||  null   == =  o.ZRotation ? 0 : o.ZRotation, t.__Axis.__value = void 0   == =  o.Axis  ||  null   == =  o.Axis ? 1 : o.Axis),
    t.setContent(e.content),
    e.material  &&  e.materialComponentName  &&  t.getContent()  &&  t.getContent().setMaterial(e.materialComponentName, s.Material.create(e.material)),
    e  &&  (t.layoutInfo = function (e) {

        for (var t = 1; t < arguments.length; t++) {

            var o = null  !=  arguments[t] ? arguments[t] : {
            };
        t % 2 ? c(Object(o), !0).forEach((function (t) {

            d(e, t, o[t])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : c(Object(o)).forEach((function (t) {

        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(o, t))
    }))
}
return e
}({
}, e.layoutInfo), t.needClip = !!e.needClip  &&  e.needClip),
t
}
getContent() {

    return this._content
}
getMaterial() {

    return this.getContent().material
}
setMaterial(e) {

    const t = this.getContent();
    !t  ||  t instanceof a.W.PAssembly  ||  HSCore.Util.Entity.isChildOf(this, HSCatalog.ContentTypeEnum.ParamSwingDoorLeaf)  ||  HSCore.Util.Entity.isChildOf(this, HSCatalog.ContentTypeEnum.ParamSlidingDoorLeaf)  ||  t.setMaterial("cbnt_body", e)
}
setContent(e) {

    if (!e) return !1;
    let t,
    o = !1;
    if (this._content  &&  (o = this._content.isFlagOn(HSCore.Model.EntityFlagEnum.selected), this.removeChild(this._content.id), this._content = null), e instanceof r.Content) {

        if (t = e, !t.verify()) return this.logger  &&  this.logger.error("".concat(this.tag, ": try to set invalid child content ").concat(t.tag)),
        this.dirty(),
        !1
    } else e.userFreeData  &&  e.userFreeData.children ? t = a.W.PAssembly.create(e, e.userFreeData) : (t = r.Content.create(e), t  ||  this.logger  &&  this.logger.error("".concat(this.tag, ": failed to create content with metadata ").concat(JSON.stringify(e))));
o  &&  t.setFlagOn(HSCore.Model.EntityFlagEnum.selected, !0),
this.addChild(t)  &&  (this._content = t),
this.updateContent();
const i = this.getUniqueParent();
return i  &&  i.metadata  &&  i.metadata.productType   == =  HSCatalog.ProductTypeEnum.PAssembly  &&  i.compute(),
this.dirty(),
!0
}
verify() {

    return !(!super.verify()  ||  (this.__XLength  &&  this.__XLength.verify() ? this.__YLength  &&  this.__YLength.verify() ? this.__ZLength  &&  this.__ZLength.verify() ? Object.values(this.children).find((e => !e.verify())) : (log.error("".concat(this.tag, ": invalid ZLength."), "HSCore.Verify.Error", !0), 1) : (log.error("".concat(this.tag, ": invalid YLength."), "HSCore.Verify.Error", !0), 1) : (log.error("".concat(this.tag, ": invalid XLength."), "HSCore.Verify.Error", !0), 1)))
}
getIO() {

    return h.instance()
}
update(e) {

    const {

        metadata: t
    } = e;
t  &&  this.setContent(t)
}
addContent() {

}
removeContent(e) {

    return this._content  &&  this._content.removeContent(e)
}
refreshBoundInternal() {

}
modelBoundLine(e) {

    return this._content  &&  this._content.modelBoundLine(e)
}
resize(e, t, o) {

    this._content  &&  this._content.resize(e, t, o)
}
forEachContent(e, t) {

    this._content  &&  this._content.forEachContent(e, t)
}
isContentValid() {

    return !!this._content  &&  this._content.isContentValid()
}
isContentInRoom(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    return !!this._content  &&  this._content.isContentInRoom(e, t)
}
isContentInLoop(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    return !!this._content  &&  this._content.isContentInLoop(e, t)
}
updateContent(e) {

    const t = this._content;
    if (!(t instanceof HSCore.Model.Content)) return;
    let o = 0,
    i = 0,
    n = 0,
    r = 0,
    s = 0;
    if (this.AnimationRotation)
    if (1   == =  this.Axis) {

        s = (s + this.AnimationRotation) % 360;
        const e = HSCore.Util.Math.rotatePointCW({

            x: this.XAnimationCenter,
            y: this.YAnimationCenter
        }, {

        x: 0,
        y: 0
    }, this.AnimationRotation);
o = e.x,
i = e.y
} else if (2   == =  this.Axis) {

r  +=  this.AnimationRotation % 360;
const e = HSCore.Util.Math.rotatePointCW({

    x: this.YAnimationCenter,
    y: this.ZAnimationCenter
}, {

x: 0,
y: 0
}, this.AnimationRotation);
n = e.y,
i = e.x
}
const c = HSCore.Util.Matrix3DHandler.getMatrix4(this),
d = new THREE.Matrix4;
d.getInverse(c);
const h = new THREE.Matrix4;
h.extractRotation(d);
let u = new THREE.Vector3(o, i, n),
g = new THREE.Vector3(r, 0, s);
u = u.applyMatrix4(h),
g = g.applyMatrix4(h),
t.x = u.x,
t.y = u.y,
t.z = u.z,
t.XRotation = g.x,
t.YRotation = g.y,
t.ZRotation = g.z,
t.contentType  ||  l.Logger.console.log("content contentType is undefined, please check"),
[HSCatalog.ContentTypeEnum.CabinetHandleType1,
    HSCatalog.ContentTypeEnum.CabinetHandleType0].find((e => t.contentType.isTypeOf(e)))  &&  (this.XLength = t.XLength, this.YLength = t.YLength, this.ZLength = t.ZLength),
t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.BarLeg)  &&  (this.XLength = t.XLength, this.YLength = t.YLength),
this.XLength  ||  (this.XLength = t.XLength),
this.YLength  ||  (this.YLength = t.YLength),
this.ZLength  ||  (this.ZLength = t.ZLength),
t.Axis = this.Axis  ||  1,
t instanceof a.W.PAssembly ? (t.XLength = this.XLength, t.YLength = this.YLength, t.ZLength = this.ZLength, !0   == =  e  &&  this.computeContent()) : (t.XScale = this.XLength / t.XLength, t.YScale = this.YLength / t.YLength, t.ZScale = this.ZLength / t.ZLength)
}
computeContent() {

    const e = this._content;
    e  &&  "function"  ==  typeof e.compute  &&  e.compute()
}
onFieldChanged(e, t, o) {

    this.dirty();
    let i = !0;
    "x"  ! ==   e  &&  "y"  ! ==   e  &&  "z"  ! ==   e  &&  "XRotation"  ! ==   e  &&  "YRotation"  ! ==   e  &&  "ZRotation"  ! ==   e  ||  (i = !1),
    this.updateContent(i),
    "x"  ! ==   e  &&  "y"  ! ==   e  &&  "z"  ! ==   e  &&  "XRotation"  ! ==   e  &&  "YRotation"  ! ==   e  &&  "ZRotation"  ! ==   e  &&  "XLength"  ! ==   e  &&  "YLength"  ! ==   e  &&  "ZLength"  ! ==   e  ||  this.forEachChild((i => i.onFieldChanged(e, t, o))),
    super.onFieldChanged(e, t, o)
}
flipSelf() {

    super.flipSelf(),
    this.updateContent()
}
setFlagOn(e, t) {

    super.setFlagOn(e, t),
    this._content  &&  this._content.setFlagOn(e, t)
}
setFlagOff(e, t) {

    super.setFlagOff(e, t),
    this._content  &&  this._content.setFlagOff(e, t)
}
}
n.Entity.registerClass(HSConstants.ModelClass.NgPContent, u)
}
