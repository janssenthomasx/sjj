/**
 * Module: module_nQ3c
 * Original ID: nQ3c
 */

function(A, t, e) {

    "use strict";
    // Class: g
var g = function(A, t, e) {

        this.points_ = [A,
            t,
            e],
        this.neighbors_ = [null,
            null,
            null],
        this.interior_ = !1,
        this.constrained_edge = [!1,
            !1,
            !1],
        this.delaunay_edge = [!1,
            !1,
            !1]
    },
I = e("BsaC").toString;
g.prototype.toString = function() {

    return "[" + I(this.points_[0]) + I(this.points_[1]) + I(this.points_[2]) + "]"
},
g.prototype.getPoint = function(A) {

    return this.points_[A]
},
g.prototype.GetPoint = g.prototype.getPoint,
g.prototype.getPoints = function() {

    return this.points_
},
g.prototype.getNeighbor = function(A) {

    return this.neighbors_[A]
},
g.prototype.containsPoint = function(A) {

    var t = this.points_;
    return A   == =  t[0]  ||  A   == =  t[1]  ||  A   == =  t[2]
},
g.prototype.containsEdge = function(A) {

    return this.containsPoint(A.p)  &&  this.containsPoint(A.q)
},
g.prototype.containsPoints = function(A, t) {

    return this.containsPoint(A)  &&  this.containsPoint(t)
},
g.prototype.isInterior = function() {

    return this.interior_
},
g.prototype.setInterior = function(A) {

    return this.interior_ = A,
    this
},
g.prototype.markNeighborPointers = function(A, t, e) {

    var g = this.points_;
    if (A   == =  g[2]  &&  t   == =  g[1]  ||  A   == =  g[1]  &&  t   == =  g[2]) this.neighbors_[0] = e;
    else if (A   == =  g[0]  &&  t   == =  g[2]  ||  A   == =  g[2]  &&  t   == =  g[0]) this.neighbors_[1] = e;
    else {

        if (!(A   == =  g[0]  &&  t   == =  g[1]  ||  A   == =  g[1]  &&  t   == =  g[0])) throw new Error("poly2tri Invalid Triangle.markNeighborPointers() call");
        this.neighbors_[2] = e
    }
},
g.prototype.markNeighbor = function(A) {

    var t = this.points_;
    A.containsPoints(t[1], t[2]) ? (this.neighbors_[0] = A, A.markNeighborPointers(t[1], t[2], this)) : A.containsPoints(t[0], t[2]) ? (this.neighbors_[1] = A, A.markNeighborPointers(t[0], t[2], this)) : A.containsPoints(t[0], t[1])  &&  (this.neighbors_[2] = A, A.markNeighborPointers(t[0], t[1], this))
},
g.prototype.clearNeighbors = function() {

    this.neighbors_[0] = null,
    this.neighbors_[1] = null,
    this.neighbors_[2] = null
},
g.prototype.clearDelaunayEdges = function() {

    this.delaunay_edge[0] = !1,
    this.delaunay_edge[1] = !1,
    this.delaunay_edge[2] = !1
},
g.prototype.pointCW = function(A) {

    var t = this.points_;
    return A   == =  t[0] ? t[2] : A   == =  t[1] ? t[0] : A   == =  t[2] ? t[1] : null
},
g.prototype.pointCCW = function(A) {

    var t = this.points_;
    return A   == =  t[0] ? t[1] : A   == =  t[1] ? t[2] : A   == =  t[2] ? t[0] : null
},
g.prototype.neighborCW = function(A) {

    return A   == =  this.points_[0] ? this.neighbors_[1] : A   == =  this.points_[1] ? this.neighbors_[2] : this.neighbors_[0]
},
g.prototype.neighborCCW = function(A) {

    return A   == =  this.points_[0] ? this.neighbors_[2] : A   == =  this.points_[1] ? this.neighbors_[0] : this.neighbors_[1]
},
g.prototype.getConstrainedEdgeCW = function(A) {

    return A   == =  this.points_[0] ? this.constrained_edge[1] : A   == =  this.points_[1] ? this.constrained_edge[2] : this.constrained_edge[0]
},
g.prototype.getConstrainedEdgeCCW = function(A) {

    return A   == =  this.points_[0] ? this.constrained_edge[2] : A   == =  this.points_[1] ? this.constrained_edge[0] : this.constrained_edge[1]
},
g.prototype.getConstrainedEdgeAcross = function(A) {

    return A   == =  this.points_[0] ? this.constrained_edge[0] : A   == =  this.points_[1] ? this.constrained_edge[1] : this.constrained_edge[2]
},
g.prototype.setConstrainedEdgeCW = function(A, t) {

    A   == =  this.points_[0] ? this.constrained_edge[1] = t : A   == =  this.points_[1] ? this.constrained_edge[2] = t : this.constrained_edge[0] = t
},
g.prototype.setConstrainedEdgeCCW = function(A, t) {

    A   == =  this.points_[0] ? this.constrained_edge[2] = t : A   == =  this.points_[1] ? this.constrained_edge[0] = t : this.constrained_edge[1] = t
},
g.prototype.getDelaunayEdgeCW = function(A) {

    return A   == =  this.points_[0] ? this.delaunay_edge[1] : A   == =  this.points_[1] ? this.delaunay_edge[2] : this.delaunay_edge[0]
},
g.prototype.getDelaunayEdgeCCW = function(A) {

    return A   == =  this.points_[0] ? this.delaunay_edge[2] : A   == =  this.points_[1] ? this.delaunay_edge[0] : this.delaunay_edge[1]
},
g.prototype.setDelaunayEdgeCW = function(A, t) {

    A   == =  this.points_[0] ? this.delaunay_edge[1] = t : A   == =  this.points_[1] ? this.delaunay_edge[2] = t : this.delaunay_edge[0] = t
},
g.prototype.setDelaunayEdgeCCW = function(A, t) {

    A   == =  this.points_[0] ? this.delaunay_edge[2] = t : A   == =  this.points_[1] ? this.delaunay_edge[0] = t : this.delaunay_edge[1] = t
},
g.prototype.neighborAcross = function(A) {

    return A   == =  this.points_[0] ? this.neighbors_[0] : A   == =  this.points_[1] ? this.neighbors_[1] : this.neighbors_[2]
},
g.prototype.oppositePoint = function(A, t) {

    var e = A.pointCW(t);
    return this.pointCW(e)
},
g.prototype.legalize = function(A, t) {

    var e = this.points_;
    if (A   == =  e[0]) e[1] = e[0],
    e[0] = e[2],
    e[2] = t;
    else if (A   == =  e[1]) e[2] = e[1],
    e[1] = e[0],
    e[0] = t;
    else {

        if (A  ! ==   e[2]) throw new Error("poly2tri Invalid Triangle.legalize() call");
        e[0] = e[2],
        e[2] = e[1],
        e[1] = t
    }
},
g.prototype.index = function(A) {

    var t = this.points_;
    if (A   == =  t[0]) return 0;
    if (A   == =  t[1]) return 1;
    if (A   == =  t[2]) return 2;
    throw new Error("poly2tri Invalid Triangle.index() call")
},
g.prototype.edgeIndex = function(A, t) {

    var e = this.points_;
    if (A   == =  e[0]) {

        if (t   == =  e[1]) return 2;
        if (t   == =  e[2]) return 1
    } else if (A   == =  e[1]) {

    if (t   == =  e[2]) return 0;
    if (t   == =  e[0]) return 2
} else if (A   == =  e[2]) {

if (t   == =  e[0]) return 1;
if (t   == =  e[1]) return 0
}
return -1
},
g.prototype.markConstrainedEdgeByIndex = function(A) {

    this.constrained_edge[A] = !0
},
g.prototype.markConstrainedEdgeByEdge = function(A) {

    this.markConstrainedEdgeByPoints(A.p, A.q)
},
g.prototype.markConstrainedEdgeByPoints = function(A, t) {

    var e = this.points_;
    t   == =  e[0]  &&  A   == =  e[1]  ||  t   == =  e[1]  &&  A   == =  e[0] ? this.constrained_edge[2] = !0 : t   == =  e[0]  &&  A   == =  e[2]  ||  t   == =  e[2]  &&  A   == =  e[0] ? this.constrained_edge[1] = !0 : (t   == =  e[1]  &&  A   == =  e[2]  ||  t   == =  e[2]  &&  A   == =  e[1])  &&  (this.constrained_edge[0] = !0)
},
A.exports = g
}
