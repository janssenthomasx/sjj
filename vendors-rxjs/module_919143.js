/**
 * Module: module_919143
 * Original ID: 919143
 */

(e, t, n) => {

    "use strict";
    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.shareReplay = void 0;
var i = n(282412),
o = n(309308);
t.shareReplay = function(e, t, n) {

    var a,
    u,
    s,
    l,
    c = !1;
    return e  &&  "object"   == =  r(e) ? (a = e.bufferSize, l = void 0   == =  a ? 1 / 0 : a, u = e.windowTime, t = void 0   == =  u ? 1 / 0 : u, c = void 0  ! ==   (s = e.refCount)  &&  s, n = e.scheduler) : l = null  !=  e ? e : 1 / 0,
    o.share({

        connector: function() {

            return new i.ReplaySubject(l, t, n)
        },
    resetOnError: !0,
    resetOnComplete: !1,
    resetOnRefCountZero: c
})
}
}
