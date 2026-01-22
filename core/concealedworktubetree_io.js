/**
 * Module: ConcealedWorkTubeTree_IO
 * Original ID: 55067
 * Exports: ConcealedWorkTubeTree, ConcealedWorkTubeTree_IO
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
t.ConcealedWorkTubeTree = t.ConcealedWorkTubeTree_IO = void 0;
const n = o(24567),
r = o(99757),
a = o(77047),
s = o(97842);
class l extends r.ConcealedWorkTree_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return void 0  ! ==   e.diameter  &&  (r.dia = e.diameter),
    n
}
load(e, t, o) {

    super.load(e, t, o),
    void 0  ! ==   t.dia  &&  n.Entity_IO.setEntityFields(e, {

        diameter: t.dia
    })
}
}
t.ConcealedWorkTubeTree_IO = l;
class c extends r.ConcealedWorkTree {

    constructor() {

        super(...arguments),
        this.diameter = void 0
    }
getIO() {

    return l.instance()
}
get tubes() {

    let e = [];
    const t = Object.values(this._children);
    return t.length  &&  (e = t.filter((e => e instanceof a.ConcealedWorkTube))),
    e
}
findTube(e) {

    return this.tubes.find((t => {

        const o = t.nodes;
        return o.length   == =  e.length  &&  o.every(((t, o) => t   == =  e[o]))
    }))
}
addTube(e) {

    this._addCWEntity(this.tubes, e)
}
removeTube(e) {

    this._removeCWEntity(this.tubes, e)
}
getTube(e) {

    return this._getCWEntity(this.tubes, e)
}
}
i([(0, s.EntityField)()], c.prototype, "diameter", void 0),
t.ConcealedWorkTubeTree = c,
n.Entity.registerClass(HSConstants.ModelClass.ConcealedWorkTubeTree, c)
}
