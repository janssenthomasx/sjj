/**
 * Module: HollowSidePoly
 * Original ID: 309
 * Exports: HollowSidePoly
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
t.HollowSidePoly = void 0;
var a,
s = o(n(0)),
l = n(11),
h = n(17);
a = h.WinPolygon,
i(c, a),
c.create = function(e, t, n, r) {

    var i,
    o = r / 2.5;
    switch (t) {

        case l.Direction.Down:
        i = h.PolygonCreator.Ins.joinRelativePro([s.default.vector(-n, 0), s.default.vector(0, r), s.default.vector(n - o, 0), s.default.vector(0, -o), s.default.vector(o, 0)]);
        break;
        case l.Direction.Left:
        i = h.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, -r), s.default.vector(-n, 0), s.default.vector(0, r - o), s.default.vector(o, 0), s.default.vector(0, o)]);
        break;
        case l.Direction.Up:
        i = h.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, r), s.default.vector(-n, 0), s.default.vector(0, -(r - o)), s.default.vector(o, 0), s.default.vector(0, -o)]);
        break;
        default:
        i = h.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, r), s.default.vector(n, 0), s.default.vector(0, -(r - o)), s.default.vector(-o, 0), s.default.vector(0, -o)])
    }
return i.translate(s.default.vector(i.box.center.clone(), e)),
i.edges
}
,
c.prototype.scale = function(e) {

    return this.width  *=  e,
    this.height  *=  e,
    a.prototype.scale.call(this, e)
}
,
c.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = h.PolyType.hollowSize,
    e.cpt = this.cpt.toJSON(),
    e
}
,
c.prototype.translate = function(e) {

    return a.prototype.translate.call(this, e),
    this.cpt = this.cpt.translate(e),
    this
}
,
c.prototype.rotate = function(e, t) {

    return a.prototype.rotate.call(this, e, t),
    this.cpt = this.cpt.rotate(e, t),
    this
}
,
c.prototype._clone = function() {

    return new c(this.cpt.clone(), this.direction, this.width, this.height, [])
}
,
i = c;
function c(e, t, n, r, i) {

    return void 0   == =  t  &&  (t = l.Direction.Right),
    void 0   == =  n  &&  (n = 2400),
    void 0   == =  r  &&  (r = 1600),
    i = a.call(this, i  ||  c.create(e, t, n, r))  ||  this,
    i.cpt = e,
    i.direction = t,
    i.width = n,
    i.height = r,
    i
}
t.HollowSidePoly = i
}
