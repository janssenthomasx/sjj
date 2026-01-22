/**
 * Module: module_230
 * Original ID: 230
 */

e => {

    var n = [];

    function t(e) {

        for (var t = -1, o = 0; o < n.length; o++)
        if (n[o].identifier   == =  e) {

            t = o;
            break
        }
    return t
}

function o(e, o) {

    for (var r = {
    }, a = [], s = 0; s < e.length; s++) {

    var l = e[s],
    c = o.base ? l[0] + o.base : l[0],
    d = r[c]  ||  0,
    p = "".concat(c, " ").concat(d);
    r[c] = d + 1;
    var u = t(p),
    g = {

        css: l[1],
        media: l[2],
        sourceMap: l[3],
        supports: l[4],
        layer: l[5]
    };
if (-1  ! ==   u) n[u].references++,
n[u].updater(g);
else {

    var m = i(g, o);
    o.byIndex = s,
    n.splice(s, 0, {

        identifier: p,
        updater: m,
        references: 1
    })
}
a.push(p)
}
return a
}

function i(e, n) {

    var t = n.domAPI(n);
    return t.update(e),
    function(n) {

        if (n) {

            if (n.css   == =  e.css  &&  n.media   == =  e.media  &&  n.sourceMap   == =  e.sourceMap  &&  n.supports   == =  e.supports  &&  n.layer   == =  e.layer) return;
            t.update(e = n)
        } else t.remove()
}
}
e.exports = function(e, i) {

    var r = o(e = e  ||  [], i = i  ||  {
    });
return function(e) {

    e = e  ||  [];
    for (var a = 0; a < r.length; a++) {

        var s = t(r[a]);
        n[s].references--
    }
for (var l = o(e, i), c = 0; c < r.length; c++) {

    var d = t(r[c]);
    0   == =  n[d].references  &&  (n[d].updater(), n.splice(d, 1))
}
r = l
}
}
}
