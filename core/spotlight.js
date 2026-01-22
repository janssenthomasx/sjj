/**
 * Module: SpotLight
 * Original ID: 75089
 * Exports: SpotLight_IO, SpotLight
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
t.SpotLight_IO = t.SpotLight = void 0;
const n = o(81334),
r = o(3577),
a = o(24567),
s = o(51976),
l = o(97842),
c = .3,
d = -.15,
h = -.5;
class u extends n.DirectionLight_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.IES = e.IES,
    r.iesUrl = e.iesUrl,
    r.isPublicIES = e.isPublicIES,
    r.extractSourceId = e.extractSourceId,
    t  &&  t(n, e),
    n
}
load(e, t, o = {
}) {

super.load(e, t, o);
const i = e;
i.__IES = t.IES,
i.__iesUrl = t.iesUrl,
i.__isPublicIES = t.isPublicIES,
i.__extractSourceId = t.extractSourceId,
(void 0  ! ==   e.XSize  &&  e.XSize < c  ||  void 0  ! ==   e.YSize  &&  e.YSize < c)  &&  (e.XSize = c, e.YSize = c)
}
}
t.SpotLight_IO = u;
class g extends n.DirectionLight {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.type = r.LightTypeEnum.SpotLight
    }
static create() {

    const e = new g;
    return e.reset(),
    e
}
reset() {

    super.reset(),
    this.IES = HSConstants.RenderLight.SPOT_LIGHT_NUM_1,
    this.iesUrl = "",
    this.isPublicIES = !0,
    this.XSize = c,
    this.YSize = c
}
getIO() {

    return u.instance()
}
refreshBoundInternal() {

    const e = this.boundInternal;
    e.reset();
    const t = new THREE.Euler(-THREE.Math.degToRad(this.XRotation), -THREE.Math.degToRad(this.YRotation), -THREE.Math.degToRad(this.ZRotation), "XYZ"),
    o = (new THREE.Quaternion).setFromEuler(t),
    i = .15,
    n = .25,
    r = [new THREE.Vector3(-.15, -.15, d).applyQuaternion(o),
        new THREE.Vector3(i, -.15, d).applyQuaternion(o),
        new THREE.Vector3(i, i, d).applyQuaternion(o),
        new THREE.Vector3(-.15, i, d).applyQuaternion(o),
        new THREE.Vector3(-.25, -.25, h).applyQuaternion(o),
        new THREE.Vector3(n, -.25, h).applyQuaternion(o),
        new THREE.Vector3(n, n, h).applyQuaternion(o),
        new THREE.Vector3(-.25, n, h).applyQuaternion(o)];
    let a = r[0].x,
    l = r[0].x,
    c = r[0].y,
    u = r[0].y;
    for (let e = 1; e < 8; ++e) a = Math.min(a, r[e].x),
    l = Math.max(l, r[e].x),
    c = Math.min(c, r[e].y),
    u = Math.max(u, r[e].y);
    const g = HSCore.Util.Math.Vec2.fromCoordinate(this);
    e.appendBound(new s.BrepBound(a + g.x, c + g.y, l - a, u - c))
}
getRenderParameters() {

    const e = HSCore.Util.Layer.getEntityBaseHeight(this);
    return Object.assign(Object.assign({
    }, super.getRenderParameters()), {

    temperature: this.getTemperature(),
    intensity: this.intensity,
    x: this.x,
    y: this.y,
    z: this.z + e,
    IES: this.IES,
    iesUrl: this.iesUrl,
    isPublicIES: this.isPublicIES,
    rgb: this.rgb,
    affectSpecular: this.affectSpecular,
    close: this.close,
    sourceContentType: this.sourceContentType
})
}
getFriendlyIndexGroup() {

    if (this.iesUrl) {

        const e = g.INNER_IES.find((e => this.iesUrl.endsWith(e)));
        if (e) return e
    }
return this.iesUrl  ||  this.IES  ||  "default"
}
onFieldChanged(e, t, o) {

    super.onFieldChanged(e, t, o),
    this.owner  &&  ("iesUrl"   == =  e  ||  "IES"   == =  e  &&  !this.iesUrl)  &&  this.owner.changeFriendlyIndex(this, t)
}
}
g.INNER_IES = [HSConstants.RenderLight.SPOT_LIGHT_NUM_1,
    HSConstants.RenderLight.SPOT_LIGHT_NUM_2,
    HSConstants.RenderLight.SPOT_LIGHT_NUM_3,
    HSConstants.RenderLight.SPOT_LIGHT_NUM_4,
    HSConstants.RenderLight.SPOT_LIGHT_NUM_5,
    HSConstants.RenderLight.SPOT_LIGHT_NUM_6,
    HSConstants.RenderLight.SPOT_LIGHT_NUM_7,
    HSConstants.RenderLight.SPOT_LIGHT_NUM_8,
    HSConstants.RenderLight.SPOT_LIGHT_NUM_9,
    HSConstants.RenderLight.SPOT_LIGHT_NUM_10,
    HSConstants.RenderLight.SPOT_LIGHT_NUM_11,
    HSConstants.RenderLight.SPOT_LIGHT_NUM_12,
    HSConstants.RenderLight.SPOT_LIGHT_NUM_13,
    HSConstants.RenderLight.SPOT_LIGHT_NUM_14,
    HSConstants.RenderLight.SPOT_LIGHT_NUM_15,
    HSConstants.RenderLight.FILL_LIGHT_NUM_1,
    HSConstants.RenderLight.FILL_LIGHT_NUM_2,
    HSConstants.RenderLight.FILL_LIGHT_NUM_3,
    HSConstants.RenderLight.FILL_LIGHT_NUM_4,
    HSConstants.RenderLight.FILL_LIGHT_NUM_5,
    HSConstants.RenderLight.FILL_LIGHT_NUM_6,
    HSConstants.RenderLight.FILL_LIGHT_NUM_7],
i([(0, l.EntityField)()], g.prototype, "extractSourceId", void 0),
t.SpotLight = g,
a.Entity.registerClass(HSConstants.ModelClass.NgSpotLight, g)
}
