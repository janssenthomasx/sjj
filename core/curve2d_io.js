/**
 * Module: Curve2d_IO
 * Original ID: 46088
 * Exports: Curve2d, Curve2d_IO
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
t.Curve2d = t.Curve2d_IO = void 0;
const n = o(24567),
r = o(97842),
a = o(41861);
class s extends n.Entity_IO {

    static instance() {

        return s._Curve2d_IO_instance  ||  (s._Curve2d_IO_instance = new s),
        s._Curve2d_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
r = n[0];
return e.isbackground  &&  (r.isbk = e.isbackground),
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

super.load(e, t, o),
e.__isbackground = null  ==  t.isbk ? !!t.isbackground : !!t.isbk
}
}
t.Curve2d_IO = s;
class l extends n.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.__isbackground = !1
    }
get from() {

    return this.start
}
get to() {

    return this.end
}
get direction() {

}
get key() {

    return ""
}
toTHREECurve() {

    a.Logger.console.error("Curve2d toTHREECurve() should not be called!")
}
createSubCurve(e, t) {

    return null
}
isBackground() {

    return this.isbackground
}
getIO() {

    return s.instance()
}
getOuterWires() {

    return Object.values(this.parents).filter((e => e.isOuter()))
}
get threeCurve() {

    return DEBUG  &&  a.Logger.console.warn("use toTHREECurve() instead."),
    this.toTHREECurve()
}
getPolygons() {

    const e = new Set;
    for (const t of Object.values(this.parents))
    for (const o of Object.values(t.parents)) e.add(o);
    return e
}
onChildDirty(e, t) {

    this.dirtyGeometry(),
    super.onChildDirty(e, t)
}
verify() {

    const e = Object.values(this.parents).filter((e => e instanceof HSCore.Model.Wire));
    return e.length < 1 ? (log.error(`${
        this.tag
    } has no parents.`, "HSCore.Verify.Error", !0), !1) : (e.length > 2  &&  a.Logger.console.warn(`${
    this.tag
} has ${
e.length
} parents.`), super.verify())
}
getArcPoints(e, t) {

    return HSCore.Util.Geometry.getArcPoints(e, t)
}
}
i([(0, r.EntityField)()], l.prototype, "isbackground", void 0),
t.Curve2d = l,
n.Entity.registerClass(HSConstants.ModelClass.Curve2d, l)
}
