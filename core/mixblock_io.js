/**
 * Module: MixBlock_IO
 * Original ID: 42395
 * Exports: GridTypeEnum, MixBlock, MixBlock_IO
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
t.GridTypeEnum = t.MixBlock = t.MixBlock_IO = void 0;
const n = o(57027),
r = o(24567),
a = o(65280),
s = o(97842),
l = o(59145),
c = {

    MixedPaint: "mixedPaint",
    ExtPaint: "extPaint"
};
t.GridTypeEnum = c,
Object.freeze(c);
class d extends n.Shape_IO {

    static instance() {

        return d._MixBlock_IO_instance  ||  (d._MixBlock_IO_instance = new d),
        d._MixBlock_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
r = n[0];
return r.points = (0, a.clonePoint2ds)(e.points),
r.originPoints = (0, a.clonePoint2ds)(e.originPoints),
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

super.load(e, t, o),
e.points = _.cloneDeep(t.points),
e.originPoints = _.cloneDeep(t.originPoints)
}
}
t.MixBlock_IO = d;
class h extends n.Shape {

    constructor(e = "", t) {

        super(e, t),
        this.__points = [],
        this.__holes = [],
        this.originPoints = []
    }
static create(e, t = []) {

    const o = new h;
    return o.__points = e.map((e => ({

        x: e.x,
        y: e.y
    }))),
o.__holes = t,
o.originPoints = e.map((e => ({

    x: e.x,
    y: e.y
}))),
o
}
getIO() {

    return d.instance()
}
get closedPath() {

    const e = this.points.slice();
    return (0, l.isSamePoint)(e[0], e[e.length - 1])  ||  e.push(e[0]),
    e
}
partOfGrid() {

    return this.parent instanceof HSCore.Model.MixGrid
}
offset(e, t) {

    const o = this.points.map((o => ({

        x: o.x + e,
        y: o.y + t
    })));
this.points = o
}
transform(e) {

    const t = t => ({

        x: e.m00_ * t.x + e.m01_ * t.y + e.m02_,
        y: e.m10_ * t.x + e.m11_ * t.y + e.m12_
    }),
o = this.points.map((e => t(e)));
if (this.points = o, this.holes) {

    const e = this.holes.map((e => e.map((e => t(e)))));
    this.holes = e
}
return this
}
bounding() {

    let e = this.points[0].x,
    t = this.points[0].x,
    o = this.points[0].y,
    i = this.points[0].y;
    return this.points.forEach((n => {

        e = Math.min(n.x, e), t = Math.max(n.x, t), o = Math.min(n.y, o), i = Math.max(n.y, i)
    })),
{

    x: e,
    x2: t,
    y: o,
    y2: i
}
}
getPath() {

    return [this.getOuterPoints()].concat(this.holes  ||  [])
}
getDiscretePath() {

    return [this.getOuterPoints()].concat(this.holes  ||  [])
}
getDiscretePoints() {

    return this.getOuterPoints()
}
getOuterPoints() {

    const e = this.points.map((e => ({

        x: e.x,
        y: e.y
    }))),
t = HSCore.Util.Collision.SimplifyPolygons([e]),
o = [];
for (let i = 0; i < e.length; i++)
for (let n = 0; n < t[0].length; n++) {

    const r = e[i],
    a = t[0][n];
    if ((0, l.nearlyEquals)(r.x, a.x)  &&  (0, l.nearlyEquals)(r.y, a.y)) {

        o.push(r);
        break
    }
}
return o
}
toPolygon() {

    return this.points.slice()
}
copyFrom(e) {

    super.copyFrom(e),
    this.points = _.cloneDeep(e.points),
    this.originPoints = _.cloneDeep(e.originPoints),
    this.holes = _.cloneDeep(e.holes)
}
clone() {

    const e = new h;
    return e.copyFrom(this),
    e
}
onFieldChanged(e, t, o) {

    ["points",
        "holes"].includes(e)  &&  this.dirtyGeometry(),
    super.onFieldChanged(e, t, o)
}
}
i([(0, s.EntityField)({

        equals(e) {

            return (0, s.isSameArray)(e, this.__points, !0, l.isSamePoint)
        }
})], h.prototype, "points", void 0),
i([(0, s.EntityField)()], h.prototype, "holes", void 0),
t.MixBlock = h,
r.Entity.registerClass(HSConstants.ModelClass.MixBlock, h)
}
