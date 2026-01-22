/**
 * Module: VirtualAreaLight
 * Original ID: 5543
 * Exports: VirtualAreaLight_IO, VirtualAreaLight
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
t.VirtualAreaLight_IO = t.VirtualAreaLight = void 0;
const n = o(81334),
r = o(24567),
a = o(97842),
s = o(51976);
class l extends n.DirectionLight_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.width = e.width,
    r.height = e.height,
    r.double_flat = e.double_flat,
    r.renderVisible = e.renderVisible,
    t  &&  t(n, e),
    n
}
load(e, t, o = {
}) {

super.load(e, t, o);
const i = e;
i.__width = t.width,
i.__height = t.height,
i.__double_flat = t.double_flat,
i.__renderVisible = !!t.renderVisible
}
}
t.VirtualAreaLight_IO = l;
class c extends n.DirectionLight {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.width = 1,
        this.height = 1,
        this.double_flat = !1,
        this.renderVisible = !1
    }
static create() {

    const e = new c;
    return e.reset(),
    e
}
reset() {

    super.reset(),
    this.double_flat = !1,
    this.renderVisible = !1
}
getIO() {

    return l.instance()
}
constructPath(e) {

    return []
}
refreshBoundInternal() {

    const e = this.boundInternal;
    e.reset();
    const t = HSCore.Util.Math.Vec2.fromCoordinate(this),
    o = new THREE.Euler(-THREE.Math.degToRad(this.XRotation), -THREE.Math.degToRad(this.YRotation), -THREE.Math.degToRad(this.ZRotation), "XYZ"),
    i = (new THREE.Quaternion).setFromEuler(o),
    n = this.width / 2,
    r = this.height / 2,
    a = [new THREE.Vector3(-n, -r, 0).applyQuaternion(i),
        new THREE.Vector3(n, -r, 0).applyQuaternion(i),
        new THREE.Vector3(n, r, 0).applyQuaternion(i),
        new THREE.Vector3(-n, r, 0).applyQuaternion(i)];
    let l = a[0].x,
    c = a[0].x,
    d = a[0].y,
    h = a[0].y,
    u = a[0].z,
    g = a[0].z;
    for (let e = 1; e < 4; ++e) l = Math.min(l, a[e].x),
    c = Math.max(c, a[e].x),
    d = Math.min(d, a[e].y),
    h = Math.max(h, a[e].y),
    u = Math.max(u, a[e].z),
    g = Math.max(g, a[e].z);
    const p = (.1 - (c - l)) / 2;
    p > 0  &&  (c  +=  p, l  -=  p);
    const f = (.1 - (h - d)) / 2;
    f > 0  &&  (h  +=  f, d  -=  f),
    e.appendBound(new s.BrepBound(l + t.x, d + t.y, c - l, h - d)),
    this.XSize = c - l,
    this.YSize = h - d,
    this.ZSize = g - u
}
getArea() {

    return this.height * this.width
}
hasAreaSize() {

    return !0
}
getRenderParameters() {

    const e = HSCore.Util.Layer.getEntityBaseHeight(this);
    return Object.assign(Object.assign({
    }, super.getRenderParameters()), {

    temperature: this.getTemperature(),
    intensity: this.intensity * this.getArea(),
    x: this.x,
    y: this.y,
    z: this.z + e,
    double_flat: this.double_flat,
    width: this.width,
    height: this.height,
    skylightPortal: this.skylightPortal,
    rgb: this.rgb,
    affectSpecular: this.affectSpecular,
    close: this.close,
    sourceContentType: this.sourceContentType,
    renderVisible: this.renderVisible
})
}
onFieldChanged(e, t, o) {

    var i;
    this.dirty(),
    "width"  ! ==   e  &&  "height"  ! ==   e  ||  (this.dirtyPosition(), null   == =  (i = this.group)  ||  void 0   == =  i  ||  i.dirtyPosition()),
    super.onFieldChanged(e, t, o)
}
getBoundingData() {

    const {

        x: e,
        y: t,
        z: o,
        width: i,
        height: n,
        XRotation: r,
        YRotation: a,
        ZRotation: s
    } = this;
return {

    x: e,
    y: t,
    z: o,
    size: {

        width: i,
        height: n
    },
rotation: {

    XRotation: r,
    YRotation: a,
    ZRotation: s
}
}
}
}
i([(0, a.EntityField)()], c.prototype, "width", void 0),
i([(0, a.EntityField)()], c.prototype, "height", void 0),
i([(0, a.EntityField)()], c.prototype, "double_flat", void 0),
i([(0, a.EntityField)()], c.prototype, "renderVisible", void 0),
t.VirtualAreaLight = c,
r.Entity.registerClass(HSConstants.ModelClass.NgFlatLight, c)
}
