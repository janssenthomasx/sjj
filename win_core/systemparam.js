/**
 * Module: SystemParam
 * Original ID: 439
 * Exports: SystemParam
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SystemParam = void 0;
var r = (Object.defineProperty(i, "isMobileDevice", {

    get: function() {

        var e = navigator.userAgent.toLowerCase()
        , t = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(e);
        e = /Macintosh/i.test(e)  &&  !!navigator.maxTouchPoints  &&  1 < navigator.maxTouchPoints;
        return t  ||  e
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(i, "supportsPassive", {

    get: function() {

        var e = !1;
        try {

            var t = Object.defineProperty({
            }, "passive", {

            get: function() {

                e = !0
            }
    })
, n = function() {
};
window.addEventListener("testPassive", n, t),
window.removeEventListener("testPassive", n, t)
} catch (e) {
}
return e
},
enumerable: !1,
configurable: !0
}),
i);
function i() {
}
t.SystemParam = r
}
