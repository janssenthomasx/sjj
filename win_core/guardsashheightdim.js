/**
 * Module: GuardSashHeightDim
 * Original ID: 423
 * Exports: GuardSashHeightDim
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
t.GuardSashHeightDim = void 0;
var a,
s = o(n(0));
a = n(1).Dimension,
i(l, a),
l.prototype.locate = function() {

    var e;
    this.sash.polygon.isRectangle()  &&  (e = this.sash.polygon.box,
    this.from = s.default.point(e.center.x, e.ymax),
    this.to = s.default.point(e.center.x, e.ymax - this.sash.height))
}
,
l.prototype.onEdit = function(e, t) {

    var n = this.sash.topFrame.view;
    this.sash.height = e,
    this.sash.updatePoly(),
    this.sash.draw(n),
    n.refresh()
}
,
i = l;
function l(e) {

    var t = a.call(this, e)  ||  this;
    return t.sash = e,
    t
}
t.GuardSashHeightDim = i
}
