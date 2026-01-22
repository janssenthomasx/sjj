/**
 * Module: LoginCheckTask
 * Original ID: 210411
 * Exports: LoginCheckTask
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LoginCheckTask = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(967752));
t.LoginCheckTask = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e)
    }), [{

        key: "execute",
        value: function(e, t) {

            return i.default.isLogin() ? Promise.resolve({

                status: "success",
                data: {

                    reLogin: !1
                }
        }) : new Promise((function(e) {

        i.default.openLoginWindow((function() {

            e({

                status: "success",
                data: {

                    reLogin: !0
                }
        })
}))
}))
}
}])
}()
}
