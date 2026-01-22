/**
 * Module: RoomClosedCheckTask
 * Original ID: 358533
 * Exports: RoomClosedCheckTask
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoomClosedCheckTask = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(518193);
t.RoomClosedCheckTask = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e)
    }), [{

        key: "execute",
        value: function(e, t) {

            if (!e.doRoomClosedCheck) return Promise.resolve({

                status: "success",
                data: {

                    doRoomClosedCheck: e.doRoomClosedCheck
                }
        });
    var n = i.HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.persistence.Plugin");
    if (!n) return Promise.reject({

        status: "error",
        message: "hsw.plugin.persistence.Plugin not exist"
    });
if (n.checkRoomClosed(!0)) return Promise.resolve({

    status: "success",
    data: {

        doRoomClosedCheck: e.doRoomClosedCheck
    }
});
var a = ResourceManager.getString("plugin_persistence_check_wall_closed_livehint_negative");
return LiveHint.show(a, 5e3, void 0, {

    canclose: !0
}), Promise.reject({

status: "cancel"
})
}
}])
}()
}
