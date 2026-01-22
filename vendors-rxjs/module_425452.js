/**
 * Module: module_425452
 * Original ID: 425452
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.animationFrames = void 0;
var r = n(514496),
i = n(866560),
o = n(759569);

function a(e) {

    return new r.Observable((function(t) {

        var n = e  ||  i.performanceTimestampProvider,
        r = n.now(),
        a = 0,
        u = function() {

            t.closed  ||  (a = o.animationFrameProvider.requestAnimationFrame((function(i) {

                a = 0;
                var o = n.now();
                t.next({

                    timestamp: e ? o : i,
                    elapsed: o - r
                }), u()
        })))
};
return u(),
function() {

    a  &&  o.animationFrameProvider.cancelAnimationFrame(a)
}
}))
}
t.animationFrames = function(e) {

    return e ? a(e) : u
};
var u = a()
}
