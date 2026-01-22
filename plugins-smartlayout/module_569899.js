/**
 * Module: module_569899
 * Original ID: 569899
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.isRoomDataValid = function(e, t) {

    if (!e) return !1;
    if (new o.HSCore.Model.Geom.SplitHelper(e).isDeprecatedSpaceByRoom()) {

        var n = ResourceManager.getString("plugin_propertybar_room_upgrade"),
        a = ResourceManager.getString("plugin_propertybar_room_upgrade_hint");
        return MessageBox.create(a, [ResourceManager.getString("cancel"), ResourceManager.getString("plugin_propertybar_room_upgrade_confirm")], 1, {

            title: n
        }, !1).show((function(n) {

        if (0   == =  n) {

            var o = HSApp.App.getApp(),
            a = o.transManager.createRequest(HSFPConstants.RequestType.ResetSpace, [e, !1]);
            o.transManager.commit(a), t  &&  t()
        }
})),
!1
}
return !0
};
var o = n(635589)
}
