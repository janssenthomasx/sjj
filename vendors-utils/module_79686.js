/**
 * Module: module_79686
 * Original ID: 79686
 */

(A, g) => {

    "use strict";
    Object.defineProperty(g, "__esModule", {

        value: !0
    }),
g.IDGenerate = void 0;
var I = function() {

    function A() {

        this._old2new = new Map,
        this._new2old = new Map,
        this._idcount = 2
    }
return A.prototype.applyId = function() {

    return this._idcount++
},
A.prototype.getid = function(A) {

    if (0  ==  A.length) return 1;
    A.sort((function(A, g) {

        return Number.isInteger(A) ? Number.isInteger(g) ? A < g ? -1 : A   == =  g ? 0 : 1 : -1 : Number.isInteger(g) ? 1 : A < g ? -1 : A   == =  g ? 0 : 1
    }));
var g = JSON.stringify(A);
return this._old2new.has(g) ? this._old2new.get(g) : (this._old2new.set(g, this._idcount), this._new2old.set(this._idcount, A), this._idcount++)
},
A.prototype.getold = function(A) {

    return A ? this._new2old.get(A) : []
},
A
}();
g.IDGenerate = I
}
