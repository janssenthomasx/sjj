/**
 * Module: module_623151
 * Original ID: 623151
 */

(e, n, t) => {

    var r = t(595956),
    a = t(125279).TIMING_KEYS;
    e.exports = function() {

        var e = r.win  ||  {
        },
    n = e.performance;
    if (!n  ||  "object"  !=  typeof n) return null;
    var t = {
    },
o = n.timing  ||  {
},
i = Date.now(),
l = 1;
if ("function"  ==  typeof e.PerformanceNavigationTiming) {

    var c = n.getEntriesByType("navigation")[0];
    c  &&  (o = c, l = 2)
}
r.each({

    dns: [3, 2],
    tcp: [5, 4],
    ssl: [5, 17],
    ttfb: [7, 6],
    trans: [8, 7],
    dom: [10, 8],
    res: [14, 12],
    firstbyte: [7, 2],
    fpt: [8, 1],
    tti: [10, 1],
    ready: [12, 1],
    load: [14, 1]
}, (function(e, n) {

var r = o[a[e[1]]],
i = o[a[e[0]]];
if (2   == =  l  ||  r > 0  &&  i > 0) {

    var c = Math.round(i - r);
    c  >=  0  &&  c < 6e5  &&  (t[n] = c)
}
}));
var s = e.navigator.connection,
u = n.navigation  ||  {
};
t.ct = s ? s.effectiveType  ||  s.type : "";
var d = s  &&  (s.downlink  ||  s.downlinkMax  ||  s.bandwidth)  ||  null;
if ((d = d > 999 ? 999 : d)  &&  (t.bandwidth = d), t.navtype = 1   == =  u.type ? "Reload" : "Other", 1   == =  l  &&  o[a[16]] > 0  &&  o[a[1]] > 0) {

    var f = o[a[16]] - o[a[1]];
    f  >=  0  &&  f < 36e5  &&  (t.fpt = f)
}
return 1   == =  l  &&  o[a[1]] > 0 ? t.begin = o[a[1]] : 2   == =  l  &&  t.load > 0 ? t.begin = i - t.load : t.begin = i,
t
}
}
