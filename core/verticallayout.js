/**
 * Module: VerticalLayout
 * Original ID: 5980
 * Exports: VerticalLayout
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.VerticalLayout = void 0;
const i = o(45066),
n = o(1081),
r = o(59145),
a = o(41861);
var s;
! function (e) {

    e[e.minToMax = 0] = "minToMax",
    e[e.maxToMin = 1] = "maxToMin"
}(s  ||  (s = {
}));
class l extends i.Layout {

    constructor() {

        super(),
        this._orientation = s.maxToMin
    }
getClassName() {

    return i.LayoutModelClassName.VerticalLayout
}
clone() {

    const e = new l;
    return e.copyFrom(this),
    e
}
onParentGeomChanged(e) {

    const t = n.DiscretePolygon2d.getBound(e),
    o = this._items.slice();
    this._orientation   == =  s.maxToMin  &&  o.reverse();
    const a = t.min.x,
    c = t.max.x;
    let d = t.min.y,
    h = d;
    const u = [];
    for (const t of o)
    if (t.stretchType   == =  i.StretchType.fix) {

        const o = n.DiscretePolygon2d.getBound(t.getGeometry()),
        i = r.BoundingBox2D.isValid(o);
        i  &&  (h = o.min.y),
        u.length > 0  &&  (l.updateExpandLayoutItems(u, e, r.BoundingBox2D.create(a, c, d, h)), u.length = 0),
        i  &&  (d = o.max.y)
    } else u.push(t);
u.length > 0  &&  (h = t.max.y, l.updateExpandLayoutItems(u, e, r.BoundingBox2D.create(a, c, d, h)), u.length = 0)
}
static updateExpandLayoutItems(e, t, o) {

    if (1  ==  e.length) return void l.updateExpandLayoutItem(e[0], t, o);
    const i = [];
    let a = 0;
    for (const t of e) a  +=  n.DiscretePolygon2d.getBound(t.getGeometry()).height,
    i.push(a);
    const s = o.min.y;
    for (let n = 0; n < e.length; n++) {

        const c = i[n] * o.height / a,
        d = r.BoundingBox2D.create(o.min.x, o.max.x, s, c);
        l.updateExpandLayoutItem(e[n], t, d)
    }
}
static updateExpandLayoutItem(e, t, o) {

    if (r.BoundingBox2D.isValid(o)) {

        const i = r.BoundingBox2D.getPolygon(o),
        n = {

            operation: HSCore.Util.Collision.ClipType.inter,
            subject_fillType: HSCore.Util.Collision.PolyFillType.positive,
            clip_fillType: HSCore.Util.Collision.PolyFillType.positive
        },
    a = HSCore.Util.Collision.ClipFaces(t, [i], n);
    e.onParentGeomChanged(a)
} else DEBUG  &&  a.Logger.console.log("invalid boundingBox"),
e.onParentGeomChanged([])
}
}
t.VerticalLayout = l,
i.LayoutItem.registerClass(i.LayoutModelClassName.VerticalLayout, l)
}
