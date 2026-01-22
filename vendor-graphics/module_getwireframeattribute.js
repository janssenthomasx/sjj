/**
 * Module: module_getWireframeAttribute
 * Original ID: getWireframeAttribute
 */

function(e) {

    var n = i[e.id];
    if (n) return n;
    var o,
    a = [],
    s = e.index,
    u = e.attributes;
    if (null  ! ==   s)
    for (var l = 0, c = (o = s.array).length; l < c; l  +=  3) {

        var h = o[l + 0],
        d = o[l + 1],
        v = o[l + 2];
        a.push(h, d, d, v, v, h)
    } else
for (l = 0, c = (o = u.position.array).length / 3 - 1; l < c; l  +=  3) h = l + 0,
d = l + 1,
v = l + 2,
a.push(h, d, d, v, v, h);
return n = new(re(a) > 65535 ? Kr : Jr)(a, 1),
r.update(n, t.ELEMENT_ARRAY_BUFFER),
i[e.id] = n,
n
}
