/**
 * Module: module_K2r1
 * Original ID: K2r1
 */

function(A, t, e) {

    "use strict";
    var g = e("D/ms"),
    I = e("1MPn"),
    i = e("nQ3c"),
    o = e("yhVm"),
    r = e("sqCH"),
    C = r.Node,
    n = function(A, t) {

        if (this.p = A, this.q = t, A.y > t.y) this.q = A,
        this.p = t;
        else if (A.y   == =  t.y)
        if (A.x > t.x) this.q = A,
        this.p = t;
        else if (A.x   == =  t.x) throw new g("poly2tri Invalid Edge constructor: repeated points!", [A]);
        this.q._p2t_edge_list  ||  (this.q._p2t_edge_list = []),
        this.q._p2t_edge_list.push(this)
    },
s = function() {

    this.left_node = null,
    this.bottom_node = null,
    this.right_node = null,
    this.width = 0,
    this.left_highest = !1
};
s.prototype.clear = function() {

    this.left_node = null,
    this.bottom_node = null,
    this.right_node = null,
    this.width = 0,
    this.left_highest = !1
};
var a = function() {

    this.constrained_edge = null,
    this.right = !1
},
B = function(A, t) {

    t = t  ||  {
    },
this.triangles_ = [],
this.map_ = [],
this.points_ = t.cloneArrays ? A.slice(0) : A,
this.edge_list = [],
this.pmin_ = this.pmax_ = null,
this.front_ = null,
this.head_ = null,
this.tail_ = null,
this.af_head_ = null,
this.af_middle_ = null,
this.af_tail_ = null,
this.basin = new s,
this.edge_event = new a,
this.initEdges(this.points_)
};
B.prototype.addHole = function(A) {

    this.initEdges(A);
    var t,
    e = A.length;
    for (t = 0; t < e; t++) this.points_.push(A[t]);
    return this
},
B.prototype.AddHole = B.prototype.addHole,
B.prototype.addHoles = function(A) {

    var t,
    e = A.length;
    for (t = 0; t < e; t++) this.initEdges(A[t]);
    return this.points_ = this.points_.concat.apply(this.points_, A),
    this
},
B.prototype.addPoint = function(A) {

    return this.points_.push(A),
    this
},
B.prototype.AddPoint = B.prototype.addPoint,
B.prototype.addPoints = function(A) {

    return this.points_ = this.points_.concat(A),
    this
},
B.prototype.triangulate = function() {

    return o.triangulate(this),
    this
},
B.prototype.getBoundingBox = function() {

    return {

        min: this.pmin_,
        max: this.pmax_
    }
},
B.prototype.getTriangles = function() {

    return this.triangles_
},
B.prototype.GetTriangles = B.prototype.getTriangles,
B.prototype.front = function() {

    return this.front_
},
B.prototype.pointCount = function() {

    return this.points_.length
},
B.prototype.head = function() {

    return this.head_
},
B.prototype.setHead = function(A) {

    this.head_ = A
},
B.prototype.tail = function() {

    return this.tail_
},
B.prototype.setTail = function(A) {

    this.tail_ = A
},
B.prototype.getMap = function() {

    return this.map_
},
B.prototype.initTriangulation = function() {

    var A,
    t = this.points_[0].x,
    e = this.points_[0].x,
    g = this.points_[0].y,
    i = this.points_[0].y,
    o = this.points_.length;
    for (A = 1; A < o; A++) {

        var r = this.points_[A];
        r.x > t  &&  (t = r.x),
        r.x < e  &&  (e = r.x),
        r.y > g  &&  (g = r.y),
        r.y < i  &&  (i = r.y)
    }
this.pmin_ = new I(e, i),
this.pmax_ = new I(t, g);
var C = .3 * (t - e),
n = .3 * (g - i);
this.head_ = new I(t + C, i - n),
this.tail_ = new I(e - C, i - n),
this.points_.sort(I.compare)
},
B.prototype.initEdges = function(A) {

    var t,
    e = A.length;
    for (t = 0; t < e; ++t) this.edge_list.push(new n(A[t], A[(t + 1) % e]))
},
B.prototype.getPoint = function(A) {

    return this.points_[A]
},
B.prototype.addToMap = function(A) {

    this.map_.push(A)
},
B.prototype.locateNode = function(A) {

    return this.front_.locateNode(A.x)
},
B.prototype.createAdvancingFront = function() {

    var A,
    t,
    e,
    g = new i(this.points_[0], this.tail_, this.head_);
    this.map_.push(g),
    A = new C(g.getPoint(1), g),
    t = new C(g.getPoint(0), g),
    e = new C(g.getPoint(2)),
    this.front_ = new r(A, e),
    A.next = t,
    t.next = e,
    t.prev = A,
    e.prev = t
},
B.prototype.removeNode = function(A) {
},
B.prototype.mapTriangleToNodes = function(A) {

    for (var t = 0; t < 3; ++t)
    if (!A.getNeighbor(t)) {

        var e = this.front_.locatePoint(A.pointCW(A.getPoint(t)));
        e  &&  (e.triangle = A)
    }
},
B.prototype.removeFromMap = function(A) {

    var t,
    e = this.map_,
    g = e.length;
    for (t = 0; t < g; t++)
    if (e[t]   == =  A) {

        e.splice(t, 1);
        break
    }
},
B.prototype.meshClean = function(A) {

    for (var t, e, g = [A]; t = g.pop();)
    if (!t.isInterior())
    for (t.setInterior(!0), this.triangles_.push(t), e = 0; e < 3; e++) t.constrained_edge[e]  ||  g.push(t.getNeighbor(e))
},
A.exports = B
}
