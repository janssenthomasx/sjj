/**
 * Module: AuxiliaryLine
 * Original ID: 60812
 * Exports: AuxiliaryLineFlagEnum, AuxiliaryLine_IO, AuxiliaryLine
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
t.AuxiliaryLineFlagEnum = t.AuxiliaryLine_IO = t.AuxiliaryLine = void 0;
const n = o(55256),
r = o(97842),
a = o(24567);
t.AuxiliaryLineFlagEnum = {

    active: 256
};
class s extends a.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i);
    return n[0].line = e.line.dump(),
    t  &&  t(n, e),
    n
}
load(e, t, o) {

    super.load(e, t, o),
    e.line = n.Loader.load(t.line)
}
}
t.AuxiliaryLine_IO = s;
class l extends a.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.line = new n.Line2d
    }
static create(e) {

    const t = new l;
    return e  &&  (t.line = e.clone(), t.line.extendDouble(100)),
    t
}
mirror(e) {

    this.line = this.line.clone().transformed(e.matrix3),
    this.dirtyGeometry()
}
translate(e) {

    this.line = this.line.clone().translate(e),
    this.dirtyGeometry()
}
getIO() {

    return s.instance()
}
}
i([(0, r.EntityField)()], l.prototype, "line", void 0),
t.AuxiliaryLine = l,
a.Entity.registerClass(HSConstants.ModelClass.AuxiliaryLine, l)
}
