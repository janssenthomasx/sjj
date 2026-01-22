/**
 * Module: Point2d_IO
 * Original ID: 23005
 * Exports: Point2d, Point2dTypeEnum, Point2d_IO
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
t.Point2d = t.Point2dTypeEnum = t.Point2d_IO = void 0;
const n = o(24567),
r = o(97842);
class a extends n.Entity_IO {

    static instance() {

        return a._Point2d_IO_instance  ||  (a._Point2d_IO_instance = new a),
        a._Point2d_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
r = n[0];
return r.x = e.x,
r.y = e.y,
e.isbackground  &&  (r.isbk = e.isbackground),
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

super.load(e, t, o),
e.__x = t.x  ||  0,
e.__y = t.y  ||  0,
e.isbackground = null  ==  t.isbk ? !!t.isbackground : !!t.isbk,
o.dispatchEvent  &&  e.dirtyGeometry()
}
}
var s;
t.Point2d_IO = a,
function (e) {

    e[e.LineLineIntersect = 2] = "LineLineIntersect",
    e[e.LineArcIntersect = 4] = "LineArcIntersect",
    e[e.ArcArcIntersect = 8] = "ArcArcIntersect"
}(s = t.Point2dTypeEnum  ||  (t.Point2dTypeEnum = {
}));
class l extends n.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.__x = 0,
        this.__y = 0,
        this.isbackground = !1,
        this.point2dType = s.LineLineIntersect
    }
static create(e = 0, t = 0, o = s.LineLineIntersect) {

    const i = new l;
    return i.__x = Number(e),
    i.__y = Number(t),
    i.point2dType = o,
    i
}
static createFromPoint(e) {

    return l.create(e.x, e.y)
}
get geometry() {

    return {

        x: this.__x,
        y: this.__y
    }
}
getIO() {

    return a.instance()
}
clone() {

    return l.create(this.__x, this.__y)
}
set(e, t) {

    this.x = e,
    this.y = t
}
offset(e, t) {

    this.set(this.x + e, this.y + t)
}
verify() {

    return [this.__x,
        this.__y].every(HSCore.Util.Object.isValidNumber) ? super.verify() : (log.error(`${
        this.tag
    }: invalid values.`, "HSCore.Verify.Error", !0), !1)
}
isBackground() {

    return this.isbackground
}
getPolygons() {

    const e = new Set;
    for (const t of Object.values(this.parents))
    for (const o of Object.values(t.parents))
    for (const t of Object.values(o.parents)) e.add(t);
    return e
}
refreshBoundInternal() {

    const e = this.boundInternal;
    e.reset(),
    e.appendPoint(this)
}
onFieldChanged(e, t, o) {

    ["x",
        "y"].includes(e)  &&  this.dirtyGeometry(),
    super.onFieldChanged(e, t, o)
}
}
i([(0, r.EntityField)()], l.prototype, "x", void 0),
i([(0, r.EntityField)()], l.prototype, "y", void 0),
i([(0, r.EntityField)()], l.prototype, "isbackground", void 0),
t.Point2d = l,
n.Entity.registerClass(HSConstants.ModelClass.Point2D, l)
}
