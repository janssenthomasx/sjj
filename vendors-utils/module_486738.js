/**
 * Module: module_486738
 * Original ID: 486738
 */

function(A, g) {

    "use strict";
    var I = this  &&  this.__read  ||  function(A, g) {

        var I = "function"  ==  typeof Symbol  &&  A[Symbol.iterator];
        if (!I) return A;
        var C,
        e,
        B = I.call(A),
        t = [];
        try {

            for (;
            (void 0   == =  g  ||  g-- > 0)  &&  !(C = B.next()).done;) t.push(C.value)
        } catch (A) {

        e = {

            error: A
        }
} finally {

try {

    C  &&  !C.done  &&  (I = B.return)  &&  I.call(B)
} finally {

if (e) throw e.error
}
}
return t
};
Object.defineProperty(g, "__esModule", {

    value: !0
}),
g.Heap = void 0;
var C = function() {

    function A(A) {

        this._node = [],
        A  ||  (A = function(A, g) {

            return A < g ? -1 : A  ==  g ? 0 : 1
        }),
    this._cmp = A
}
return Object.defineProperty(A.prototype, "length", {

    get: function() {

        return this._node.length
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(A.prototype, "top", {

    get: function() {

        return this._node[0]
    },
enumerable: !1,
configurable: !0
}),
A.prototype.push = function(A) {

    return this._node.push(A),
    this._botUpdate(this._node.length - 1),
    this._node.length
},
A.prototype.pop = function() {

    var A = this._node[0];
    return this._node.length > 1 ? (this._node[0] = this._node.pop(), this._topUpdate()) : this._node.pop(),
    A
},
A.prototype._check = function(A, g) {

    return A  >=  this._node.length  ||  this._cmp(this._node[g], this._node[A])  <=  0
},
A.prototype._swap = function(A, g) {

    var C;
    C = I([this._node[g], this._node[A]], 2),
    this._node[A] = C[0],
    this._node[g] = C[1],
    A > g ? this._botUpdate(g) : this._topUpdate(g)
},
A.prototype._botUpdate = function(A) {

    A  &&  (this._check(A, A - 1 >> 1)  ||  (this._swap(A, A - 1 >> 1), this._botUpdate(A - 1 >> 1)))
},
A.prototype._topUpdate = function(A) {

    void 0   == =  A  &&  (A = 0),
    this._check(2 + (A << 1), 1 + (A << 1)) ? this._check(1 + (A << 1), A)  ||  this._swap(A, 1 + (A << 1)) : this._check(2 + (A << 1), A)  ||  this._swap(A, 2 + (A << 1))
},
A
}();
g.Heap = C
}
