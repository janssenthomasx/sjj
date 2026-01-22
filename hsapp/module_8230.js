/**
 * Module: module_8230
 * Original ID: 8230
 */

e => {

    "use strict";
    var t = [];

    function i(e) {

        for (var i = -1, n = 0; n < t.length; n++)
        if (t[n].identifier   == =  e) {

            i = n;
            break
        }
    return i
}

function n(e, n) {

    for (var o = {
    }, r = [], a = 0; a < e.length; a++) {

    var l = e[a],
    c = n.base ? l[0] + n.base : l[0],
    h = o[c]  ||  0,
    d = "".concat(c, " ").concat(h);
    o[c] = h + 1;
    var u = i(d),
    p = {

        css: l[1],
        media: l[2],
        sourceMap: l[3],
        supports: l[4],
        layer: l[5]
    };
if (-1  ! ==   u) t[u].references++,
t[u].updater(p);
else {

    var g = s(p, n);
    n.byIndex = a,
    t.splice(a, 0, {

        identifier: d,
        updater: g,
        references: 1
    })
}
r.push(d)
}
return r
}

function s(e, t) {

    var i = t.domAPI(t);
    return i.update(e),
    function(t) {

        if (t) {

            if (t.css   == =  e.css  &&  t.media   == =  e.media  &&  t.sourceMap   == =  e.sourceMap  &&  t.supports   == =  e.supports  &&  t.layer   == =  e.layer) return;
            i.update(e = t)
        } else i.remove()
}
}
e.exports = function(e, s) {

    var o = n(e = e  ||  [], s = s  ||  {
    });
return function(e) {

    e = e  ||  [];
    for (var r = 0; r < o.length; r++) {

        var a = i(o[r]);
        t[a].references--
    }
for (var l = n(e, s), c = 0; c < o.length; c++) {

    var h = i(o[c]);
    0   == =  t[h].references  &&  (t[h].updater(), t.splice(h, 1))
}
o = l
}
}
}
