/**
 * Module: SashBottomDim
 * Original ID: 422
 * Exports: SashBottomDim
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
t.SashBottomDim = void 0;
var a,
s = o(n(0)),
l = n(11),
h = n(1);
a = h.Dimension,
i(c, a),
Object.defineProperty(c.prototype, "double", {

    get: function() {

        return this.sash,
        h.KfcSash,
        this.sash.parent
    },
enumerable: !1,
configurable: !0
}),
c.prototype.locate = function() {

    var e;
    !this.sash.polygon.isRectangle()  ||  -1  ! ==   (e = l.EdgeFinder.Instance.findIndex(l.Direction.Up, this.sash.polygon))  &&  ((e = this.sash.polygon.edge(e))instanceof s.default.Arc  ||  (this.from = e.start.clone(),
    this.to = e.end.clone()))
}
,
c.prototype.onEdit = function(e, t) {

    var n = this.sash.topFrame.view;
    this.sash.fixedWidth = e,
    this.double.updatePoly(),
    this.double.draw(n),
    n.refresh()
}
,
i = c;
function c(e, t) {

    void 0   == =  t  &&  (t = !0);
    var n = a.call(this, e)  ||  this;
    return n.sash = e,
    n.hidden = t,
    n
}
t.SashBottomDim = i
}
