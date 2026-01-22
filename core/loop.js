/**
 * Module: Loop
 * Original ID: 11502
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
const n = o(24567),
r = o(7764),
a = o(97842),
s = o(82625),
l = o(386),
c = o(55256),
d = o(41861);
class h extends n.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i);
    return n[0].root = e.root ? e.root.id : void 0,
    t  &&  t(n, e),
    n
}
load(e, t, o) {

    super.load(e, t, o),
    e.__root = n.Entity.loadFromDumpById(t.root, o)
}
migrateLoad(e, t, o) {

}
}
t.Loop_IO = h;
class u extends n.Entity {

    constructor(e = "", t) {

        super(e, t)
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
static createFromPoints(e, t = []) {

    const o = new u;
    return o.initData(e, t),
    o
}
static createFromCurves(e) {

    const t = new u,
    o = e.map((e => e.getStartPt())).map((e => l.Vertex.create(e.x, e.y, e.z)));
    return t.initData(o, e),
    t
}
initData(e, t = []) {

    const o = e.length;
    for (let i = 0; i < o; i++) {

        const n = e[i],
        a = e[(i + 1) % o],
        s = t[i] ? t[i] : new c.Line3d(n, a),
        l = r.CoEdge.create(n, a, s);
        this.appendCoEdge(l)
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
removeCoEdge(e, t, o) {

    const i = e.prev,
    n = e.next,
    r = e.partner,
    a = e.edge;
    this.root.id   == =  e.id  &&  (this.root = e.next),
    i  &&  (i.next = n),
    n  &&  (n.prev = i),
    r ? (a.coedge = r, r.partner = void 0) : a.coedge = void 0,
    super.removeChild(e, t, o),
    e.prev = void 0,
    e.next = void 0,
    e.partner = void 0
}
onChildDirty(e, t) {

    this.dirtyGeometry(),
    super.onChildDirty(e, t)
}
forEachCoEdge(e, t) {

    try {

        const o = new Set,
        i = this.root;
        let n = i;
        for (; n;) {

            if (o.has(n.id)) throw new Error(`${
                this.tag
            } is corrupt at ${
            n.tag
        }`);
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
getLoopCurves() {

    const e = [];
    return this.forEachCoEdge((t => {

        e.push(t.edge.curve)
    })),
e
}
getLoopCurves2d() {

    const e = this.getLoopCurves();
    return this.parent instanceof s.Face ? this.parent.surfaceObj.getCurve2ds(e) : e.map((e => c.Plane.XOY().getCurve2d(e)))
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
    if (HSCore.Util.TgWall.getVectorsFromCurves(this.getLoopCurves()).forEach((e => {

        t.push({

            x: e.x,
            y: e.y,
            z: (null  ==  e ? void 0 : e.z)  ||  0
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
invert() {

    const e = [this.root];
    let t = this.root.next;
    for (; t  &&  t.id  ! ==   this.root.id;) e.push(t),
    t = t.next;
    for (let t = 0; t < e.length; t++) {

        const o = e[t],
        i = e[(t + 1) % e.length];
        o.prev = i,
        i.next = o,
        o.reversed = !o.reversed
    }
this.dirtyGeometry()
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

    return h.instance()
}
verify() {

    return this.validate(!0)
}
validate(e = !1) {

    var t;
    if (!(this.root instanceof HSCore.Model.CoEdge)) return log.error(`${
        this.tag
    }: invalid root.`, "HSCore.Verify.Error", !0),
!1;
let o = !0;
const i = this.getCoEdges();
try {

    if (1   == =  i.length  &&  i[0].edge.curve instanceof c.Arc3d  &&  i[0].edge.curve.isClosed()) return o
} catch (e) {

log.error(`${
    this.tag
}: invalid face.`, "HSCore.Verify.Error", !0);
const o = this.getUniqueParent();
return null   == =  (t = null  ==  o ? void 0 : o.getUniqueParent())  ||  void 0   == =  t  ||  t.removeChild(o),
!1
}
let n;
const r = this.forEachCoEdge((t => (o = t instanceof HSCore.Model.CoEdge  &&  t.getUniqueParent()   == =  this  &&  t.validate(e), n  &&  d.Logger.console.assert(n.next   == =  t  &&  t.prev   == =  n  &&  n.to   == =  t.from, "invalid loop!"), n = t, !o)));
return o = o  &&  r,
o  ||  log.error(`${
    this.tag
} is corrupted.`, "HSCore.Verify.Error", !0),
o
}
}
i([(0, a.EntityField)()], u.prototype, "root", void 0),
t.Loop = u,
n.Entity.registerClass(HSConstants.ModelClass.NgLoop, u)
}
