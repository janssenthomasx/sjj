/**
 * Module: Hollow2Polygon
 * Original ID: 335
 * Exports: Hollow2Polygon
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
t.Hollow2Polygon = void 0;
var o,
a = n(10),
s = n(17);
o = s.Kfc4Polygon,
i(l, o),
Object.defineProperty(l.prototype, "asMulEdgeIndexes", {

    get: function() {

        return [7]
    },
enumerable: !1,
configurable: !0
}),
l.prototype.toJSON = function() {

    var e = o.prototype.toJSON.call(this);
    return e.type = s.PolyType.hollow2,
    e
}
,
l.prototype._clone = function() {

    var e = [];
    return this.edges.forEach((function(t) {

        return e.push(t.clone())
    }
)),
new l(e)
}
,
l.prototype.initPoly = function() {

    o.prototype.initPoly.call(this),
    this.imIdx = new Map([[0, 0], [1, 1], [2, 2], [3, 7], [4, 4], [5, 7], [6, 2], [7, 3], [8, 4], [9, 5], [10, 6], [11, 7]])
}
,
l.prototype.frametify = function(e, t) {

    return new a.Hollow2Frametify(this).run(e, t)
}
,
l.prototype.fixFrameCCBars = function(e) {

    e = e[7],
    this.toMulCCBar(e),
    e.connectCount = 2,
    e.dockCount = 2
}
,
l.prototype.wrapEdges = function(e) {

    return new l(e)
}
,
i = l;
function l() {

    return null  ! ==   o  &&  o.apply(this, arguments)  ||  this
}
t.Hollow2Polygon = i
}
