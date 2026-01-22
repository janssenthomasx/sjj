/**
 * Module: SunPath
 * Original ID: 73751
 * Exports: SunPath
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
t.SunPath = void 0;
const n = o(97842),
r = o(24567);
class a extends r.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.verticalAngle = 0,
        this.horizontalAngle = 0,
        this.targetOffsetX = 0,
        this.targetOffsetY = 0,
        this.sunPosX = 0,
        this.sunPosY = 0,
        this._roomCenter = [0,
            0],
        this._radius = 1,
        this._targetMaxRadius = .9
    }
static create(e = "", t) {

    return new a(e, t)
}
getTargetRadius() {

    return this._targetMaxRadius
}
getSunOrbitRadius() {

    return this._radius
}
relocateSunPos() {

    this.clearOffset();
    const e = this.getSunOrbitRadius(),
    t = (this.horizontalAngle  ||  0) % 360 * Math.PI / 180;
    this.sunPosX = this._roomCenter[0] + e * Math.cos(t),
    this.sunPosY = this._roomCenter[1] - e * Math.sin(t)
}
clearOffset() {

    this.targetOffsetX = 0,
    this.targetOffsetY = 0
}
getCenter() {

    return this._roomCenter
}
updateRoomInfo(e) {

    const t = e.scene,
    {

        left: o,
        top: i,
        width: n,
        height: r
    } = t.bound;
this._roomCenter = [o + n / 2,
    i + r / 2],
this.targetOffsetX = 0,
this.targetOffsetY = 0,
this._radius = Math.sqrt(Math.pow(n, 2) + Math.pow(r, 2)) / 2 * 1.1,
this._targetMaxRadius = Math.max(0, this._radius - .1)
}
}
i([(0, n.EntityField)()], a.prototype, "verticalAngle", void 0),
i([(0, n.EntityField)()], a.prototype, "horizontalAngle", void 0),
i([(0, n.EntityField)()], a.prototype, "targetOffsetX", void 0),
i([(0, n.EntityField)()], a.prototype, "targetOffsetY", void 0),
i([(0, n.EntityField)()], a.prototype, "sunPosX", void 0),
i([(0, n.EntityField)()], a.prototype, "sunPosY", void 0),
t.SunPath = a
}
