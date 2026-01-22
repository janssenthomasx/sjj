/**
 * Module: module_7544
 * Original ID: 7544
 */

(e, t, i) => {

    var n = i(9414);
    e.exports = function(e) {

        var t = 0,
        i = [],
        s = {
        },
    o = [];

    function r(a) {

        var l = s[a] = {

            onStack: !0,
            lowlink: t,
            index: t++
        };
    if (i.push(a), e.successors(a).forEach((function(e) {

        n.has(s, e) ? s[e].onStack  &&  (l.lowlink = Math.min(l.lowlink, s[e].index)) : (r(e), l.lowlink = Math.min(l.lowlink, s[e].lowlink))
    })), l.lowlink   == =  l.index) {

    var c,
    h = [];
    do {

        c = i.pop(),
        s[c].onStack = !1,
        h.push(c)
    } while (a  ! ==   c);
o.push(h)
}
}
return e.nodes().forEach((function(e) {

    n.has(s, e)  ||  r(e)
})),
o
}
}
