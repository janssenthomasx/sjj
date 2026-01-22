/**
 * Module: AttenuatedSpotLight
 * Original ID: 89012
 * Exports: AttenuatedSpotLight_IO, AttenuatedSpotLight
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
t.AttenuatedSpotLight_IO = t.AttenuatedSpotLight = void 0;
const n = o(75089),
r = o(3577),
a = o(24567),
s = o(97842);
class l extends n.SpotLight_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.IES = "",
    r.nearAttenuationStart = e.nearAttenuationStart,
    r.nearAttenuationEnd = e.nearAttenuationEnd,
    r.farAttenuationStart = e.farAttenuationStart,
    r.farAttenuationEnd = e.farAttenuationEnd,
    r.hotspotAngle = e.hotspotAngle,
    r.falloffAngle = e.falloffAngle,
    t  &&  t(n, e),
    n
}
load(e, t, o = {
}) {

super.load(e, t, o),
e.__IES = void 0,
e.nearAttenuationStart = t.nearAttenuationStart,
e.nearAttenuationEnd = t.nearAttenuationEnd,
e.farAttenuationStart = t.farAttenuationStart,
e.farAttenuationEnd = t.farAttenuationEnd,
e.hotspotAngle = t.hotspotAngle,
e.falloffAngle = t.falloffAngle
}
}
t.AttenuatedSpotLight_IO = l;
class c extends n.SpotLight {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.nearAttenuationStart = c.DefaultNearStart,
        this.nearAttenuationEnd = c.DefaultNearEnd,
        this.farAttenuationStart = c.DefaultFarStart,
        this.farAttenuationEnd = c.DefaultFarEnd,
        this.hotspotAngle = c.DefaultHotspot,
        this.falloffAngle = c.DefaultFallOff,
        this.type = r.LightTypeEnum.AttenuatedSpotLight
    }
static create() {

    const e = new c;
    return e.reset(),
    e
}
reset() {

    super.reset(),
    this.IES = "",
    this.nearAttenuationStart = c.DefaultNearStart,
    this.nearAttenuationEnd = c.DefaultNearEnd,
    this.farAttenuationStart = c.DefaultFarStart,
    this.farAttenuationEnd = c.DefaultFarEnd,
    this.hotspotAngle = c.DefaultHotspot,
    this.falloffAngle = c.DefaultFallOff
}
getIO() {

    return l.instance()
}
getRenderParameters() {

    return Object.assign(Object.assign({
    }, super.getRenderParameters()), {

    nearAttenuationStart: this.nearAttenuationStart,
    nearAttenuationEnd: this.nearAttenuationEnd,
    farAttenuationStart: this.farAttenuationStart,
    farAttenuationEnd: this.farAttenuationEnd,
    hotspotAngle: this.hotspotAngle,
    falloffAngle: this.falloffAngle
})
}
onFieldChanged(e, t, o) {

    "IES"  ! ==   e  &&  super.onFieldChanged(e, t, o)
}
}
c.RangeMin = 0,
c.RangeMax = 5,
c.DefaultNearStart = 0,
c.DefaultNearEnd = .5,
c.DefaultFarStart = 2,
c.DefaultFarEnd = 3,
c.AngleMin = 0,
c.AngleMax = 179,
c.DefaultHotspot = 45,
c.DefaultFallOff = 72,
i([(0, s.EntityField)()], c.prototype, "nearAttenuationStart", void 0),
i([(0, s.EntityField)()], c.prototype, "nearAttenuationEnd", void 0),
i([(0, s.EntityField)()], c.prototype, "farAttenuationStart", void 0),
i([(0, s.EntityField)()], c.prototype, "farAttenuationEnd", void 0),
i([(0, s.EntityField)()], c.prototype, "hotspotAngle", void 0),
i([(0, s.EntityField)()], c.prototype, "falloffAngle", void 0),
t.AttenuatedSpotLight = c,
a.Entity.registerClass(HSConstants.ModelClass.NgAttenuatedSpotLight, c)
}
