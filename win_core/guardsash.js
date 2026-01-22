/**
 * Module: GuardSash
 * Original ID: 389
 * Exports: GuardSash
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
t.GuardSash = void 0;
var a,
s = o(n(0)),
l = n(59),
h = n(10),
c = (o = n(1),
n(1)),
u = n(2),
p = n(11),
d = n(17);
a = o.Sash,
i(f, a),
f.prototype.updatePoly = function(e) {

    e  &&  (this.polygon = e),
    this.makeRenderPoly(),
    a.prototype.updatePoly.call(this),
    this.heightDim.updatePoly()
}
,
f.prototype.toJSON = function() {

    return Object.assign(a.prototype.toJSON.call(this), {

        ht: this.height
    })
}
,
f.prototype.deserialize = function(e) {

    return a.prototype.deserialize.call(this, e),
    this.height = e.ht,
    this
}
,
Object.defineProperty(f.prototype, "Zindex", {

    get: function() {

        return u.DisplayUtils.sortSashZIndexes(this)
    },
enumerable: !1,
configurable: !0
}),
f.prototype.makeRenderPoly = function() {

    var e,
    t,
    n,
    r;
    this.polygon.isEmpty  ||  (t = this.polygon.clone(),
    n = p.EdgeFinder.Instance.findIndex(p.Direction.Down, t),
    r = p.EdgeFinder.Instance.findIndex(p.Direction.Up, t),
    (e = Array(4).fill(this.profileSize))[n] = e[r] = 0,
    n = (t = this.findOuterPoly(t, e)).box,
    r = s.default.point(n.xmin, n.ymax - this.height),
    e = s.default.point(n.xmin, n.ymax),
    t = s.default.point(n.xmax, n.ymax),
    n = s.default.point(n.xmax, n.ymax - this.height),
    r = [s.default.segment(r, e), s.default.segment(e, t), s.default.segment(t, n), s.default.segment(n, r)],
    this.frameManager.renderPoly = new d.SingleTrackPolygon(this.polygon.box.center, [p.Direction.Up, p.Direction.Down], r))
}
,
f.prototype.findOuterPoly = function(e, t) {

    return new d.WinPolygon(h.Frametify.findParallelEdges(e.edges, t, !1, e.orientation, !0))
}
,
f.prototype.hitBar = function(e, t) {

    return this.mulManager.hitBar(e, t)
}
,
i = f;
function f(e, t, n) {

    return n = a.call(this, e, t, n, l.ShapeType.GuardSash)  ||  this,
    n.height = 1e3,
    n.makeRenderPoly(),
    n.frameManager.recreateBars(),
    n.mulManager.updatePoly(),
    n.heightDim = new c.GuardSashHeightDim(n),
    n.polygon.isEmpty  ||  n.heightDim.updatePoly(),
    n
}
t.GuardSash = i
}
