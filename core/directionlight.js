/**
 * Module: DirectionLight
 * Original ID: 81334
 * Exports: DirectionLight_IO, DirectionLight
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
t.DirectionLight_IO = t.DirectionLight = void 0;
const n = o(3577),
r = o(24567),
a = o(59145),
s = o(97842);
class l extends n.Light_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return e.XRotation  &&  (r.XRotation = e.XRotation),
    e.YRotation  &&  (r.YRotation = e.YRotation),
    e.ZRotation  &&  (r.ZRotation = e.ZRotation),
    e.targetEnabled  &&  (r.targetEnabled = e.targetEnabled),
    e.targetEnabled  &&  (r.XTarget = e.XTarget, r.YTarget = e.YTarget, r.ZTarget = e.ZTarget),
    t  &&  t(n, e),
    n
}
load(e, t, o = {
}) {

super.load(e, t, o);
const i = e;
i.__XRotation = t.XRotation  ||  0,
i.__YRotation = t.YRotation  ||  0,
i.__ZRotation = t.ZRotation  ||  0,
i.__rotation = e.ZRotation,
i.__targetEnabled = t.targetEnabled  ||  !1,
i.__targetEnabled  &&  (i.__XTarget = t.XTarget, i.__YTarget = t.YTarget, i.__ZTarget = t.ZTarget)
}
}

function c(e, t) {

    const o = (0, s.isValidNumber)(e),
    i = (0, s.isValidNumber)(t);
    return !o  &&  !i  ||  !(!o  ||  !i)  &&  (0, a.nearlyEquals)(e, t)
}
t.DirectionLight_IO = l;
class d extends n.Light {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.XRotation = 0,
        this.YRotation = 0,
        this.ZRotation = 0,
        this.__rotation = 0,
        this.targetEnabled = !1,
        this.XTarget = NaN,
        this.YTarget = NaN,
        this.ZTarget = NaN
    }
reset() {

    super.reset(),
    this.XRotation = 0,
    this.YRotation = 0,
    this.ZRotation = 0,
    this.resetTarget()
}
isTargetValid() {

    return (0, s.isValidNumber)(this.XTarget)  &&  (0, s.isValidNumber)(this.YTarget)  &&  (0, s.isValidNumber)(this.ZTarget)
}
isVirtual() {

    return !0
}
resetTarget() {

    this.targetEnabled = !1,
    this.XTarget = NaN,
    this.YTarget = NaN,
    this.ZTarget = NaN
}
mirror(e, t) {

    this.XRotation = -this.XRotation,
    this.YRotation = -this.YRotation;
    const o = t ? -this.ZRotation : Math.PI - this.ZRotation;
    this.ZRotation = o,
    super.mirror(e, t)
}
getRenderParameters() {

    return Object.assign(Object.assign({
    }, super.getRenderParameters()), {

    XRotation: this.XRotation,
    YRotation: this.YRotation,
    ZRotation: this.ZRotation
})
}
getIO() {

    return l.instance()
}
updateRotationToTarget() {

    if (!this.targetEnabled) return;
    const e = new THREE.Vector3(this.XTarget - this.x, this.YTarget - this.y, this.ZTarget - this.z).normalize(),
    t = new THREE.Vector3(0, 0, -1),
    o = (new THREE.Quaternion).setFromUnitVectors(t, e),
    i = (new THREE.Euler).setFromQuaternion(o, "XYZ");
    this.XRotation = THREE.Math.radToDeg(-i.x),
    this.YRotation = THREE.Math.radToDeg(-i.y)
}
onFieldChanged(e, t, o) {

    "rotation"   == =  e  &&  (this.ZRotation = o),
    ["XRotation",
        "YRotation",
        "ZRotation"].includes(e)  &&  (this._boundDirty = !0, this.dirtyGeometry()),
    super.onFieldChanged(e, t, o)
}
}
i([(0, s.EntityField)()], d.prototype, "XRotation", void 0),
i([(0, s.EntityField)()], d.prototype, "YRotation", void 0),
i([(0, s.EntityField)()], d.prototype, "ZRotation", void 0),
i([(0, s.EntityField)()], d.prototype, "targetEnabled", void 0),
i([(0, s.EntityField)({

        binaryEqual: c
    })], d.prototype, "XTarget", void 0),
i([(0, s.EntityField)({

        binaryEqual: c
    })], d.prototype, "YTarget", void 0),
i([(0, s.EntityField)({

        binaryEqual: c
    })], d.prototype, "ZTarget", void 0),
t.DirectionLight = d,
r.Entity.registerClass(HSConstants.ModelClass.NgDirectionLight, d)
}
