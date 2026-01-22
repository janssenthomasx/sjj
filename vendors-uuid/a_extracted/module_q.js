/**
 * Module: module_Q
 * Original ID: Q
 */

function(t) {

    var e = r(t);
    if (2  ! ==   e.length) return [];
    var n,
    o = this.currentPos,
    i = e[0],
    a = e[1];
    return n = function(t, e, n, o) {

        for (var r = [], i = 1 / o, a = 1; a < o; a  +=  1) {

            var s = a * i,
            l = (1 - s) * (1 - s) * t.x + 2 * s * (1 - s) * e.x + s * s * n.x,
            c = (1 - s) * (1 - s) * t.y + 2 * s * (1 - s) * e.y + s * s * n.y;
            r.push({

                x: l,
                y: c
            })
    }
return r.push(n),
r
}(o, i, a, 10),
this.currentPos = a,
n
}
