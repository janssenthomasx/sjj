/**
 * Module: module_508763
 * Original ID: 508763
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.tpzz = t.meshContent = void 0;
var a = i(n(797560)),
r = n(903596),
o = n(82652),
s = n(635589),
l = n(230269);

function u(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function c(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? u(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : u(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
t.meshContent = {

    name: "meshContent",
    isApplied: function(e) {

        return e.some((function(e) {

            return e instanceof s.HSCore.Model.MeshContent
        }))
},
getItems: function(e) {

    var t = e.entities,
    n = e.is3D,
    i = e.app,
    a = [(0, l.getLockItem)(e),
        (0, l.getHideItem)(e),
        (0, l.getDeleteItem)(e)];
    return t.length > 1 ? a.concat([(0, l.getGroupItem)(e), (0, l.getDistributionItem)(e)]) : (n  &&  a.push({

        label: ResourceManager.getString("plugin_style_material_replace_card_scale"),
        order: 25,
        id: "content_scale",
        src: o.SvgMap.scale,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode],
        disable: !t[0].isScalable  ||  t[0].isFlagOn(s.HSCore.Model.EntityFlagEnum.freezed),
        onClick: function() {

            var e = HSApp.View.GizmoSelectionType.Scale;
            HSApp.App.getApp().getActive3DView().gizmoManager.setSelectionType(e)
        }
}, c(c({
}, l.replace), {
}, {

id: "zowee_rr_replace_content",
order: 32,
onClick: function() {

    var e = i.cmdManager.createCommand(HSFPConstants.CommandType.CmdReplaceZooWeeRRModel, []);
    i.cmdManager.execute(e)
}
})), a)
}
},
t.tpzz = {

    name: "tpzz",
    isApplied: function(e) {

        return e.some((function(e) {

            return r.Utils.isCustomizedProduct(e)
        }))
},
getItems: function(e) {

    var t = e.entities,
    n = e.app,
    i = n.environmentManager.activeEnvironmentId   == =  HSFPConstants.Environment.Default,
    a = [(0, l.getDeleteItem)(e),
        (0, l.getSmartLayoutItem)(e)];
    i  ||  a.push((0, l.getHideItem)(e));
    var u = t[0];
    if (t.length > 1) return r.Utils.couldAlign(t)  &&  a.push((0, l.getAlignItem)(e)),
    a.concat([(0, l.getGroupItem)(e), (0, l.getDistributionItem)(e)]);
    if (i  ||  t[0] instanceof s.HSCore.Model.Group  &&  (a.push((0, l.getUnGroupItem)(e)), !adskUser.isLogin()  ||  !r.Utils.canFav(t)  ||  t  &&  t.metadata  &&  t.metadata.categories  &&  t.metadata.categories.length > 0  ||  a.push((0, l.getUploadGroupItem)(e))), !i  &&  HSApp.Util.Entity.isRootEntity(t[0])  &&  r.Utils.canFav(t[0])) {

        var c = t[0];
        [HSConstants.ModelClass.DAssembly,
            HSConstants.ModelClass.DExtruding,
            HSConstants.ModelClass.DContent].includes(c.Class)  &&  c.getProxyObject()  &&  a.push({

            id: "uploadProductButton",
            type: PropertyBarControlTypeEnum.imageButton,
            src: o.SvgMap.favRemove,
            order: 162,
            label: ResourceManager.getString("plugin_favoritelist_add"),
            onClick: function() {

                n.pluginManager.getPlugin(HSFPConstants.PluginType.MyGroup).uploadGroup(c)
            }
    })
}
if (i) {

    var d = s.HSCore.Util.Room.getRoomContentIn(u);
    a.push({

        id: "customizedProductsEdit",
        type: PropertyBarControlTypeEnum.imageButton,
        label: ResourceManager.getString("plugin_customizedproducts_edit"),
        src: o.SvgMap.editCabinet,
        order: 10,
        onClick: function() {

            n.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedProducts).enterCustomizedProductsEnv(d)
        },
    getBenefitAmount: function() {

        var e, t = n.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedProducts);
        return null  ==  t  ||  null   == =  (e = t.getBenefitAmount)  ||  void 0   == =  e ? void 0 : e.call(t)
    },
showMarketModal: function() {

    var e, t = n.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedProducts);
    return null  ==  t  ||  null   == =  (e = t.showMarketModal)  ||  void 0   == =  e ? void 0 : e.call(t)
}
})
}
return a
}
}
}
