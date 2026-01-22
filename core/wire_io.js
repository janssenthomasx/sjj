/**
 * Module: Wire_IO
 * Original ID: 16728
 * Exports: Wire, Wire_IO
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
t.Wire = t.Wire_IO = void 0;
const n = o(24567),
r = o(96415),
a = o(34927),
s = o(43297),
l = o(97842),
c = o(41861);
class d extends n.Entity_IO {

    static instance() {

        return d._Wire_IO_instance  ||  (d._Wire_IO_instance = new d),
        d._Wire_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
r = n[0];
return r.curves = e.__curves.map((e => e.id)),
"{
}"  ! ==   JSON.stringify(e.__reverseFlags)  &&  (r.reverseFlags = Object.assign({
}, e.__reverseFlags)),
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

super.load(e, t, o);
const i = [];
t.curves.forEach((e => {

    const t = n.Entity.loadFromDumpById(e, o);
    t  &&  i.push(t)
})),
e.__curves = i,
t.reverseFlags  &&  (e.__reverseFlags = o.idGenerator  &&  o.idGenerator.getNewId ? Object.keys(t.reverseFlags).reduce(((e, i) => (e[o.idGenerator.getNewId(i)] = t.reverseFlags[i], e)), {
}) : Object.assign({
}, t.reverseFlags)),
e.fixReverse()
}
}
t.Wire_IO = d;
class h extends n.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.__curves = [],
        this.curves = [],
        this.__reverseFlags = {
        }
}
static create(e) {

    const t = new h;
    return t.setCurves(e),
    t
}
setCurves(e, t = !0) {

    const o = this.curves.slice();
    this.curves = e,
    this.replaceChildren(o, e, t);
    const i = {
    };
for (const e of this.__curves) i[e.id] = this.isReversedCurve(e);
this.reverseFlags = i
}
get points() {

    return this._getPoints()
}
get discretePoints() {

    return this.getDiscretePoints()
}
setReverse(e, t) {

    if (!this.__curves.includes(e)) return;
    if (this.__reverseFlags[e.id]   == =  t) return;
    const o = Object.assign({
    }, this.__reverseFlags);
o[e.id] = t,
this.reverseFlags = o
}
isReversedCurve(e) {

    const t = this.curves.indexOf(e);
    return !(t < 0)  &&  this._isReversedCurveByIndex(t)
}
isReversed(e) {

    return this._isReversedCurveByIndex(e)
}
_isReversedCurveByIndex(e) {

    if (e < 0) return !1;
    const t = this.curves,
    o = t[e];
    if (!o) return !1;
    if (t.length < 3) return !!this.__reverseFlags.hasOwnProperty(o.id)  &&  this.__reverseFlags[o.id];
    const i = t[(e + 1) % t.length];
    return [i.from,
        i.to].includes(o.from)
}
getIO() {

    return d.instance()
}
verify() {

    const e = Object.values(this.children);
    for (const t of this.curves)
    if (!e.includes(t)) return log.error(`${
        t.tag
    } is not a child of ${
    this.tag
}`, "HSCore.Verify.Error", !0),
!1;
return this.getUniqueParent() ? this.points.some((e => !e)) ? (log.error(`${
    this.tag
} has undefined points.`, "HSCore.Verify.Error", !0), !1) : super.verify() : (log.error(`${
this.tag
} have no unique parent.`, "HSCore.Verify.Error", !0), !1)
}
onFieldChanged(e, t, o) {

    ["curves",
        "reverseFlags"].includes(e)  &&  this.dirtyGeometry(),
    super.onFieldChanged(e, t, o)
}
onChildDirty(e, t) {

    this.dirtyGeometry(),
    super.onChildDirty(e, t)
}
onChildRemoved(e) {

    const t = this.__curves.find((t => t.id   == =  e.id));
    if (t) {

        const e = [...this.__curves];
        e.xRemove(t),
        this.curves = e
    }
super.onChildRemoved(e)
}
isOuter() {

    const e = this.getUniqueParent();
    return !!e  &&  e.outerLoop   == =  this
}
refreshBoundInternal() {

    const e = this.boundInternal;
    e.reset();
    for (const t of this.curves) e.appendBound(t.bound)
}
replaceCurveByCurves(e, t, o = !0) {

    const i = this.curves,
    n = i.indexOf(e);
    if (n < 0) return !1;
    if (this.isReversedCurve(e)) {

        const e = t.slice().reverse();
        i.splice(n, 1, ...e)
    } else i.splice(n, 1, ...t);
return this.setCurves(i, o),
!0
}
getDiscretePoints() {

    const e = [],
    t = this.curves;
    for (let o = 0; o < t.length; o++) {

        const i = t[o],
        n = this._isReversedCurveByIndex(o);
        if (i instanceof a.CircleArc2d) {

            const t = i.discretePoints.slice();
            n  &&  t.reverse(),
            e.xPushCollection(t)
        }
    if (i instanceof r.Circle2d) {

        const t = i.discretePoints.slice(0, -1);
        n  &&  t.reverse(),
        e.xPushCollection(t)
    }
if (i instanceof s.Line2d) {

    const t = n ? i.end : i.start;
    c.Logger.console.assert(Boolean(t), `${
        i.tag
    } undefined start point!`),
t  &&  e.push({

    x: t.x,
    y: t.y
})
}
}
return e
}
getPath() {

    return this._getPoints()
}
_getPoints() {

    if (this.__curves.length < 1) return [];
    const e = [],
    t = this.__curves.slice();
    if (2   == =  t.length  &&  (t[0] instanceof a.CircleArc2d  ||  t[1] instanceof a.CircleArc2d)  &&  t[0].from   == =  t[1].from  &&  t[0].to   == =  t[1].to) e.push(t[0].from),
    e.push(t[0].to);
    else {

        t.push(t[0]);
        for (let o = 0; o < t.length - 1; o++) {

            const i = t[o],
            n = t[o + 1],
            r = i.from   == =  n.from  ||  i.from   == =  n.to ? i.from : i.to;
            r  &&  e.push(r)
        }
}
return e
}
get bbx() {

    const e = this.__curves;
    let t,
    o,
    i,
    n;
    const s = e[0];
    if (1   == =  e.length  &&  s instanceof r.Circle2d) t = s.center.x - s.radius,
    o = s.center.x + s.radius,
    i = s.center.y - s.radius,
    n = s.center.y + s.radius;
    else {

        const r = this.getDiscretePoints();
        for (const t of e) t instanceof a.CircleArc2d  &&  (t.leftPoint  &&  r.push(t.leftPoint), t.rightPoint  &&  r.push(t.rightPoint), t.topPoint  &&  r.push(t.topPoint), t.bottomPoint  &&  r.push(t.bottomPoint));
        if (r.length > 0) {

            t = r[0].x,
            o = r[0].x,
            i = r[0].y,
            n = r[0].y;
            for (const e of r) t = t < e.x ? t : e.x,
            o = o > e.x ? o : e.x,
            i = i < e.y ? i : e.y,
            n = n > e.y ? n : e.y
        }
}
const l = this.bound,
d = l.getMin(),
h = l.getMax(),
u = HSCore.Util.Math.nearlyEquals;
return c.Logger.console.assert(u(d.x, t)  &&  u(h.x, o)  &&  u(d.y, i)  &&  u(h.y, n), "should be equal!"),
{

    minX: t,
    maxX: o,
    minY: i,
    maxY: n
}
}
isIncludeNonLinearCurve() {

    if (this.__curves.length < 1) return !1;
    for (let e = 0; e < this.__curves.length; e++)
    if (!(this.__curves[e] instanceof s.Line2d)) return !0;
    return !1
}
fixReverse() {

    const e = {
    };
if (this.curves  &&  this.curves.length > 1) {

    let t = this.curves[0];
    e[t.id] = !1;
    let o = this.curves[1];
    o.from  ! ==   t.from  &&  o.to  ! ==   t.from  ||  (e[t.id] = !0);
    for (let i = 1; i < this.curves.length; i++) o = this.curves[i],
    e[t.id] ? o.to   == =  t.from ? e[o.id] = !0 : e[o.id] = !1 : o.to   == =  t.to ? e[o.id] = !0 : e[o.id] = !1,
    t = o;
    this.reverseFlags = e
}
}
addChild(e, t) {

    return e instanceof HSCore.Model.Line2d  &&  (e.hasChild(e.start)  ||  e.addChild(e.start), e.hasChild(e.end)  ||  e.addChild(e.end)),
    super.addChild(e, t)
}
}
i([(0, l.EntityField)({

        get() {

            return this.__curves.slice()
        },
    partialSet(e) {

        this.__curves = e.slice()
    }
})], h.prototype, "curves", void 0),
i([(0, l.EntityField)({

        binaryEqual: l.isSameMap
    })], h.prototype, "reverseFlags", void 0),
t.Wire = h,
n.Entity.registerClass(HSConstants.ModelClass.Wire, h)
}
