/**
 * Module: MenuBuilder
 * Original ID: 160760
 * Exports: MenuBuilder
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MenuBuilder = void 0;
var o = a(n(797560)),
i = a(n(420799)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(189947)),
c = n(635589),
u = n(55766),
p = n(936885);

function d(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function g(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? d(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : d(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var f = n(264898),
m = [HSFPConstants.Environment.Default,
    HSFPConstants.Environment.ContentMaterialReplace,
    HSFPConstants.Environment.MixPaint,
    HSFPConstants.Environment.FaceMaterial,
    HSFPConstants.Environment.CustomizedCeilingModel,
    HSFPConstants.Environment.CustomizedBackgroundWall,
    HSFPConstants.Environment.CustomizedPlatform,
    HSFPConstants.Environment.NCustomizedCeilingModel,
    HSFPConstants.Environment.NCustomizedPlatform,
    HSFPConstants.Environment.NCustomizedBackgroundWall,
    HSFPConstants.Environment.CustomizedPM,
    HSFPConstants.Environment.ConcealedWorkV2],
h = t.MenuBuilder = function() {

    function e() {

        (0, r.default)(this, e),
        this.menuIdEnum = HSApp.Catalog.DataConfig.MenuIdEnum,
        this.customAttributeIdEnum = HSApp.Catalog.DataConfig.CustomAttributeIdEnum,
        this.treeIdEnum = HSApp.Catalog.DataConfig.TreeIdEnum,
        this.baseApiManager = HSApp.Catalog.BaseApiManager.getInstance()
    }
return (0, l.default)(e, [{

        key: "buildDefaultEnvFilter",
        value: function(e) {

            var t = e  &&  (e.excludeType  ||  e.types) ? {

                exclude: e.excludeType,
                include: e.types
            } : {

            exclude: c.HSCatalog.CategoryTypeEnum.ext_hide_categorys
        };
    return "prod"   == =  HSApp.Config.ENV  &&  (t.exclude  ||  (t.exclude = []), Array.isArray(t.exclude)  ||  (t.exclude = [t.exclude], console.assert(!1, "exclude error type")), t.exclude.push(c.HSCatalog.CategoryTypeEnum.Debug_True)), t.exclude.push("sc_oldParametricWindow"), t
}
}, {

key: "buildIndependentPanelCategoryTreeFilter",
value: function(e) {

    return {

        include: e.types,
        exclude: e.excludeType
    }
}
}, {

key: "buildIndependentMyPageData",
value: function(e, t) {

    var n, a = {
    };
e  &&  e.mydata  &&  (e.mydata.types  ||  e.mydata.excludeType) ? (a.include = e.mydata.types, a.exclude = e.mydata.excludeType) : Object.assign(a, {

    include: "sc_common"
}, t), "2d"   == =  (null  ==  e  ||  null   == =  (n = e.mydata)  ||  void 0   == =  n  ||  null   == =  (n = n.modelSearchFilter)  ||  void 0   == =  n ? void 0 : n.sceneType)  &&  (a.include = [].concat((0, i.default)(a.include  ||  []), ["aimaterial"])), adskUser.enterpriseId  &&  (a.exclude = [].concat((0, i.default)(a.exclude  ||  []), [this.customAttributeIdEnum.aiResult]));
var o = HSApp.App.getApp().activeEnvironmentId,
r = new Map([
    [HSFPConstants.Environment.FaceMaterial, ["67b6c605-9789-4bf3-99df-daaa349c86e1"]],
    [HSFPConstants.Environment.ContentMaterialReplace, ["67b6c605-9789-4bf3-99df-daaa349c86e1"]]
]).get(o)  ||  [];
return {

    categoryTreeFilter: a,
    modelSearchFilter: e  &&  e.mydata  &&  e.mydata.modelSearchFilter  ||  {

        filterType: e.excludeType  &&  e.excludeType.includes("sc_2d") ? "model" : "material",
        excludeCategoryIdList: r
    },
recentProductPage: e  &&  e.mydata  &&  e.mydata.recentProductPage
}
}
}, {

key: "getTabModelLibrary",
value: function(e, t, n) {

    var a = this.buildIndependentPanelCategoryTreeFilter(e),
    o = t  ||  this.treeIdEnum.GeneralCategoryRoot,
    i = {

        treeId: o,
        options: n
    };
return {

    tabData: {

        tabType: s.default.TabsType.modelTab,
        value: this.menuIdEnum.modelLibrary,
        categoryTreeFilters: a,
        params: i,
        label: this.getContextEntryUI(e, t)
    },
getCategoryTrees: this.getCagegoryTree(o, e, i, a)
}
}
}, {

key: "getTabMaterialPremiumLibrary",
value: function(e) {

    var t = {

        treeId: this.treeIdEnum.PremiumModelLibraryRoot
    },
n = this.buildIndependentPanelCategoryTreeFilter(e);
return {

    tabData: {

        tabType: s.default.TabsType.modelTab,
        categoryTreeFilters: n,
        label: ResourceManager.getString("plugin_catalog_replace_premium_model_library"),
        value: this.menuIdEnum.premiumModelLibrary,
        params: t
    },
getCategoryTrees: this.baseApiManager.getCategoryTree(t, n)
}
}
}, {

key: "getCagegoryTree",
value: function(e, t, n, a) {

    var o = t.query,
    i = void 0   == =  o ? {
    } : o,
r = t.replaceScene,
l = void 0   == =  r ? "" : r;
if (l  &&  e   == =  this.treeIdEnum.GeneralCategoryRoot) {

    var s, c = {

        rootCategoryId: e,
        backendCategoryId: null  ==  t  ||  null   == =  (s = t.query)  ||  void 0   == =  s ? void 0 : s.categoryId
    };
return null  !=  t  &&  t.isWainScot ? Object.assign(c, {

    scene: "wainscot"
}) : null  !=  t  &&  t.customizedmodel ? Object.assign(c, {

scene: "customizedmodel"
}) : Object.assign(c, {

jid: null  ==  i ? void 0 : i.seekId,
scene: l
}), this.baseApiManager.getCategoryTreeScope(c)
}
return this.baseApiManager.getCategoryTree(n, a)
}
}, {

key: "getTabCustomziedLibrary",
value: function(e, t, n, a) {

    var o = e.label,
    i = void 0   == =  o ? "" : o,
    r = e.customziedType,
    l = void 0   == =  r ? "" : r,
    c = this.buildIndependentPanelCategoryTreeFilter(t),
    u = n  ||  this.treeIdEnum.GeneralCategoryRoot,
    p = {

        treeId: u,
        options: a
    };
return {

    tabData: {

        tabType: s.default.TabsType.modelTab,
        value: this.menuIdEnum.modelLibrary + l,
        categoryTreeFilters: c,
        params: p,
        label: i,
        customziedType: l
    },
getCategoryTrees: this.getCagegoryTree(u, t, p, c)
}
}
}, {

key: "getLibraryData",
value: function(e) {

    var t, n = ResourceManager.getString("catalog_enterprise"),
    a = function() {

        return !adskUser.isEnterprise  ||  adskUser.hideTeamModelLibrary
    },
o = [{

        id: this.menuIdEnum["".concat(e, "ModelLibrary")],
        name: ResourceManager.getString("enterprise_model")
    }],
i = {

    id: this.menuIdEnum.agentEnterpriseMaterialLibrary,
    name: ResourceManager.getString("enterprise_material")
},
r = null   == =  (t = adskUser.checkBenefit("whiteLabel", "tilelookAgentCustomization"))  ||  void 0   == =  t ? void 0 : t.useful;
return "agentEnterprise"   == =  e ? (n = "".concat(adskUser.agentTeamName, " ").concat(ResourceManager.getString("catalog_enterprise_agent_library")), a = function() {

    return !adskUser.isEnterpriseAgent
}, r  &&  o.push(i)) : "enterprise"   == =  e  &&  adskUser.agentTeamName  &&  !adskUser.isEnterpriseAgent  &&  (n = "".concat(adskUser.agentTeamName, " ").concat(ResourceManager.getString("catalog_enterprise_agent_library")), r  &&  o.push(i)), {

libraryName: n,
checkDisabled: a,
data: o
}
}
}, {

key: "getModelLibraryData",
value: function(e) {

    var t = this.getLibraryData(e),
    n = t.libraryName,
    a = t.checkDisabled;
    return {

        icon: "hs_catalog_cebianlan_qiyesucai",
        text: n,
        data: t.data,
        id: this.menuIdEnum["".concat(e, "ModelLibrary")],
        filters: {
        },
    isSelected: !1,
    checkMenuStatus: a
}
}
}, {

key: "getTabLibrary",
value: function(e, t, n) {

    var a = this.getLibraryData(e),
    o = a.libraryName,
    i = a.checkDisabled,
    r = {

        treeId: t  ||  "",
        options: n
    };
return {

    tabData: {

        tabType: s.default.TabsType["".concat(e, "Tab")],
        value: this.menuIdEnum["".concat(e, "ModelLibrary")],
        label: o,
        params: r,
        disable: i()
    },
getCategoryTrees: Promise.resolve([{
    }])
}
}
}, {

key: "getAgentTabEnterpriseLibrary",
value: function(e, t) {

    return this.getTabLibrary("agentEnterprise", e, t)
}
}, {

key: "getTabEnterpriseLibrary",
value: function(e, t) {

    return this.getTabLibrary("enterprise", e, t)
}
}, {

key: "getTabMyModelLibrary",
value: function(e) {

    var t = this.buildIndependentPanelCategoryTreeFilter(e),
    n = this.buildIndependentMyPageData(e, t),
    a = {

        treeId: this.treeIdEnum.MyCategoryRoot
    };
return {

    tabData: {

        tabType: s.default.TabsType.myTab,
        value: this.menuIdEnum.myModelLibrary,
        label: ResourceManager.getString("new_catalog_mycategory_name"),
        filters: n,
        params: a
    },
getCategoryTrees: this.baseApiManager.getCategoryTree(a, n.categoryTreeFilter)
}
}
}, {

key: "getEnterpriseTabData",
value: function(e) {

    var t;
    return (null  ==  e  ||  null   == =  (t = e.metadata)  ||  void 0   == =  t ? void 0 : t.isFromEnterprise) ? [this.getTabEnterpriseLibrary()] : []
}
}, {

key: "getIndependentPanelMenuData",
value: function(e, t, n) {

    var a = this,
    o = [],
    i = [],
    r = e.customziedTabObj,
    l = void 0   == =  r ? [] : r;
    if (l  &&  (null  ==  l ? void 0 : l.length) > 0) l.map((function(r) {

        var l = a.getTabCustomziedLibrary(r, e, t, n);
        o.push(null  ==  l ? void 0 : l.tabData), i.push(null  ==  l ? void 0 : l.getCategoryTrees)
    }));
else {

    var s;
    if (t   == =  this.treeIdEnum.MaterialReplaceCategoryRoot) {

        var c = this.getTabMaterialPremiumLibrary(e);
        o.push(null  ==  c ? void 0 : c.tabData), i.push(null  ==  c ? void 0 : c.getCategoryTrees)
    }
if (null   == =  (s = adskUser.checkBenefit("whiteLabel", "hideModelLibrary"))  ||  void 0   == =  s  ||  !s.useful) {

    var u = this.getTabModelLibrary(e, t, n);
    o.push(null  ==  u ? void 0 : u.tabData), i.push(null  ==  u ? void 0 : u.getCategoryTrees)
}
}
if (m.includes(HSApp.App.getApp().activeEnvironmentId)) {

    var p = this.getAgentTabEnterpriseLibrary(t, n);
    o.push(null  ==  p ? void 0 : p.tabData), i.push(null  ==  p ? void 0 : p.getCategoryTrees);
    var d = this.getTabEnterpriseLibrary(t, n);
    o.push(null  ==  d ? void 0 : d.tabData), i.push(null  ==  d ? void 0 : d.getCategoryTrees)
}
var g = this.getTabMyModelLibrary(e);
return o.push(null  ==  g ? void 0 : g.tabData), i.push(null  ==  g ? void 0 : g.getCategoryTrees), {

    menuTabs: o,
    getCategoryTrees: i
}
}
}, {

key: "getContextEntryUI",
value: function(e, t) {

    switch (t) {

        case this.treeIdEnum.MaterialReplaceCategoryRoot:
        return ResourceManager.getString("plugin_catalog_replace_old_model_library");
        case this.treeIdEnum.PremiumModelLibraryRoot:
        return ResourceManager.getString("plugin_catalog_replace_premium_model_library")
    }
var n, a = HSApp.App.getApp();
if (a.activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedModeling) n = ResourceManager.getString("plugin_customized_toolbar_molding");
else {

    var o = a.cmdManager.current;
    n = o  &&  o.type   == =  HSFPConstants.CommandType.SmartReplaceContent ? ResourceManager.getString("catalog_model_library") : ResourceManager.getString("new_catalog_independent_customized_material")
}
return e.uiControl  &&  (n = e.uiControl.title  ||  n, "pickMaterial"   == =  e.uiControl.type  &&  (n = ResourceManager.getString("plugin_independent_title_pick_material"))), n
}
}, {

key: "getDefaultEnvMenuData",
value: function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {
    },
a = this.buildDefaultEnvFilter(e),
o = HSApp.Util.Url.getQueryStrings(),
i = {

    id: this.menuIdEnum.draw,
    icon: "hs_catalog_cebianlan_huahuxing1",
    text: (null  ==  n ? void 0 : n.catalogDrawRoom)  ||  ResourceManager.getString("catalog_draw_room_A"),
    data: [{

            id: this.menuIdEnum.draw,
            name: ""
        }],
selectCategoryId: this.menuIdEnum.draw,
isSelected: !0,
disableUtrack: !0
},
r = {

    id: this.menuIdEnum.layoutDesign,
    icon: "hs_catalog_cebianlan_buzhi1",
    text: ResourceManager.getString("catalog_layout_design"),
    data: [{

            id: this.menuIdEnum.layoutDesign,
            name: ""
        }],
checkMenuStatus: function() {

    return "fp"   == =  HSApp.Config.TENANT
}
},
l = {

    icon: "hs_catalog_cebianlan_yingzhuangdingzhi1",
    text: ResourceManager.getString("catalog_make_custom"),
    data: [{

            id: this.menuIdEnum.makeCustom,
            name: ""
        }],
id: this.menuIdEnum.makeCustom,
isSelected: !1,
disableUtrack: !0,
newRedDot: p.Utils.showMakeCustomMenuRedPoint()
},
s = {

    icon: "hs_catalog_cebianlan_lingganku1",
    text: ResourceManager.getString("catalog_styler_room"),
    data: [{

            id: "public_styler_template",
            name: ResourceManager.getString("new_category_styler_public"),
            parentId: "0",
            categories: [],
            beforeClickActive: null
        }],
id: this.menuIdEnum.styler,
isSelected: !1,
newRedDot: !1,
configControlRedDot: "fp"   == =  HSApp.Config.TENANT ? "WEB_AI_DEACOR" : "",
disableUtrack: !0,
checkMenuStatus: function() {

    var e;
    return null   == =  (e = adskUser.checkBenefit("whiteLabel", "hideAutostyler"))  ||  void 0   == =  e ? void 0 : e.useful
}
};
if (!(0, u.isHXRR)()) {

    var d, m, h, y = {

        id: "my_styler_template",
        name: ResourceManager.getString("new_category_styler_my"),
        parentId: "0",
        categories: []
    },
v = !(null   == =  (d = adskUser)  ||  void 0   == =  d  ||  null   == =  (d = d.memberInfo)  ||  void 0   == =  d  ||  !d.stylerMember)  ||  !(null   == =  (m = adskUser)  ||  void 0   == =  m  ||  !m.isEnterprise  ||  null   == =  (h = adskUser)  ||  void 0   == =  h  ||  null   == =  (h = h.memberInfo)  ||  void 0   == =  h  ||  !h.validMember);
"fp"   == =  HSApp.Config.TENANT  &&  (y = g(g({
}, y), {
}, {

beforeClickActive: function(e) {

    e(), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.AutoStyler, "my_click", {

        memberId: adskUser.memberId
    })
},
cornerIcon: {

    src: f,
    style: {

        right: "5px",
        top: "-3px",
        width: "18px",
        height: "14px"
    },
checkMenuStatus: function() {

    return !v
}
}
})), s.data.push(y), s.data.push({

id: "model_collocation",
name: ResourceManager.getString("new_category_styler_model"),
parentId: "0",
categories: [],
beforeClickActive: function(e) {

    MessageBox.create(ResourceManager.getString("popup_confirm_model_collocation_go_offline_content"), [ResourceManager.getString("popup_confirm_model_collocation_go_offline_cancel_btn"), ResourceManager.getString("popup_confirm_model_collocation_go_offline_continue_btn")], 1, {

        title: ResourceManager.getString("popup_confirm_model_collocation_go_offline_title")
    }, !1).show((function(t) {

    1   == =  t ? e() : HSApp.Catalog.Manager.showPageByCategoryId({

        categoryId: "public_styler_template",
        menuId: HSApp.Catalog.DataConfig.MenuIdEnum.styler
    })
}))
}
})
}
var C = {

    icon: "hs_catalog_cebianlan_moxingku1",
    text: (null  ==  n ? void 0 : n.catalogModelLibrary)  ||  ResourceManager.getString("catalog_model_library_A"),
    data: [],
    newRedDot: !1,
    id: this.menuIdEnum.modelLibrary,
    selectCategoryIndex: "fp"   == =  HSApp.Config.TENANT ? 2 : 0,
    params: {

        treeId: this.treeIdEnum.GeneralCategoryRoot,
        needRefresh: !!t
    },
filters: a,
isSelected: !1,
checkMenuStatus: function() {

    var e;
    return null   == =  (e = adskUser.checkBenefit("whiteLabel", "hideModelLibrary"))  ||  void 0   == =  e ? void 0 : e.useful
}
},
_ = this.getModelLibraryData("enterprise"),
S = this.getModelLibraryData("agentEnterprise"),
b = null  ==  o ? void 0 : o.actionType,
M = {

    icon: "hs_catalog_cebianlan_wode1",
    text: ResourceManager.getString("catalog_my"),
    data: [{

            id: this.menuIdEnum.myModelLibrary,
            name: ""
        }],
disableCategoryPanel: !0,
params: {

    treeId: this.treeIdEnum.MyCategoryRoot
},
filters: {

    categoryTreeFilter: {

        include: ["sc_common", "sc_mixpaint_paint_plan"],
        exclude: adskUser.enterpriseId ? [c.HSCatalog.CategoryTypeEnum.MyTile, this.customAttributeIdEnum.aiResult] : [c.HSCatalog.CategoryTypeEnum.MyTile]
    }
},
id: this.menuIdEnum.myModelLibrary,
selectCategoryIndex: ["aiModelerUpload", "aiMoodboardUpload", "aiMaterial"].includes(b) ? 2 : 0,
isSelected: !1
};
(0, u.isHXRR)()  &&  (Object.assign(M, {

    hiddenTabs: ["myMerchantPage", "favoriteTopicPage"]
}), Object.assign(M.params, {

filter: "hxrr"
})), "shejishi"   == =  o.env  &&  M.filters.categoryTreeFilter.include.push("my_merchant_group"), "fp"   == =  HSApp.Config.TENANT  &&  s.data.splice(2);
var P = [i, r, l, s, C, _, M];
return "fp"   == =  HSApp.Config.TENANT  &&  (P = [i, C, S, _, r, s, l, M]), (0, u.isHXRR)()  &&  P.splice(P.indexOf(_), 1), P = HSApp.LayoutMode.LayoutModeManager.getInstance().filterData({

    data: P,
    configKey: HSApp.LayoutMode.ConfigKey.catalog
})
}
}], [{

key: "getInstance",
value: function() {

    return this.instance  ||  (this.instance = new e), this.instance
}
}])
}();
h.instance = void 0
}
