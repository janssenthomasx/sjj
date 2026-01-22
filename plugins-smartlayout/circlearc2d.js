/**
 * Module: CircleArc2d
 * Original ID: 46620
 * Exports: CircleArc2d
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CircleArc2d = void 0;
var o = n(635589),
a = n(82652);
t.CircleArc2d = {

    name: "CircleArc2d",
    isApplied: function(e) {

        return e.some((function(e) {

            return e instanceof o.HSCore.Model.CircleArc2d
        }))
},
getItems: function(e) {

    var t = e.entities,
    n = e.app,
    o = [],
    i = t[0],
    r = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu);
    if (r  &&  r.commonItems) {

        var l = r.commonItems.getDeleteItem;
        i.isbackground  ||  o.push(l(e))
    }
return HSApp.Util.NCustomizedFeatureModel.isNCustomizedEnv()  &&  1   == =  t.length  &&  o.push({

    id: "sectionandelevationcopy",
    type: PropertyBarControlTypeEnum.imageButton,
    order: 151,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    src: a.SvgMap.duplicate,
    label: ResourceManager.getString("content_contextmenu_duplicate_title"),
    onClick: function() {

        var e = n.cmdManager,
        t = e.createCommand(HSFPConstants.CommandType.NCustomizedFeatureModel.CmdSectionAndElevationCopy, [i]);
        e.execute(t)
    }
}),
o
}
}
}
