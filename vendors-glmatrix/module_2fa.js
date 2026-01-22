/**
 * Module: module__2Fa
 * Original ID: /2Fa
 */

function(A, t) {

    function e(A) {

        this._comparator = A  ||  e.DEFAULT_COMPARATOR,
        this._elements = []
    }
A.exports = e,
e.DEFAULT_COMPARATOR = function(A, t) {

    return "number"  ==  typeof A  &&  "number"  ==  typeof t ? A - t : (A = A.toString())  ==  (t = t.toString()) ? 0 : A > t ? 1 : -1
},
e.prototype.isEmpty = function() {

    return 0   == =  this.size()
},
e.prototype.peek = function() {

    if (this.isEmpty()) throw new Error("PriorityQueue is empty");
    return this._elements[0]
},
e.prototype.deq = function() {

    var A = this.peek(),
    t = this._elements.pop(),
    e = this.size();
    if (0   == =  e) return A;
    this._elements[0] = t;
    for (var g = 0; g < e;) {

        var I = g,
        i = 2 * g + 1,
        o = 2 * g + 2;
        if (i < e  &&  this._compare(i, I)  >=  0  &&  (I = i), o < e  &&  this._compare(o, I)  >=  0  &&  (I = o), I   == =  g) break;
        this._swap(I, g),
        g = I
    }
return A
},
e.prototype.enq = function(A) {

    for (var t = this._elements.push(A), e = t - 1; e > 0;) {

        var g = Math.floor((e - 1) / 2);
        if (this._compare(e, g)  <=  0) break;
        this._swap(g, e),
        e = g
    }
return t
},
e.prototype.size = function() {

    return this._elements.length
},
e.prototype.forEach = function(A) {

    return this._elements.forEach(A)
},
e.prototype._compare = function(A, t) {

    return this._comparator(this._elements[A], this._elements[t])
},
e.prototype._swap = function(A, t) {

    var e = this._elements[A];
    this._elements[A] = this._elements[t],
    this._elements[t] = e
}
}
