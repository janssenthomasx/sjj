/**
 * Module: Polygon_IO
 * Original ID: 42052
 * Exports: Polygon, Polygon_IO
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
t.Polygon = t.Polygon_IO = void 0;
const n = o(62888),
r = o(24567),
a = o(16728),
s = o(5980),
l = o(34996),
c = o(45066),
d = o(1081),
h = o(65280),
u = o(67342),
g = o(97842);
class p extends n.Region_IO {

    static instance() {

        return p._Polygon_IO_instance  ||  (p._Polygon_IO_instance = new p),
        p._Polygon_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
r = n[0];
r.originPoints = e.originPoints  &&  e.originPoints.length > 0 ? (0, h.clonePoint2ds)(e.originPoints) : void 0,
e.__outerLoop  &&  (r.outerLoop = e.__outerLoop.id);
const a = Object.keys(e.__innerLoops  ||  {
});
return a.length > 0  &&  (r.innerLoops = a),
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

super.load(e, t, o),
e.originPoints = t.originPoints ? _.cloneDeep(t.originPoints) : [],
e.__outerLoop = r.Entity.loadFromDumpById(t.outerLoop  ||  t.outterLoop, o);
const i = {
};
t.innerLoops  &&  t.innerLoops.forEach((e => {

    const t = r.Entity.loadFromDumpById(e, o);
    t  &&  (i[t.id] = t)
})),
e.__innerLoops = i
}
}
t.Polygon_IO = p;
class f extends n.Region {

    constructor(e = "", t) {

        super(e, t),
        this.__innerLoops = {
        },
    this.innerLoops = [],
    this.curves = [],
    this.holes = [],
    this.parentgrid = null
}
init(e, t) {

    this.__outerLoop = e,
    this.addChild(e);
    for (const e of t) this.__innerLoops[e.id] = e,
    this.addChild(e);
    return this
}
setOuterLoop(e, t = !0) {

    const o = this.__outerLoop;
    o  &&  t  &&  this.removeChild(o),
    this.__outerLoop = e,
    e  &&  t  &&  this.addChild(e)
}
setInnerLoops(e, t = !0) {

    const o = e,
    i = this.innerLoops;
    t  &&  this.replaceChildren(i, o),
    this.__innerLoops = {
    };
for (const e of o) this.__innerLoops[e.id] = e
}
_getGeomPolygons() {

    return [{

            outer: this.getDiscretePoints(),
            holes: this.innerLoops.map((e => e.getDiscretePoints()))
        }]
}
_setGeomPolygons(e) {

}
hasWaistline() {

    return -1  ! ==   Object.values(this.children).findIndex((e => e instanceof HSCore.Model.Waistline))
}
getAllRegions() {

    let e = [];
    return this.layout  &&  this.hasWaistline()  &&  (e = this.layout.getAllRegions()),
    e
}
getRegionIndex(e) {

    if (!this.layout) return -1;
    const t = this.layout.getRegionItem(e);
    return t ? this.layout.getItemIndex(t) : -1
}
insertWaistline(e, t) {

    this.addChild(e);
    const o = this.layout ? this.layout.clone() : new s.VerticalLayout;
    o.insertRegion(e, t, c.StretchType.fix),
    this.layout = o
}
insertWaistlineRegion(e, t) {

    this.addChild(e);
    const o = this.layout ? this.layout.clone() : new s.VerticalLayout;
    o.insertRegion(e, t, c.StretchType.expand),
    this.layout = o
}
removeWaistline(e) {

    if (!(this.layout instanceof s.VerticalLayout)) return !1;
    const t = this.layout.getRegionItem(e);
    if (!t) return !1;
    const o = this.layout.getItemIndex(t),
    i = this.layout.itemAt(o - 1),
    n = this.layout.itemAt(o + 1),
    r = i instanceof c.RegionLayoutItem ? i.region : null,
    a = n instanceof c.RegionLayoutItem ? n.region : null;
    this.removeChildRegion(e);
    let h = this.layout.getAllRegions();
    const u = h.some((e => e instanceof l.Waistline));
    if (a  &&  r) {

        const e = d.DiscretePolygon2d.getArea(r.geomPolygons);
        d.DiscretePolygon2d.getArea(r.geomPolygons) < e ? this.removeChildRegion(a) : this.removeChildRegion(r)
    }
return u ? this.updateLayout() : (h = this.layout.getAllRegions(), h.length > 0  &&  (h.forEach((e => {

    this.removeChildRegion(e)
})), this.layout = null, this.copyStyleFromOtherRegion(h[0]))),
!0
}
getWaistLineNeighbors(e) {

    let t = null,
    o = null;
    const i = this.getWaistlines(),
    n = i.indexOf(e);
    return n > 0  &&  (t = i[n - 1]),
    n < i.length - 1  &&  (o = i[n + 1]),
    {

        pre: t,
        next: o
    }
}
getWaistlines() {

    const e = this.layout;
    return e instanceof s.VerticalLayout ? e.getAllRegions().filter((e => e instanceof l.Waistline)) : []
}
updateLayout() {

    const e = this.getWaistlines();
    if (e.length > 0)
    for (const t of e) t.updateGeometry();
    super.updateLayout()
}
fixWaistlineLayout() {

    this.layout,
    s.VerticalLayout
}
getIO() {

    return p.instance()
}
clone() {

    const e = new f,
    t = this.getClonedDumpData();
    return e.load(t.dumps[0], t.context),
    e
}
getWires() {

    if (!this.outerLoop) return [];
    const e = this.innerLoops;
    return [this.outerLoop,
        ...e]
}
getAllCurves() {

    const e = new Set;
    for (const t of this.getWires())
    for (const o of t.curves) e.add(o);
    return Array.from(e)
}
bounding() {

    return this.getBounding()
}
getBounding() {

    const e = this.bound;
    return {

        x: e.left,
        x2: e.left + e.width,
        y: e.top,
        y2: e.top + e.height
    }
}
refreshBoundInternal() {

    this.outerLoop  &&  (this.boundInternal = this.outerLoop.bound)
}
isPointInside(e) {

    if (!this.outerLoop) return !1;
    if (!HSCore.Util.Math.isPointInPolygon(e, this.outerLoop.getPath())) return !1;
    const t = this.innerLoops;
    for (let o = 0; o < t.length; o++)
    if (HSCore.Util.Math.isPointInPolygon(e, t[o].getPath())) return !1;
    return !0
}
get points() {

    return this.outerLoop ? this.outerLoop.getPath() : []
}
getAllPoints() {

    const e = [];
    for (const t of this.getWires()) e.xPushCollection(t.points);
    return e
}
getDiscretePoints() {

    return this.outerLoop ? this.outerLoop.getDiscretePoints() : []
}
hasBackgroundPoint() {

    for (const e of u.Util.getChildPoint2d(this))
    if (e.isbackground) return !0;
    return !1
}
hasBackgroundCurve() {

    for (const e of u.Util.getChildCurves(this))
    if (e.isbackground) return !0;
    return !1
}
isBackground() {

    if (!this.outerLoop) return !1;
    for (const e of this.outerLoop.curves)
    if (!e.isbackground) return !1;
    return !0
}
isOuterLoopContainsCircle() {

    return !!(this.outerLoop  &&  this.outerLoop.curves  &&  this.outerLoop.curves.length)  &&  !!this.outerLoop.curves.find((e => e instanceof HSCore.Model.Circle2d))
}
isOuterLoopContainsCircleArc() {

    return !!(this.outerLoop  &&  this.outerLoop.curves  &&  this.outerLoop.curves.length)  &&  !!this.outerLoop.curves.find((e => e instanceof HSCore.Model.CircleArc2d))
}
onChildDirty(e, t) {

    this.dirtyGeometry(),
    super.onChildDirty(e, t)
}
static createPolygon(e, t) {

    const o = new f;
    let i;
    const n = [],
    r = [],
    s = e.map((e => HSCore.Model.Point2d.create(e.x, e.y)));
    for (let e = 0; e < s.length - 1; e++) {

        const t = HSCore.Model.Line2d.create(s[e], s[e + 1]);
        r.push(t)
    }
let l = HSCore.Model.Line2d.create(s[s.length - 1], s[0]);
r.push(l),
i = a.Wire.create(r),
t = t  ||  [];
for (const e of t) {

    const t = [],
    o = e.map((e => HSCore.Model.Point2d.create(e.x, e.y)));
    for (let e = 0; e < o.length - 1; e++) l = HSCore.Model.Line2d.create(o[o.length - 1], o[0]),
    t.push(l);
    HSCore.Model.Line2d.create(o[o.length - 1], o[0]),
    t.push(l),
    n.push(a.Wire.create(t))
}
return o.setOuterLoop(i),
o.setInnerLoops(n  ||  []),
o.originPoints = [],
o.parentgrid = null,
o.curves = [],
o.holes = t  ||  [],
o
}
offset(e, t) {

    this.points.forEach((o => {

        o.x  +=  e, o.y  +=  t
    }));
for (const o of this.getAllCurves()) o.center  &&  (o.center.x  +=  e, o.center.y  +=  t)
}
transform(e) {

    this.getAllPoints().forEach((t => {

        const o = e.m00_ * t.x + e.m01_ * t.y + e.m02_,
        i = e.m10_ * t.x + e.m11_ * t.y + e.m12_;
        t.set(o, i)
    }))
}
getOuterPoints() {

    const e = [];
    let t = this.points[this.points.length - 1];
    for (const o of this.points) HSCore.Util.Math.isSamePoint(t, o)  ||  e.push({

        x: o.x,
        y: o.y
    }),
t = o;
const o = [e],
i = [];
if (o  &&  o.length > 0) {

    const t = o[0];
    for (let o = 0; o < e.length; o++)
    for (let n = 0; n < t.length; n++) {

        const r = e[o],
        a = t[n];
        if (HSCore.Util.Math.nearlyEquals(r.x, a.x)  &&  HSCore.Util.Math.nearlyEquals(r.y, a.y)) {

            i.push(r);
            break
        }
}
}
return i
}
getPath() {

    return this.getWires().map((e => e.getPath()))
}
getDiscretePath() {

    return this.getWires().map((e => e.getDiscretePoints()))
}
toPolygon() {

    return this.points.slice()
}
onFieldChanged(e, t, o) {

    ["outerLoop",
        "innerLoops"].includes(e)  &&  this.dirtyGeometry(),
    super.onFieldChanged(e, t, o)
}
destroy() {

    this._disposed  ||  (this.__outerLoop = void 0, this.__innerLoops = {
    }, this.curves = [], this.holes = [], this.parentgrid = null, super.destroy())
}
}
i([(0, g.EntityField)({

        partialSet(e) {

            this.setOuterLoop(e, !1)
        }
})], f.prototype, "outerLoop", void 0),
i([(0, g.EntityField)({

        get() {

            return Object.values(this.__innerLoops  ||  {
            })
    },
partialSet(e) {

    this.setInnerLoops(e, !1)
}
})], f.prototype, "innerLoops", void 0),
t.Polygon = f,
r.Entity.registerClass(HSConstants.ModelClass.Polygon, f)
}
