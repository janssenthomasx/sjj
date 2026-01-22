/**
 * Module: module_sqCH
 * Original ID: sqCH
 */

function(A, t, e) {

    "use strict";
    // Class: g
var g = function(A, t) {

        this.head_ = A,
        this.tail_ = t,
        this.search_node_ = A
    };
g.prototype.head = function() {

    return this.head_
},
g.prototype.setHead = function(A) {

    this.head_ = A
},
g.prototype.tail = function() {

    return this.tail_
},
g.prototype.setTail = function(A) {

    this.tail_ = A
},
g.prototype.search = function() {

    return this.search_node_
},
g.prototype.setSearch = function(A) {

    this.search_node_ = A
},
g.prototype.findSearchNode = function() {

    return this.search_node_
},
g.prototype.locateNode = function(A) {

    var t = this.search_node_;
    if (A < t.value) {

        for (; t = t.prev;)
        if (A  >=  t.value) return this.search_node_ = t,
        t
    } else
for (; t = t.next;)
if (A < t.value) return this.search_node_ = t.prev,
t.prev;
return null
},
g.prototype.locatePoint = function(A) {

    var t = A.x,
    e = this.findSearchNode(t),
    g = e.point.x;
    if (t   == =  g) {

        if (A  ! ==   e.point)
        if (A   == =  e.prev.point) e = e.prev;
        else {

            if (A  ! ==   e.next.point) throw new Error("poly2tri Invalid AdvancingFront.locatePoint() call");
            e = e.next
        }
} else if (t < g)
for (;
(e = e.prev)  &&  A  ! ==   e.point;);
else
for (;
(e = e.next)  &&  A  ! ==   e.point;);
return e  &&  (this.search_node_ = e),
e
},
A.exports = g,
A.exports.Node = function(A, t) {

    this.point = A,
    this.triangle = t  ||  null,
    this.next = null,
    this.prev = null,
    this.value = A.x
}
}
