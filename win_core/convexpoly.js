/**
 * Module: ConvexPoly
 * Original ID: 311
 * Exports: ConvexPoly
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
t.ConvexPoly = void 0;
var a,
s = o(n(0)),
l = n(11),
h = n(17);
a = h.WinPolygon,
i(c, a),
c.create = function(e, t, n, r) {

    var i,
    o,
    a = r / 2,
    c = 2 * a,
    u = (n - c) / 2;
    switch (t  ! ==   l.Direction.Left  &&  t  ! ==   l.Direction.Right  ||  (o = n,
    n = r,
    r = o),
    t) {

        case l.Direction.Down:
        i = h.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, -r), s.default.vector(-n, 0), s.default.vector(0, r), s.default.vector(u, 0), s.default.vector(0, a), s.default.vector(c, 0), s.default.vector(0, -a)]);
        break;
        case l.Direction.Left:
        i = h.PolygonCreator.Ins.joinRelativePro([s.default.vector(n, 0), s.default.vector(0, -r), s.default.vector(-n, 0), s.default.vector(0, u), s.default.vector(-a, 0), s.default.vector(0, c), s.default.vector(a, 0)]);
        break;
        case l.Direction.Up:
        i = h.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, r), s.default.vector(n, 0), s.default.vector(0, -r), s.default.vector(-u, 0), s.default.vector(0, -a), s.default.vector(-c, 0), s.default.vector(0, a)]);
        break;
        default:
        i = h.PolygonCreator.Ins.joinRelativePro([s.default.vector(-n, 0), s.default.vector(0, r), s.default.vector(n, 0), s.default.vector(0, -u), s.default.vector(a, 0), s.default.vector(0, -c), s.default.vector(-a, 0)])
    }
return i.translate(s.default.vector(i.box.center.clone(), e)),
i.edges
}
,
Object.defineProperty(c.prototype, "cutAnglesCount", {

    get: function() {

        return 2
    },
enumerable: !1,
configurable: !0
}),
c.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = h.PolyType.convex,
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

    return void 0   == =  t  &&  (t = l.Direction.Up),
    void 0   == =  n  &&  (n = 2400),
    void 0   == =  r  &&  (r = 1600),
    i = a.call(this, i  ||  c.create(e, t, n, r))  ||  this,
    i.cpt = e,
    i.direction = t,
    i.width = n,
    i.height = r,
    i
}
t.ConvexPoly = i
}
