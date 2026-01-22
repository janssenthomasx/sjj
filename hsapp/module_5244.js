/**
 * Module: module_5244
 * Original ID: 5244
 */

(e, t, i) => {

    var n = i(9414);

    function s() {

        this._arr = [],
        this._keyIndices = {
        }
}
e.exports = s,
s.prototype.size = function() {

    return this._arr.length
},
s.prototype.keys = function() {

    return this._arr.map((function(e) {

        return e.key
    }))
},
s.prototype.has = function(e) {

    return n.has(this._keyIndices, e)
},
s.prototype.priority = function(e) {

    var t = this._keyIndices[e];
    if (void 0  ! ==   t) return this._arr[t].priority
},
s.prototype.min = function() {

    if (0   == =  this.size()) throw new Error("Queue underflow");
    return this._arr[0].key
},
s.prototype.add = function(e, t) {

    var i = this._keyIndices;
    if (e = String(e), !n.has(i, e)) {

        var s = this._arr,
        o = s.length;
        return i[e] = o,
        s.push({

            key: e,
            priority: t
        }),
    this._decrease(o),
    !0
}
return !1
},
s.prototype.removeMin = function() {

    this._swap(0, this._arr.length - 1);
    var e = this._arr.pop();
    return delete this._keyIndices[e.key],
    this._heapify(0),
    e.key
},
s.prototype.decrease = function(e, t) {

    var i = this._keyIndices[e];
    if (t > this._arr[i].priority) throw new Error("New priority is greater than current priority. Key: " + e + " Old: " + this._arr[i].priority + " New: " + t);
    this._arr[i].priority = t,
    this._decrease(i)
},
s.prototype._heapify = function(e) {

    var t = this._arr,
    i = 2 * e,
    n = i + 1,
    s = e;
    i < t.length  &&  (s = t[i].priority < t[s].priority ? i : s, n < t.length  &&  (s = t[n].priority < t[s].priority ? n : s), s  ! ==   e  &&  (this._swap(e, s), this._heapify(s)))
},
s.prototype._decrease = function(e) {

    for (var t, i = this._arr, n = i[e].priority; 0  ! ==   e  &&  !(i[t = e >> 1].priority < n);) this._swap(e, t),
    e = t
},
s.prototype._swap = function(e, t) {

    var i = this._arr,
    n = this._keyIndices,
    s = i[e],
    o = i[t];
    i[e] = o,
    i[t] = s,
    n[o.key] = e,
    n[s.key] = t
}
}
