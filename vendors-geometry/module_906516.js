/**
 * Module: module_906516
 * Original ID: 906516
 */

(e, t, n) => {

    var o = n(478543),
    r = (n(382490), function() {

        this.rtree = void 0, this.option = void 0
    });
r.prototype.build = function(e, t) {

    if (e  &&  !(e.length  <=  0)) {

        var n = [];
        this.option = t  ||  {
        },
    this.option.splitCount = this.option.splitCount  ||  4;
    for (var r = this.option.splitCount, a = 0, i = e.length; a < i; a++)
    for (var s = e[a], c = this._breakLineToRects(s, r), l = 0; l < r; l++) n.push(c[l]);
    var d = o();
    d.load(n),
    this.rtree = d
}
},
r.prototype.insert = function(e) {

    if (!this.rtree) return !1;
    for (var t = [], n = this.option ? this.option.splitCount : 4, o = 0, r = e.length; o < r; o++)
    for (var a = e[o], i = this._breakLineToRects(a, n), s = 0; s < n; s++) t.push(i[s]);
    return this.rtree.load(t),
    !0
},
r.prototype.searchAtPoint = function(e, t) {

    var n = {

        minX: e.x - t,
        minY: e.y - t,
        maxX: e.x + t,
        maxY: e.y + t
    };
return this.searchInRange(n)
},
r.prototype.searchInRange = function(e) {

    if (!this.rtree) return [];
    for (var t = this.rtree.search(e), n = [], o = 0, r = t.length; o < r; o++) {

        var a = t[o].obj;
        n.includes(a)  ||  n.push(a)
    }
return n
},
r.prototype._calcLength = function(e, t) {

    var n = t.x - e.x,
    o = t.y - e.y;
    return Math.sqrt(n * n + o * o)
},
r.prototype._breakLineToRects = function(e, t) {

    for (var n = e.start.x, o = e.start.y, r = (e.end.x - n) / t, a = (e.end.y - o) / t, i = [], s = n, c = o, l = 0; l < t; l++) {

        var d = s + r,
        u = c + a,
        h = {

            minX: Math.min(s, d),
            minY: Math.min(c, u),
            maxX: Math.max(s, d),
            maxY: Math.max(c, u),
            obj: e
        };
    i.push(h),
    s = d,
    c = u
}
return i
},
e.exports = r
}
