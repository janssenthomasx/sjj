/**
 * Module: ConcealedWorkNode_IO
 * Original ID: 52121
 * Exports: ConcealedWorkNode, ConcealedWorkNode_IO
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
t.ConcealedWorkNode = t.ConcealedWorkNode_IO = void 0;
const n = o(24567),
r = o(55256),
a = o(97842),
s = o(86829),
l = o(93608);
class c extends s.ConcealedWorkCompEntity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i);
    return n[0].pos = e.position.toArray3(),
    n
}
load(e, t, o) {

    super.load(e, t, o),
    n.Entity_IO.setEntityFields(e, {

        position: new r.Vector3(t.pos)
    })
}
}
t.ConcealedWorkNode_IO = c;
class d extends s.ConcealedWorkCompEntity {

    constructor() {

        super(...arguments),
        this.position = new r.Vector3
    }
getIO() {

    return c.instance()
}
get worldPos() {

    const e = this.getComponent(l.DeviceComp.Type);
    if (e) {

        const t = this.position.clone();
        return t.add(e.offset),
        t
    }
return this.position
}
get tree() {

    return this._findTree(this)
}
get parentNode() {

    const e = this.tree;
    return null  ==  e ? void 0 : e.getParentNode(this)
}
get childNodes() {

    const e = this.tree;
    return e ? e.getChildNodes(this) : []
}
_findTree(e) {

    const t = e.getUniqueParent();
    if (t) return t
}
find(e) {

    return this.findNode(this, e)
}
findNode(e, t) {

    if (t(e)) return e;
    {

        let o;
        const i = e.childNodes;
        return i.length  &&  i.find((e => (o = this.findNode(e, t), o))),
        o
    }
}
traverseNode(e) {

    e(this),
    this.childNodes.forEach((t => {

        t.traverseNode(e)
    }))
}
_getPreOrder(e, t) {

    t.push(e);
    const o = e.childNodes;
    o.length  &&  o.forEach((e => this._getPreOrder(e, t)))
}
getPreOrderNodes() {

    const e = [];
    return this._getPreOrder(this, e),
    e
}
isEmpty() {

    return 0   == =  this.childNodes.length
}
getNumberOfLinks() {

    const e = this.childNodes.length;
    return this.parentNode ? e + 1 : e
}
getChildNodes() {

    return this.childNodes
}
getParentNode() {

    return this.parentNode
}
removeChildNode(e) {

    const t = this.tree;
    t  &&  t.removeNode(e)
}
addChildNode(e) {

    const t = this.tree;
    t  &&  t.addChildNode(this, e)
}
removeChildNodes(e) {

    this.childNodes.forEach((t => {

        (!e  ||  e(t))  &&  this.removeChildNode(t)
    }))
}
getStructureNode() {

    const e = this.tree;
    if (e) return e.getStructureNode(this)
}
}
i([(0, a.EntityField)()], d.prototype, "position", void 0),
t.ConcealedWorkNode = d,
n.Entity.registerClass(HSConstants.ModelClass.ConcealedWorkNode, d)
}
