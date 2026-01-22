/**
 * Module: module_661004
 * Original ID: 661004
 */

e => {

    "use strict";
    var t = [];

    function n(e) {

        for (var n = -1, r = 0; r < t.length; r++)
        if (t[r].identifier   == =  e) {

            n = r;
            break
        }
    return n
}

function r(e, r) {

    for (var o = {
    }, a = [], u = 0; u < e.length; u++) {

    var s = e[u],
    l = r.base ? s[0] + r.base : s[0],
    c = o[l]  ||  0,
    f = "".concat(l, " ").concat(c);
    o[l] = c + 1;
    var d = n(f),
    p = {

        css: s[1],
        media: s[2],
        sourceMap: s[3],
        supports: s[4],
        layer: s[5]
    };
if (-1  ! ==   d) t[d].references++,
t[d].updater(p);
else {

    var h = i(p, r);
    r.byIndex = u,
    t.splice(u, 0, {

        identifier: f,
        updater: h,
        references: 1
    })
}
a.push(f)
}
return a
}

function i(e, t) {

    var n = t.domAPI(t);
    n.update(e);
    return function(t) {

        if (t) {

            if (t.css   == =  e.css  &&  t.media   == =  e.media  &&  t.sourceMap   == =  e.sourceMap  &&  t.supports   == =  e.supports  &&  t.layer   == =  e.layer) return;
            n.update(e = t)
        } else n.remove()
}
}
e.exports = function(e, i) {

    var o = r(e = e  ||  [], i = i  ||  {
    });
return function(e) {

    e = e  ||  [];
    for (var a = 0; a < o.length; a++) {

        var u = n(o[a]);
        t[u].references--
    }
for (var s = r(e, i), l = 0; l < o.length; l++) {

    var c = n(o[l]);
    0   == =  t[c].references  &&  (t[c].updater(), t.splice(c, 1))
}
o = s
}
}
}
