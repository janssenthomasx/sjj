/**
 * Module: module_927744
 * Original ID: 927744
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.generateToekick = function(e, t) {

    var n = HSApp.App.getApp().transManager;
    return (0, o.loadToeKick)(e).then((function(o) {

        var r = e  ||  i.CabinetStyle.getCabinetStyle(),
        l = Promise.resolve();
        r.isEmpty()  &&  (l = r.loadStyles()), l.then((function() {

            var e = r;
            (0, a.generateCreateToekickRequests)(n, o, e, t).forEach((function(e) {

                return n.commit(e)
            }))
    }))
}))
},
t.generateWrapToekick = function(e, t, n) {

    var r = HSApp.App.getApp().transManager;
    return (0, o.loadWrapToekick)(e).then((function(o) {

        var l = e  ||  i.CabinetStyle.getCabinetStyle(),
        s = Promise.resolve();
        l.isEmpty()  &&  (s = l.loadStyles()), s.then((function() {

            var e = l;
            (0, a.generateCreateWrapToekickRequests)(r, o, e, t, n).forEach((function(e) {

                return r.commit(e)
            }))
    }))
}))
};
var a = n(653226),
o = n(949283),
i = n(509398)
}
