/**
 * Module: ConcealedWorkTree_IO
 * Original ID: 99757
 * Exports: ConcealedWorkTree, ConcealedWorkTree_IO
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
t.ConcealedWorkTree = t.ConcealedWorkTree_IO = void 0;
const n = o(24567),
r = o(86829),
a = o(52121),
s = o(30370),
l = o(93608),
c = o(97842),
d = o(87593),
h = o(92589),
u = o(29345),
g = o(41861);
class p extends r.ConcealedWorkCompEntity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return e.treeData  &&  (r.tr = e.treeData.dump()),
    n
}
load(e, t, o) {

    if (super.load(e, t, o), t.tr) {

        const o = d.GenericTree.load(t.tr);
        n.Entity_IO.setEntityFields(e, {

            treeData: o
        })
}
}
}
t.ConcealedWorkTree_IO = p;
class f extends r.ConcealedWorkCompEntity {

    constructor() {

        super(...arguments),
        this.treeData = void 0
    }
getIO() {

    return p.instance()
}
set root(e) {

    const t = this.root;
    if (t  &&  (this.removeChild(t), this.treeData = void 0), e) {

        if (!e.isOrphan()) return void (DEBUG  &&  g.Logger.console.error(`newRoot: ${
            e.tag
        } is not Orphan`));
    this.addChild(e);
    const t = new d.GenericTree;
    t.root = new h.GenericNode(e.id),
    this.treeData = t
}
}
get root() {

    var e,
    t;
    const o = null   == =  (t = null   == =  (e = this.treeData)  ||  void 0   == =  e ? void 0 : e.root)  ||  void 0   == =  t ? void 0 : t.id;
    let i;
    return o  &&  (i = this._children[o]),
    i  &&  i instanceof a.ConcealedWorkNode ? i : void 0
}
get cworks() {

    return Object.values(this._parents)
}
size() {

    return this.root ? this.getDescendantsCount(this.root) + 1 : 0
}
getDescendantsCount(e) {

    const t = e.childNodes;
    let o = t.length;
    return o  &&  t.forEach((e => {

        o  +=  this.getDescendantsCount(e)
    })),
o
}
getPreOrderNodes() {

    return this.root ? this.root.getPreOrderNodes() : []
}
getSegments() {

    const e = [];
    return this.root  &&  this._traverseSegments(this.root, e),
    e
}
getJoints() {

    var e;
    const t = [];
    return null   == =  (e = this.root)  ||  void 0   == =  e  ||  e.traverseNode((e => {

        e.getComponent(s.JointComp.Type)  &&  t.push(e)
    })),
t
}
_traverseSegments(e, t) {

    const o = e.childNodes;
    o.length  &&  o.forEach((o => {

        const i = e.getComponent(l.DeviceComp.Type),
        n = o.getComponent(l.DeviceComp.Type);
        i  &&  n  &&  i.content   == =  n.content  ||  t.push([e, o]), this._traverseSegments(o, t)
    }))
}
findById(e) {

    var t;
    return (null   == =  (t = this.treeData)  ||  void 0   == =  t ? void 0 : t.find(e)) ? this.children[e] : void 0
}
find(e) {

    return this.root  &&  this.root.find(e)
}
getChildNodes(e) {

    var t,
    o;
    const i = null   == =  (t = this.treeData)  ||  void 0   == =  t ? void 0 : t.find(e.id);
    if (!i) return [];
    const n = null   == =  (o = i.childNodes)  ||  void 0   == =  o ? void 0 : o.map((e => this.children[e.id])).filter((e => e instanceof a.ConcealedWorkNode));
    return n  ||  []
}
getParentNode(e) {

    var t;
    const o = null   == =  (t = this.treeData)  ||  void 0   == =  t ? void 0 : t.find(e.id),
    i = null  ==  o ? void 0 : o.parentNode;
    return i ? this.children[i.id] : void 0
}
addChildNode(e, t) {

    var o,
    i;
    if (!t.isOrphan()) return void (DEBUG  &&  g.Logger.console.error(`addChildNode: ${
        t.tag
    } is not Orphan`));
if (null   == =  (o = this.treeData)  ||  void 0   == =  o ? void 0 : o.find(t.id)) return void (DEBUG  &&  g.Logger.console.error(`addChildNode: ${
    t.tag
} exist in treeData`));
this.addChild(t);
const n = null   == =  (i = this.treeData)  ||  void 0   == =  i ? void 0 : i.clone(),
r = null  ==  n ? void 0 : n.find(e.id),
a = new h.GenericNode(t.id);
null  ==  r  ||  r.addChildNode(a),
null  ==  n  ||  n.addMap(a),
this.treeData = n
}
removeNode(e) {

    var t;
    if (this.root   == =  e) return e.childNodes.forEach((e => {

        this.removeNode(e)
    })),
void (this.root = void 0);
e.childNodes.forEach((e => {

    this.removeNode(e)
})),
this.removeChild(e);
const o = null   == =  (t = this.treeData)  ||  void 0   == =  t ? void 0 : t.clone(),
i = null  ==  o ? void 0 : o.find(e.id);
i  &&  (i.parentNode ? (i.parentNode.removeChildNode(i), null  ==  o  ||  o.removeMap(i), this.treeData = o) : this.treeData = void 0)
}
removeSelf() {

    Object.values(this._parents).forEach((e => {

        e.removeChild(this)
    }), this)
}
getStructureNode(e) {

    return this._traverseStructureNode(e)
}
_traverseStructureNode(e) {

    var t;
    if (!(null   == =  (t = this.treeData)  ||  void 0   == =  t ? void 0 : t.find(e.id))) return;
    const o = new u.StructureNode(e);
    return e.getChildNodes().forEach((e => {

        const t = this._traverseStructureNode(e);
        t  &&  (t.parentNode = o, o.childNodes.push(t))
    })),
o
}
}
i([(0, c.EntityField)()], f.prototype, "treeData", void 0),
t.ConcealedWorkTree = f,
n.Entity.registerClass(HSConstants.ModelClass.ConcealedWorkTree, f)
}
