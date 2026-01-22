/**
 * Module: module_693540
 * Original ID: 693540
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n, a) {

    var l = HSApp.App.getApp().transManager;
    return (0, i.loadLightLine)(e, n).then((function(n) {

        var i = e  ||  r.CabinetStyle.getCabinetStyle(),
        s = Promise.resolve();
        i.isEmpty()  &&  (s = i.loadStyles()), s.then((function() {

            var e = i;
            (0, o.default)(l, n, e, t, a).forEach((function(e) {

                return l.commit(e)
            }))
    }))
}))
};
var o = a(n(382766)),
i = n(881063),
r = n(509398)
}
