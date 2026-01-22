/**
 * Module: module_409556
 * Original ID: 409556
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = n(858122);
t.default = [{

        getListenSignal: function(e) {

            return e.pluginManager.getPlugin(HSFPConstants.PluginType.UserSetting).signalUserSettingToLog
        },
    listen: function(e) {

        var t = e.data.data;
        return [(0, i.createLogData)("click.userSetting", {

                saveUserSetting: t
            })]
}
}]
}
