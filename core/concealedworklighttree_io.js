/**
 * Module: ConcealedWorkLightTree_IO
 * Original ID: 17385
 * Exports: ConcealedWorkLightTree, ConcealedWorkLightTree_IO
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ConcealedWorkLightTree = t.ConcealedWorkLightTree_IO = void 0;
const i = o(24567),
n = o(99757),
r = o(3068);
class a extends n.ConcealedWorkTree_IO {

    dump(e, t, o = !0, i = {
    }) {

    return super.dump(e, void 0, o, i)
}
load(e, t, o) {

    super.load(e, t, o)
}
}
t.ConcealedWorkLightTree_IO = a;
class s extends n.ConcealedWorkTree {

    getIO() {

        return a.instance()
    }
get lightWires() {

    let e = [];
    const t = Object.values(this._children);
    return t.length  &&  (e = t.filter((e => e instanceof r.ConcealedWorkLightWire))),
    e
}
addLightWire(e) {

    this._addCWEntity(this.lightWires, e)
}
removeLightWire(e) {

    this._removeCWEntity(this.lightWires, e)
}
getLightWire(e) {

    return this._getCWEntity(this.lightWires, e)
}
}
t.ConcealedWorkLightTree = s,
i.Entity.registerClass(HSConstants.ModelClass.ConcealedWorkLightTree, s)
}
