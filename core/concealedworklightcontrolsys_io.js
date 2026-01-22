/**
 * Module: ConcealedWorkLightControlSys_IO
 * Original ID: 75487
 * Exports: ConcealedWorkLightControlSys, ConcealedWorkLightControlSys_IO
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ConcealedWorkLightControlSys = t.ConcealedWorkLightControlSys_IO = void 0;
const i = o(24567),
n = o(59199),
r = o(86829);
class a extends r.ConcealedWorkCompEntity_IO {

    dump(e, t, o = !0, i = {
    }) {

    return super.dump(e, void 0, o, i)
}
load(e, t, o) {

    super.load(e, t, o)
}
}
t.ConcealedWorkLightControlSys_IO = a;
class s extends r.ConcealedWorkCompEntity {

    getIO() {

        return a.instance()
    }
get cworks() {

    return Object.values(this._parents)
}
get lightLogics() {

    let e = [];
    const t = Object.values(this._children);
    return t.length  &&  (e = t.filter((e => e instanceof n.ConcealedWorkLightLogic))),
    e
}
removeSelf() {

    Object.values(this._parents).forEach((e => {

        e.removeChild(this)
    }), this)
}
addLightLogic(e) {

    this._addCWEntity(this.lightLogics, e)
}
removeLightLogic(e) {

    this._removeCWEntity(this.lightLogics, e)
}
getLightLogic(e) {

    return this._getCWEntity(this.lightLogics, e)
}
}
t.ConcealedWorkLightControlSys = s,
i.Entity.registerClass(HSConstants.ModelClass.ConcealedWorkLightControlSys, s)
}
