/**
 * Module: PolyCraft
 * Original ID: 443
 * Exports: PolyCraft
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__values  ||  function(e) {

        var t = "function"  ==  typeof Symbol  &&  Symbol.iterator
        ,
        n = t  &&  e[t]
        ,
        r = 0;
        if (n)
        return n.call(e);
        if (e  &&  "number"  ==  typeof e.length)
        return {

            next: function() {

                return {

                    value: (e = e  &&  r  >=  e.length ? void 0 : e)  &&  e[r++],
                    done: !e
                }
        }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
}
,
i = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.PolyCraft = void 0;
var o = i(n(55))
,
a = i(n(0))
,
s = n(83)
,
l = n(2)
,
h = n(1);
c.create = function(e, t) {

    var n = new o.default.Shape({

        sceneFunc: c.sceneFunc,
        stroke: "black",
        strokeWidth: s.DrawParams.Ins.strokeWidth,
        draggable: !1
    });
return n.setAttr("data", {

    poly: e,
    fcolor: "none",
    dashed: !1
}),
n.setAttr("view", t),
n
}
,
c.sceneFunc = function(e, t) {

    var n = t.attrs.data
    ,
    r = n.poly;
    t.draggable()  ! ==   n.drag  &&  t.draggable(n.drag),
    s.DrawParams.Ins.readonly  &&  t.draggable(!1);
    var i,
    o,
    u,
    p,
    d,
    f,
    g = n.fcolor,
    y = n.highlight,
    m = t.attrs.robot;
    "none"   == =  g  &&  !y  ||  !(m instanceof h.ScreenFiller)  &&  s.DrawParams.Ins.asSimpleView ? s.DrawParams.Ins.asSimpleView  &&  (t.attrs.robot instanceof h.Glass ? t.attrs.fill = "rgba(255, 255, 255, 0)" : t.attrs.fill = "white") : (t.attrs.fill  ! ==   (f = y  ||  g)  &&  (t.attrs.fill = f),
    f instanceof HTMLImageElement ? (i = void 0,
    m  &&  m instanceof h.ExtraPersonImage ? (i = e.createPattern(f, "no-repeat"),
    p = m.scaleFactor,
    y = r.box,
    d = new DOMMatrix([1, 0, 0, 1, 0, 0]),
    i.setTransform(d.translate(y.center.x, y.center.y).scale(p, p).translate(-(y.xmax - y.xmin) / 2 / p, -(y.ymax - y.ymin) / 2 / p))) : (i = e.createPattern(f, "repeat"),
    r.edges  &&  i  &&  (p = r.edges,
    u = 0,
    p.forEach((function(e) {

        e instanceof a.default.Segment  &&  e.length > u  &&  (u = e.length,
        o = e.clone())
    }
)),
o  &&  (p = o.slope,
d = new DOMMatrix([1, 0, 0, 1, 0, 0]),
i.setTransform(d.rotate(180 * p / Math.PI))))),
e.fillStyle = i) : void 0  ! ==   (f = l.FillPattern.Instance.Patterns.get(f))  &&  (e.fillStyle = e.createPattern(f, "repeat"))),
s.DrawParams.Ins.asSimpleView ? ("black"  ! ==   t.attrs.stroke  &&  (t.attrs.stroke = "black"),
t.attrs.strokeWidth  ! ==   s.DrawParams.Ins.strokeWidth  &&  (t.attrs.strokeWidth = s.DrawParams.Ins.strokeWidth)) : (v = n.stroke  ||  "black",
t.attrs.stroke  ! ==   v  &&  (t.attrs.stroke = v),
v = (void 0  ! ==   n.strokeWidth ? n : s.DrawParams.Ins).strokeWidth,
t.attrs.strokeWidth  ! ==   v  &&  (t.attrs.strokeWidth = v));
var v = r.edges;
r = r.ringPolygon();
if (void 0  ! ==   r)
return e.beginPath(),
e.arc(r.pc.x, r.pc.y, r.ir, 0, 2 * Math.PI, !1),
e.moveTo(r.pc.x + r.or, r.pc.y),
e.arc(r.pc.x, r.pc.y, r.or, 2 * Math.PI, 0, !0),
e.closePath(),
void e.fillStrokeShape(this);
0  ! ==   v.length  &&  (e.beginPath(),
c.makePoly(e, v),
n.dashed ? t.attrs.dash = [30, 15] : Array.isArray(t.attrs.dash)  &&  0 < t.attrs.dash.length  &&  (t.attrs.dash = []),
n.holes  &&  Array.isArray(n.holes)  &&  n.holes.forEach((function(t) {

    var n, r;
    t.style   == =  h.HoleStyle.Square ? (n = t.size,
    r = t.height  ||  n,
    e.moveTo(t.x - n, t.y - r),
    e.lineTo(t.x + n, t.y - r),
    e.lineTo(t.x + n, t.y + r),
    e.lineTo(t.x - n, t.y + r),
    e.lineTo(t.x - n, t.y - r)) : t.style   == =  h.HoleStyle.Circle ? (e.moveTo(t.x + t.size, t.y),
    e.arc(t.x, t.y, t.size, 2 * Math.PI, 0)) : c.makePoly(e, t.edges)
}
)),
"none"   == =  g ? e.strokeShape(this) : m  &&  m instanceof h.ExtraPersonImage ? m.selected ? e.fillStrokeShape(this) : e.fillShape(this) : m instanceof h.Bar  &&  c.isNonGapBar(m) ? e.fillShape(this) : e.fillStrokeShape(this))
}
,
c.isNonGapBar = function(e) {

    if (![h.ShapeType.Frame, h.ShapeType.FrameMullion, h.ShapeType.Sash, h.ShapeType.Screen, h.ShapeType.SashMullion, h.ShapeType.Bead].some((function(t) {

        return t   == =  e.where
    }
)))
return !1;
var t = l.DisplayUtils.parentUtilsFrameOrSash(e);
if (!t)
return !1;
var n = !1
,
r = e.where   == =  h.ShapeType.Bead;
return t instanceof h.Frame ? n = r ? s.DrawParams.Ins.nonGapFixedBead : s.DrawParams.Ins.nonGapFrame : t instanceof h.Sash  &&  (n = r ? s.DrawParams.Ins.nonGapSashBead : s.DrawParams.Ins.nonGapSash),
n
}
,
c.makePoly = function(e, t) {

    var n,
    i,
    o = t[0];
    e.moveTo(o.start.x, o.start.y);
    try {

        for (var s = r(t), l = s.next(); !l.done; l = s.next()) {

            var h,
            c,
            u,
            p,
            d = l.value;
            d instanceof a.default.Segment ? e.lineTo(d.pe.x, d.pe.y) : (h = d.center,
            c = d.counterClockwise,
            u = d.startAngle > Math.PI ? d.startAngle - 2 * Math.PI : d.startAngle,
            p = d.endAngle > Math.PI ? d.endAngle - 2 * Math.PI : d.endAngle,
            e.arc(h.x, h.y, d.r.valueOf(), u, p, !c))
        }
} catch (e) {

n = {

    error: e
}
} finally {

try {

    l  &&  !l.done  &&  (i = s.return)  &&  i.call(s)
} finally {

if (n)
throw n.error
}
}
}
,
n = c;
function c() {
}
t.PolyCraft = n
}
