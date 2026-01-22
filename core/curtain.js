/**
 * Module: Curtain
 * Original ID: 34724
 * Exports: Curtain_IO, CurtainComponentEnum, Curtain
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Curtain_IO = t.CurtainComponentEnum = t.Curtain = void 0;
const i = o(20551),
n = o(24567),
r = o(55995);
var a;
! function (e) {

    e.Side = "curtain_side",
    e.Loop = "curtain_loop",
    e.Screen = "curtain_screen",
    e.Rail = "curtain_rail",
    e.RailTips = "curtain_rail_tip"
}(a  ||  (a = {
})),
t.CurtainComponentEnum = a,
Object.freeze(a);
class s extends i.Content_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i);
    return n[0].disabledComponents = e._disabledComponents.map((t => e.getComponentStorageKey(t))),
    t  &&  t(n, e),
    n
}
load(e, t, o) {

    super.load(e, t, o),
    t.disabledComponents.forEach((function (t) {

        e._disabledComponents.push(a[t])
    }), this)
}
}
t.Curtain_IO = s;
class l extends i.Content {

    constructor(e = "", t) {

        super(e, t),
        this._disabledComponents = [],
        this.signalComponentDisabled = new r.Signal(this),
        this.signalComponentEnabled = new r.Signal(this)
    }
destroy() {

    this._disposed  ||  (this.signalComponentDisabled.dispose(), this.signalComponentDisabled = void 0, this.signalComponentEnabled.dispose(), this.signalComponentEnabled = void 0, super.destroy())
}
initByMeta(e) {

    super.initByMeta(e)
}
isComponentEnabled(e) {

    return !!this.isComponentAvailable(e)  &&  !this._disabledComponents.includes(e)
}
disableComponentNumber() {

    return this._disabledComponents.length
}
disableComponent(e) {

    this.isComponentEnabled(e)  &&  (this._disabledComponents.push(e), this.signalComponentDisabled.dispatch({

        component: e
    }))
}
enableComponent(e) {

    this._disabledComponents.includes(e)  &&  (this._disabledComponents.xRemove(e), this.signalComponentEnabled.dispatch({

        component: e
    }))
}
getDisabledComponents() {

    return this._disabledComponents.slice(0)
}
getEnabledComponents() {

    return Object.values(a).filter((e => this.isComponentEnabled(e)))
}
getNormalizedComponentName(e) {

    return Object.values(a).find((function (t) {

        return e.includes(t)
    }))  ||  e
}
getComponentStorageKey(e) {

    for (const t of Object.entries(a))
    if (t[1]   == =  e) return t[0];
    return ""
}
getComponentByStorageKey(e) {

    return a[e]
}
getMaterial(e) {

    return e   == =  a.RailTips  &&  (e = a.Rail),
    super.getMaterial(e)
}
setMaterial(e, t) {

    e   == =  a.RailTips  &&  (e = a.Rail),
    super.setMaterial(e, t)
}
getMaterialList() {

    const e = super.getMaterialList(),
    t = this.getMaterial(a.RailTips);
    return t  &&  e.push([a.RailTips, t]),
    e
}
getIO() {

    return s.instance()
}
}
t.Curtain = l,
n.Entity.registerClass(HSConstants.ModelClass.NgCurtain, l)
}
