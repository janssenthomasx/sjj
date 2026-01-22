/**
 * Module: module_C
 * Original ID: C
 */

function(t) {

    var e = r(t);
    if (3  ! ==   e.length) return [];
    var n,
    o = this.currentPos,
    i = e[0],
    a = e[1],
    s = e[2];
    return n = function(t, e, n, o, r) {

        for (var i = [], a = 1 / r, s = 1; s < r; s  +=  1) {

            var l = s * a,
            c = (1 - l) * (1 - l) * (1 - l) * t.x + 3 * l * (1 - l) * (1 - l) * e.x + 3 * l * l * (1 - l) * n.x + l * l * l * o.x,
            u = (1 - l) * (1 - l) * (1 - l) * t.y + 3 * l * (1 - l) * (1 - l) * e.y + 3 * l * l * (1 - l) * n.y + l * l * l * o.y;
            i.push({

                x: c,
                y: u
            })
    }
return i.push(o),
i
}(o, i, a, s, 10),
this.currentPos = s,
n
}
