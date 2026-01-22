/**
 * Module: module_910340
 * Original ID: 910340
 */

(e, n, t) => {

    var r = t(595956),
    a = t(125279).TIMING_KEYS;
    e.exports = function() {

        var e = r.win  ||  {
        },
    n = e.performance;
    if (!n  ||  "object"  !=  typeof n  ||  "function"  !=  typeof n.getEntriesByType) return null;
    var t = {
    },
o = n.timing  ||  {
},
i = n.getEntriesByType("resource")  ||  [];
if (t.begin = o[a[1]]  ||  Date.now(), "function"  ==  typeof e.PerformanceNavigationTiming) {

    var l = n.getEntriesByType("navigation")[0];
    l  &&  (o = l)
}
return r.each({

    dom: [10, 8],
    load: [14, 1]
}, (function(e, n) {

var r = o[a[e[1]]],
i = o[a[e[0]]];
if (r > 0  &&  i > 0) {

    var l = Math.round(i - r);
    l  >=  0  &&  l < 6e5  &&  (t[n] = l)
}
})),
t.res = JSON.stringify(i),
t
}
}
