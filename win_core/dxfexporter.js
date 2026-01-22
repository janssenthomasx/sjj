/**
 * Module: DxfExporter
 * Original ID: 279
 * Exports: DxfExporter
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
t.DxfExporter = void 0;
var i,
o = r(n(0)),
a = r(n(120)),
s = r(n(120)),
l = n(1),
h = n(13);
Object.defineProperty(c.prototype, "manager", {

    get: function() {

        return this.view.shapeManager
    },
enumerable: !1,
configurable: !0
}),
c.prototype.export = function() {

    var e = this;
    this.dxf.setUnits("Millimeters"),
    this.dxf.addLineType("DASHED", "_ ", [50, -50]),
    this.dxf.addLayer(i.DASHED, a.default.ACI.WHITE, "DASHED");
    var t = this.manager.shapeBox.center;
    t = o.default.vector(t, o.default.point());
    return this.manager.translate(t),
    this.manager.shapem.forEach((function(t) {

        e.drawFrame(t.frameManager),
        e.drawMullion(t.mulManager),
        t.mulManager.glasses.forEach((function(t) {

            return e.drawFiller(t)
        }
)),
t.dim.diMgr.visualDims.forEach((function(t) {

    return e.drawDim(t)
}
)),
t.sashManager.allSashes.forEach((function(t) {

    e.drawFrame(t.frameManager),
    e.drawMullion(t.mulManager),
    t.mulManager.glasses.forEach((function(t) {

        return e.drawFiller(t)
    }
)),
e.drawHardware(t.hardwareManager)
}
)),
t.sashManager.thefts.forEach((function(t) {

    e.drawFrame(t.frameManager),
    e.drawShutter(t.shutManager)
}
))
}
)),
this.manager.couples.forEach((function(t) {

    return e.drawPolygon(t.polygon)
}
)),
this.manager.walls.forEach((function(t) {

    e.drawPolygon(t.polygon),
    t.dims.forEach((function(t) {

        return e.drawDim(t)
    }
))
}
)),
this.manager.translate(t.invert()),
this.dxf.toDxfString()
}
,
c.prototype.drawFrame = function(e) {

    var t = this;
    e.bars.forEach((function(e) {

        return t.drawPolygon(e.polygon)
    }
))
}
,
c.prototype.drawMullion = function(e) {

    var t = this;
    e.bars.forEach((function(e) {

        return t.drawPolygon(e.polygon)
    }
)),
e.glasses.filter((function(e) {

    return e.bead
}
)).forEach((function(e) {

    return t.drawFrame(e.bead.frameManager)
}
))
}
,
c.prototype.drawShutter = function(e) {

    var t = this;
    e.bars.forEach((function(e) {

        return t.drawPolygon(e.polygon)
    }
))
}
,
c.prototype.drawFiller = function(e) {

    if (e instanceof l.ScreenFiller) {

        for (var t = e.renderPolygon, n = (e = t.box,
        e.high), r = e.low, i = o.default.line(), a = []; r.x < n.x  ||  r.y < n.y; ) {

            var s;
            i = o.default.line(r, o.default.vector(1, 1));
            2  <=  (a = t.intersect(i)).length  &&  (s = o.default.segment(a[0], a[1]),
            this.drawLine(s)),
            r = r.translate(o.default.vector(30, 30))
        }
    for (n = o.default.point(e.xmin, e.ymax),
    r = o.default.point(e.xmax, e.ymin),
    i = o.default.line(),
    a = []; r.x > n.x  ||  r.y < n.y; )
    i = o.default.line(r, o.default.vector(-1, 1)),
    2  <=  (a = t.intersect(i)).length  &&  (s = o.default.segment(a[0], a[1]),
    this.drawLine(s)),
    r = r.translate(o.default.vector(-30, 30))
}
}
,
c.prototype.drawHardware = function(e) {

    var t = this;
    e.hardwares.forEach((function(e) {

        e.shapes.forEach((function(e) {

            return t.drawPolygon(e)
        }
)),
e.hidden  ||  t.drawDim(e.dim)
}
)),
e instanceof h.PushSashHardwareManager  &&  e.indicator.shapes.forEach((function(e) {

    t.withLayer(e.dashed ? i.DASHED : i.Default, (function() {

        t.drawPath(e.poly)
    }
))
}
)),
e instanceof h.SlideHardwareManager  &&  e.indicatorForSlide.shapes.forEach((function(e) {

    return t.drawPath(e.poly)
}
))
}
,
c.prototype.withLayer = function(e, t) {

    this.dxf.setActiveLayer(e),
    t(),
    this.dxf.setActiveLayer(i.Default)
}
,
c.prototype.drawDim = function(e) {

    var t,
    n,
    r,
    i,
    a = this;
    e instanceof l.DimInfo  &&  !e.dimShow  ||  e instanceof l.Dimension  &&  e.hidden  ||  (t = (Math.round(10 * e.value) / 10).toString(),
    e = e instanceof l.DimInfo ? e.lines : e.shapes[0],
    n = e[2].middle(),
    r = 50 * t.length * .9,
    i = 40 + r,
    this.drawText(t, n, 50),
    e.forEach((function(e, t) {

        2   == =  t ? 2   == =  (t = l.PolygonCreator.Ins.joinRelativePro([o.default.vector(i, 0), o.default.vector(0, 90), o.default.vector(-i, 0)], o.default.point(n.x - r / 2 - 20, n.y - 25 - 20)).intersect(e)).length  &&  (a.drawLine(o.default.segment(e.start, t[0])),
        a.drawLine(o.default.segment(t[1], e.end))) : a.drawLine(e)
    }
)))
}
,
c.prototype.drawText = function(e, t, n) {

    this.dxf.drawText(t.x, -t.y, n, 0, e, "center", "middle")
}
,
c.prototype.drawPolygon = function(e) {

    var t = e.ringPolygon();
    if (t)
    return this.dxf.drawCircle(t.pc.x, -t.pc.y, t.ir),
    void this.dxf.drawCircle(t.pc.x, -t.pc.y, t.or);
    t = e.circlePolygon(),
    t ? this.dxf.drawCircle(t.pc.x, -t.pc.y, t.r) : (t = e.edges.map((function(e) {

        var t, n;
        return e instanceof o.default.Arc  &&  (t = e.chordHeight(),
        n = e.start.distanceTo(e.end)[0],
        n = 2 * (e.counterClockwise ? -1 : 1) * t / n),
        [e.start.x, -e.start.y, n]
    }
)),
e = e.edges[e.edges.length - 1],
t.push([e.end.x, -e.end.y]),
this.dxf.drawPolyline(t, !0))
}
,
c.prototype.drawPath = function(e) {

    var t = e.edges.map((function(e) {

        return [e.start.x, -e.start.y]
    }
));
e = e.edges[e.edges.length - 1].end;
t.push([e.x, -e.y]),
this.dxf.drawPolyline(t, closed)
}
,
c.prototype.drawLine = function(e) {

    e = [e.start,
        e.end].map((function(e) {

        return [e.x, -e.y]
    }
)),
this.dxf.drawPolyline(e, !1)
}
,
n = c;
function c(e) {

    this.view = e,
    this.dxf = new s.default
}
t.DxfExporter = n,
(n = i = i  ||  {
}).Default = "0",
n.DASHED = "1"
}
