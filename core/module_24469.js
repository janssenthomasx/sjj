/**
 * Module: module_24469
 * Original ID: 24469
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        PBox: () => l,
        PBox_IO: () => s
    }),
o(61227),
o(4968);
var i = o(67997),
n = o(24567),
r = o(40747),
a = o(18439);
class s extends i.PModel_IO {

    dump(e, t) {

        let o = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2],
        i = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : {
        };
    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.XLength = e.__XLength.id,
    r.YLength = e.__YLength.id,
    r.ZLength = e.__ZLength.id,
    t  &&  t(n, e),
    n
}
load(e, t, o) {

    super.load(e, t, o),
    o.states[t.XLength]  &&  (e.__XLength = o.states[t.XLength]),
    o.states[t.YLength]  &&  (e.__YLength = o.states[t.YLength]),
    o.states[t.ZLength]  &&  (e.__ZLength = o.states[t.ZLength]),
    e.__XLength.bindObjectFieldChanged(e, "XLength"),
    e.__YLength.bindObjectFieldChanged(e, "YLength"),
    e.__ZLength.bindObjectFieldChanged(e, "ZLength")
}
}
class l extends i.PModel {

    constructor() {

        super(arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "", arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : void 0),
        this.defineStateField("XLength", 0),
        this.defineStateField("YLength", 0),
        this.defineStateField("ZLength", 0)
    }
static create(e) {

    const t = new l;
    t.localId = e.localId,
    t.material = r.Material.create(e.material);
    const o = e.parameters;
    return o  &&  (t.__x.__value = void 0   == =  o.x  ||  null   == =  o.x ? 0 : o.x, t.__y.__value = void 0   == =  o.y  ||  null   == =  o.y ? 0 : o.y, t.__z.__value = void 0   == =  o.z  ||  null   == =  o.z ? 0 : o.z, t.__XLength.__value = void 0   == =  o.XLength  ||  null   == =  o.XLength ? 0 : o.XLength, t.__YLength.__value = void 0   == =  o.YLength  ||  null   == =  o.YLength ? 0 : o.YLength, t.__ZLength.__value = void 0   == =  o.ZLength  ||  null   == =  o.ZLength ? 0 : o.ZLength),
    t
}
forEachState(e) {

    Object.values(this).forEach((t => {

        t instanceof a.State  &&  e(t)
    }))
}
clone() {

    const e = HSCore.Doc.getDocManager().activeDocument.createContext(),
    t = this.dump()[0],
    o = new l;
    return o.load(t, e),
    o
}
verify() {

    return !(!super.verify()  ||  (this.__XLength  &&  this.__XLength.verify() ? this.__YLength  &&  this.__YLength.verify() ? (!this.__ZLength  ||  !this.__ZLength.verify())  &&  (log.error("".concat(this.tag, ": invalid ZLength."), "HSCore.Verify.Error", !0), 1) : (log.error("".concat(this.tag, ": invalid YLength."), "HSCore.Verify.Error", !0), 1) : (log.error("".concat(this.tag, ": invalid XLength."), "HSCore.Verify.Error", !0), 1)))
}
getIO() {

    return s.instance()
}
isContentInRoom(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    return this.getUniqueParent().isContentInRoom(e, t)
}
isContentInLoop(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    return this.getUniqueParent().isContentInLoop(e, t)
}
refreshBoundInternal() {

}
onFieldChanged(e, t, o) {

    "XLength"  ! ==   e  &&  "YLength"  ! ==   e  &&  "ZLength"  ! ==   e  ||  (this.dirty(), this.signalGeometryChanged.dispatch()),
    super.onFieldChanged(e, t, o)
}
}
n.Entity.registerClass(HSConstants.ModelClass.NgPBox, l)
}
