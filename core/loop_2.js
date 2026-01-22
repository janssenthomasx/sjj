/**
 * Module: Loop
 * Original ID: 20927
 * Exports: Loop_IO, Loop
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
t.Loop_IO = t.Loop = void 0;
const n = o(99338),
r = o(29354),
a = o(97842),
s = o(41861);
class l extends n.Entity_IO {

    load(e, t, o, i) {

        super.load(e, t, o, i),
        e.__root = n.Entity.loadFromDumpById(t.root, o, !1, i)
    }
}
t.Loop_IO = l;
class c extends n.Entity {

    constructor(e = "") {

        super(e)
    }
get parent() {

    return this.getUniqueParent()
}
get children() {

    return this._children
}
get lastEdge() {

    let e = this.root;
    return this.root  &&  this.root.prev  &&  (e = this.root.prev),
    e
}
get lastVertex() {

    const e = this.lastEdge;
    if (e) return e.to
}
static createFromPoints(e) {

    const t = new c;
    return t.initData(e),
    t
}
initData(e) {

    const t = e.length;
    for (let o = 0; o < t; o++) {

        const i = e[o],
        n = e[(o + 1) % t],
        a = r.CoEdge.create(i, n);
        this.appendCoEdge(a)
    }
}
appendCoEdge(e, t) {

    if (this.root) {

        const o = (t = t  ||  this.lastEdge)  &&  t.next ? t.next : this.root;
        e.prev = t,
        e.next = o
    } else this.root = e,
e.next = void 0,
e.prev = void 0;
return this.addChild(e),
e
}
forEachCoEdge(e, t) {

    try {

        const o = new Set,
        i = this.root;
        let n = i;
        for (; n;) {

            if (o.has(n.id)) throw `${
                this.tag
            } is corrupt at ${
            n.tag
        }`;
    if (o.add(n.id), e.call(t, n)) break;
    if (n = n.next, n  &&  n.id   == =  i.id) break
}
} catch (e) {

return this.logger.error(e),
!1
}
return !0
}
forEachVertex(e, t) {

    this.forEachCoEdge((o => e.call(t, o.from)))
}
forEachOwnedVertex(e, t) {

    const o = new Set;
    this.forEachCoEdge((i => {

        i  ! ==   i.edge.coedge ? (o.add(i.from), o.add(i.to)) : o.has(i.from)  ||  e.call(t, i.from)
    }))
}
getCoEdges() {

    const e = [];
    return this.forEachCoEdge((t => {

        e.push(t)
    })),
e
}
getLoopEdges() {

    const e = [];
    return this.forEachCoEdge((t => {

        e.push(t.edge)
    })),
e
}
getLoopVertices() {

    const e = [];
    return this.forEachVertex((t => {

        e.push(t)
    })),
e
}
findCoEdge(e, t) {

    let o;
    return this.forEachCoEdge((i => {

        const n = e.call(t, i);
        return n  &&  (o = i), n
    })),
o
}
findCoEdgeToVertex(e) {

    return this.findCoEdge((t => t.to   == =  e))
}
toPolygon(e = !0) {

    const t = [];
    if (this.forEachVertex((e => {

        t.push({

            x: e.x,
            y: e.y,
            z: e.z
        })
})), !(t.length < 3)) return e  &&  t.push(Object.assign({
}, t[0])),
t
}
toDiscretePolygon() {

    const e = [];
    return this.forEachCoEdge((t => {

        e.pop();
        const o = GeLib.VectorUtils.toTHREEVector3(t.from),
        i = GeLib.VectorUtils.toTHREEVector3(t.to),
        n = t.arcInfo;
        if (n) {

            let t = GeLib.ArcUtils.createArcFromPoints(o, i, n.center, n.radius, n.clockwise).getPoints();
            t = t.map((e => GeLib.VectorUtils.toTHREEVector3(e))), e.push(...t)
        } else e.push(o), e.push(i)
})),
e.length  >=  3 ? e : void 0
}
clear() {

    this.root = void 0,
    this.removeAllChildren(!1, !0)
}
getMassProps() {

    const e = this.toPolygon();
    return e ? HSCore.Util.Math.getMassProperties(e) : void 0
}
getIO() {

    return l.instance()
}
verify() {

    return this.validate(!0)
}
validate(e = !1) {

    if (!(this.root instanceof r.CoEdge)) return log.error(`${
        this.tag
    }: invalid root.`, "HSCore.Verify.Error", !0),
!1;
let t,
o = !0;
const i = this.forEachCoEdge((i => (o = i instanceof r.CoEdge  &&  i.getUniqueParent()   == =  this  &&  i.validate(e), t  &&  s.Logger.console.assert(t.next  ==  i  &&  i.prev   == =  t  &&  t.to   == =  i.from, "invalid loop!"), t = i, !o)));
return o = o  &&  i,
o  ||  log.error(`${
    this.tag
} is corrupted.`, "HSCore.Verify.Error", !0),
o
}
}
i([(0, a.EntityField)()], c.prototype, "root", void 0),
t.Loop = c,
n.Entity.registerClass(HSConstants.ModelClass.NgLoop, c)
}
