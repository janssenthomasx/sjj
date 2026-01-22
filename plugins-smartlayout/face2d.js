/**
 * Module: Face2d
 * Original ID: 138831
 * Exports: Face2d
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Face2d = void 0;
var o = n(635589),
a = n(82652);
t.Face2d = {

    name: "Face2d",
    isApplied: function(e) {

        return e.some((function(e) {

            return e instanceof o.HSCore.Model.Face2d
        }))
},
getItems: function(e) {

    var t = e.entities,
    n = e.app,
    i = [],
    r = t[0],
    l = HSApp.Util.EventTrack.instance(),
    s = n.activeEnvironmentId,
    c = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu);
    if (c  &&  c.commonItems) {

        var u = c.commonItems.getDeleteItem;
        1   == =  t.length  &&  r.isBackground()  ||  i.push(u(e))
    }
return i.push({

    id: "ceilingOffset",
    type: PropertyBarControlTypeEnum.imageButton,
    order: 100,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    disable: t  &&  t.length > 1,
    src: a.SvgMap.offsetRegionSvg,
    label: ResourceManager.getString("mixpaint_leftmenu_offset"),
    onClick: function() {

        var e = n.cmdManager;
        if (!(t.length < 1)) {

            l.track(HSApp.Util.EventGroupEnum.Rightmenu, "2Dsketch_2D_offset_event", {

                IF_env: s
            });
        var o = e.createCommand(HSFPConstants.CommandType.Sketch2d.OffsetTool, [r]);
        e.execute(o)
    }
}
}),
i.push({

    label: ResourceManager.getString("toolBar_edit_duplicate"),
    id: "duplacate",
    src: a.SvgMap.duplicate,
    order: 140,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    disable: 1   == =  t.length  &&  r.isBackground(),
    hotkey: {

        win: "ctrl+c",
        mac: "meta+c"
    },
registerHotkey: !0,
onClick: function(e) {

    l.track(HSApp.Util.EventGroupEnum.Rightmenu, "toolBar_edit_duplicate_event");
    var n = HSApp.App.getApp(),
    a = n.getActive3DView();
    if (document.activeElement   == =  a.context.domElement  ||  n.is2DViewActive()  ||  a.context.domElement.focus(), r instanceof o.HSCore.Model.Face2d) {

        l.track(HSApp.Util.EventGroupEnum.Rightmenu, "2Dsketch_copy_region_event", {

            IF_env: s
        });
    var i = n.cmdManager,
    c = {

        position: {

            x: e.clientX,
            y: e.clientY
        }
},
u = i.createCommand(HSFPConstants.CommandType.Sketch2d.CopyFaces, [t, "leftmenu", c]);
i.execute(u)
}
}
}),
i.push({

    label: ResourceManager.getString("toolBar_edit_array"),
    id: "array",
    src: a.SvgMap.array,
    order: 141,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    disable: 1   == =  t.length  &&  r.isBackground(),
    children: [{

            label: ResourceManager.getString("toolBar_linear_array"),
            onClick: function(e) {

                var n = HSApp.App.getApp().cmdManager,
                o = {

                    position: {

                        x: e.clientX,
                        y: e.clientY
                    }
            },
        a = n.createCommand(HSFPConstants.CommandType.Sketch2d.LinearArray, [t, o]);
        n.execute(a), l.track(HSApp.Util.EventGroupEnum.Rightmenu, "2Dsketch_2D_array_event", {

            obj: ResourceManager.getString("mixpaint_paveBrickRegion"),
            env: s
        })
}
}, {

label: ResourceManager.getString("toolBar_axial_array"),
onClick: function(e) {

    var n = HSApp.App.getApp().cmdManager,
    o = {

        position: {

            x: e.clientX,
            y: e.clientY
        }
},
a = n.createCommand(HSFPConstants.CommandType.Sketch2d.AxialArray, [t, o]);
n.execute(a), l.track(HSApp.Util.EventGroupEnum.Rightmenu, "2Dsketch_2D_axialarray_event", {

    obj: ResourceManager.getString("mixpaint_paveBrickRegion"),
    env: s
})
}
}]
}),
i
}
}
}
