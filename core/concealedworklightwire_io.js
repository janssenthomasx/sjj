/**
 * Module: ConcealedWorkLightWire_IO
 * Original ID: 3068
 * Exports: ConcealedWorkLightWire, ConcealedWorkLightWire_IO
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
t.ConcealedWorkLightWire = t.ConcealedWorkLightWire_IO = void 0;
const n = o(24567),
r = o(97842),
a = o(55256);
class s extends n.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return e.nodeIds.length  &&  (r.nds = e.nodeIds.map((e => e))),
    e.route.length  &&  (r.rte = e.route.map((e => e.dump()))),
    n
}
load(e, t, o) {

    super.load(e, t, o),
    t.rte  &&  n.Entity_IO.setEntityFields(e, {

        route: t.rte.map((e => a.Loader.load(e)))
    }),
t.nds  &&  n.Entity_IO.setEntityFields(e, {

    nodeIds: t.nds
})
}
}
t.ConcealedWorkLightWire_IO = s;
class l extends n.Entity {

    constructor() {

        super(...arguments),
        this.nodeIds = [],
        this.route = []
    }
getIO() {

    return s.instance()
}
get tree() {

    return this.getUniqueParent()  ||  void 0
}
get nodes() {

    const e = this.tree,
    t = this.nodeIds.map((t => null  ==  e ? void 0 : e.findById(t))).filter((e => e));
    return t.length   == =  this.nodeIds.length ? t : []
}
get startNode() {

    const e = this.nodes;
    return e  &&  e.length > 0 ? e[0] : void 0
}
get endNode() {

    const e = this.nodes;
    return e  &&  e.length > 0 ? e[e.length - 1] : void 0
}
}
i([(0, r.EntityField)()], l.prototype, "nodeIds", void 0),
i([(0, r.EntityField)()], l.prototype, "route", void 0),
t.ConcealedWorkLightWire = l,
n.Entity.registerClass(HSConstants.ModelClass.ConcealedWorkLightWire, l)
}
