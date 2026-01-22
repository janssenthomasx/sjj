/**
 * Module: PointLight
 * Original ID: 70759
 * Exports: PointLight_IO, PointLight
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
t.PointLight_IO = t.PointLight = void 0;
const n = o(3577),
r = o(24567),
a = o(97842);
class s extends n.Light_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i);
    return n[0].radius = e.radius,
    t  &&  t(n, e),
    n
}
load(e, t, o = {
}) {

super.load(e, t, o);
const i = e;
i.__radius = t.radius  ||  .1,
i.__XSize = 2 * e.radius,
i.__YSize = 2 * e.radius
}
}
t.PointLight_IO = s;
class l extends n.Light {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.radius = .2,
        this.type = n.LightTypeEnum.PointLight
    }
static create() {

    const e = new l;
    return e.reset(),
    e
}
reset() {

    super.reset(),
    this.radius = .2
}
getIO() {

    return s.instance()
}
refreshBoundInternal() {

    const e = {

        x: 0,
        y: 0
    },
t = this.boundInternal;
t.reset(),
this.YSize = this.XSize = this.ZSize = 2 * this.radius;
const o = HSCore.Util.Math.Vec2.fromCoordinate(this),
i = HSCore.Util.Math.rotatePointCW(e, {

    x: -this.XSize / 2,
    y: this.XSize / 2
}, 0).add(this),
n = HSCore.Util.Math.rotatePointCW(e, {

    x: this.XSize / 2,
    y: this.XSize / 2
}, 0).add(this);
this.outline[0] = i,
this.outline[1] = n,
this.outline[2] = {

    x: 2 * o.x - i.x,
    y: 2 * o.y - i.y
},
this.outline[3] = {

    x: 2 * o.x - n.x,
    y: 2 * o.y - n.y
};
for (let e = 0; e < 4; ++e) t.appendPoint(this.outline[e])
}
getRenderParameters() {

    const e = super.getRenderParameters();
    e.temperature = this.getTemperature(),
    e.intensity = this.intensity,
    e.x = this.x,
    e.y = this.y;
    const t = HSCore.Util.Layer.getEntityBaseHeight(this);
    return e.z = this.z + t,
    e.radius = this.radius,
    e.rgb = this.rgb,
    e.affectSpecular = this.affectSpecular,
    e.close = this.close,
    e.sourceContentType = this.sourceContentType,
    e
}
onFieldChanged(e, t, o) {

    var i;
    "radius"   == =  e  &&  (this.dirtyPosition(), null   == =  (i = this.group)  ||  void 0   == =  i  ||  i.dirtyPosition()),
    super.onFieldChanged(e, t, o)
}
}
i([(0, a.EntityField)()], l.prototype, "radius", void 0),
t.PointLight = l,
r.Entity.registerClass(HSConstants.ModelClass.NgPointLight, l)
}
