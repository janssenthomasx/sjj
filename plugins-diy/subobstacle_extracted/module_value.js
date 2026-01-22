/**
 * Module: module_value
 * Original ID: value
 */

function(t, n, a) {

    for (var o = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3], i = new p.Vector2(n[0].x - n[1].x, n[0].y - n[1].y).normalize(), r = new p.Vector2(n[1].x - n[2].x, n[1].y - n[2].y).normalize(), l = new p.Vector2(n[2].x - n[3].x, n[2].y - n[3].y).normalize(), s = new p.Vector2(n[3].x - n[0].x, n[3].y - n[0].y).normalize(), c = g.default.cloneDeep(t), d = [], u = 0; u < t.length; u++) {

        var f = (u + 1) % t.length,
        h = new p.Vector2(c[u].x - c[f].x, c[u].y - c[f].y).normalize();
        e._acos90(i, h)  &&  (t[u].y = c[u].y - a.front, t[f].y = c[f].y - a.front, d.push(u), d.push(f)),
        e._acos90(r, h)  &&  (t[u].x = c[u].x + a.right, t[f].x = c[f].x + a.right),
        e._acos90(l, h)  &&  (t[u].y = c[u].y + a.back, t[f].y = c[f].y + a.back),
        e._acos90(s, h)  &&  (t[u].x = c[u].x - a.left, t[f].x = c[f].x - a.left)
    }
if (o)
for (var m = 0; m < d.length - 1; m++) {

    var y = t[d[m]].y,
    _ = t[d[m + 1]].y,
    v = Math.abs(y - _);
    (d[m] + 1) % t.length  ==  d[m + 1]  &&  v > .001  &&  (t[d[m]].x = c[d[m]].x - a.front, t[d[m + 1]].x = c[d[m + 1]].x - a.front)
}
}
