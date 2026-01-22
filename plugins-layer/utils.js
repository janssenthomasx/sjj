/**
 * Module: Utils
 * Original ID: 903596
 * Exports: Utils
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Utils = void 0;
var a = i(n(420799)),
r = n(796005),
o = n(570348),
s = n(569290),
l = t.Utils = {

    isEntityMaterialChanged: function(e) {

        var t = null  ==  e ? void 0 : e.materialsMap;
        return !(!e  ||  !l.isFurnish([e]))  &&  !(!t  ||  t.size  <=  0)
    },
getFavoriteInfo: function(e, t) {

    var n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Favorite).getFavoritesData().has(t),
    i = e  &&  l.isEntityMaterialChanged(e);
    return {

        materialChanged: i,
        hasSeekId: n,
        favAddFlag: adskUser.sid  &&  !i  &&  n
    }
},
softClothTrack: function(e, t) {

    var n = HSApp.Util.EventTrack.instance();
    if ("fp"   == =  HSApp.Config.TENANT) {

        var i = "cloth_drop_button_event",
        a = {

            model_id: e
        };
    t  &&  (i = "curtain_blow_button_event", a.wind_speed = t),
    n.track(HSApp.Util.EventGroupEnum.SoftCloth, i, a)
} else {

n.track(HSApp.Util.EventGroupEnum.SoftCloth, {

    light: "curtain_soft",
    moderate: "curtain_medium",
    strong: "curtain_strong",
    place: "leftmenu_click_event"
}[t  ||  "place"], {
})
}
},
canFav: function(e) {

    var t = [],
    n = function(e) {

        e instanceof HSCore.Model.Group ? t.push.apply(t, (0, a.default)(e.toFlatMemberList())) : Array.isArray(e) ? e.forEach((function(e) {

            n(e)
        })) : t.push(e)
};
return n(e),
e instanceof HSCore.Model.Group ? !t.some((function(e) {

    var t;
    return null   == =  (t = e.customizationContentType)  ||  void 0   == =  t ? void 0 : t.includes(r.CustomizationContentType.RoomDoor)
})) : !t.some((function(e) {

var t;
return l.isMolding(e)  ||  (null   == =  (t = e.customizationContentType)  ||  void 0   == =  t ? void 0 : t.includes(r.CustomizationContentType.RoomDoor))
}))
},
smartAccessoryLayoutEnable: function(e) {

    if ("fp"   == =  HSApp.Config.TENANT) return !1;
    var t = e.filter((function(e) {

        return o.SmartLayoutUtil.isTopLevelCustomizedProduct(e)
    })),
n = e.filter((function(e) {

    return l.isFurnish([e])
}));
return !(1  ! ==   n.length  ||  0  ! ==   t.length  ||  !o.SmartLayoutUtil.isSmartLayoutContent(n[0]))  ||  !(!t.length  ||  0  ! ==   n.length)
},
smartAccessoryLayout: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "",
    n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.SmartLayoutAccessories);
    n  &&  n.startSmartLayoutProcess(e, t)
},
smartLayoutChildItems: function(e) {

    var t = [{

            label: ResourceManager.getString("smart_layout_random_color"),
            onClick: function() {

                l.smartAccessoryLayout(e, s.EN_SERIES_ID.Random)
            }
    },
{

    label: ResourceManager.getString("smart_layout_white_color"),
    onClick: function() {

        l.smartAccessoryLayout(e, s.EN_SERIES_ID.White)
    }
},
{

    label: ResourceManager.getString("smart_layout_medium_color"),
    onClick: function() {

        l.smartAccessoryLayout(e, s.EN_SERIES_ID.Medium)
    }
},
{

    label: ResourceManager.getString("smart_layout_dark_color"),
    onClick: function() {

        l.smartAccessoryLayout(e, s.EN_SERIES_ID.Dark)
    }
}];
return l.isAllCustomIzedProducts(e) ? t : []
},
isAllCustomIzedProducts: function(e) {

    return e.every((function(e) {

        return o.SmartLayoutUtil.isTopLevelCustomizedProduct(e)
    }))
},
isCustomizedProduct: function(e) {

    return [HSCore.Model.DAssembly,
        HSCore.Model.DContent,
        HSCore.Model.DExtruding,
        HSCore.Model.DSweep,
        HSCore.Model.DMolding].some((function(t) {

        return e instanceof t
    }))  ||  e instanceof HSCore.Model.Group  &&  e.members.some(l.isCustomizedProduct.bind(undefined))
},
isFurnish: function(e) {

    if (e.length > 1) return !1;
    var t = e[0];
    return t instanceof HSCore.Model.Content  &&  (!!HSCore.Util.Content.isFurnitureLight(t)  ||  !(t instanceof HSCore.Model.PModel  ||  t instanceof HSCore.Model.PAssembly)  &&  (!(l.isCustomizedProduct(t)  ||  t instanceof HSCore.Model.MeshContent)  &&  (!t.contentType.isTypeOf([HSCatalog.ContentTypeEnum.BuildElement, HSCatalog.ContentTypeEnum.ext_ncustomized, HSCatalog.ContentTypeEnum.ext_customized])  &&  (!(t instanceof HSCore.Model.ParametricContentBase)  &&  !(HSCore.Util.Content.isDiy1Content(t)  ||  HSCore.Util.Content.isConcealedWorkContent(t)  ||  HSCore.Util.Content.isCustomizedFeatureModel(t)  ||  HSCore.Util.Content.isOpening(t)  ||  HSCore.Util.Content.isWindow(t)  ||  HSCore.Util.Content.isKnob(t)  ||  HSCore.Util.Content.isStructure(t)  ||  HSCore.Util.Content.isParametricOpening(null  ==  t ? void 0 : t.metadata))))))
},
couldAlign: function(e) {

    var t = HSApp.App.getApp().activeEnvironment.id;
    if (["MoldingEnv"].includes(t)) return !1;
    if (e.length  >=  2) {

        var n = [HSConstants.ModelClass.DAssembly,
            HSConstants.ModelClass.DExtruding,
            HSConstants.ModelClass.DContent,
            HSConstants.ModelClass.NgGroup,
            HSConstants.ModelClass.NgContent];
        return e.every((function(e) {

            return !!n.includes(e.Class)
        }))
}
return !1
},
isMoldingSelected: function() {

    var e = HSApp.App.getApp().selectionManager.selected(!0);
    return e.length > 0  &&  e[0] instanceof HSCore.Model.CustomizedModelMolding
},
isParametricopeningSelected: function() {

    var e = HSApp.App.getApp().selectionManager.selected(!0);
    return e.length > 0  &&  e[0] instanceof HSCore.Model.ParametricOpening
},
isMolding: function(e) {

    var t = e.contentType;
    return !!t  &&  t.isTypeOf([HSCatalog.ContentTypeEnum.BaseMolding, HSCatalog.ContentTypeEnum.CrownMolding, HSCatalog.ContentTypeEnum.Countertop, HSCatalog.ContentTypeEnum.LightMolding])
},
showDuplicateTip: function() {

    if (!new HSApp.Util.Storage("hsw.plugin.gizmo.contentselection").get("show_tip")) {

        var e = "<span class='action'>".concat(ResourceManager.getString("hot_key_duplicate_content_no_tip"), "</span>"),
        t = {

            status: LiveHint.statusEnum.canops,
            canclose: !0,
            append: e
        },
    n = HSApp.App.getApp().is3DViewActive() ? "_3d" : "_2d",
    i = HSApp.Util.UserAgent.isMAC() ? "hot_key_duplicate_content_tip_mac" : "hot_key_duplicate_content_tip_win";
    LiveHint.show(ResourceManager.getString(i + n), 3e3, (function() {

        new HSApp.Util.Storage("hsw.plugin.gizmo.contentselection").set("show_tip", "noShow"), LiveHint.hide()
    }), t)
}
}
}
}
