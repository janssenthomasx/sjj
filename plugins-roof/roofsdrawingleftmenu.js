/**
 * Module: RoofsDrawingLeftMenu
 * Original ID: 174705
 * Exports: RoofsDrawingLeftMenu
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoofsDrawingLeftMenu = void 0;
var a = n(82652),
r = n(635589),
o = n(709452);
t.RoofsDrawingLeftMenu = {

    name: "RoofsDrawingLeftMenu",
    isApplied: function(e) {

        return e.some((function(e) {

            return e instanceof r.HSCore.Model.NCustomizedParametricRoof
        }))
},
getItems: function(e) {

    var t,
    n = [{

            id: "replacematerial",
            type: PropertyBarControlTypeEnum.imageButton,
            order: 103,
            src: a.SvgMap.replaceMaterial,
            label: ResourceManager.getString("roof_replace_material"),
            onClick: function() {

                HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ParametricRoof).handler.showReplaceMaterialPanel()
            }
    },
{

    label: ResourceManager.getString("content_contextmenu_dete_title"),
    id: "delete",
    src: "delete",
    order: 166,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    disable: void 0,
    onClick: function() {

        var t = HSApp.App.getApp(),
        n = null  ==  e ? void 0 : e.entities.find((function(e) {

            return e instanceof r.HSCore.Model.NCustomizedParametricRoof
        })),
    a = t.floorplan.scene.activeLayer.roofsDrawing.getDrawingRegionByRoofId(n.id),
    o = t.cmdManager;
    if (a) {

        var i = o.createCommand(HSFPConstants.CommandType.RoofsDrawing.DeleteRoofRegion, [a]);
        o.execute(i),
        o.complete()
    }
}
}],
i = null  ==  e  ||  null   == =  (t = e.entities)  ||  void 0   == =  t ? void 0 : t.find((function(e) {

    return e instanceof r.HSCore.Model.NCustomizedParametricRoof
}));
return !i  ||  i.parameters.roofType  ! ==   o.ENParamRoofType.HerringBone  &&  i.parameters.roofType  ! ==   o.ENParamRoofType.SaltBox  &&  i.parameters.roofType  ! ==   o.ENParamRoofType.BoxGable  ||  n.push({

    id: "directionchange",
    type: PropertyBarControlTypeEnum.imageButton,
    order: 200,
    src: "hs_mian_directionchange",
    label: ResourceManager.getString("roof_direction_change"),
    onClick: function() {

        var e = HSApp.App.getApp().cmdManager;
        if (i  &&  i.parameters.roomLoop) {

            var t = i.parameters.roomLoop.getAllCurves()[1];
            if (t) {

                var n = e.createCommand(HSFPConstants.CommandType.UpdateRoofDirection, [i, t]);
                e.execute(n)
            }
    }
}
}),
n
}
}
}
