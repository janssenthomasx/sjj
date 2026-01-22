/**
 * Module: SimpleLineCreator
 * Original ID: 178
 * Exports: SimpleLineCreator
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.SimpleLineCreator = void 0;
var i = r(n(0))
,
o = n(5)
,
a = n(10);
Object.defineProperty(s, "Instance", {

    get: function() {

        return s.instance = s.instance ? s.instance : new s
    },
enumerable: !1,
configurable: !0
}),
s.prototype.create = function(e) {

    return this.slines[e]()
}
,
s.prototype.createInnerArc = function() {

    return new a.SimpleInnerArc(this.sizeConst)
}
,
s.prototype.createHalfHexagon = function() {

    return new a.SimpleHalfHexagon(this.sizeConst)
}
,
s.prototype.createWave = function() {

    var e = 1.25 * this.sizeConst
    ,
    t = Math.PI / 6;
    t = [i.default.arc(i.default.point(-Math.cos(t) * e, e * Math.sin(t)), e, t, -t, !1),
        i.default.arc(i.default.point(Math.cos(t) * e, -e * Math.sin(t)), e, Math.PI - t, Math.PI + t, !0)];
    return new a.SimpleWave(t)
}
,
n = s;
function s() {

    var e = this;
    this.sizeConst = 800,
    this.slines = {
    },
this.slines[o.ToolType.mullion_inner_arc] = function() {

    return e.createInnerArc()
}
,
this.slines[o.ToolType.mullion_half_hexagon] = function() {

    return e.createHalfHexagon()
}
,
this.slines[o.ToolType.mullion_wave] = function() {

    return e.createWave()
}
}
t.SimpleLineCreator = n
}
