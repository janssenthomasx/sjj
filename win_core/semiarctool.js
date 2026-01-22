/**
 * Module: SemiArcTool
 * Original ID: 211
 * Exports: SemiArcTool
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
);
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.SemiArcTool = void 0;
var o,
a = n(5),
s = n(45),
l = n(30);
o = s.DragDrawTool,
i(h, o),
Object.defineProperty(h.prototype, "shouldRelease", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
h.prototype.finishDrag = function(e) {

    var t = this.makeCutLine(this.name);
    this.view.shapeManager.addMullion(t)
}
,
h.prototype.makeCutLine = function(e) {

    switch (e) {

        case a.ToolType.mullion_semi_arc_pro:
        return new l.SemiArcPro(this.curPt);
        case a.ToolType.mullion_semi_arc_pro2:
        return new l.SemiArcPro2(this.curPt);
        case a.ToolType.mullion_half_wheel:
        return new l.HalfWheel(this.curPt);
        case a.ToolType.mullion_semi_segment_pro:
        return new l.SemiSegmentPro(this.curPt);
        default:
        return new l.SemiArc(this.curPt)
    }
}
,
i = h;
function h() {

    return null  ! ==   o  &&  o.apply(this, arguments)  ||  this
}
t.SemiArcTool = i
}
