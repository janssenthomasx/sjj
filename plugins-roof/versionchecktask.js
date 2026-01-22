/**
 * Module: VersionCheckTask
 * Original ID: 299732
 * Exports: VersionCheckTask
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.VersionCheckTask = void 0;
var r = a(n(684190)),
o = a(n(999944));
t.VersionCheckTask = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e)
    }), [{

        key: "execute",
        value: function(e, t) {

            var n = HSApp.App.getApp().designMetadata.get("versionId");
            return !n  ||  e.isSaveas ? Promise.resolve({

                status: "success",
                data: {

                    versionId: n,
                    isSaveas: e.isSaveas
                }
        }) : new Promise((function(t, a) {

        MessageBox.create(ResourceManager.getString("toolBar_history_message"), [ResourceManager.getString("toolBar_edit_cancel"), ResourceManager.getString("toolBar_history_ok")], 1, {

            title: ResourceManager.getString("save_history_message"),
            disablemask: !0
        }).show((function(r) {

        if (0   == =  r) return t({

            status: "success",
            data: {

                versionId: n,
                isSaveas: e.isSaveas,
                continuer: !0
            }
    });
1   == =  r  &&  a({

    status: "cancel"
})
}))
}))
}
}])
}()
}
