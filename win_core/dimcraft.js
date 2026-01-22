/**
 * Module: DimCraft
 * Original ID: 442
 * Exports: DimCraft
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
t.DimCraft = void 0;
var i = r(n(55))
,
o = r(n(0))
,
a = n(83)
,
s = n(108)
,
l = n(121)
,
h = n(2)
,
c = n(1);
u.create = function(e, t) {

    var n = new i.default.Shape({

        sceneFunc: u.sceneFunc,
        hitFunc: u.hitFunc,
        stroke: "black",
        strokeWidth: a.DrawParams.Ins.strokeWidth,
        draggable: !1
    });
return n.setAttr("data", {

    segs: e,
    stroke: "black"
}),
n.setAttr("view", t),
n
}
,
u.hitFunc = function(e, t) {

    var n,
    r,
    i,
    s;
    !u.canDraw  ||  (n = t.attrs.data.segs)  &&  0  ! ==   n.length  &&  (e.font = a.DrawParams.Ins.font,
    r = (s = n[2]).length,
    i = Math.round(10 * r) / 10,
    t = e.measureText(i),
    n = a.DrawParams.Ins.dimFontH,
    r = (r = s.middle()).translate(-t.width / 2, n / 2),
    i = o.default.segment(s.start, s.end).tangentInStart(),
    s = o.default.point(r.x - 40 + (t.width + 80) / 2, r.y + 40 + (-n - 80) / 2),
    s = h.Utils.applyMatrixMultiply([o.default.matrix(1, 0, 0, 1, -s.x, -s.y), o.default.matrix(i.x, i.y, -i.y, i.x, 0, 0), o.default.matrix(1, 0, 0, 1, s.x, s.y)]),
    e.beginPath(),
    e.transform(s.a, s.b, s.c, s.d, s.tx, s.ty),
    e.rect(r.x - 40, r.y + 40, t.width + 80, -n - 80),
    e.closePath(),
    e.fillStrokeShape(this))
}
,
u.hitFuncFont = function(e, t) {

    var n,
    r = t.attrs.data.dimFont;
    r  &&  (n = r.text,
    t = e.measureText(n),
    n = a.DrawParams.Ins.dimFontH,
    r = r.startPt.translate(r.offVec),
    e.beginPath(),
    e.rect(r.x - 40, r.y + 40, t.width + 80, -n - 80),
    e.closePath(),
    e.fillStrokeShape(this))
}
,
u.sceneFunc = function(e, t) {

    var n,
    r,
    i,
    p,
    d,
    f,
    g,
    y;
    u.canDraw  &&  (y = t.attrs.data,
    g = t.attrs.view,
    (d = y.segs)  &&  0  ! ==   d.length  &&  (t.draggable()  ! ==   y.drag  &&  t.draggable(y.drag),
    a.DrawParams.Ins.readonly  &&  t.draggable(!1),
    a.DrawParams.Ins.asSimpleView ? (t.attrs.stroke = "black",
    e.fillStyle = "black") : (f = h.ShapeColor.dim,
    p = y.highlight  ||  f,
    t.attrs.stroke  ! ==   p  &&  (t.attrs.stroke = p),
    i = y.strokeWidth  ||  a.DrawParams.Ins.strokeWidth,
    t.attrs.strokeWidth  ! ==   i  &&  (t.attrs.strokeWidth = i),
    e.fillStyle = p),
    e.beginPath(),
    e.moveTo(d[0].start.x, d[0].start.y),
    e.lineTo(d[0].end.x, d[0].end.y),
    e.moveTo(d[1].start.x, d[1].start.y),
    e.lineTo(d[1].end.x, d[1].end.y),
    n = d[2],
    r = l.UnitConvertion.Ins.lengthForOutput(y.dimInfo.displayLength  ||  n.length),
    void 0  ! ==   y.displayText  &&  (r = y.displayText),
    g.dimManager.mode   == =  s.dimModeEnum.calculate  &&  t.attrs.data.dimInfo  &&  (r = t.attrs.data.dimInfo.name),
    e.font = a.DrawParams.Ins.font,
    y.dimInfo.type   == =  c.DimType.InnerSpace  &&  (e.font = e.font.replace(/\d+/g, (.8 * a.DrawParams.Ins.dimFontSize).toString())),
    f = e.measureText(r),
    i = n.middle(),
    p = f.width,
    g = (d = a.DrawParams.Ins.dimFontH) + 120,
    y = c.PolygonCreator.Ins.joinRelativePro([o.default.vector(t = p + 120, 0), o.default.vector(0, g), o.default.vector(-t, 0)], o.default.point(i.x - p / 2 - 60, i.y - d / 2 - 60)),
    f = o.default.segment(n.start, n.end).tangentInStart(),
    g = o.default.point(i.x, i.y),
    t = o.default.line(o.default.point(-1, -1), o.default.point(1, 1)),
    f = o.default.point(f.x, f.y).leftTo(t) ? f.invert() : f,
    g = h.Utils.applyMatrixMultiply([o.default.matrix(1, 0, 0, 1, -g.x, -g.y), o.default.matrix(f.x, f.y, -f.y, f.x, 0, 0), o.default.matrix(1, 0, 0, 1, g.x, g.y)]),
    2   == =  (y = y.clone().transform(g).intersect(n)).length  &&  (e.moveTo(n.start.x, n.start.y),
    e.lineTo(y[0].x, y[0].y),
    e.moveTo(y[1].x, y[1].y),
    e.lineTo(n.end.x, n.end.y)),
    e.strokeShape(this),
    e.transform(g.a, g.b, g.c, g.d, g.tx, g.ty),
    e.fillText(r, i.x - p / 2, i.y + d / 2)))
}
,
u.canDraw = !1,
n = u;
function u() {
}
t.DimCraft = n
}
