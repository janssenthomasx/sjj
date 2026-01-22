/**
 * Module: ReadonlyCheckTask
 * Original ID: 729238
 * Exports: ReadonlyCheckTask
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ReadonlyCheckTask = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(635589);
t.ReadonlyCheckTask = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e)
    }), [{

        key: "execute",
        value: function(e, t) {

            var n = HSApp.App.getApp(),
            a = adskUser.adaId  ||  adskUser.guid,
            r = i.HSCore.Doc.DocumentStatus.Readonly;
            if (n.designMetadata.get("documentStatus")   == =  r  &&  n.designMetadata.get("userId")  ! ==   a) {

                var o = ResourceManager.getString("save_readonly_design_error");
                return LiveHint.show(o, 1e4, null, {

                    status: LiveHint.statusEnum.warning,
                    canclose: !0
                }), Promise.reject({

                status: "cancel"
            })
    }
return Promise.resolve({

    status: "success",
    data: {

        readonly: !1
    }
})
}
}])
}()
}
