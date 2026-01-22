/**
 * Module: module_312132
 * Original ID: 312132
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
t.default = function() {

    return [{

            name: "toolBar_help",
            type: "folder",
            order: 1e3,
            icon: "res/ImgHelpbar/help.svg",
            label: "fp"  ! ==   HSApp.Config.TENANT ? "toolbar_help_label" : "",
            submenu: [{

                    label: "toolbar_preferences",
                    name: "toolbar_preferences",
                    type: "button",
                    order: 100,
                    onclick: function() {

                        HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.UserSetting).show(0)
                    }
            },
        {

            name: "toolBar_help_divider1",
            type: "divider",
            order: 300
        },
    {

        name: "toolBar_shortcut",
        type: "button",
        order: 300,
        label: "toolbar_hotkeys"
    },
{

    label: ResourceManager.getString("toolbar_help_center"),
    name: "toolbar_help_center",
    order: 350,
    disable: "fp"  ! ==   HSApp.Config.TENANT,
    onclick: function() {

        var e = "".concat(HSApp.PartnerConfig.USERCENTER_URL, "/learn-help");
        window.open(e),
        HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "toolbar_help_center_event")
    }
},
{

    name: "toolBar_help_divider2",
    type: "divider",
    order: 600
},
{

    name: "toolBar_guidfordiy",
    type: "button",
    order: 700,
    label: "toolbar_help_update_log"
},
{

    name: "toolBar_aboutus",
    type: "button",
    order: 800,
    label: "toolbar_help_aboutus"
}]
}]
}
}
