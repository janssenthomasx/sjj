/**
 * Module: ConcealedWorkLightLogic_IO
 * Original ID: 59199
 * Exports: ConcealedWorkLightLogic, ConcealedWorkLightLogic_IO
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
t.ConcealedWorkLightLogic = t.ConcealedWorkLightLogic_IO = void 0;
const n = o(24567),
r = o(97842),
a = o(20551);
class s extends n.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return e.relations.length  &&  (r.rlts = e.relations.map((e => e))),
    e.displayName  &&  (r.dpn = e.displayName),
    n
}
load(e, t, o) {

    super.load(e, t, o),
    t.rlts  &&  n.Entity_IO.setEntityFields(e, {

        relations: t.rlts
    }),
t.dpn  &&  n.Entity_IO.setEntityFields(e, {

    displayName: t.dpn
})
}
}
t.ConcealedWorkLightLogic_IO = s;
class l extends n.Entity {

    constructor() {

        super(...arguments),
        this.displayName = "",
        this.relations = []
    }
get contents() {

    return this.relations.map((e => {

        const t = this.doc.getEntityById(e);
        return t  &&  t instanceof a.Content ? t : void 0
    })).filter((e => e))
}
get lightControlSystem() {

    const e = this.getUniqueParent();
    if (e) return e
}
getIO() {

    return s.instance()
}
}
i([(0, r.EntityField)()], l.prototype, "displayName", void 0),
i([(0, r.EntityField)()], l.prototype, "relations", void 0),
t.ConcealedWorkLightLogic = l,
n.Entity.registerClass(HSConstants.ModelClass.ConcealedWorkLightLogic, l)
}
