/**
 * Module: Line2d
 * Original ID: 709148
 * Exports: Line2d
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Line2d = void 0;
var o = n(635589),
a = n(82652);
t.Line2d = {

    name: "Line2d",
    isApplied: function(e) {

        return e.some((function(e) {

            return e instanceof o.HSCore.Model.Line2d
        }))
},
getItems: function(e) {

    var t = e.entities,
    n = e.app,
    i = [],
    r = t[0],
    l = HSApp.Util.EventTrack.instance(),
    s = n.activeEnvironmentId,
    c = n.environmentManager.isWallCeilingPlatformEnv(),
    u = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu);
    if (u  &&  u.commonItems) {

        var d = u.commonItems.getDeleteItem;
        r.isbackground  ||  i.push(d(e))
    }
return HSApp.Util.NCustomizedFeatureModel.isNCustomizedEnv()  &&  1   == =  t.length  &&  i.push({

    id: "sectionandelevationcopy",
    type: PropertyBarControlTypeEnum.imageButton,
    order: 151,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    disable: !1,
    src: a.SvgMap.duplicate,
    label: ResourceManager.getString("content_contextmenu_duplicate_title"),
    onClick: function() {

        var e = n.cmdManager,
        t = e.createCommand(HSFPConstants.CommandType.NCustomizedFeatureModel.CmdSectionAndElevationCopy, [r]);
        e.execute(t)
    }
}),
r instanceof o.HSCore.Model.Line2d  &&  c  &&  !r.isbackground  &&  1   == =  t.length  &&  i.push({

    id: "linetoArc",
    type: PropertyBarControlTypeEnum.imageButton,
    order: 150,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    src: a.SvgMap.linetoArc,
    label: ResourceManager.getString("content_contextmenu_line2arc"),
    onClick: function() {

        var e = n.cmdManager,
        t = n.selectionManager.selected();
        if (!(t.length < 1)  &&  (t[0] instanceof o.HSCore.Model.Line2d  ||  !t[0].isBackground())) {

            l.track(HSApp.Util.EventGroupEnum.Rightmenu, "2Dsketch_line_to_arc_event", {

                IF_env: s
            });
        var a = o.HSCore.Util.Math.Vec2.distance(t[0].from, t[0].to) / 10,
        i = e.createCommand(HSFPConstants.CommandType.Sketch2d.ConvertLineToArc, [t[0], a]);
        e.execute(i)
    }
}
}),
i
}
}
}
