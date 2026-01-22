/**
 * Module: module_147616
 * Original ID: 147616
 */

(A, t, e) => {

    var r = e(959882);

    function n() {

        this._arr = [],
        this._keyIndices = {
        }
}
A.exports = n,
n.prototype.size = function() {

    return this._arr.length
},
n.prototype.keys = function() {

    return this._arr.map((function(A) {

        return A.key
    }))
},
n.prototype.has = function(A) {

    return r.has(this._keyIndices, A)
},
n.prototype.priority = function(A) {

    var t = this._keyIndices[A];
    if (void 0  ! ==   t) return this._arr[t].priority
},
n.prototype.min = function() {

    if (0   == =  this.size()) throw new Error("Queue underflow");
    return this._arr[0].key
},
n.prototype.add = function(A, t) {

    var e = this._keyIndices;
    if (A = String(A), !r.has(e, A)) {

        var n = this._arr,
        i = n.length;
        return e[A] = i,
        n.push({

            key: A,
            priority: t
        }),
    this._decrease(i),
    !0
}
return !1
},
n.prototype.removeMin = function() {

    this._swap(0, this._arr.length - 1);
    var A = this._arr.pop();
    return delete this._keyIndices[A.key],
    this._heapify(0),
    A.key
},
n.prototype.decrease = function(A, t) {

    var e = this._keyIndices[A];
    if (t > this._arr[e].priority) throw new Error("New priority is greater than current priority. Key: " + A + " Old: " + this._arr[e].priority + " New: " + t);
    this._arr[e].priority = t,
    this._decrease(e)
},
n.prototype._heapify = function(A) {

    var t = this._arr,
    e = 2 * A,
    r = e + 1,
    n = A;
    e < t.length  &&  (n = t[e].priority < t[n].priority ? e : n, r < t.length  &&  (n = t[r].priority < t[n].priority ? r : n), n  ! ==   A  &&  (this._swap(A, n), this._heapify(n)))
},
n.prototype._decrease = function(A) {

    for (var t, e = this._arr, r = e[A].priority; 0  ! ==   A  &&  !(e[t = A >> 1].priority < r);) this._swap(A, t),
    A = t
},
n.prototype._swap = function(A, t) {

    var e = this._arr,
    r = this._keyIndices,
    n = e[A],
    i = e[t];
    e[A] = i,
    e[t] = n,
    r[i.key] = A,
    r[n.key] = t
}
}
