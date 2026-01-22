/**
 * Module: CompoundLineCreator
 * Original ID: 185
 * Exports: CompoundLineCreator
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
t.CompoundLineCreator = void 0;
var i = r(n(0))
,
o = n(5)
,
a = n(1)
,
s = n(10);
Object.defineProperty(l, "Instance", {

    get: function() {

        return l.instance = l.instance ? l.instance : new l
    },
enumerable: !1,
configurable: !0
}),
l.prototype.create = function(e) {

    return this.slines[e]()
}
,
l.prototype.createSqure = function() {

    var e = this.sizeConst / 2
    ,
    t = new a.RegularPoly(i.default.point(0, 0), Math.sqrt(2) * e, 4);
    e = [i.default.line(i.default.point(0, e), i.default.vector(-1, 0)),
        i.default.line(i.default.point(-e, 0), i.default.vector(0, -1)),
        i.default.line(i.default.point(0, -e), i.default.vector(1, 0)),
        i.default.line(i.default.point(e, 0), i.default.vector(0, 1))];
    return new s.CompoundLine(e, t)
}
,
l.prototype.createDiamond = function() {

    var e = this.sizeConst
    ,
    t = 1.5 * e
    ,
    n = new a.DiamondPoly(i.default.point(), e, t);
    e = [i.default.line(i.default.point(0, t / 2), i.default.vector(-1, 0)),
        i.default.line(i.default.point(-e / 2, 0), i.default.vector(0, -1)),
        i.default.line(i.default.point(0, -t / 2), i.default.vector(1, 0)),
        i.default.line(i.default.point(e / 2, 0), i.default.vector(0, 1))];
    return new s.CompoundLine(e, n)
}
,
l.prototype.createCircle = function() {

    var e = this.sizeConst / 2;
    return s.CompoundLineCircle.createCompound(e, 4)
}
,
l.prototype.createHexagon = function() {

    var e = this.sizeConst / 2
    ,
    t = new a.RegularPoly(i.default.point(0, 0), e, 6);
    e = [i.default.line(i.default.point(-e, 0), i.default.vector(0, -1)),
        i.default.line(i.default.point(-e / 2, -e * Math.cos(Math.PI / 6)), i.default.vector(1, 0)),
        i.default.line(i.default.point(e / 2, -e * Math.cos(Math.PI / 6)), i.default.vector(1, 0)),
        i.default.line(i.default.point(e, 0), i.default.vector(0, 1)),
        i.default.line(i.default.point(e / 2, e * Math.cos(Math.PI / 6)), i.default.vector(-1, 0)),
        i.default.line(i.default.point(-e / 2, e * Math.cos(Math.PI / 6)), i.default.vector(-1, 0))];
    return new s.CompoundLine(e, t)
}
,
l.prototype.createXSqure = function() {

    var e = this.sizeConst / 2
    ,
    t = new a.RegularPoly(i.default.point(0, 0), Math.sqrt(2) * e, 4);
    e = [i.default.line(i.default.point(e, e), i.default.vector(-1, 1)),
        i.default.line(i.default.point(-e, e), i.default.vector(-1, -1)),
        i.default.line(i.default.point(-e, -e), i.default.vector(1, -1)),
        i.default.line(i.default.point(e, -e), i.default.vector(1, 1))];
    return new s.CompoundLine(e, t)
}
,
l.prototype.createRectangleSingle = function() {

    var e = this.sizeConst / 2
    ,
    t = e / 2
    ,
    n = new a.WinPolygon(a.PolygonCreator.Ins.joinPointsWithSegment([i.default.point(t, e), i.default.point(-t, e), i.default.point(-t, -e), i.default.point(t, -e)]));
    t = [i.default.line(i.default.point(0, e), i.default.vector(-1, 0)),
        i.default.line(i.default.point(-t, 0), i.default.vector(0, -1)),
        i.default.line(i.default.point(0, -e), i.default.vector(1, 0)),
        i.default.line(i.default.point(t, 0), i.default.vector(0, 1))];
    return new s.CompoundLine(t, n)
}
,
l.prototype.createRectangleDouble = function() {

    var e = this.sizeConst / 2
    ,
    t = this.sizeConst / 3
    ,
    n = new a.WinPolygon(a.PolygonCreator.Ins.joinPointsWithSegment([i.default.point(t, e), i.default.point(-t, e), i.default.point(-t, -e), i.default.point(t, -e)]));
    e = [i.default.line(i.default.point(-t / 2, e), i.default.vector(-1, 0)),
        i.default.line(i.default.point(t / 2, e), i.default.vector(-1, 0)),
        i.default.line(i.default.point(-t, e / 2), i.default.vector(0, -1)),
        i.default.line(i.default.point(-t, -e / 2), i.default.vector(0, -1)),
        i.default.line(i.default.point(-t / 2, -e), i.default.vector(1, 0)),
        i.default.line(i.default.point(t / 2, -e), i.default.vector(1, 0)),
        i.default.line(i.default.point(t, -e / 2), i.default.vector(0, 1)),
        i.default.line(i.default.point(t, e / 2), i.default.vector(0, 1))];
    return new s.CompoundLine(e, n)
}
,
l.prototype.createDoubleOctagon = function() {

    var e = this.sizeConst / 4;
    return s.CompoundDoubleOctagon.createCompound(e)
}
,
l.prototype.createLongOctagon = function() {

    var e = 2 * this.sizeConst / 5;
    return s.CompoundLongOctagon.createCompound(e)
}
,
n = l;
function l() {

    var e = this;
    this.sizeConst = 800,
    this.slines = {
    },
this.slines[o.ToolType.mullion_compound_square] = function() {

    return e.createSqure()
}
,
this.slines[o.ToolType.mullion_compound_diamond] = function() {

    return e.createDiamond()
}
,
this.slines[o.ToolType.mullion_compound_circle] = function() {

    return e.createCircle()
}
,
this.slines[o.ToolType.mullion_compound_hexagon] = function() {

    return e.createHexagon()
}
,
this.slines[o.ToolType.mullion_compound_x_square] = function() {

    return e.createXSqure()
}
,
this.slines[o.ToolType.mullion_compound_rectangle_single] = function() {

    return e.createRectangleSingle()
}
,
this.slines[o.ToolType.mullion_compound_rectangle_double] = function() {

    return e.createRectangleDouble()
}
,
this.slines[o.ToolType.mullion_compound_long_octagon] = function() {

    return e.createLongOctagon()
}
,
this.slines[o.ToolType.mullion_compound_double_octagon] = function() {

    return e.createDoubleOctagon()
}
}
t.CompoundLineCreator = n
}
