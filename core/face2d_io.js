/**
 * Module: Face2d_IO
 * Original ID: 482
 * Exports: Face2d, Face2d_IO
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
t.Face2d = t.Face2d_IO = void 0;
const n = o(24567),
r = o(30522),
a = o(85409),
s = o(97842);
class l extends n.Entity_IO {

    static instance() {

        return l._Face2d_IO_instance  ||  (l._Face2d_IO_instance = new l),
        l._Face2d_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
r = n[0];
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
e.__outerLoop = n.Entity.loadFromDumpById(t.outerLoop  ||  t.outterLoop, o);
const i = {
};
t.innerLoops  &&  t.innerLoops.forEach((e => {

    const t = n.Entity.loadFromDumpById(e, o);
    t  &&  (i[t.id] = t)
})),
e.__innerLoops = i
}
}
t.Face2d_IO = l;
class c extends n.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.__outerLoop = null,
        this.__innerLoops = {
        }
}
init(e, t) {

    this.__outerLoop = e,
    this.addChild(e);
    for (const e of t) this.__innerLoops[e.id] = e,
    this.addChild(e);
    return this
}
getIO() {

    return l.instance()
}
setOuterLoop(e) {

    const t = this.__outerLoop;
    t  &&  this.removeChild(t),
    this.outerLoop = e,
    e  &&  this.addChild(e)
}
get points() {

    return this.outerLoop ? this.outerLoop.getPath() : []
}
onChildDirty(e, t) {

    t  &&  t.type   == =  r.EntityEventType.Geometry  &&  this.dirtyGeometry(),
    super.onChildDirty(e, t)
}
setInnerLoops(e) {

    const t = this.innerLoops;
    this.innerLoops = e,
    this.replaceChildren(t, e)
}
getPath() {

    return this.getWires().map((e => e.getPath()))
}
getWires() {

    if (!this.outerLoop) return [];
    const e = this.innerLoops;
    return [this.outerLoop,
        ...e]
}
getAllPoints() {

    return Array.from(a.Util.getChildPoint2d(this))
}
getAllCurves() {

    return Array.from(a.Util.getChildCurves(this))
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
hasBackgroundPoint() {

    for (const e of a.Util.getChildPoint2d(this))
    if (e.isbackground) return !0;
    return !1
}
hasBackgroundCurve() {

    for (const e of a.Util.getChildCurves(this))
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

    let e = !1;
    if (this.outerLoop)
    for (const t of this.outerLoop.curves)
    if (t instanceof HSCore.Model.Circle2d) {

        e = !0;
        break
    }
return e
}
isOuterLoopContainsCircleArc() {

    let e = !1;
    if (this.outerLoop)
    for (const t of this.outerLoop.curves)
    if (t instanceof HSCore.Model.CircleArc2d) {

        e = !0;
        break
    }
return e
}
clone() {

    const e = a.Util.getClonedDumpData(this),
    t = new c;
    return t.load(e.dumps[0], e.context),
    t
}
verify() {

    if (!this.outerLoop  ||  !this.hasChild(this.outerLoop)) return log.error(`${
        this.tag
    }: invalid outerLoop.`, "HSCore.Verify.Error", !0),
!1;
HSCore.Util.Math.isClockwise(this.outerLoop.getDiscretePoints())  &&  log.warning(`${
    this.tag
}: outerLoop ${
this.outerLoop.tag
} is clockwise`, "HSCore.Verify.Error");
const e = this.innerLoops;
if (e.some((e => !this.hasChild(e)))) return log.error(`${
    this.tag
}: innerLoop is not a child.`, "HSCore.Verify.Error", !0),
!1;
for (const t of e) HSCore.Util.Math.isClockwise(t.getDiscretePoints())  ||  log.warning(`${
    this.tag
}: innerLoop ${
t.tag
} is not clockwise`, "HSCore.Verify.Error");
return super.verify()
}
onFieldChanged(e, t, o) {

    ["outerLoop",
        "innerLoop"].includes(e)  &&  this.dirtyGeometry(),
    super.onFieldChanged(e, t, o)
}
}
i([(0, s.EntityField)({

        partialSet(e) {

            this.__outerLoop = e
        }
})], c.prototype, "outerLoop", void 0),
i([(0, s.EntityField)({

        get() {

            return Object.values(this.__innerLoops)
        },
    partialSet(e) {

        this.__innerLoops = {
        };
    for (const t of e) this.__innerLoops[t.id] = t
}
})], c.prototype, "innerLoops", void 0),
t.Face2d = c,
n.Entity.registerClass(HSConstants.ModelClass.Face2d, c)
}
