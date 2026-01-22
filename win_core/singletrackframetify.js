/**
 * Module: SingleTrackFrametify
 * Original ID: 169
 * Exports: SingleTrackFrametify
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
t.SingleTrackFrametify = void 0;
var o,
a = n(58),
s = n(11),
l = n(1),
h = n(2);
o = a.Frametify,
i(c, o),
c.prototype.innerPolygons = function(e) {

    var t = this;
    this.outsidePath = this.poly.edges.map((function(e) {

        return e.clone()
    }
));
var n = this.poly.parallelPoly(e, !0);
this.innerEdges = n.edges;
var r = n.edges;
this.poly.hidden.forEach((function(n) {

    var i = e[0];
    n   == =  s.Direction.Down ? i = e[1] : n   == =  s.Direction.Right ? i = e[2] : n   == =  s.Direction.Up  &&  (i = e[3]);
    var o = t.poly.pullingHeight.get(n);
    o  &&  (i  -=  o),
    r = t.expendInnerPoly(r, n, i)
}
));
var i = new l.WinPolygon(r);
return (r = i.edges).forEach((function(e, t) {

    i.edDock.docks.push(h.Dock.Frame(new h.PolyId(t)))
}
)),
this.poly.hidden.forEach((function(e) {

    e   == =  s.Direction.Up ? e = s.Direction.Down : e   == =  s.Direction.Down  &&  (e = s.Direction.Up),
    e = s.EdgeFinder.Instance.findIndex(e, i),
    i.edDock.docks[e] = h.Dock.None()
}
)),
[i]
}
,
c.prototype.expendInnerPoly = function(e, t, n) {

    var r = e.length;
    return t   == =  s.Direction.Left  &&  (e[0] = e[0].translate(-n, 0),
    a.Frametify.edgeIntersection(e, (0 + r - 1) % r),
    a.Frametify.edgeIntersection(e, 0)),
    t   == =  s.Direction.Down  &&  (e[1] = e[1].translate(0, n),
    a.Frametify.edgeIntersection(e, (1 + r - 1) % r),
    a.Frametify.edgeIntersection(e, 1)),
    t   == =  s.Direction.Right  &&  (e[2] = e[2].translate(n, 0),
    a.Frametify.edgeIntersection(e, (2 + r - 1) % r),
    a.Frametify.edgeIntersection(e, 2)),
    t   == =  s.Direction.Up  &&  (e[3] = e[3].translate(0, -n),
    a.Frametify.edgeIntersection(e, (3 + r - 1) % r),
    a.Frametify.edgeIntersection(e, 3)),
    e
}
,
c.prototype.barPolygons = function(e, t) {

    return this.poly.hidden.some((function(e) {

        return e   == =  s.Direction.Left
    }
))  &&  (t[0] = t[1] = h.EdgeJointWay.Horizontal),
this.poly.hidden.some((function(e) {

    return e   == =  s.Direction.Right
}
))  &&  (t[2] = t[3] = h.EdgeJointWay.Horizontal),
this.poly.hidden.some((function(e) {

    return e   == =  s.Direction.Down
}
))  &&  (t[1] = t[2] = h.EdgeJointWay.Vertical),
this.poly.hidden.some((function(e) {

    return e   == =  s.Direction.Up
}
))  &&  (t[3] = t[0] = h.EdgeJointWay.Vertical),
t = this.createBar(this.outsidePath, this.innerEdges, t),
this.poly.hidden.some((function(e) {

    return e   == =  s.Direction.Left
}
))  &&  (t[0].virtual = !0),
this.poly.hidden.some((function(e) {

    return e   == =  s.Direction.Right
}
))  &&  (t[2].virtual = !0),
this.poly.hidden.some((function(e) {

    return e   == =  s.Direction.Down
}
))  &&  (t[1].virtual = !0),
this.poly.hidden.some((function(e) {

    return e   == =  s.Direction.Up
}
))  &&  (t[3].virtual = !0),
t
}
,
i = c;
function c(e) {

    var t = o.call(this, e)  ||  this;
    return t.poly = e,
    t.innerEdges = [],
    t.outsidePath = [],
    t
}
t.SingleTrackFrametify = i
}
