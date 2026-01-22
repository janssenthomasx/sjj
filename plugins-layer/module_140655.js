/**
 * Module: module_140655
 * Original ID: 140655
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

            return e.pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu).signalLeftMenuItemClick
        },
    listen: function(e) {

        var t = e.item,
        n = e.subItem,
        a = t.id,
        r = t.label,
        o = t.order,
        s = HSApp.Util.LoggerUtil.getSelectedEntitiesType();
        if (n) {

            var l = n.label;
            return [(0, i.createLogData)("click.leftMenu", {

                    description: "点击左键菜单-".concat(l),
                    activeSection: HSApp.Util.EventGroupEnum.Leftmenu,
                    type: s,
                    argInfo: {

                        id: a,
                        label: r,
                        order: o,
                        subLabel: l
                    },
                clicksRatio: {

                    id: r,
                    name: r,
                    subItem: {

                        id: s,
                        name: s
                    }
            },
        isCumulatingTime: !0
    }, !1)]
}
return [(0, i.createLogData)("click.leftMenu", {

        description: "点击左键菜单-".concat(r),
        activeSection: HSApp.Util.EventGroupEnum.Leftmenu,
        type: s,
        argInfo: {

            id: a,
            label: r,
            order: o
        },
    clicksRatio: {

        id: r,
        name: r,
        subItem: {

            id: s,
            name: s
        }
},
isCumulatingTime: !0
}, !1)]
}
}]
}
