/**
 * Module: module_76248
 * Original ID: 76248
 */

(e, t, n) => {

    "use strict";
    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.lastValueFrom = void 0;
var i = n(469297);
t.lastValueFrom = function(e, t) {

    var n = "object"   == =  r(t);
    return new Promise((function(r, o) {

        var a, u = !1;
        e.subscribe({

            next: function(e) {

                a = e, u = !0
            },
        error: o,
        complete: function() {

            u ? r(a) : n ? r(t.defaultValue) : o(new i.EmptyError)
        }
})
}))
}
}
