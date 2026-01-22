/**
 * Module: module_977543
 * Original ID: 977543
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t) {

    var n = HSApp.App.getApp().transManager;
    return (0, i.loadTopLine)(e).then((function(a) {

        var i = e  ||  r.CabinetStyle.getCabinetStyle(),
        l = Promise.resolve();
        i.isEmpty()  &&  (l = i.loadStyles()), l.then((function() {

            var e = i;
            (0, o.default)(n, a, e, t).forEach((function(e) {

                return n.commit(e)
            }))
    }))
}))
};
var o = a(n(851731)),
i = n(360352),
r = n(509398)
}
