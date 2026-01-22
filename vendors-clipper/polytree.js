/**
 * Module: PolyTree
 * Original ID: 444357
 * Exports: PolyTree
 */

function(A, t, e) {

    "use strict";
    var r,
    n = this  &&  this.__extends  ||  (r = function(A, t) {

        return r = Object.setPrototypeOf  ||  {

            __proto__: []
        }
    instanceof Array  &&  function(A, t) {

        A.__proto__ = t
    }  ||  function(A, t) {

    for (var e in t) Object.prototype.hasOwnProperty.call(t, e)  &&  (A[e] = t[e])
}, r(A, t)
}, function(A, t) {

if ("function"  !=  typeof t  &&  null  ! ==   t) throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");

function e() {

    this.constructor = A
}
r(A, t), A.prototype = null   == =  t ? Object.create(t) : (e.prototype = t.prototype, new e)
});
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.PolyTree = void 0;
var i = e(969893),
o = function(A) {

    function t() {

        var t = A.call(this)  ||  this;
        return t._total = 0,
        t
    }
return n(t, A),
Object.defineProperty(t.prototype, "total", {

    get: function() {

        return this._total
    },
enumerable: !1,
configurable: !0
}),
t.prototype.getFirst = function() {

    return this.childs.length > 0 ? this.childs[0] : void 0
},
t.fromNativePolyTree = function(A, e, r) {

    var n = new t;
    return i.PolyNode.fillFromNativePolyNode(n, A, e, void 0, 0, !1),
    n._total = e.total(),
    r  &&  e.delete(),
    n
},
t
}(i.PolyNode);
t.PolyTree = o
}
