/**
 * Module: SaveFormCheckTask
 * Original ID: 990269
 * Exports: SaveFormCheckTask
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SaveFormCheckTask = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(967752));
t.SaveFormCheckTask = function() {

    return (0, o.default)((function e(t) {

        (0, r.default)(this, e), this.showSaveDialog = void 0, this.showSaveDialog = t.showSaveDialog.bind(t)
    }), [{

        key: "execute",
        value: function(e, t) {

            if (e.silent) return Promise.resolve({

                status: "success"
            });
        var n = HSApp.App.getApp(),
        a = i.default.getDesignId(n),
        r = i.default.getDesignName(n);
        return a  &&  r  &&  !e.isSaveas ? Promise.resolve({

            status: "success"
        }) : this.showSaveDialog(e)
}
}])
}()
}
