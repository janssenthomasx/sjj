/**
 * Module: ConcealedWorkTube_IO
 * Original ID: 77047
 * Exports: ConcealedWorkTube, CWFlagEnum, ConcealedWorkTube_IO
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
t.ConcealedWorkTube = t.CWFlagEnum = t.ConcealedWorkTube_IO = void 0;
const n = o(24567),
r = o(97842),
a = o(55256),
s = o(27648),
l = o(88399),
c = o(62266);
class d extends n.Entity_IO {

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
t.ConcealedWorkTube_IO = d,
t.CWFlagEnum = Object.freeze({

    Moving: 256
});
class h extends n.Entity {

    constructor() {

        super(...arguments),
        this.nodeIds = [],
        this.route = []
    }
getIO() {

    return d.instance()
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
get diameter() {

    let e = c.CWTubeDiameterEnum.D25;
    const t = this.tree;
    if (t) {

        const o = t.diameter;
        void 0  ! ==   o ? e = o : (t.getComponent(s.StrongElecComp.Type)  ||  t.getComponent(l.WeakElecComp.Type))  &&  (e = c.CWTubeDiameterEnum.D16)
    }
return e
}
get length() {

    return this.route.reduce(((e, t) => e + t.getLength()), 0)
}
getCenter() {

    const e = this.getUniqueRoute();
    return e ? e.getMidPt() : a.Vector3.O()
}
getUniqueRoute() {

    return this.route.length ? this.route[0] : void 0
}
getDirsWithWeight() {

    return []
}
}
i([(0, r.EntityField)()], h.prototype, "nodeIds", void 0),
i([(0, r.EntityField)()], h.prototype, "route", void 0),
t.ConcealedWorkTube = h,
n.Entity.registerClass(HSConstants.ModelClass.ConcealedWorkTube, h)
}
