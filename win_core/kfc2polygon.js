/**
 * Module: Kfc2Polygon
 * Original ID: 327
 * Exports: Kfc2Polygon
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
t.Kfc2Polygon = void 0;
var a,
s = o(n(0)),
l = n(10),
h = n(11),
c = n(87),
u = n(17);
a = u.DoubleEarsPolygon,
i(p, a),
Object.defineProperty(p.prototype, "boundary", {

    get: function() {

        var e = this.edges;
        return new u.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([e[0].end, e[1].end, e[2].end, e[3].end, e[4].end, e[6].start, e[6].end, e[7].end]))
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "isSimpleClosed", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
p.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = u.PolyType.kfc2,
    e
}
,
p.prototype._clone = function() {

    var e = [];
    return this.edges.forEach((function(t) {

        return e.push(t.clone())
    }
)),
new p(this.position, e)
}
,
p.prototype.initLayout = function() {

    var e = this;
    this.clear(),
    this.initVerticalEdges(!1).forEach((function(t) {

        return e.add(t)
    }
)),
this.done(),
this.translate(s.default.vector(this.position.x, this.position.y))
}
,
p.prototype.initVerticalEdges = function(e) {

    var t,
    n = this;
    return void 0   == =  e  &&  (e = !0),
    e = this.size - 20 * this.smBoxSize / 7,
    (t = c.PolygonCreator.Ins.joinRelativePro([s.default.vector(3 * -this.smBoxSize, 0), s.default.vector(0, 20 * this.smBoxSize / 7), s.default.vector(this.smBoxSize, 0), s.default.vector(0, e), s.default.vector(this.smBoxSize, 0), s.default.vector(0, -e), s.default.vector(this.smBoxSize, 0), s.default.vector(0, 20 * -this.smBoxSize / 7)], s.default.point(2 * this.smBoxSize, 0), !1).edges)[3] = s.default.segment(s.default.point(), s.default.point(0, this.size)),
    t[5] = s.default.segment(s.default.point(this.smBoxSize, this.size), s.default.point(this.smBoxSize, 0)),
    t.forEach((function(e, r) {

        t[r] = e.translate(s.default.vector(-n.size / 6, -n.size / 3))
    }
)),
this.pullingHeight = Array(t.length).fill(0),
t
}
,
p.prototype.frametify = function(e, t) {

    return new l.Kfc2Frametify(this).run(e, t)
}
,
p.prototype.dragEdge = function(e, t, n) {

    return void 0   == =  n  &&  (n = s.default.point()),
    n = a.prototype.dragEdge.call(this, e, t, n),
    n = new p(this.position, n.edges),
    n.pullingHeight = this.pullingHeight,
    n
}
,
p.prototype.initDimInfo = function() {

    var e = a.prototype.initDimInfo.call(this);
    return e[2] = {

        idx: 2,
        dimShow: !0
    },
e[3] = {

    idx: 3,
    dimShow: !0
},
e[4] = {

    idx: 4,
    dimShow: !0
},
e[5] = {

    idx: 5,
    dimShow: !1
},
e[6] = {

    idx: 6,
    dimShow: !0
},
e[7] = {

    idx: 7,
    dimShow: !0
},
e
}
,
i = p;
function p(e, t) {

    var n = a.call(this, e, h.Direction.Up, t)  ||  this;
    return n.position = e,
    n.hasBase = !1,
    t  ||  n.initLayout(),
    n
}
t.Kfc2Polygon = i
}
