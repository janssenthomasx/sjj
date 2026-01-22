/**
 * Module: FrameTool
 * Original ID: 141
 * Exports: FrameTool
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
t.FrameTool = void 0;
var a,
s = o(n(0)),
l = n(2),
h = (o = n(45),
n(1));
a = o.DragDrawTool,
i(c, a),
Object.defineProperty(c.prototype, "clickShape", {

    get: function() {

        return h.PolygonCreator.Ins.create(this.name, this.curPt)
    },
enumerable: !1,
configurable: !0
}),
c.prototype.restart = function() {

    a.prototype.restart.call(this),
    this.view.toolManager.releaseTool()
}
,
Object.defineProperty(c.prototype, "framePolygon", {

    get: function() {

        var e = this.curPt;
        if (!this.firstPt  ||  this.firstPt.equalTo(this.curPt))
        return h.PolygonCreator.Ins.create(this.name, e);
        e = s.default.point((this.firstPt.x + this.curPt.x) / 2, (this.firstPt.y + this.curPt.y) / 2);
        var t = h.PolygonCreator.Ins.create(this.name, e)
        , n = t.box.xmax - t.box.xmin
        , r = t.box.ymax - t.box.ymin;
        if (0  ==  r  ||  0  ==  n)
        return t;
        var i = n / r
        , o = Math.abs(this.curPt.x - this.firstPt.x)
        , a = Math.abs(this.curPt.y - this.firstPt.y);
        e = 1;
        return l.Utils.isZero((e = (o = o < n ? n : o) / (a = a < r ? r : a) < i ? o / n : a / r) - 1) ? t : t.scale(e)
    },
enumerable: !1,
configurable: !0
}),
c.prototype.finishDrag = function(e) {

    this.view.shapeManager.add(this.framePolygon)
}
,
i = c;
function c(e, t) {

    return e = a.call(this, e, t)  ||  this,
    e.view = t,
    e
}
t.FrameTool = i
}
