/**
 * Module: ConcealedWorkPowerSys_IO
 * Original ID: 92255
 * Exports: ConcealedWorkPowerSys, ConcealedWorkPowerSys_IO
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
t.ConcealedWorkPowerSys = t.ConcealedWorkPowerSys_IO = void 0;
const n = o(24567),
r = o(18430),
a = o(86829),
s = o(97842),
l = o(20551),
c = o(11291);
class d extends a.ConcealedWorkCompEntity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return e.relation  &&  (r.rlt = e.relation),
    n
}
load(e, t, o) {

    super.load(e, t, o),
    t.rlt  &&  n.Entity_IO.setEntityFields(e, {

        relation: t.rlt
    })
}
}
t.ConcealedWorkPowerSys_IO = d;
class h extends a.ConcealedWorkCompEntity {

    constructor() {

        super(...arguments),
        this.relation = void 0
    }
getIO() {

    return d.instance()
}
get cworks() {

    return Object.values(this._parents)
}
get powerBox() {

    const e = this.relation ? this.doc.getEntityById(this.relation) : void 0;
    return e  &&  e instanceof l.Content ? e : void 0
}
get circuits() {

    const e = Object.values(this._children).filter((e => e instanceof r.ConcealedWorkCircuit));
    return this.sortCircuits(e),
    e
}
sortCircuits(e) {

    e.sort(((e, t) => {

        const o = e.getComponent(c.GBCircuitComp.Type),
        i = t.getComponent(c.GBCircuitComp.Type);
        return o  &&  i ? o.circuitType  ! ==   i.circuitType ? o.circuitType - i.circuitType : o.circuitTypeNumber - i.circuitTypeNumber : 0
    }))
}
removeSelf() {

    Object.values(this._parents).forEach((e => {

        e.removeChild(this)
    }), this)
}
addCircuit(e) {

    this._addCWEntity(this.circuits, e)
}
removeCircuit(e) {

    this._removeCWEntity(this.circuits, e)
}
getCircuit(e) {

    return this._getCWEntity(this.circuits, e)
}
}
i([(0, s.EntityField)()], h.prototype, "relation", void 0),
t.ConcealedWorkPowerSys = h,
n.Entity.registerClass(HSConstants.ModelClass.ConcealedWorkPowerSys, h)
}
