/**
 * Module: module_1358
 * Original ID: 1358
 */

function() {

    (function() {

        function e(e) {

            e.remember("_draggable", this), this.el = e
        }
    e.prototype.init = function(e, t) {

        var i = this;
        this.constraint = e, this.value = t, this.el.on("mousedown.drag", (function(e) {

            i.start(e)
        })), this.el.on("touchstart.drag", (function(e) {

        i.start(e)
    }))
}, e.prototype.transformPoint = function(e, t) {

var i = (e = e  ||  window.event).changedTouches  &&  e.changedTouches[0]  ||  e;
return this.p.x = i.clientX - (t  ||  0), this.p.y = i.clientY, this.p.matrixTransform(this.m)
}, e.prototype.getBBox = function() {

var e = this.el.bbox();
return this.el instanceof SVG.Nested  &&  (e = this.el.rbox()), (this.el instanceof SVG.G  ||  this.el instanceof SVG.Use  ||  this.el instanceof SVG.Nested)  &&  (e.x = this.el.x(), e.y = this.el.y()), e
}, e.prototype.start = function(e) {

if ("click"  !=  e.type  &&  "mousedown"  !=  e.type  &&  "mousemove"  !=  e.type  ||  1  ==  (e.which  ||  e.buttons)) {

    var t = this;
    if (this.el.fire("beforedrag", {

        event: e,
        handler: this
    }), !this.el.event().defaultPrevented) {

    e.preventDefault(), e.stopPropagation(), this.parent = this.parent  ||  this.el.parent(SVG.Nested)  ||  this.el.parent(SVG.Doc), this.p = this.parent.node.createSVGPoint(), this.m = this.el.node.getScreenCTM().inverse();
    var i, n = this.getBBox();
    if (this.el instanceof SVG.Text) switch (i = this.el.node.getComputedTextLength(), this.el.attr("text-anchor")) {

        case "middle":
        i  /=  2;
        break;
        case "start":
        i = 0
    }
this.startPoints = {

    point: this.transformPoint(e, i),
    box: n,
    transform: this.el.transform()
}, SVG.on(window, "mousemove.drag", (function(e) {

t.drag(e)
})), SVG.on(window, "touchmove.drag", (function(e) {

t.drag(e)
})), SVG.on(window, "mouseup.drag", (function(e) {

t.end(e)
})), SVG.on(window, "touchend.drag", (function(e) {

t.end(e)
})), this.el.fire("dragstart", {

event: e,
p: this.startPoints.point,
m: this.m,
handler: this
})
}
}
}, e.prototype.drag = function(e) {

var t = this.getBBox(),
i = this.transformPoint(e),
n = this.startPoints.box.x + i.x - this.startPoints.point.x,
s = this.startPoints.box.y + i.y - this.startPoints.point.y,
o = this.constraint,
r = i.x - this.startPoints.point.x,
a = i.y - this.startPoints.point.y;
if (this.el.fire("dragmove", {

    event: e,
    p: i,
    m: this.m,
    handler: this
}), this.el.event().defaultPrevented) return i;
if ("function"  ==  typeof o) {

    var l = o.call(this.el, n, s, this.m);
    "boolean"  ==  typeof l  &&  (l = {

        x: l,
        y: l
    }), !0   == =  l.x ? this.el.x(n) : !1  ! ==   l.x  &&  this.el.x(l.x), !0   == =  l.y ? this.el.y(s) : !1  ! ==   l.y  &&  this.el.y(l.y)
} else "object"  ==  typeof o  &&  (null  !=  o.minX  &&  n < o.minX ? r = (n = o.minX) - this.startPoints.box.x : null  !=  o.maxX  &&  n > o.maxX - t.width  &&  (r = (n = o.maxX - t.width) - this.startPoints.box.x), null  !=  o.minY  &&  s < o.minY ? a = (s = o.minY) - this.startPoints.box.y : null  !=  o.maxY  &&  s > o.maxY - t.height  &&  (a = (s = o.maxY - t.height) - this.startPoints.box.y), null  !=  o.snapToGrid  &&  (n  -=  n % o.snapToGrid, s  -=  s % o.snapToGrid, r  -=  r % o.snapToGrid, a  -=  a % o.snapToGrid), this.el instanceof SVG.G ? this.el.matrix(this.startPoints.transform).transform({

x: r,
y: a
}, !0) : this.el.move(n, s));
return i
}, e.prototype.end = function(e) {

var t = this.drag(e);
this.el.fire("dragend", {

    event: e,
    p: t,
    m: this.m,
    handler: this
}), SVG.off(window, "mousemove.drag"), SVG.off(window, "touchmove.drag"), SVG.off(window, "mouseup.drag"), SVG.off(window, "touchend.drag")
}, SVG.extend(SVG.Element, {

draggable: function(t, i) {

    "function"  !=  typeof t  &&  "object"  !=  typeof t  ||  (i = t, t = !0);
    var n = this.remember("_draggable")  ||  new e(this);
    return (t = void 0   == =  t  ||  t) ? n.init(i  ||  {
    }, t) : (this.off("mousedown.drag"), this.off("touchstart.drag")), this
}
})
}).call(this)
}
