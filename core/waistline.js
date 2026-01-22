/**
 * Module: Waistline
 * Original ID: 34996
 * Exports: Waistline_IO, Waistline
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
t.Waistline_IO = t.Waistline = void 0;
const n = o(62888),
r = o(24567),
a = o(1081),
s = o(59145),
l = o(97842);
class c extends n.Region {

    constructor(e = "", t) {

        super(e, t),
        this.width = 0,
        this.bottomLineHeight = 0,
        this.__width = c.DefaultWidth,
        this.__bottomLineHeight = 0
    }
static createWaistline(e, t, o, i = 0) {

    const n = new c;
    return n.__width = t,
    n.__bottomLineHeight = o,
    e.insertWaistline(n, i),
    n.updateGeometry(),
    n
}
get thickness() {

    return this.width
}
set thickness(e) {

    this.width = e
}
get __thickness() {

    return this.__width
}
set __thickness(e) {

    this.__width = e
}
updateGeometry() {

    if (!this.parent) return;
    const e = this.getUnCutPolygon(),
    t = this.parent.geomPolygons,
    o = {

        operation: HSCore.Util.Collision.ClipType.inter,
        subject_fillType: HSCore.Util.Collision.PolyFillType.positive,
        clip_fillType: HSCore.Util.Collision.PolyFillType.positive
    },
i = HSCore.Util.Collision.ClipFaces(t, [e], o);
this.geomPolygons = i  ||  []
}
setBottomLinePaintPos(e) {

    this.bottomLineHeight = c.getBottomLineHeightOfPaintPos(e, this.parent)
}
static getBottomLineHeightOfPaintPos(e, t) {

    const o = a.DiscretePolygon2d.getBound(t.geomPolygons);
    return o ? o.max.y - e : -e
}
getUnCutBound() {

    if (!this.parent) return null;
    const e = a.DiscretePolygon2d.getBound(this.parent.geomPolygons),
    t = e.max.y - this.bottomLineHeight,
    o = t - this.thickness;
    return s.BoundingBox2D.create(e.min.x, e.max.x, o, t)
}
getUnCutPolygon() {

    const e = this.getUnCutBound();
    let t = {

        outer: [],
        holes: []
    };
return e  &&  (t = s.BoundingBox2D.getPolygon(e)),
t
}
getIO() {

    return d.instance()
}
clone() {

    const e = new c,
    t = super.getClonedDumpData();
    return e.load(t.dumps[0], t.context),
    e.verify(),
    e
}
bounding() {

    const e = this.getUnCutBound();
    return null   == =  e ? {

        x: 0,
        x2: 0,
        y: 0,
        y2: 0
    } : {

    x: e.min.x,
    x2: e.max.x,
    y: e.min.y,
    y2: e.max.y
}
}
fitToLayout(e) {

}
}
c.DefaultWidth = .2,
i([(0, l.EntityField)()], c.prototype, "width", void 0),
i([(0, l.EntityField)()], c.prototype, "bottomLineHeight", void 0),
t.Waistline = c;
class d extends n.Region_IO {

    static instance() {

        return d._Waistline_IO_instance  ||  (d._Waistline_IO_instance = new d),
        d._Waistline_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
r = n[0];
return r.thickness = e.width,
r.bottomLineHeight = e.bottomLineHeight,
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

super.load(e, t, o),
e.width = t.thickness  ||  0,
e.bottomLineHeight = t.bottomLineHeight
}
}
t.Waistline_IO = d,
r.Entity.registerClass(HSConstants.ModelClass.Waistline, c)
}
