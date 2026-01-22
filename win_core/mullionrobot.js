/**
 * Module: MullionRobot
 * Original ID: 399
 * Exports: MullionRobot
 */

function(e, t, n) {

    "use strict";
    var r,
    i = this  &&  this.__extends  ||  (r = function(e, t) {

        return (r = Object.setPrototypeOf  ||  {

            __proto__: []
        }instanceof Array  &&  function(e, t) {

        e.__proto__ = t
    }
 ||  function(e, t) {

    for (var n in t)
    t.hasOwnProperty(n)  &&  (e[n] = t[n])
}
)(e, t)
}
,
function(e, t) {

    function n() {

        this.constructor = e
    }
r(e, t),
e.prototype = null   == =  t ? Object.create(t) : (n.prototype = t.prototype,
new n)
}
),
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.MullionRobot = void 0;
var a,
s = o(n(0)),
l = n(10),
h = n(5),
c = (o = n(66),
n(8)),
u = n(1),
p = n(2),
d = n(7);
a = o.BaseRobot,
i(f, a),
f.prototype.createAnchor = function(e) {

    var t,
    n,
    r,
    i,
    o = (this.mulBar = e).polygon.mulShape;
    void 0  ! ==   o  &&  (n = o.middle(),
    r = -1,
    e.polygon.spLine.line instanceof l.CutLine  &&  (t = e.polygon.spLine.line,
    n = e.polygon.spLine.line.mpt,
    r = e.polygon.spLine.line.innerEdgeIdx),
    this.mulPts = [],
    this.mulPts.push(o.start, o.end, n),
    e = e.polygon.polyId.idx,
    t  &&  !t.constrolStart  ||  (i = this.create(o.start, e, !1, !0, r),
    this.shapes.push(i.shape),
    this.vshapes.push(i.vshape)),
    t  &&  !t.constrolEnd  ||  (i = this.create(o.end, e, !1, !1, r),
    this.shapes.push(i.shape),
    this.vshapes.push(i.vshape)),
    !c.DrawParams.Ins.dragModifyOnFrame  ||  t  &&  !t.showArc  ||  (i = this.create(t ? o.middle() : n, e, !0, !1, r),
    this.shapes.push(i.shape),
    this.vshapes.push(i.vshape)))
}
,
f.prototype.create = function(e, t, n, r, i) {

    var o = this.rsize
    ,
    a = new u.WinPolygon;
    a.add(s.default.segment(s.default.point(0, 0), s.default.point(o, 0))),
    a.add(s.default.segment(s.default.point(o, 0), s.default.point(o, o))),
    a.add(s.default.segment(s.default.point(o, o), s.default.point(0, o))),
    a.doneSmart();
    var l = a.edges;
    o = s.default.point(l[0].middle().x, l[1].middle().y),
    l = s.default.vector(o, e);
    return a.translate(l),
    o = c.Artisan.recycleShape(a, this.view),
    l = this.checkMullionStatus(r),
    this.rotCpt = l.cpt,
    o.setAttr("data", {

        poly: a,
        fcolor: p.ShapeColor.dragRobot,
        drag: l.drag
    }),
o.setAttr("robot", this),
o.setAttr("robData", {

    arc: n,
    pt: e,
    cpt: l.cpt,
    idx: t,
    start: r,
    innerEdgeIndex: i
}),
o.setAttr("tool", h.ToolType.editMullionRobot),
this.view.activeLayer.add(o),
{

    shape: a,
    vshape: o
}
}
,
f.prototype.checkMullionStatus = function(e) {

    var t = this.mulBar.polygon.polyId.idx
    ,
    n = this.mm.splitter.lines[t];
    t = !0;
    return (n.start.fixed  &&  e  ||  n.end.fixed  &&  !e)  &&  (t = !1),
    e = this.mulPts[2],
    n.start.fixed  &&  !n.end.fixed ? e = this.mulPts[0] : !n.start.fixed  &&  n.end.fixed  &&  (e = this.mulPts[1]),
    {

        drag: t,
        cpt: e
    }
}
,
f.prototype.hitBar = function(e) {

    var t = this;
    if (0 < this.vshapes.length  &&  !this.vshapes[0].isVisible())
    return !1;
    this.vshapes.forEach((function(e) {

        return p.DisplayUtils.highlight(!1, e)
    }
));
var n = this.shapes.findIndex((function(n) {

    var r = t.getMatrix(n.box.center);
    return n.clone().transform(r).contains(e)
}
))
,
r = this.vshapes[n];
return -1  ! ==   n  &&  void 0  ! ==   r  &&  (p.DisplayUtils.highlight(!0, r),
this.sendBarEndpointEvent(r),
!0)
}
,
f.prototype.sendBarEndpointEvent = function(e) {

    var t = this;
    if (this.mulBar.parent  &&  !(this.mulBar.parent instanceof u.Sash)) {

        var n = this.mulBar.parent
        ,
        r = void 0  ! ==   this.mulBar.parent.polygon.circlePolygon();
        if (!e.attrs.robData.arc  &&  !r) {

            var i = e.attrs.robData.pt
            ,
            o = [];
            if (n.polygon.inBoundary(i)) {

                var a,
                l = this.mulBar.polygon.edges,
                h = l.find((function(e) {

                    return e.contains(i)
                }
        ));
        if (h  ||  (r = this.mulBar.polygon.mulShape,
        a = s.default.segment(r.middle(), i),
        h = l.find((function(e) {

            return 0 < e.intersect(a).length
        }
))),
!h)
return;
if (n.children.forEach((function(e) {

    e instanceof u.Bar  &&  e.where   == =  n.type  &&  (e.polygon.inBoundary(h.start)  ||  e.polygon.inBoundary(h.end))  &&  o.push(e)
}
)),
2  ! ==   o.length)
return void console.warn("split bar not found!")
} else if (n.children.forEach((function(e) {

e instanceof u.Bar  &&  e.polygon.inBoundary(i)  &&  o.push(e)
}
)),
o.splice(o.findIndex((function(e) {

    return e.id   == =  t.mulBar.id
}
)), 1),
1  ! ==   o.length)
return;
l = e.attrs.robData.idx,
e = e.attrs.robData.start,
this.view.eventBus.emit({

    type: d.EventType.bar_endpoint,
    payload: new d.BarEndpoint(n, o[0].polyId.idx, l, e)
})
}
}
}
,
f.prototype.getMatrix = function(e) {

    var t = this.mulBar  &&  -1  ! ==   this.mulBar.id ? p.Utils.applyMatrixMultiply(this.mulBar.topFrame.getParentMatrices()) : s.default.matrix(1, 0, 0, 1, 0, 0)
    ,
    n = e.transform(t);
    t = n.x - e.x,
    e = n.y - e.y;
    return s.default.matrix(1, 0, 0, 1, t, e)
}
,
f.prototype.attach = function(e) {

    var t = this;
    this.hide(),
    this.shapes = [],
    this.vshapes = [],
    this.createAnchor(e),
    this.vshapes.forEach((function(e, n) {

        var r = t.shapes[n].box.center;
        n = t.getMatrix(r),
        r = e.getTransform();
        r.m[0] = n.a,
        r.m[1] = n.b,
        r.m[2] = n.c,
        r.m[3] = n.d,
        r.m[4] = n.tx,
        r.m[5] = n.ty,
        e._setTransform(r.decompose()),
        e.moveToTop(),
        e.show()
    }
))
}
,
f.prototype.drag = function(e, t, n, r, i, o) {

    void 0   == =  r  &&  (r = s.default.point()),
    void 0   == =  i  &&  (i = s.default.vector()),
    void 0   == =  o  &&  (o = !1),
    e instanceof s.default.Vector ? (this.mulPts[2] = this.mulPts[2].translate(e),
    this.mm.splitter.tweak(t, this.mulPts, e, !0, n)) : (e = [s.default.point(e, 0), this.rotCpt],
    this.mm.splitter.tweak(t, e, i, !0, n, r)),
    this.mm.refresh(this.view)
}
,
i = f;
function f(e, t) {

    var n = a.call(this, t)  ||  this;
    return n.mm = e,
    n.view = t,
    n.mulPts = [],
    n
}
t.MullionRobot = i
}
