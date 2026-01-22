/**
 * Module: module_471482
 * Original ID: 471482
 */

(e, t, n) => {

    "use strict";
    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.firstValueFrom = void 0;
var i = n(469297),
o = n(684755);
t.firstValueFrom = function(e, t) {

    var n = "object"   == =  r(t);
    return new Promise((function(r, a) {

        var u = new o.SafeSubscriber({

            next: function(e) {

                r(e), u.unsubscribe()
            },
        error: a,
        complete: function() {

            n ? r(t.defaultValue) : a(new i.EmptyError)
        }
});
e.subscribe(u)
}))
}
}
