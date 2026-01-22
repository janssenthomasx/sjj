/**
 * Module: ConcealedWorkCircuit_IO
 * Original ID: 18430
 * Exports: ConcealedWorkCircuit, ConcealedWorkCircuit_IO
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
t.ConcealedWorkCircuit = t.ConcealedWorkCircuit_IO = void 0;
const n = o(24567),
r = o(86829),
a = o(97842),
s = o(20551);
class l extends r.ConcealedWorkCompEntity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return e.relations.length  &&  (r.rlts = e.relations.map((e => e))),
    n
}
load(e, t, o) {

    super.load(e, t, o),
    t.rlts  &&  n.Entity_IO.setEntityFields(e, {

        relations: t.rlts
    })
}
}
t.ConcealedWorkCircuit_IO = l;
class c extends r.ConcealedWorkCompEntity {

    constructor() {

        super(...arguments),
        this.relations = []
    }
get contents() {

    return this.relations.map((e => {

        const t = this.doc.getEntityById(e);
        return t  &&  t instanceof s.Content ? t : void 0
    })).filter((e => e))
}
get powerSystem() {

    const e = this.getUniqueParent();
    if (e) return e
}
getIO() {

    return l.instance()
}
}
i([(0, a.EntityField)()], c.prototype, "relations", void 0),
t.ConcealedWorkCircuit = c,
n.Entity.registerClass(HSConstants.ModelClass.ConcealedWorkCircuit, c)
}
