/**
 * Module: SizeDim
 * Original ID: 350
 * Exports: SizeDim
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
t.SizeDim = void 0;
var a,
s = o(n(0)),
l = n(11),
h = n(8),
c = n(1);
a = c.Dimension,
i(u, a),
Object.defineProperty(u.prototype, "forHeight", {

    get: function() {

        return this._forHeight
    },
set: function(e) {

    this._forHeight  ! ==   e  &&  (this.position = e ? l.Direction.Left : l.Direction.Down,
    this._forHeight = e)
},
enumerable: !1,
configurable: !0
}),
u.prototype.locate = function() {

    this.margin = h.DrawParams.Ins.dimFontSize / 120 * 90;
    var e,
    t,
    n,
    r = this.shape.polygon.box;
    this.forHeight ? (t = this.position   == =  l.Direction.Left ? r.xmin : r.xmax,
    n = (this.position   == =  l.Direction.Right ? 1 : -1) * this.margin,
    this.from = s.default.point(t + n, r.ymin),
    this.to = s.default.point(t + n, r.ymax)) : (e = this.position   == =  l.Direction.Down ? r.ymax : r.ymin,
    n = (this.position   == =  l.Direction.Down ? 1 : -1) * this.margin,
    !(this.shape instanceof c.CornerJoiner  ||  this.shape instanceof c.Connector)  ||  (t = c.SubFrame.findBy(this.shape))  &&  (n  +=  t.profileSize),
    this.from = s.default.point(r.xmin, e + n),
    this.to = s.default.point(r.xmax, e + n))
}
,
u.prototype.onEdit = function(e) {

    this.forHeight ? this.shape.onEditHeight(e) : this.shape.onEditWidth(e)
}
,
u.prototype.cloneFrom = function(e) {

    return a.prototype.cloneFrom.call(this, e),
    this.position = e.position,
    this
}
,
u.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.position = this.position,
    e
}
,
u.prototype.deserialize = function(e) {

    a.prototype.deserialize.call(this, e),
    this.position = e.position
}
,
i = u;
function u(e, t, n, r) {

    void 0   == =  t  &&  (t = !0),
    void 0   == =  n  &&  (n = !1),
    void 0   == =  r  &&  (r = h.DrawParams.Ins.dimFontSize / 120 * 90);
    var i = a.call(this, e)  ||  this;
    return i.shape = e,
    i.hidden = n,
    i.margin = r,
    i._forHeight = !1,
    i.position = l.Direction.Down,
    i.forHeight = t,
    i
}
t.SizeDim = i
}
