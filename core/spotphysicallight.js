/**
 * Module: SpotPhysicalLight
 * Original ID: 42922
 * Exports: SpotPhysicalLight_IO, SpotPhysicalLight, XRotation, YRotation, ZRotation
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
t.SpotPhysicalLight_IO = t.SpotPhysicalLight = void 0;
const n = o(75089),
r = o(3577),
a = o(24567),
s = o(97842),
l = o(49604),
c = o(41861);
class d extends n.SpotLight_IO {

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
i.name = t.name,
i.__contentID = t.contentID,
i.__topView = t.topView
}
}
t.SpotPhysicalLight_IO = d;
class h extends n.SpotLight {

    constructor(e = "", t = void 0) {

        super(e, t),
        this._iesMatrixCache = new THREE.Matrix4,
        this.type = r.LightTypeEnum.SpotPhysicalLight
    }
static create(e) {

    const t = new h;
    t.reset(),
    t.XRotation = 0;
    const o = e ? e.dirX : 0,
    i = e ? e.dirY : 0,
    n = e ? e.dirZ : 0,
    r = new THREE.Vector3(o, 0, n);
    t.YRotation = GeLib.VectorUtils.angleToIn2PI(r, new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 1, 0));
    const a = new THREE.Vector3(o, i, 0);
    return t.ZRotation = GeLib.VectorUtils.angleToIn2PI(a, new THREE.Vector3(0, -1, 0), new THREE.Vector3(0, 0, 1)),
    t
}
isVirtual() {

    return !1
}
hasAreaSize() {

    return !0
}
get iesConfig() {

    var e;
    if (!this._iesConfig  &&  (this.attachRealLight(), this._iesConfig = [], this.content  &&  (null   == =  (e = this.content.metadata)  ||  void 0   == =  e ? void 0 : e.extension))) {

        const e = this.content.metadata.extension.objInfo.lights;
        null  ==  e  ||  e.forEach((e => {

            e.targetDir  &&  this._iesConfig.push(e)
        }))
}
return this._iesConfig
}
reset() {

    super.reset();
    const e = this;
    e.__IES = void 0,
    e.__iesUrl = void 0,
    e.__isPublicIES = !0,
    e.__contentID = void 0,
    e.__topView = "",
    e.name = [],
    this._iesConfig = void 0
}
getIO() {

    return d.instance()
}
getIesPosition(e) {

    this.attachRealLight();
    const t = this.content,
    o = new THREE.Vector3(0, -Math.abs(t.ZSize / 2), 0);
    return e.position  &&  (o.x  +=  e.position.x / 100, o.y  +=  e.position.z / 100, o.z  +=  e.position.y / 100),
    this._iesMatrixCache.identity(),
    this._iesMatrixCache.compose(new THREE.Vector3(t.x, t.z + Math.abs(t.ZSize / 2), -t.y), (new THREE.Quaternion).setFromEuler(new l.Euler(-t.XRotation * Math.PI / 180, -t.ZRotation * Math.PI / 180, t.YRotation * Math.PI / 180, "XZY")), new THREE.Vector3(t.XScale, t.ZScale, t.YScale)),
    o.applyMatrix4(this._iesMatrixCache).toArray()
}
getIesDir(e, t = !0) {

    const o = this.getIesPosition(e),
    i = new THREE.Vector3(this.XTarget - o[0], this.ZTarget - o[1], -this.YTarget - o[2]);
    return t  &&  i.normalize(),
    i
}
getRenderParameters() {

    const e = this.getInitialIntensity();
    let t;
    return this.targetEnabled  &&  this.iesConfig  &&  (1   == =  this.iesConfig.length ? t = [{

            name: this.iesConfig[0].name,
            targetDir: this.getIesDir(this.iesConfig[0]).toArray()
        }] : c.Logger.console.warn("Not support multi IES yet.")),
Object.assign(Object.assign({
}, super.getRenderParameters()), {

temperature: this.getTemperature(),
intensity: this.intensity,
entityId: this.contentID,
IES: this.IES,
iesUrl: this.iesUrl,
isPublicIES: this.isPublicIES,
XRotation: this.XRotation,
YRotation: this.YRotation,
ZRotation: this.ZRotation,
close: this.close,
rgb: this.rgb,
affectSpecular: this.affectSpecular,
intensityScale: 0  ! ==   e ? this.intensity / e : 1,
iesRotations: t
})
}
refreshBoundInternal() {

    const e = {

        x: 0,
        y: 0
    },
[t,
    o] = [.3,
    .3],
i = this.boundInternal;
i.reset();
const n = HSCore.Util.Math.Vec2.fromCoordinate(this),
r = HSCore.Util.Math.rotatePointCW(e, {

    x: -t / 2,
    y: o / 2
}, this.ZRotation).add(this),
a = HSCore.Util.Math.rotatePointCW(e, {

    x: t / 2,
    y: o / 2
}, this.ZRotation).add(this);
this.outline[0] = r,
this.outline[1] = a,
this.outline[2] = {

    x: 2 * n.x - r.x,
    y: 2 * n.y - r.y
},
this.outline[3] = {

    x: 2 * n.x - a.x,
    y: 2 * n.y - a.y
};
for (let e = 0; e < 4; ++e) i.appendPoint(this.outline[e])
}
updateRotationToTarget() {

    return !1
}
getBoundingData() {

    return c.Logger.logger("HSCore.Model.Light").warning("Bounding not support for physical light."),
    super.getBoundingData()
}
}
i([(0, s.EntityField)()], h.prototype, "topView", void 0),
t.SpotPhysicalLight = h,
a.Entity.registerClass(HSConstants.ModelClass.NgSpotPhysicalLight, h)
}
