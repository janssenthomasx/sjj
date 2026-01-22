/**
 * Module: GuideLine2d_IO
 * Original ID: 45793
 * Exports: GuideLine2d, GuideLine2d_IO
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
t.GuideLine2d = t.GuideLine2d_IO = void 0;
const n = o(24567),
r = o(97842),
a = o(23005),
s = o(55256),
l = o(59145);
class c extends n.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i);
    return n[0].ln = [e.__start.id,
        e.__end.id],
    t  &&  t(n, e),
    n
}
load(e, t, o = {
}) {

super.load(e, t, o),
null  !=  t.ln  &&  (e.__start = n.Entity.loadFromDumpById(t.ln[0], o), e.__end = n.Entity.loadFromDumpById(t.ln[1], o), e.addChild(e.__start), e.addChild(e.__end))
}
}
t.GuideLine2d_IO = c;
class d extends n.Entity {

    get points() {

        return [this.start,
            this.end]
    }
get direction() {

    return l.Vec2.fromCoordinate(this.__end).subtract(this.__start)
}
get from() {

    return this.start
}
set from(e) {

    this.start = e
}
get to() {

    return this.end
}
set to(e) {

    this.end = e
}
static create(e, t) {

    const o = new d,
    i = new s.Line2d(e, t),
    n = i.getLength() < 1e6 ? i.toInfiniteLine() : i,
    r = n.getStartPt(),
    l = n.getEndPt(),
    c = a.Point2d.create(r.x, r.y),
    h = a.Point2d.create(l.x, l.y);
    return o.__start = c,
    o.__end = h,
    o.addChild(c),
    o.addChild(h),
    o
}
_setStart(e) {

    const t = this.__start;
    t  &&  t  ! ==   this.__end  &&  this.removeChild(t, !0, !1),
    this.__start = e,
    e  &&  this.addChild(e)
}
_setEnd(e) {

    const t = this.__end;
    t  &&  t  ! ==   this.__start  &&  this.removeChild(t, !0, !1),
    this.__end = e,
    e  &&  this.addChild(e)
}
verify() {

    return this.__start instanceof HSCore.Model.Point2d  &&  this.hasChild(this.__start) ? !!(this.__end instanceof HSCore.Model.Point2d  &&  this.hasChild(this.__end))  ||  (log.error(`${
        this.tag
    }: invalid end.`, "HSCore.Verify.Error", !0), !1) : (log.error(`${
    this.tag
}: invalid start.`, "HSCore.Verify.Error", !0), !1)
}
getIO() {

    return c.instance()
}
onFieldChanged(e, t, o) {

    ["start",
        "end"].includes(e)  &&  this.dirtyGeometry(),
    super.onFieldChanged(e, t, o)
}
}
i([(0, r.EntityField)({

        partialSet(e) {

            this._setStart(e)
        }
})], d.prototype, "start", void 0),
i([(0, r.EntityField)({

        partialSet(e) {

            this._setEnd(e)
        }
})], d.prototype, "end", void 0),
t.GuideLine2d = d,
n.Entity.registerClass(HSConstants.ModelClass.GuideLine2d, d)
}
