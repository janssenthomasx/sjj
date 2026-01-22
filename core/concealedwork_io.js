/**
 * Module: ConcealedWork_IO
 * Original ID: 23741
 * Exports: ConcealedWork, ConcealedWork_IO
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ConcealedWork = t.ConcealedWork_IO = void 0;
const i = o(24567),
n = o(17385),
r = o(55067),
a = o(27648),
s = o(88399),
l = o(75772),
c = o(88567),
d = o(92255),
h = o(86829),
u = o(75487);
class g extends i.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    return super.dump(e, t, o, i)
}
load(e, t, o) {

    super.load(e, t, o)
}
}
t.ConcealedWork_IO = g;
class p extends h.ConcealedWorkCompEntity {

    getIO() {

        return g.instance()
    }
get powerSystems() {

    return Object.values(this._children).filter((e => e instanceof d.ConcealedWorkPowerSys))
}
get lightControlSystem() {

    const e = Object.values(this._children).filter((e => e instanceof u.ConcealedWorkLightControlSys));
    return e.length ? e[0] : void 0
}
get tubeTrees() {

    let e = [];
    const t = Object.values(this._children);
    return t.length  &&  (e = t.filter((e => e instanceof r.ConcealedWorkTubeTree))),
    e
}
get lightTrees() {

    let e = [];
    const t = Object.values(this._children);
    return t.length  &&  (e = t.filter((e => e instanceof n.ConcealedWorkLightTree))),
    e
}
get strongElecTrees() {

    return this.getTubeTreesByComp(a.StrongElecComp.Type)
}
get weakElecTrees() {

    return this.getTubeTreesByComp(s.WeakElecComp.Type)
}
get hotWaterTrees() {

    return this.getTubeTreesByComp(l.HotWaterComp.Type)
}
get coldWaterTrees() {

    return this.getTubeTreesByComp(c.ColdWaterComp.Type)
}
addPowerSys(e) {

    this._addCWEntity(this.powerSystems, e)
}
removePowerSys(e) {

    this._removeCWEntity(this.powerSystems, e)
}
getPowerSys(e) {

    return this._getCWEntity(this.powerSystems, e)
}
addLightControlSys(e) {

    const t = this.lightControlSystem;
    this._addCWEntity(t ? [t] : [], e)
}
removeLightControlSys(e) {

    const t = this.lightControlSystem;
    t  &&  this._removeCWEntity([t], e)
}
getTubeTreesByComp(e) {

    return this.tubeTrees.filter((t => t.getComponent(e)))
}
addTubeTree(e) {

    this._addCWEntity(this.tubeTrees, e)
}
removeTubeTree(e) {

    this._removeCWEntity(this.tubeTrees, e)
}
getTubeTree(e) {

    return this._getCWEntity(this.tubeTrees, e)
}
addLightTree(e) {

    this._addCWEntity(this.lightTrees, e)
}
removeLightTree(e) {

    this._removeCWEntity(this.lightTrees, e)
}
getLightTree(e) {

    return this._getCWEntity(this.lightTrees, e)
}
removeTree(e) {

    (Array.isArray(e) ? e : [e]).forEach((e => {

        e instanceof r.ConcealedWorkTubeTree ? this.removeTubeTree(e) : e instanceof n.ConcealedWorkLightTree  &&  this.removeLightTree(e)
    }))
}
}
t.ConcealedWork = p,
i.Entity.registerClass(HSConstants.ModelClass.ConcealedWork, p)
}
