/**
 * Module: Unit
 * Original ID: 121
 * Exports: UnitConvertion, Unit
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UnitConvertion = t.Unit = void 0;
var r,
i = n(83);
function o() {

    this.defaultDigits = new Map([[r.Millimeters, 1], [r.Centimeters, 2], [r.Inches, 4]]),
    this.lengthConvertion = new Map([[r.Millimeters, 1], [r.Centimeters, .1], [r.Inches, 1 / 25.4]]),
    this.areaConvertion = new Map([[r.Millimeters, 1e-6], [r.Centimeters, 1e-6], [r.Inches, 1 / (7741.92 * 12)]])
}
(n = r = t.Unit  ||  (t.Unit = {
})).Millimeters = "Millimeters",
n.Centimeters = "Centimeters",
n.Inches = "Inches",
Object.defineProperty(o, "Ins", {

    get: function() {

        return o._ins = o._ins ? o._ins : new o
    },
enumerable: !1,
configurable: !0
}),
o.prototype.lengthForOutput = function(e) {

    if (i.DrawParams.Ins.unitDigits < 0  ||  6 < i.DrawParams.Ins.unitDigits)
    throw new Error("digits not support");
    var t = Math.pow(10, i.DrawParams.Ins.unitDigits);
    e  *=  this.lengthConvertion.get(i.DrawParams.Ins.unit);
    return Math.round(e * t) / t
}
,
o.prototype.area = function(e) {

    return e * this.areaConvertion.get(i.DrawParams.Ins.unit)
}
,
o.prototype.length = function(e) {

    return e * this.lengthConvertion.get(i.DrawParams.Ins.unit)
}
,
o.prototype.unitlessLength = function(e) {

    return e / this.lengthConvertion.get(i.DrawParams.Ins.unit)
}
,
o.prototype.unitlessArea = function(e) {

    return e / this.areaConvertion.get(i.DrawParams.Ins.unit)
}
,
n = o,
t.UnitConvertion = n
}
