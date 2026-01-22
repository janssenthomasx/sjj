/**
 * Module: Ceiling
 * Original ID: 70190
 * Exports: Ceiling_IO, Ceiling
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
t.Ceiling_IO = t.Ceiling = void 0;
const n = o(39078),
r = o(17808),
a = o(99338),
s = o(97842),
l = o(55995),
c = o(74007);
class d extends r.Face_IO {

    load(e, t, o = {
    }, i) {

    super.load(e, t, o, i);
    const r = e;
    if (r.__divideInfo = t.divideInfo, r.__offsetHeight3D = t.offsetHeight3D, r.isSplitCeiling = !!t.isSplitCeiling, HSCore.Util.Version.isEarlierThan(o.version, "0.14")  &&  r.__material  &&  r.__material.mixpaint  &&  n.MaterialUtil.isRCP(r)) {

        const e = n.MaterialUtil.getMigrateCeilingRCPMatrix(r.__material.mixpaint);
        r.__material.mixpaint.transform(e)
    }
}
}
t.Ceiling_IO = d;
class h extends r.Face {

    constructor(e = "") {

        super(e),
        this.__offsetHeight3D = 0,
        this.signalContentAdded = new l.Signal(this),
        this.signalContentRemoved = new l.Signal(this),
        this.isSplitCeiling = !1
    }
getIO() {

    return d.instance()
}
forEachSurface(e, t) {

    e  &&  e.call(t, c.RoomSurfaceTypeEnum.floor)
}
}
i([(0, s.EntityField)()], h.prototype, "divideInfo", void 0),
i([(0, s.EntityField)({

        validate: e => (0, s.isValidNumber)(e)
    })], h.prototype, "offsetHeight3D", void 0),
t.Ceiling = h,
a.Entity.registerClass(HSConstants.ModelClass.NgCeiling, h)
}
