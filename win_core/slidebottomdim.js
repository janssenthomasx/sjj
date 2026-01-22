/**
 * Module: SlideBottomDim
 * Original ID: 424
 * Exports: SlideBottomDim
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
t.SlideBottomDim = void 0;
var o,
a = n(1),
s = n(11);
o = a.Dimension,
i(l, o),
l.prototype.locate = function() {

    var e = this.slide.columnPolygons[this.columnIndex]
    ,
    t = this.slide.expandHorizontally ? s.Direction.Up : s.Direction.Right;
    t = s.EdgeFinder.Instance.findIndex(t, e),
    t = e.edge(t);
    this.from = t.start.clone(),
    this.to = t.end.clone()
}
,
l.prototype.onEdit = function(e, t) {

    var n = this.slide.topFrame.view;
    this.slide.setFixedWidthForColumn(e, this.columnIndex),
    this.slide.updatePoly(),
    this.slide.draw(n),
    n.refresh()
}
,
i = l;
function l(e, t, n) {

    void 0   == =  n  &&  (n = !1);
    var r = o.call(this, e)  ||  this;
    return r.slide = e,
    r.columnIndex = t,
    r.hidden = n,
    r
}
t.SlideBottomDim = i
}
