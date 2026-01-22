/**
 * Module: PhysicalLight
 * Original ID: 48146
 * Exports: PhysicalLight_IO, PhysicalLight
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
t.PhysicalLight_IO = t.PhysicalLight = void 0;
const n = o(3577),
r = o(24567),
a = o(97842),
s = o(41861);
class l extends n.Light_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.name = e.name,
    r.contentID = e.contentID,
    r.topView = e.topView,
    t  &&  t(n, e),
    n
}
load(e, t, o = {
}) {

super.load(e, t, o);
const i = e;
e.name = t.name,
i.__contentID = t.contentID,
i.__topView = t.topView
}
}
t.PhysicalLight_IO = l;
class c extends n.Light {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.type = n.LightTypeEnum.PhysicalLight
    }
static create() {

    const e = new c;
    return e.reset(),
    e
}
isVirtual() {

    return !1
}
hasAreaSize() {

    return !0
}
reset() {

    super.reset(),
    this.contentID = void 0,
    this.topView = "",
    this.name = []
}
getIO() {

    return l.instance()
}
refreshBoundInternal() {

    this.content ? this.boundInternal.copy(this.content.bound) : super.refreshBoundInternal()
}
getRenderParameters() {

    const e = super.getRenderParameters();
    e.temperature = this.getTemperature(),
    e.intensity = this.intensity,
    e.entityId = this.contentID,
    e.close = this.close,
    e.rgb = this.rgb,
    e.affectSpecular = this.affectSpecular;
    const t = this.getInitialIntensity();
    return e.intensityScale = 0  ! ==   t ? this.intensity / t : 1,
    e
}
getBoundingData() {

    return s.Logger.logger("HSCore.Model.Light").warning("Bounding not support for physical light."),
    super.getBoundingData()
}
}
i([(0, a.EntityField)()], c.prototype, "topView", void 0),
t.PhysicalLight = c,
r.Entity.registerClass(HSConstants.ModelClass.NgPhysicalLight, c)
}
