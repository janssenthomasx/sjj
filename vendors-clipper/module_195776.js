/**
 * Module: module_195776
 * Original ID: 195776
 */

A => {

    function t(A, t) {

        this._cells = [],
        this._cellSize = t,
        this._reverseCellSize = 1 / t;
        for (var e = 0; e < A.length; e++) {

            var r = A[e],
            n = this.coordToCellNum(r[0]),
            i = this.coordToCellNum(r[1]);
            if (this._cells[n]) this._cells[n][i] ? this._cells[n][i].push(r) : this._cells[n][i] = [r];
            else {

                var o = [];
                o[i] = [r],
                this._cells[n] = o
            }
    }
}
t.prototype = {

    cellPoints: function(A, t) {

        return void 0  ! ==   this._cells[A]  &&  void 0  ! ==   this._cells[A][t] ? this._cells[A][t] : []
    },
rangePoints: function(A) {

    for (var t = this.coordToCellNum(A[0]), e = this.coordToCellNum(A[1]), r = this.coordToCellNum(A[2]), n = this.coordToCellNum(A[3]), i = [], o = t; o  <=  r; o++)
    for (var a = e; a  <=  n; a++)
    for (var g = 0; g < this.cellPoints(o, a).length; g++) i.push(this.cellPoints(o, a)[g]);
    return i
},
removePoint: function(A) {

    for (var t, e = this.coordToCellNum(A[0]), r = this.coordToCellNum(A[1]), n = this._cells[e][r], i = 0; i < n.length; i++)
    if (n[i][0]   == =  A[0]  &&  n[i][1]   == =  A[1]) {

        t = i;
        break
    }
return n.splice(t, 1),
n
},
trunc: Math.trunc  ||  function(A) {

    return A - A % 1
},
coordToCellNum: function(A) {

    return this.trunc(A * this._reverseCellSize)
},
extendBbox: function(A, t) {

    return [A[0] - t * this._cellSize,
        A[1] - t * this._cellSize,
        A[2] + t * this._cellSize,
        A[3] + t * this._cellSize]
}
},
A.exports = function(A, e) {

    return new t(A, e)
}
}
