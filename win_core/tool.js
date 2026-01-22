/**
 * Module: Tool
 * Original ID: 137
 * Exports: ToolStep, EditorStyle, Tool, None, Start, Continue, Done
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
t.ToolStep = t.EditorStyle = t.Tool = void 0;
var i,
o,
a = r(n(0)),
s = n(2),
l = n(1),
h = n(8),
c = n(5);
Object.defineProperty(u.prototype, "isFrameTool", {

    get: function() {

        return this.name.startsWith("frame")
    },
enumerable: !1,
configurable: !0
}),
u.prototype.mousedown = function(e) {

    this.curPt = this.getPosition()
}
,
u.prototype.mousemove = function(e) {

    this.curPt = this.getPosition(),
    this.view.toolManager.mousePosition.x = this.curPt.x,
    this.view.toolManager.mousePosition.y = this.curPt.y
}
,
u.prototype.mouseup = function(e) {

    this.curPt = this.getPosition()
}
,
u.prototype.mousewheel = function(e) {

    var t = this.view.canvas
    ,
    n = t.scaleX()
    ,
    r = t.getPointerPosition()
    ,
    i = r.x / n - t.x() / n
    ,
    o = r.y / n - t.y() / n;
    n = 0 < e.deltaY ? 1.08 * n : n / 1.08;
    t.scale({

        x: n,
        y: n
    }),
n = {

    x: -(i - r.x / n) * n,
    y: -(o - r.y / n) * n
},
t.position(n),
t.batchDraw()
}
,
u.prototype.touchwheel = function(e) {

    var t = this.view.canvas
    ,
    n = t.scaleX()
    ,
    r = t.getPointerPosition()
    ,
    i = e.touches[0]
    ,
    o = e.touches[1];
    e = a.default.point(i.clientX, i.clientY).distanceTo(a.default.point(o.clientX, o.clientY))[0];
    this.lastDist  ||  (this.lastDist = e),
    i = r.x / n - t.x() / n,
    o = r.y / n - t.y() / n,
    n = n * e / this.lastDist,
    t.scale({

        x: n,
        y: n
    }),
n = {

    x: -(i - r.x / n) * n,
    y: -(o - r.y / n) * n
},
t.position(n),
t.batchDraw(),
this.lastDist = e
}
,
u.prototype.touchend = function(e) {

    this.lastDist = 0
}
,
u.prototype.mousedone = function(e) {

    this.restart(),
    this.view.refresh()
}
,
u.prototype.dragstart = function(e) {

    this.curPt = this.getPosition()
}
,
u.prototype.dragmove = function(e) {

    this.curPt = this.getPosition()
}
,
u.prototype.dbclick = function(e) {

    this.curPt = this.getPosition()
}
,
u.prototype.cleanup = function() {

    this.view.tmpLayer.destroyChildren()
}
,
u.prototype.initialTool = function() {
}
,
u.prototype.restart = function() {

    this.toolStep = o.None,
    this.firstPt = this.curPt = a.default.point()
}
,
u.prototype.getPosition = function() {

    var e = this.view.canvas
    ,
    t = e.getPointerPosition()
    ,
    n = e.scaleX();
    t = {

        x: t.x / n - e.x() / n,
        y: t.y / n - e.y() / n
    };
return new a.default.Point(t.x, t.y)
}
,
u.prototype.detectSnaps = function(e, t, n) {

    if ((n = void 0  ! ==   n  &&  n)  ||  this.hideSnaps(),
    e instanceof a.default.Segment) {

        var r = this.view.shapeManager.snapEdge(e, this.curPt, t);
        if (r) {

            var i = void 0;
            n = void 0;
            return n = r instanceof a.default.Arc ? (t = [r.start, r.end].sort((function(t, n) {

                return t.distanceTo(e)[0] - n.distanceTo(e)[0]
            }
    ))[0],
    i = a.default.line(t, e.tangentInStart().rotate90CW()),
    s.Utils.furthestTwoPoints([t, e.start.projectionOn(i), e.end.projectionOn(i)])) : (i = a.default.line(r.start, r.end),
    s.Utils.furthestTwoPoints([r.start, r.end, e.start.projectionOn(i), e.end.projectionOn(i)])),
    this.displaySnap(n[0], n[1]),
    this.curPt.projectionOn(i)
}
}
}
,
u.prototype.displaySnap = function(e, t) {

    e = new l.WinPolygon([a.default.segment(e, t)]),
    t = h.Artisan.recycleShape(e, this.view),
    t.moveToTop(),
    t.setAttr("data", {

        poly: e,
        stroke: "yellow",
        strokeWidth: 18,
        dashed: !0,
        snap: !0
    }),
this.view.activeLayer.add(t)
}
,
u.prototype.displayCircleSnap = function(e, t) {

    void 0   == =  t  &&  (t = h.DrawParams.Ins.snapVertex);
    var n = new l.WinPolygon;
    n.addCircle(e, t),
    t = h.Artisan.recycleShape(n, this.view),
    t.moveToTop(),
    t.setAttr("data", {

        poly: n,
        stroke: "red",
        strokeWidth: 18,
        dashed: !0,
        snap: !0
    }),
this.view.activeLayer.add(t)
}
,
u.prototype.hideSnaps = function() {

    this.view.activeLayer.find((function(e) {

        return !(!e.attrs.hasOwnProperty("data")  ||  !e.attrs.data.hasOwnProperty("snap"))  &&  e.attrs.data.snap
    }
)).forEach((function(e) {

    return e.hide()
}
))
}
,
u.prototype.showNumberEditor = function(e, t, n, r, o, a) {

    void 0   == =  r  &&  (r = i.Normal),
    void 0   == =  o  &&  (o = !1),
    void 0   == =  a  &&  (a = !0);
    var s = e.evt.pageX
    ,
    l = e.evt.pageY;
    "dbltap"   == =  e.type  &&  void 0   == =  s  &&  (s = e.evt.changedTouches[0].pageX,
    l = e.evt.changedTouches[0].pageY),
    this.showEditor(s, l, t.toString(), (function(e, t, r) {

        return n(+e, +t, r)
    }
), !0, r, o, a)
}
,
u.prototype.showTextEditor = function(e, t, n) {

    var r = e.evt.pageX
    ,
    o = e.evt.pageY;
    "dbltap"   == =  e.type  &&  void 0   == =  r  &&  (r = e.evt.changedTouches[0].pageX,
    o = e.evt.changedTouches[0].pageY),
    this.showEditor(r, o, t, (function(e, t) {

        return n(e, t, c.ExpandDirection.BothSide)
    }
), !1, i.Normal, !1, !0)
}
,
u.prototype.showEditor = function(e, t, n, r, o, s, l, u) {

    void 0   == =  o  &&  (o = !1),
    void 0   == =  s  &&  (s = i.Normal),
    void 0   == =  l  &&  (l = !1),
    void 0   == =  u  &&  (u = !0);
    var p = {

        x: e,
        y: t
    }
,
d = this.uiWrap()
,
f = this.uiForm(p)
,
g = this.uiInput(n, o, s, p)
,
y = document.createElement("div");
y.style.display = "flex",
y.style.alignItems = "center",
y.style.flexDirection = "column";
var m = h.DrawParams.Ins.lang("up")
,
v = h.DrawParams.Ins.lang("down");
e = h.DrawParams.Ins.lang("left"),
t = h.DrawParams.Ins.lang("right"),
p = h.DrawParams.Ins.lang("both");
this.uiRadio(y, 1, "expand-direction", "1", l ? m : e, l),
this.uiRadio(y, 2, "expand-direction", "2", l ? v : t, !l),
s   == =  i.DirectionWithBoth  &&  this.uiRadio(y, 3, "expand-direction", "3", p),
s   == =  i.Direction  ||  s   == =  i.DirectionWithBoth ? (d.appendChild(f),
f.appendChild(g),
f.appendChild(y)) : d.appendChild(g),
g.select(),
d.addEventListener("click", (function(e) {

    e.target   == =  d  &&  document.body.removeChild(d)
}
)),
f = function(e) {

    var t;
    13   == =  e.keyCode ? ((o ? u  &&  a.default.Utils.EQ_0(+g.value - +n) : n   == =  g.value)  ||  (t = (t = document.querySelector('input[name="expand-direction"]:checked'))  &&  t instanceof HTMLInputElement ? +t.value : c.ExpandDirection.RightOrDown,
    r(g.value, n, t)),
    document.body.removeChild(d)) : 27   == =  e.keyCode  &&  document.body.removeChild(d)
}
,
g.addEventListener("keyup", f),
y.addEventListener("keyup", f)
}
,
u.prototype.uiWrap = function() {

    var e = document.createElement("div");
    return e.style.position = "absolute",
    e.style.backgroundColor = "rgba(0, 0, 0, 0)",
    e.style.top = "0px",
    e.style.left = "0px",
    e.style.width = "100%",
    e.style.height = "100%",
    document.body.appendChild(e),
    e
}
,
u.prototype.uiForm = function(e) {

    var t = document.createElement("div");
    return t.style.position = "absolute",
    t.style.top = e.y + "px",
    t.style.left = e.x + "px",
    t.style.height = "auto",
    t.style.width = "auto",
    t.style.padding = ".5em",
    t.style.border = "solid 1px #0070B8",
    t.style.borderRadius = "4px",
    t.style.backgroundColor = "rgb(255, 255, 255)",
    t.style.boxShadow = "0px 0px 6px -1px #0070B8",
    t.style.display = "flex",
    t.style.flexDirection = "row",
    t.style.alignItems = "center",
    t
}
,
u.prototype.uiInput = function(e, t, n, r) {

    void 0   == =  n  &&  (n = i.Normal);
    var o = document.createElement("input");
    return o.type = t ? "number" : "text",
    o.value = t ? Number(Number(e).toFixed(1)).toString() : e,
    o.style.backgroundColor = "#FFF",
    o.style.boxShadow = "0px 0px 6px -1px #0070B8",
    o.style.borderColor = "#0070B8",
    o.style.outline = "#0070B8",
    o.style.borderRadius = "4px",
    o.style.fontSize = "25px",
    o.style.fontWeight = "600",
    o.style.lineHeight = "45px",
    o.style.fontWeight = "600",
    o.style.height = "45px",
    o.style.color = "rgb(122, 122, 122)",
    t ? o.style.width = "90px" : o.size = o.value.length  <=  5 ? 5 : o.value.length,
    n   == =  i.Normal  &&  (o.style.position = "absolute",
    o.style.top = r.y + 5 + "px",
    o.style.left = r.x + 5 + "px",
    o.style.marginRight = "5px",
    o.style.paddingLeft = "4px"),
    o
}
,
u.prototype.uiRadio = function(e, t, n, r, i, o) {

    void 0   == =  o  &&  (o = !1);
    var a = n + "-" + t.toString()
    ,
    s = document.createElement("div");
    return s.style.display = "flex",
    s.style.alignItems = "center",
    s.style.marginLeft = ".4em",
    1  ! ==   t  &&  (s.style.marginTop = "3px"),
    t = document.createElement("input"),
    t.id = a,
    t.type = "radio",
    t.name = n,
    t.value = r,
    t.style.marginLeft = ".4em",
    o  &&  (t.checked = !0),
    s.appendChild(t),
    o = document.createElement("label"),
    o.innerText = i,
    o.style.fontSize = "8px",
    o.style.lineHeight = "8px",
    o.style.marginLeft = ".2em",
    o.style.color = "#000",
    o.setAttribute("for", a),
    s.appendChild(o),
    e.appendChild(s),
    t
}
,
n = u;
function u(e, t) {

    this.name = e,
    this.view = t,
    this.firstPt = new a.default.Point,
    this.curPt = new a.default.Point,
    this.toolStep = o.None,
    this.retinaPxielRatio = 1 < window.devicePixelRatio ? window.devicePixelRatio : 1,
    this.lastDist = 0
}
t.Tool = n,
(n = i = t.EditorStyle  ||  (t.EditorStyle = {
}))[n.Normal = 0] = "Normal",
n[n.Direction = 1] = "Direction",
n[n.DirectionWithBoth = 2] = "DirectionWithBoth",
(t = o = t.ToolStep  ||  (t.ToolStep = {
}))[t.None = 0] = "None",
t[t.Start = 1] = "Start",
t[t.Continue = 2] = "Continue",
t[t.Done = 3] = "Done"
}
