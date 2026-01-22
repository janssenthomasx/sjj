/**
 * Module: module_638473
 * Original ID: 638473
 */

(e, n, t) => {

    var r = t(595956);
    e.exports = function(e, n, t) {

        function a(e, n, t) {

            var r = 0,
            o = e.tagName;
            if ("SCRIPT"  ! ==   o  &&  "STYLE"  ! ==   o  &&  "META"  ! ==   o  &&  "HEAD"  ! ==   o) {

                var l = e.children ? e.children.length : 0;
                if (l > 0)
                for (var c = e.children, s = l - 1; s  >=  0; s--) r  +=  a(c[s], n + 1, r > 0);
                if (r  <=  0  &&  !t  &&  !(e.getBoundingClientRect  &&  e.getBoundingClientRect().top < i)) return 0;
                r  +=  1 + .5 * n
            }
        return r
    }

function o(e) {

    for (var n = 1; n < e.length; n++)
    if (e[n].score < e[n - 1].score) return e.splice(n, 1),
    o(e);
    return e
}
var i = n.innerHeight  ||  0,
l = [],
c = null,
s = 0;
r.ext(e.prototype, {

    initFmpObserver: function(e) {

        var o = this;
        if (!o._conf  ||  !o._conf.useFmp) return null;
        if (!n.MutationObserver) return r.warn("[retcode] first meaningful paint can not be retrieved"), o.sendPerformance(), null;
        r.on(n, "beforeunload", (function() {

            o.endObserving(0, !0)
        }));
    var i = n.MutationObserver;
    return (c = new i((function() {

        ! function(e) {

            var n = Date.now() - e,
            r = t.querySelector("body");
            if (r) {

                var o = 0;
                o  +=  a(r, 1, !1), l.push({

                    score: o,
                    t: n
                })
        } else l.push({

        score: 0,
        t: n
    })
}(o._startTime)
}))).observe(document, {

childList: !0,
subtree: !0
}), s = 1, o.onReady((function() {

o.endObserving(e)
})), c
},
endObserving: function(e, n) {

    var t = this;
    if (c  &&  s)
    if (t.fmpTimmer  &&  (clearTimeout(t.fmpTimmer), t.fmpTimmer = null), n  ||  ! function(e, n) {

        var t = Date.now() - e;
        return !(t > n  ||  t - (l  &&  l.length  &&  l[l.length - 1].t  ||  0) > 1e3)
    }(t._startTime, e)) {

    c.disconnect(), s = 0, l = o(l);
    for (var a = null, i = 1; i < l.length; i++)
    if (l[i].t  >=  l[i - 1].t) {

        var u = l[i].score - l[i - 1].score;
        (!a  ||  a.rate  <=  u)  &&  (a = {

            t: l[i].t,
            rate: u
        })
}
a  &&  a.t > 0  &&  a.t < 36e5 ? t.sendPerformance({

    fmp: a.t
}) : t.sendPerformance()
} else t.fmpTimmer = r.delay((function() {

t.endObserving(e)
}), 500)
}
})
}
}
