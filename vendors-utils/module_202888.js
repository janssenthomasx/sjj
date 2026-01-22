/**
 * Module: module_202888
 * Original ID: 202888
 */

(A, g) => {

    "use strict";
    Object.defineProperty(g, "__esModule", {

        value: !0
    }),
g.MergePoint = g.Disjoint = void 0;
var I = function() {

    function A() {

        this.set = []
    }
return A.prototype.clear = function() {

    this.set.length = 0
},
A.prototype.find = function(A) {

    for (; this.set.length  <=  A;) this.set.push(this.set.length);
    return A  ==  this.set[A] ? A : this.set[A] = this.find(this.set[A])
},
A.prototype.merge = function(A, g) {

    A < 0  ||  g < 0  ||  ((A = this.find(A)) < (g = this.find(g)) ? this.set[g] = A : this.set[A] = g)
},
A
}();
g.Disjoint = I;
var C = function() {

    function A(A) {

        void 0   == =  A  &&  (A = 1e-6),
        this.tol = A,
        this._tmp = [
            [],
            [],
            []
        ],
    this._disjoint = new I
}
return A.prototype.clear = function() {

    this._disjoint.clear()
},
A.prototype.merge = function(A) {

    if (0  ==  A.length) return {

        index: [],
        points: []
    };
for (var g = A[0].length - 1, I = [], C = 0; C < A.length; ++C) I.push(C);
this.clear(),
I.sort((function(I, C) {

    return A[I][g] - A[C][g]
})),
this._mergeex(A, I, 0, I.length, g);
var e = [];
for (C = 0; C < A.length; ++C) this._disjoint.find(C)  !=  C ? I[C] = I[this._disjoint.find(C)] : (I[C] = e.length, e.push(A[C]));
return {

    index: I,
    points: e
}
},
A.prototype._mergeex = function(A, g, I, C, e) {

    if (!(C - I < 2))
    if (e) {

        var B = C + I >> 1,
        t = A[g[B]][e];
        this._mergeex(A, g, I, B, e),
        this._mergeex(A, g, B, C, e);
        var i = this._tmp[e];
        i.length = 0;
        for (var Q = I; Q < C; ++Q) Math.abs(A[g[Q]][e] - t) > this.tol  ||  i.push(g[Q]);
        var E = e - 1;
        i.sort((function(g, I) {

            return A[g][E] - A[I][E]
        })),
    this._mergeex(A, i, 0, i.length, E)
} else
for (Q = 1; Q < g.length; ++Q) Math.abs(A[this._disjoint.find(g[Q])][0] - A[this._disjoint.find(g[Q - 1])][0]) > this.tol  ||  this._disjoint.merge(g[Q], g[Q - 1])
},
A
}();
g.MergePoint = C
}
