/**
 * Module: EqualSplitGlassOptimizer
 * Original ID: 291
 * Exports: EqualSplitGlassOptimizer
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
t.EqualSplitGlassOptimizer = void 0;
var i = r(n(0))
,
o = n(1)
,
a = n(2);
s.prototype.realGlassSize = function(e) {

    return this.realGlassSizes.find((function(t) {

        return t.serial   == =  e
    }
))
}
,
s.prototype.optimize = function(e) {

    var t = this;
    return 0  ! ==   e.length  &&  (this.realGlassSizes = e.map((function(e) {

        return {

            serial: e.serial,
            width: e.width,
            height: e.height
        }
}
)),
this.shapeManager.shapem.forEach((function(e) {

    e = e.mulManager.splitter,
    e.equalizeForCalc = t.calcOffsets.bind(t),
    e.twiceEqualSplitRequire = !1,
    e.tweakEqualSplit(),
    e.equalizeForCalc = void 0
}
)),
!this.shapeManager.shapem.some((function(e) {

    return e.mulManager.splitter.twiceEqualSplitRequire
}
))  &&  (this.shapeManager.shapem.forEach((function(e) {

    e.mulManager.splitter.lines.forEach((function(e) {

        e.equalSplit  ! ==   a.EqualSplitType.None  &&  (e.equalSplit = a.EqualSplitType.None,
        t.adjustedSplitters.push(e))
    }
)),
e.updateFrame(!0),
e.draw(t.view)
}
)),
o.Glass.calcSerial(this.shapeManager.shapem),
this.view.refresh(),
this.shapeManager.shapem.forEach((function(e) {

    return t.ccbar.collectMulDimReflections(e)
}
)),
this.adjustedSplitters.forEach((function(e) {

    return e.equalSplit = a.EqualSplitType.Outter
}
)),
!0))
}
,
s.prototype.calcOffsets = function(e, t, n) {

    var r = this
    ,
    s = n.filter((function(t) {

        return a.Utils.polyConcideSeg(t.polygon, e, !1)
    }
));
s.sort((function(t, n) {

    var r = i.default.line(e.start, e.end);
    t = t.polygon.box.center.projectionOn(r),
    r = n.polygon.box.center.projectionOn(r);
    return t.distanceTo(e.start)[0] - r.distanceTo(e.start)[0]
}
));
var l = a.Utils.isSegHorizontal(e)
,
h = []
,
c = []
,
u = !1
,
p = !1
,
d = !1;
if (s.forEach((function(e, n) {

    var i = e instanceof o.PushSash
    , a = e instanceof o.Glass;
    e = r.fetchTargetSerial(e),
    e = r.realGlassSize(e);
    void 0  ! ==   e ? (i  &&  0  ! ==   t[n]  &&  (p = !0),
    a  &&  0  ! ==   t[n]  &&  (d = !0),
    e = l ? e.width : e.height,
    h.push(0   == =  t[n] ? 0 : e),
    c.push(0   == =  t[n] ? e : 0)) : u = !0
}
)),
!(u  ||  p  &&  d)) {

    var f = h.reduce((function(e, t) {

        return e + t
    }
)) / t.reduce((function(e, t) {

    return e + t
}
))
,
g = [];
if (t.forEach((function(e, t) {

    0   == =  e ? g.push(c[t]) : g.push(f * e)
}
)),
!s.every((function(e, t) {

    return e = r.realGlassSize(r.fetchTargetSerial(e)),
    e = l ? e.width : e.height,
    i.default.Utils.EQ_0(e - g[t])
}
))) {

    var y = 0
    ,
    m = [];
    return s.forEach((function(e, t) {

        t  ! ==   s.length - 1  &&  (e = r.realGlassSize(r.fetchTargetSerial(e)),
        e = l ? e.width : e.height,
        e = g[t] - e + y,
        m.push(e),
        y = e)
    }
)),
m
}
}
}
,
s.prototype.fetchTargetSerial = function(e) {

    if (e instanceof o.Area)
    return e.serial.text;
    if (e instanceof o.Sash) {

        var t = e.mulManager.glasses.find((function(e) {

            return e.serial.text
        }
));
return t ? t.serial.text : ""
}
return e.serial
}
,
n = s;
function s(e, t) {

    this.shapeManager = e,
    this.ccbar = t,
    this.adjustedSplitters = [],
    this.realGlassSizes = [],
    this.view = this.shapeManager.shapem[0].view
}
t.EqualSplitGlassOptimizer = n
}
