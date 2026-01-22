/**
 * Module: Handler
 * Original ID: 484884
 * Exports: PagePanelConfig, Handler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PagePanelConfig = t.Handler = void 0;
var o = a(n(332541)),
i = a(n(592136)),
r = a(n(796219)),
l = a(n(751224)),
s = a(n(684190)),
c = a(n(999944)),
u = a(n(797560)),
p = a(n(304883));
n(53188),
n(237005);
var d = a(n(155906)),
g = a(n(260262)),
f = a(n(55409)),
m = a(n(915963)),
h = a(n(694843)),
y = a(n(759796)),
v = n(379575),
C = n(323348),
S = n(536368),
b = n(693103),
M = n(439405),
P = n(465719),
x = a(n(118374)),
w = n(160760),
T = a(n(189947)),
H = n(936885),
k = a(n(276033)),
E = n(635589),
R = a(n(579768)),
A = a(n(790313)),
I = n(55766),
z = a(n(19867)),
O = a(n(523284)),
F = n(538639),
B = n(644971),
D = n(148014),
N = ["component",
    "closeEvent"];

function L(e, t) {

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

function U(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? L(Object(n), !0).forEach((function(t) {

        (0, u.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : L(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var V = {

    Assembly: "assembly",
    Wallpapers: "assembly"
},
W = t.PagePanelConfig = (0, u.default)((0, u.default)((0, u.default)({
}, B.AIPagePanelId.AiModeler, {

component: v.AICreatePage,
pageId: B.AIPagePanelId.AiModeler,
logoIcon: "aimodeler_white",
listTitle: "ai_modeler_list_title",
tutorialUrl: "https://www.homestyler.com/forum/view/1867520537999974402",
tutorialEvent: "ai_modeler_tutorial_event",
listEvent: "ai_modeler_list_event",
closeEvent: "ai_modeler_close_event",
iframeUrl: "/ai-modeler/generate"
}), B.AIPagePanelId.AiMoodboard, {

component: v.AICreatePage,
pageId: B.AIPagePanelId.AiMoodboard,
logoIcon: "aimoodboard_white",
listTitle: "toolbar_view_render_results",
tutorialUrl: "https://www.homestyler.com/forum/view/1939620454059970562",
tutorialEvent: "ai_moodboard_tutorial_event",
listEvent: "ai_moodboard_list_event",
closeEvent: "ai_moodboard_close_event",
iframeUrl: "/ai-mood-board/generate"
}), B.AIPagePanelId.AiMaterial, {

component: v.AICreatePage,
pageId: B.AIPagePanelId.AiMaterial,
logoIcon: "a-aitexturer_white",
listTitle: "ai_modeler_list_title",
tutorialUrl: "https://www.homestyler.com/forum/view/1983125062137057282",
tutorialEvent: "ai_material_tutorial_event",
listEvent: "ai_material_list_event",
closeEvent: "ai_material_close_event",
contentComponent: D.AIMaterialContent
});
t.Handler = function() {

    return (0, c.default)((function e() {

        (0, s.default)(this, e), this.appCatalogManager = void 0, this.menuIdEnum = void 0, this.customAttributeIdEnum = void 0, this.app = void 0, this.timer = void 0, this.signalHook = void 0, this.surveyComIns = void 0, this.toggleIns = void 0
    }), [{

        key: "init",
        value: function(e, t) {

            var n = this;
            this.app = e.app, this.menuIdEnum = HSApp.Catalog.DataConfig.MenuIdEnum, this.customAttributeIdEnum = HSApp.Catalog.DataConfig.CustomAttributeIdEnum, this.appCatalogManager = t, this.signalHook = new E.HSCore.Util.SignalHook(this);
            var a = this.app.catalogManager;
            this.signalHook.listen(this.app.signalAppReady, (function() {

                var e = [a.getAttribute("Room Types"), a.getAttribute("Room Styles")];
                Promise.all(e).then((function(e) {

                    H.Utils.setRoomAttribute("roomTypeAttribute", e[0]), H.Utils.setRoomAttribute("roomStyleAttribute", e[1])
                }))
        })).listen(HSApp.Catalog.CatalogSignalManager.getInstance().signalPageNumChange, (function(e) {

        var t = e.data,
        a = t.pageNum,
        o = t.rootContainer;
        o  &&  (n.surveyComIns ? n.surveyComIns.handleView(a) : n.surveyComIns = new A.default({

            currentPage: a,
            limitPage: "fp"   == =  HSApp.Config.TENANT ? 3 : 6,
            node: o
        }))
})).listen(HSApp.Catalog.CatalogSignalManager.getInstance().signalMenuItemClick, (function(e) {

n.closePagePanel(B.AIPagePanelId.AiModeler), n.closePagePanel(B.AIPagePanelId.AiMoodboard), n.closePagePanel(B.AIPagePanelId.AiMaterial)
})).listen(this.app.signalEnvironmentActivated, (function() {

n.closePagePanel(B.AIPagePanelId.AiModeler), n.closePagePanel(B.AIPagePanelId.AiMoodboard), n.closePagePanel(B.AIPagePanelId.AiMaterial)
})), this.buildRootElement()
}
}, {

key: "buildRootElement",
value: function() {

    var e = document.querySelector(".catalogLibContainer"),
    t = document.getElementById("plugin-container");
    if (!e) {

        (e = document.createElement("div")).className = "catalogLibContainer", t.appendChild(e);
        var n = document.createElement("div");
        n.className = "catalogIndependentContainer", t.appendChild(n);
        var a = document.createElement("div");
        a.className = "catalogFavListPanel", t.appendChild(a)
    }
e.setAttribute("tabindex", "-1");
var o = document.createElement("div");
o.className = "catalogToolTipRoot", t.appendChild(o), this.toggleIns = new R.default, this.toggleIns.init(), this.appCatalogManager.setToggleSideBar(this.toggleIns)
}
}, {

key: "uninit",
value: function() {

    this.signalHook.unlistenAll()
}
}, {

key: "getMenuData",
value: function() {

    var e = this.getCustomizedMenuText(),
    t = w.MenuBuilder.getInstance().getDefaultEnvMenuData(void 0, !1, e);
    if (HSApp.Config.VERSION  &&  "ea"   == =  HSApp.Config.VERSION  &&  !(0, I.isHXRR)()) {

        var n = {

            id: "merchantStyler",
            name: ResourceManager.getString("new_category_styler_merchant"),
            parentId: "0"
        },
    a = t.find((function(e) {

        return "styler"   == =  (null  ==  e ? void 0 : e.id)
    }));
null  ==  a  ||  a.data.splice(1, 0, n)
}
return t
}
}, {

key: "getCustomizedMenuText",
value: function() {

    if ("ezhome"   == =  HSApp.Config.TENANT) {

        var e = {

            catalogDrawRoom: ResourceManager.getString("catalog_draw_room"),
            catalogModelLibrary: ResourceManager.getString("catalog_model_library_public")
        };
    return "ea"  ! ==   HSApp.Config.VERSION  &&  adskUser.isNewUser  &&  (e.catalogDrawRoom = void 0, e.catalogModelLibrary = void 0), e
}
return {
}
}
}, {

key: "getPageMap",
value: function() {

    var e = new Map;
    return e.set(this.menuIdEnum.draw, p.default.createElement(d.default, null)), e.set(this.menuIdEnum.makeCustom, p.default.createElement(g.default, null)), "fp"   == =  HSApp.Config.TENANT  &&  (e.set(this.customAttributeIdEnum.specialTopic, p.default.createElement(m.default, null)), e.set(this.customAttributeIdEnum.myPaid, p.default.createElement(m.default, {

        fromMyPaid: !0
    })), e.set(this.customAttributeIdEnum.teamBrandPage, p.default.createElement(P.TeamBrandPageContainer, {

    intialPageKey: x.default.TEAM_BRAND_PAGE_TYPE.BRAND_LIST_PAGE
})), e.set(this.customAttributeIdEnum.aiResult, p.default.createElement(C.AIResultPage, null))), e.set(this.customAttributeIdEnum.modelHomePage, p.default.createElement(y.default, null)), e.set(this.customAttributeIdEnum.merchantModelLibrary, p.default.createElement(f.default, {

intialPageKey: x.default.MERCHANT_PAGE_TYPE.LANDING_PAGE
})), e.set("public_styler_template", p.default.createElement(h.default, {

type: "public_styler_template_page"
})), e.set("merchantStyler", p.default.createElement(h.default, {

type: "enterprise_styler_template_page"
})), e.set("my_styler_template", p.default.createElement(h.default, {

type: "my_styler_template"
})), e.set("model_collocation", p.default.createElement(h.default, {

type: "model_collocation_page"
})), e.set(this.menuIdEnum.layoutDesign, p.default.createElement(M.LayoutDesignPage, null)), e
}
}, {

key: "getInternalPageMap",
value: function() {

    var e = new Map;
    return e.set(this.customAttributeIdEnum.myFavorites, {

        type: T.default.PageType.MyFavoritePage,
        props: {
        }
}), e.set(this.customAttributeIdEnum.myOwnProducts, {

type: T.default.PageType.MyMaterialPage
}), e.set(this.customAttributeIdEnum.myRecent, {

type: T.default.PageType.MyRecentPage
}), "fp"   == =  HSApp.Config.TENANT  &&  e.set(this.menuIdEnum.modelLibrary, {

type: T.default.PageType.ProductPage,
props: {

    isExpendTree: !0,
    defaultExpandCatalogTree: !0
}
}), e
}
}, {

key: "getTabDataAndCategoryTree",
value: function(e, t, n) {

    var a, o, i;
    if (null  !=  e  &&  e.customizedTabs  &&  (null  ==  e  ||  null   == =  (a = e.customizedTabs)  ||  void 0   == =  a ? void 0 : a.length) > 0) {

        var r, l = [],
        s = [];
        null  ==  e  ||  null   == =  (r = e.customizedTabs)  ||  void 0   == =  r  ||  r.forEach((function(e) {

            l.push(null  ==  e ? void 0 : e.tabData), s.push(null  ==  e ? void 0 : e.getCategoryTrees)
        })), o = l, i = s
} else {

var c = w.MenuBuilder.getInstance().getIndependentPanelMenuData(e, t),
u = c.menuTabs,
p = c.getCategoryTrees;
o = u, i = n  ||  p
}
return {

    menuData: o,
    getCategoryTreesPromise: i
}
}
}, {

key: "getFrontCategoryIdV1",
value: (u = (0, l.default)(r.default.mark((function e(t, n, a) {

    var o, i;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (!t) {

                e.next = 2;
                break
            }
        return o = null  ==  a ? void 0 : a.categoryId, e.next = 1, this.getFrontCategoryId(o, n, null  ==  a ? void 0 : a.seekId);
        case 1:
        if (!(i = e.sent)) {

            e.next = 2;
            break
        }
    return e.abrupt("return", i);
    case 2:
    return e.abrupt("return", "");
    case 3:
    case "end":
    return e.stop()
}
}), e, this)
}))), function(e, t, n) {

return u.apply(this, arguments)
})
}, {

key: "openIndependentPanelV1",
value: (a = (0, l.default)(r.default.mark((function e(t, n, a) {

    var o, i, l, s, c, u, p, d, g = this;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            o = this, i = t.query, l = void 0   == =  i ? {
            } : i, s = t.seekId, c = void 0   == =  s ? null  ==  l ? void 0 : l.seekId : s, Object.assign(l, {

            modelId: c
        }), Object.assign(t, {

        treeId: n,
        query: l
    }), t.customZIndex  ||  (t.customZIndex = this.app.layoutMgr.getAllModalMaxZIndex()), u = this.getTabDataAndCategoryTree(t, n, a), p = u.menuData, d = u.getCategoryTreesPromise, Promise.all(d).then((function(e) {

    var n, a = [];
    p.forEach((function(t, n) {

        var o;
        t.tabType   == =  T.default.TabsType.myTab  &&  (p[n].disable = !e[n]  ||  e[n].length  <=  0), "default"   == =  HSApp.App.getApp().activeEnvironmentId  &&  (null  ==  t ? void 0 : t.value)   == =  g.menuIdEnum.modelLibrary  &&  0   == =  (null   == =  (o = e[n])  ||  void 0   == =  o ? void 0 : o.length)  ||  (t.data = e[n], a.push(t))
    }));
var i = (null  ==  e ? void 0 : e.length) > 0 ? H.Utils.getSelectedCategoryV1(null  ==  e ? void 0 : e[0]) : [],
r = [".catalogFavListPanel", ".propertybar-container"];
t.unclosedAreaElements ? (n = t.unclosedAreaElements).push.apply(n, r) : t.unclosedAreaElements = r;
var l = document.querySelector(".catalogIndependentContainer");
o.appCatalogManager.showIndependentPanel(a, t, i, l)
}));
case 1:
case "end":
return e.stop()
}
}), e, this)
}))), function(e, t, n) {

return a.apply(this, arguments)
})
}, {

key: "openIndependentPanel",
value: (n = (0, l.default)(r.default.mark((function e(t, n, a) {

    var o, i, l, s, c, u, p, d, g, f, m, h, y, v, C, S;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return o = this, i = t.getFrontCategoryId, l = t.modelType, s = t.isGetFilteredCategory, c = t.sceneType, u = t.query, p = void 0   == =  u ? {
            } : u, d = t.seekId, g = void 0   == =  d ? p.seekId : d, f = t.filterTree, Object.assign(p, {

            modelId: g
        }), e.next = 1, this.getFrontCategoryIdV1(i, n, p);
    case 1:
    if ((m = e.sent)  &&  Object.assign(p, {

        categoryId: m
    }), Object.assign(t, {

    treeId: n,
    query: p
}), t.customZIndex  ||  (t.customZIndex = this.app.layoutMgr.getAllModalMaxZIndex()), h = this.getTabDataAndCategoryTree(t, n, a), y = h.menuData, v = h.getCategoryTreesPromise, C = [], l  ! ==   E.HSCatalog.ContentTypeEnum.ParametricOpening  &&  !s  &&  "hardcover_params_backdrop_product"  ! ==   c) {

e.next = 3;
break
}
return S = HSApp.Catalog.BaseApiManager.getInstance(), e.next = 2, S.getFilteredCategory({

    categoryId: p.categoryId
});
case 2:
C = e.sent;
case 3:
Promise.all(v).then((function(e) {

    var n, a;
    f  &&  (e = f(e)), y.forEach((function(t, n) {

        t.tabType   == =  T.default.TabsType.myTab  &&  (y[n].disable = !e[n]  ||  e[n].length  <=  0)
    }));
var i = "hardcover_params_backdrop_product"   == =  c  &&  (null   == =  (n = C)  ||  void 0   == =  n ? void 0 : n.length) > 0,
r = _.cloneDeep(t);
i  &&  (r.query.categoryId = C[0], t.query.validCategoryId = C[0]);
var l = H.Utils.filterCategories(e, r),
s = l.categoriesResult,
u = l.selectedCategory;
if (u.length > 0  &&  (t.showModelRecovery = H.Utils.getModelRecovery()), C.length > 0) {

    var p = s[0];
    p = p.filter((function(e) {

        return C.indexOf(null  ==  e ? void 0 : e.id) > -1
    })), s[0] = p
}
y.forEach((function(e, t) {

    e.data = s[t]
}));
var d = [".catalogFavListPanel", ".propertybar-container"];
t.unclosedAreaElements ? (a = t.unclosedAreaElements).push.apply(a, d) : t.unclosedAreaElements = d;
var g = document.querySelector(".catalogIndependentContainer");
o.appCatalogManager.showIndependentPanel(y, t, u, g)
}));
case 4:
case "end":
return e.stop()
}
}), e, this)
}))), function(e, t, a) {

return n.apply(this, arguments)
})
}, {

key: "openReverseRenderReplacePanel",
value: (t = (0, l.default)(r.default.mark((function e(t) {

    var n, a;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            n = [{

                    tabType: "enterpriseModelLibrary",
                    value: "enterpriseModelLibrary",
                    label: "企业库",
                    params: {

                        treeId: "f5a8155d-3340-35e4-9f57-68572d392bbd",
                        branch: "needRecommend"
                    },
                disable: !1,
                data: [{

                        id: this.menuIdEnum.enterpriseModelLibrary,
                        name: "",
                        source: "customedRender"
                    }]
        }], a = document.querySelector(".catalogIndependentContainer"), this.appCatalogManager.showIndependentPanel(n, t, void 0, a);
case 1:
case "end":
return e.stop()
}
}), e, this)
}))), function(e) {

return t.apply(this, arguments)
})
}, {

key: "getFrontCategoryId",
value: (e = (0, l.default)(r.default.mark((function e(t, n, a) {

    var o, i, l, s, c, u, p;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return o = n   == =  HSApp.Catalog.DataConfig.TreeIdEnum.MaterialReplaceCategoryRoot ? HSApp.Catalog.DataConfig.TreeIdEnum.PremiumModelLibraryRoot : n  ||  HSApp.Config.DEFAULT_CATEGORY_TREE_ID, i = HSApp.Catalog.BaseApiManager.getInstance(), l = "", e.next = 1, i.getCategoryTree({

                treeId: o
            });
        case 1:
        if (s = e.sent, c = i.getReversedCategoryMapping(o), t  &&  c  &&  (l = c.get(t)), u = [E.HSCore.Material.MaterialIdEnum.local, E.HSCore.Material.MaterialIdEnum.generated, E.HSCore.Material.MaterialIdEnum.customized], p = E.HSCatalog.Manager.instance(), u.includes(a)) {

            e.next = 3;
            break
        }
    return e.next = 2, p.getProductBySeekId(a).then((function(e) {

        var t = e  &&  e.categories;
        if (t  &&  t.length) {

            t.find((function(e) {

                return l = c ? c.get(e) : ""
            }));
        var n = e.frontCategories;
        if (!l  &&  n  &&  n[0])
        if ("fp"   == =  HSApp.Config.TENANT)
        for (var a = 0, o = n.length; a < o; a++) {

            var i = n[a];
            if (H.Utils.findCategoryById(s, i)) {

                l = i;
                break
            }
    } else l = n[1]  ||  n[0]
}
})).catch((function() {

return l
}));
case 2:
e.next = 4;
break;
case 3:
a  ! ==   E.HSCore.Material.MaterialIdEnum.generated  &&  a  ! ==   E.HSCore.Material.MaterialIdEnum.customized  ||  (l = l  ||  "f2722401-d366-3018-b314-cee0a03043dc");
case 4:
return e.abrupt("return", l);
case 5:
case "end":
return e.stop()
}
}), e)
}))), function(t, n, a) {

return e.apply(this, arguments)
})
}, {

key: "hideLargeViewPanel",
value: function(e) {

    var t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Guide);
    null  !=  t  &&  t.showGuide()  ||  (e  ||  (e = 200), this.timer = setTimeout((function() {

        var e = document.querySelector(".largeview-panel-container");
        e  &&  k.default.unmountComponentAtNode(e)
    }), e))
}
}, {

key: "stopHideLargeViewPanel",
value: function() {

    this.timer  &&  clearTimeout(this.timer)
}
}, {

key: "getProductItem",
value: function(e) {

    var t = this.appCatalogManager.getHSCatalogLib();
    return p.default.createElement(t.ProductItemContainer, e)
}
}, {

key: "getDrawRoomPage",
value: function() {

    return p.default.createElement(d.default, null)
}
}, {

key: "getTemplateRoomPageContainer",
value: function(e) {

    return p.default.createElement(h.default, {

        type: e
    })
}
}, {

key: "getMakeCustomPage",
value: function() {

    return p.default.createElement(g.default, null)
}
}, {

key: "getSpecialTopicPage",
value: function() {

    return p.default.createElement(m.default, null)
}
}, {

key: "checkModelDelete",
value: function(e, t) {

    var n, a = HSApp.Catalog.BaseApiManager.getInstance();
    return null  ==  a  ||  null   == =  (n = a.dataManager)  ||  void 0   == =  n ? void 0 : n.checkModelDelete({

        modelId: e,
        folderType: V[t]  ||  "assembly"
    })
}
}, {

key: "QueryPublicTemplate",
value: function(e, t, n) {

    var a = {

        roomCategory: t ? 2 : 1,
        name: "",
        offset: 0,
        limit: 200,
        scopes: n  ||  [2]
    };
return Object.assign(a, z.default.buildFiltersQueryParams(e)), Promise.all([T.default.ProductDatabase.getProducts(a, z.default.getPublicTemplateRoom, O.default.build), z.default.getFilterDataFromBackendOrCache(a.roomCategory)]).then((function(e) {

    var t = {
    },
n = z.default.processFilters({

    facetResults: e[1].facetResults
});
return e[0]  &&  Object.assign(t, U(U({
}, e[0]), {
}, {

filters: n
})), t
}))
}
}, {

key: "getTemplateRoomProductBuilder",
value: function() {

    return O.default
}
}, {

key: "openPagePanel",
value: function(e) {

    var t = this;
    HSApp.Catalog.Manager.signalToCatalog(T.default.EventBusType.showPage, {

        isShow: !1
    });
var n = document.querySelector(".".concat(e));
if (!n) {

    var a = document.querySelector(".catalogIndependentContainer");
    (n = document.createElement("div")).className = "".concat(e, " ai-create-container"), a.appendChild(n)
}
if (W[e]) {

    var o = W[e],
    r = o.component,
    l = o.closeEvent,
    s = (0, i.default)(o, N);
    r  &&  n  &&  k.default.render(p.default.createElement(r, {

        config: s,
        closePanel: function() {

            t.closePagePanel(e), HSApp.Catalog.Manager.signalToCatalog(T.default.EventBusType.showPage, {

                isShow: !0
            }), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, l)
    }
}), n)
}
}
}, {

key: "closePagePanel",
value: function(e) {

    var t = document.querySelector(".".concat(e));
    t  &&  k.default.unmountComponentAtNode(t)
}
}, {

key: "show3DViewer",
value: function(e) {

    var t = F.Modal.info({

        className: "threeDViewerModal",
        title: "",
        content: p.default.createElement(S.ThreeDViewer, (0, o.default)({
        }, e, {

        close: function() {

            return t.destroy()
        }
})),
width: 900,
icon: null,
okText: ""
})
}
}, {

key: "showMoodboardImageViewer",
value: function(e) {

    var t = F.Modal.info({

        className: "imageViewerModal",
        title: "",
        content: p.default.createElement(b.ImageViewer, (0, o.default)({
        }, e, {

        close: function() {

            return t.destroy()
        }
})),
width: 900,
icon: null,
okText: ""
})
}
}, {

key: "getEnterpriseLibraryData",
value: function(e) {

    return w.MenuBuilder.getInstance().getModelLibraryData(e)
}
}]);
var e,
t,
n,
a,
u
}()
}
