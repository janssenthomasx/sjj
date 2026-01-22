/**
 * Module: ConcealedWorkCompEntity_IO
 * Original ID: 86829
 * Exports: ConcealedWorkCompEntity, ConcealedWorkCompEntity_IO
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
t.ConcealedWorkCompEntity = t.ConcealedWorkCompEntity_IO = void 0;
const n = o(97842),
r = o(24567),
a = o(78309);
class s extends r.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    if (e.components  &&  e.components.size > 0) {

        const t = [];
        e.components.forEach((e => {

            t.push(e.dump())
        })),
    r.comps = t
}
return n
}
load(e, t, o) {

    if (super.load(e, t, o), t.comps) {

        const o = new Map;
        t.comps.forEach((t => {

            const i = a.ComponentLoaderManager.ins.load(t, e);
            i  &&  o.set(i.type, i)
        })),
    r.Entity_IO.setEntityFields(e, {

        components: o
    })
}
}
}
t.ConcealedWorkCompEntity_IO = s;
class l extends r.Entity {

    constructor() {

        super(...arguments),
        this.components = void 0
    }
getIO() {

    return s.instance()
}
addComponent(e) {

    if (!this.components  ||  !this.components.has(e.type)) {

        e.referObject = this;
        const t = this.components ? new Map(this.components) : new Map;
        t.set(e.type, e),
        this.components = t
    }
return e
}
removeComponent(e) {

    if (this.components  &&  this.components.has(e)) {

        const t = new Map(this.components);
        t.delete(e),
        this.components = t
    }
}
getComponent(e) {

    return this.components  &&  this.components.get(e)
}
_addCWEntity(e, t) {

    const o = [];
    (Array.isArray(t) ? t : [t]).forEach((t => {

        e.find((e => e   == =  t))  ||  o.push(t)
    })),
this.addChild(o)
}
_removeCWEntity(e, t) {

    const o = [];
    (Array.isArray(t) ? t : [t]).forEach((t => {

        const i = t instanceof r.Entity ? t : this._getCWEntity(e, t);
        i  &&  o.push(i)
    })),
o.length  &&  o.forEach((e => this.removeChild(e)))
}
_getCWEntity(e, t) {

    return e.find((e => e.id   == =  t))
}
}
i([(0, n.EntityField)()], l.prototype, "components", void 0),
t.ConcealedWorkCompEntity = l,
r.Entity.registerClass(HSConstants.ModelClass.ConcealedWorkCompEntity, l)
}
