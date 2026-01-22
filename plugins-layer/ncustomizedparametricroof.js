/**
 * Module: NCustomizedParametricRoof
 * Original ID: 682857
 * Exports: NCustomizedParametricRoof
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedParametricRoof = void 0;
var i = n(82652),
a = n(635589),
r = n(230269),
o = n(873185),
s = n(709452);
t.NCustomizedParametricRoof = {

    name: "NCustomizedParametricRoof",
    isApplied: function(e) {

        return e.some((function(e) {

            return e instanceof a.HSCore.Model.NCustomizedParametricRoof
        }))
},
getItems: function(e) {

    var t;
    if (-1  ! ==   (null  ==  e ? void 0 : e.entities.findIndex((function(e) {

        var t = HSApp.App.getApp().getActive3DView().displayList[e.id];
        return !!((0, o.isFunction)(null  ==  t ? void 0 : t.getChoiceFaceName)  &&  t.getChoiceFaceName())
    })))) return [{

        id: "clearmaterial",
        type: PropertyBarControlTypeEnum.imageButton,
        label: ResourceManager.getString("mixpaint_clearshape_material"),
        src: i.SvgMap.clearmaterial,
        order: 165,
        onClick: function() {

            HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ParametricRoof).handler.clearFaceMaterial()
        }
}];
var n = [{

        id: "replacematerial",
        type: PropertyBarControlTypeEnum.imageButton,
        order: 103,
        src: i.SvgMap.replaceMaterial,
        label: ResourceManager.getString("roof_replace_material"),
        onClick: function() {

            HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ParametricRoof).handler.showReplaceMaterialPanel()
        }
},
(0, r.getLockItem)(e),
(0, r.getHideItem)(e),
(0, r.getDeleteItem)(e)],
l = null  ==  e  ||  null   == =  (t = e.entities)  ||  void 0   == =  t ? void 0 : t.find((function(e) {

    return e instanceof a.HSCore.Model.NCustomizedParametricRoof
}));
return !l  ||  l.parameters.roofType  ! ==   s.ENParamRoofType.HerringBone  &&  l.parameters.roofType  ! ==   s.ENParamRoofType.SaltBox  &&  l.parameters.roofType  ! ==   s.ENParamRoofType.BoxGable  ||  n.push({

    id: "directionchange",
    type: PropertyBarControlTypeEnum.imageButton,
    order: 200,
    src: "hs_mian_directionchange",
    label: ResourceManager.getString("roof_direction_change"),
    onClick: function() {

        var e = HSApp.App.getApp().cmdManager;
        if (l  &&  l.parameters.roomLoop) {

            var t = l.parameters.roomLoop.getAllCurves()[1];
            if (t) {

                var n = e.createCommand(HSFPConstants.CommandType.UpdateRoofDirection, [l, t]);
                e.execute(n)
            }
    }
}
}),
n
}
}
}
