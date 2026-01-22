/**
 * Module: Mitre
 * Original ID: 64741
 * Exports: Mitre_IO, Mitre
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
t.Mitre_IO = t.Mitre = void 0;
const n = o(8302),
r = o(14502),
a = o(24567),
s = o(97842),
l = o(98790);
class c extends n.WallMolding_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i);
    return n[0].relatedFaceIds = e.relatedFaceIds,
    t  &&  t(n, e),
    n
}
load(e, t, o) {

    super.load(e, t, o),
    e.relatedFaceIds = t.relatedFaceIds
}
}
t.Mitre_IO = c;
class d extends n.WallMolding {

    constructor(e = "", t) {

        super(e, t),
        this.type = r.MoldingTypeEnum.Mitre,
        this.relatedFaceIds = []
    }
get face1() {

    if (2  ! ==   this.relatedFaceIds.length) return;
    const e = this.parent,
    t = this.relatedFaceIds[0];
    return e.faces[t]
}
get face2() {

    if (2  ! ==   this.relatedFaceIds.length) return;
    const e = this.parent,
    t = this.relatedFaceIds[1];
    return e.faces[t]
}
get face1normal() {

    const e = this.face1;
    if (!e) return;
    const t = this.sweepPaths;
    if (0   == =  t.length) return;
    const o = t[0].getStartPt();
    return e.surfaceObj.getNormal(o).normalized()
}
get face2normal() {

    const e = this.face2;
    if (!e) return;
    const t = this.sweepPaths;
    if (0   == =  t.length) return;
    const o = t[0].getStartPt();
    return e.surfaceObj.getNormal(o).normalized()
}
get sweepPaths() {

    return this.face1  &&  this.face2 ? l.FaceUtil.calcVertPositiveCorner(this.face1, this.face2).flat() : []
}
get verticalLine() {

    if (!this.face1  ||  !this.face2) return;
    const e = this.sweepPaths;
    if (0   == =  e.length) return;
    const t = e[0].getStartTangent(),
    o = this.face1normal,
    i = this.face2normal;
    if (!o  ||  !i) return;
    const n = t.cross(o).normalized(),
    r = t.cross(i).normalized();
    return n.isSameDirection(i)  &&  n.cross(t).isSameDirection(o.reversed()) ? n : n.reversed().isSameDirection(i)  &&  n.reversed().cross(t).isSameDirection(o.reversed()) ? n.reversed() : r.isSameDirection(o)  &&  r.cross(t).isSameDirection(i.reversed()) ? r : r.reversed().isSameDirection(o)  &&  r.reversed().cross(t).isSameDirection(i.reversed()) ? r.reversed() : n
}
getIO() {

    return c.instance()
}
clone() {

    const e = new d;
    return e._copyFrom(this),
    e
}
}
i([(0, s.EntityField)()], d.prototype, "relatedFaceIds", void 0),
t.Mitre = d,
a.Entity.registerClass(HSConstants.ModelClass.Mitre, d)
}
