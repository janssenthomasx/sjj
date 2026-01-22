/**
 * Module: module_33249
 * Original ID: 33249
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = a(n(796219)),
    i = a(n(751224)),
    r = a(n(420799)),
    l = a(n(684190)),
    s = a(n(999944)),
    c = a(n(126007)),
    u = a(n(474653)),
    p = a(n(713688)),
    d = a(n(690294)),
    g = n(484884),
    f = a(n(144833)),
    m = a(n(644007)),
    h = a(n(833811)),
    y = a(n(564678)),
    v = a(n(189947)),
    C = n(936885),
    _ = a(n(118374)),
    S = a(n(705300)),
    b = n(323348),
    M = n(635589),
    P = n(518193),
    x = n(708888);

    function w(e, t, n) {

        return t = (0, u.default)(t),
        (0, c.default)(e, T() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
    }

function T() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (T = function() {

    return !!e
})()
}
var H = function(e) {

    function t() {

        var e;
        return (0, l.default)(this, t),
        (e = w(this, t, [{

                name: "General plugin",
                description: "provide general environment for floorplan",
                dependencies: [HSFPConstants.PluginType.Favorite, "hsw.brand.ezhome.firstlogin.Plugin", HSFPConstants.PluginType.TeachingAbility, HSFPConstants.PluginType.SingleRoom]
            }])).handler = void 0,
    e.ui = void 0,
    e.env = HSFPConstants.Environment.Default,
    e.menuData = void 0,
    e.catalogSignalManager = void 0,
    e.baseApiManager = void 0,
    e.rootContainer = void 0,
    e.productPageMode = void 0,
    e.catalogShow = !1,
    e.PanelId = void 0,
    e.appCatalogManager = void 0,
    e.app = void 0,
    e.cmdMgr = void 0,
    e.signalHook = void 0,
    e.signalItemClicked = void 0,
    e.signalItemMouseOver = void 0,
    e.signalItemMouseOut = void 0,
    e.signalIndependentHidden = void 0,
    e.signalCustomizedProductPanelRegistered = void 0,
    e.signalExpandCatalog = void 0,
    e.signalShowCatalog = void 0,
    e.signalIndependentPanelShow = void 0,
    e.signalMenuItemClick = void 0,
    e.signalUploadItemsClick = void 0,
    e.signalPageScrollStart = void 0,
    e.signalPageNumChange = void 0,
    e.signalCatalogRenderEnd = void 0,
    e.signalCatalogTabsClick = void 0,
    e.signalUpdateFavIdList = void 0,
    e.signalUploadModelClick = void 0,
    e.deleteCustomizedProduct = function(e, t) {

        return C.Utils.getUserSessionId().then((function(n) {

            return P.HSApp.Catalog.BaseApiManager.getInstance().dataManager.deleteCustomizedProduct({

                sessionKey: n,
                productId: e,
                category: t
            })
    })).then((function(e) {

    return setTimeout((function() {

        P.HSApp.Catalog.Manager.signalToCatalog(v.default.EventBusType.refreshMaterialProductPage)
    }), 500), e
}))
},
e.deleteProduct = function(e) {

    return NWTK.mtop.Catalog.delete({

        data: {

            productId: e
        }
}).then((function(e) {

var t = e.data;
return e  &&  e.ret[0].includes("SUCCESS")  &&  t  &&  t.result ? (setTimeout((function() {

    P.HSApp.Catalog.Manager.signalToCatalog(v.default.EventBusType.refreshMaterialProductPage, {

        isDeleteProductItem: !0
    })
}), 1e3), t.result) : Promise.reject(t)
})).catch((function(e) {

return Promise.reject(e)
}))
},
e.PanelId = _.default.ID,
e.catalogSignalManager = P.HSApp.Catalog.CatalogSignalManager.getInstance(),
e.baseApiManager = P.HSApp.Catalog.BaseApiManager.getInstance(),
e.getSignal(),
e.handler = new g.Handler,
e.ui = new x.UI,
e
}
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var a, o, i, l, s, c = this;
            this.app = e.app, this.appCatalogManager = P.HSApp.Catalog.Manager, (a = t, o = "onActive", i = this, l = 3, s = (0, p.default)((0, u.default)(1 & l ? a.prototype : a), o, i), 2 & l  &&  "function"  ==  typeof s ? function(e) {

                return s.apply(i, e)
            } : s)([e, n]), this.cmdMgr = this.app.cmdManager, this.cmdMgr.register(HSFPConstants.CommandType.PlaceProduct, HSFPConstants.CommandType.Sequence, f.default), this.cmdMgr.register(HSFPConstants.CommandType.OpenIndependentPanel, m.default, (function(e) {

            return [c].concat((0, r.default)(e))
        })), this.handler.init(e, this.appCatalogManager), this.appCatalogManager.init(), this.ui.init(this.appCatalogManager), this.rootContainer = document.querySelector(".catalogLibContainer"), this.setIndependentPanelInitialPos(), this.showCatalog(), this.listenSignal(e)
}
}, {

key: "listenSignal",
value: function(e) {

    var t = this,
    n = this.app.pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin");
    this.signalHook = new M.HSCore.Util.SignalHook(this), this.signalHook.listen(n.signalCheckPermissionsCompleted, (function() {

        t.app.isUnderDefaultEnvironment()  &&  (t.catalogShow ? ("fp"   == =  P.HSApp.Config.TENANT  &&  t.showCatalog(!0), P.HSApp.Catalog.Manager.signalToCatalog(v.default.EventBusType.getCategoryTree)) : t.showCatalog())
    })).listen(e.app.signalDocumentOpened, (function() {

    t.clearModelIdsSearch()
})).listen(e.app.signalEnvironmentActivated, (function(e) {

t.checkEnvironments(e.data.oldEnvironmentId)  &&  e.data.newEnvironmentId   == =  HSFPConstants.Environment.Default  &&  t.showCatalog()
})).listen(adskUser.signalMerchentCustomizedConfigChanged, (function() {

adskUser.merchentCustomizedConfig.enableSampleRoom  ||  P.HSApp.Catalog.Manager.signalToCatalog(v.default.EventBusType.getCategoryTree, {

    menuId: "styler",
    data: [{

            id: "merchantStyler",
            name: ResourceManager.getString("new_category_styler_merchant"),
            parentId: "0"
        }, {

        id: "my_styler_template",
        name: ResourceManager.getString("new_category_styler_my"),
        parentId: "0"
    }]
})
})).listen(adskUser.signalLoginCompleted, (function() {

"ezhome"   == =  P.HSApp.Config.TENANT  &&  (t.showCatalog(!0), P.HSApp.Catalog.Manager.signalToCatalog(v.default.EventBusType.getCategoryTree))
}))
}
}, {

key: "showCatalog",
value: function() {

    var e = this,
    t = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0];
    if (P.HSApp.App.getApp().defaultEnvironmentId   == =  HSFPConstants.Environment.Default) {

        if (!this.appCatalogManager.registerEnv(this.env)  ||  t) {

            var n = new h.default,
            a = new y.default;
            this.appCatalogManager.setCustomManager(n, a);
            var o = this.handler.getPageMap();
            this.appCatalogManager.registerPageMap(o);
            var i = this.handler.getInternalPageMap();
            this.appCatalogManager.registerInternalPageMap(i), this.appCatalogManager.needRecover(!0), this.menuData = this.handler.getMenuData(), this.appCatalogManager.setMenuData(this.menuData)
        }
    this.appCatalogManager.showCatalog(this.rootContainer, t), this.catalogShow = !0, this.app.layoutMgr.addConstrain("CatalogLib", "compassWidget", (function(t) {

        return e.changeCompassPosition(t)
    }))
}
}
}, {

key: "hideCatalog",
value: function() {

    this.appCatalogManager.hideCatalog()
}
}, {

key: "toggleCatalog",
value: function(e) {

    this.appCatalogManager.toggleCatalog(e)
}
}, {

key: "getLargeViewContainer",
value: function() {

    return this.appCatalogManager.getHSCatalogLib().LargeViewContainer
}
}, {

key: "showPageByCategoryId",
value: function(e) {

    this.appCatalogManager.showPageByCategoryId(e)
}
}, {

key: "addMiniMetaProcessor",
value: function(e) {

    P.HSApp.Catalog.ProductBuilder.getInstance().addProcessedDataProcessor(e)
}
}, {

key: "onDeactive",
value: function() {

    this.signalHook.unlistenAll(), this.handler.uninit()
}
}, {

key: "getSignal",
value: function() {

    this.signalItemClicked = this.catalogSignalManager.signalItemClicked, this.signalItemMouseOver = this.catalogSignalManager.signalItemMouseOver, this.signalItemMouseOut = this.catalogSignalManager.signalItemMouseOut, this.signalIndependentHidden = this.catalogSignalManager.signalIndependentHidden, this.signalCustomizedProductPanelRegistered = this.catalogSignalManager.signalCustomizedProductPanelRegistered, this.signalExpandCatalog = this.catalogSignalManager.signalExpandCatalog, this.signalShowCatalog = this.catalogSignalManager.signalShowCatalog, this.signalIndependentPanelShow = this.catalogSignalManager.signalIndependentPanelShow, this.signalMenuItemClick = this.catalogSignalManager.signalMenuItemClick, this.signalUploadItemsClick = this.catalogSignalManager.signalUploadItemsClick, this.signalPageScrollStart = this.catalogSignalManager.signalPageScrollStart, this.signalPageNumChange = this.catalogSignalManager.signalPageNumChange, this.signalCatalogRenderEnd = this.catalogSignalManager.signalCatalogRenderEnd, this.signalCatalogTabsClick = this.catalogSignalManager.signalCatalogTabsClick, this.signalUpdateFavIdList = this.catalogSignalManager.signalUpdateFavIdList, this.signalUploadModelClick = this.catalogSignalManager.signalUploadModelClick
}
}, {

key: "setIndependentPanelInitialPos",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {

        x: 8,
        y: 52
    };
this.appCatalogManager.setIndependentPanelInitialPos(e)
}
}, {

key: "openIndependentPanel",
value: (n = (0, i.default)(o.default.mark((function e() {

    var t, n, a, i, r, l, s, c = arguments;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            t = c.length > 0  &&  void 0  ! ==   c[0] ? c[0] : {
            }, n = c.length > 1 ? c[1] : void 0, a = c.length > 2 ? c[2] : void 0, i = P.HSApp.Util.EventTrack.instance(), r = P.HSApp.App.getApp().activeEnvironmentId, l = P.HSApp.Util.Url.getQueryStrings(), s = l.env, i.track(P.HSApp.Util.EventGroupEnum.Catalog, "callup_the_replacement_panel", {

            env: s,
            IF_env: r
        }), t.hasOwnProperty("getFrontCategoryId")  ||  (t.getFrontCategoryId = !0), t.showModelRecovery = !1, null   == =  t.query  &&  (t.query = void 0), null  !=  t  &&  t.replaceScene ? this.handler.openIndependentPanelV1(t, n, a) : this.handler.openIndependentPanel(t, n, a);
    case 1:
    case "end":
    return e.stop()
}
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "openPagePanel",
value: function(e) {

    this.handler.openPagePanel(e)
}
}, {

key: "show3DViewer",
value: function(e) {

    this.handler.show3DViewer(e)
}
}, {

key: "showMoodboardImageViewer",
value: function(e) {

    this.handler.showMoodboardImageViewer(e)
}
}, {

key: "openReverseRenderReplacePanel",
value: function(e) {

    var t = P.HSApp.Util.EventTrack.instance(),
    n = P.HSApp.App.getApp().activeEnvironmentId,
    a = P.HSApp.Util.Url.getQueryStrings().env;
    t.track(P.HSApp.Util.EventGroupEnum.Catalog, "reverserender_callup_the_replacement_panel", {

        env: a,
        IF_env: n
    }), this.handler.openReverseRenderReplacePanel(e)
}
}, {

key: "closeIndependent",
value: function() {

    this.appCatalogManager.closeIndependentPanel()
}
}, {

key: "setModelIdsSearch",
value: function(e) {

    this.baseApiManager.setModelIdsSearch(e)
}
}, {

key: "clearModelIdsSearch",
value: function() {

    this.baseApiManager.clearModelIdsSearch()
}
}, {

key: "BaseApiManager",
get: function() {

    return this.baseApiManager
}
}, {

key: "addCustomizedProduct",
value: function(e, t) {

    var n = function(e) {

        return NWTK.api.catalog.addCustomizedProduct(e).then((function(e) {

            var n, a = P.HSApp.Util.EventTrack.instance();
            return n = t ? "mytile"   == =  t ? "拼花" : "mypersonalizedmodel"   == =  t  ||  "myfixedfurniture"   == =  t  ||  "myfurniture"   == =  t  ||  "myfloor"   == =  t  ||  "myceiling"   == =  t  ||  "myfeaturewall"   == =  t ? "自定义模型" : "其他" : "瓷砖加工", a.track(P.HSApp.Util.EventGroupEnum.Catalog, "add_customized_product_to_catalog_event", {

                GUID: e.productId,
                sModelType: n
            }), t  &&  setTimeout((function() {

            P.HSApp.Catalog.Manager.signalToCatalog(v.default.EventBusType.refreshMaterialProductPage)
        }), 2e3), e
}))
};
if (e.free) {

    return P.HSApp.Io.Request.Design.uploadFile(e.free, {

        resType: "model",
        contentType: "application/json"
    }).then((function(t) {

    return e.free = t, n(e)
}))
}
return n(e)
}
}, {

key: "updateCustomizedProduct",
value: function(e, t, n) {

    return C.Utils.getUserSessionId().then((function(a) {

        return P.HSApp.Catalog.BaseApiManager.getInstance().dataManager.updateCustomizedProduct({

            sessionKey: a,
            productId: e,
            productData: t,
            category: n
        })
})).then((function(e) {

return P.HSApp.Catalog.Manager.signalToCatalog(v.default.EventBusType.refreshMaterialProductPage), e
}))
}
}, {

key: "checkModelDelete",
value: function(e, t) {

    return this.handler.checkModelDelete(e, t)
}
}, {

key: "showMenuTooltip",
value: function(e) {

    this.appCatalogManager.signalToCatalog(v.default.EventBusType.showMenuToolTip, e)
}
}, {

key: "changeCompassPosition",
value: function(e) {

    e.isShow ? $(".compasswidget").css("left", "".concat(60 + e.width, "px")) : $(".compasswidget").css("left", "".concat(60, "px"))
}
}, {

key: "getCatalogPageMode",
value: function() {

    return this.productPageMode
}
}, {

key: "setCatalogPageMode",
value: function(e) {

    this.productPageMode = e
}
}, {

key: "getDrawRoomPage",
value: function() {

    return this.handler.getDrawRoomPage()
}
}, {

key: "getTemplateRoomPageContainer",
value: function(e) {

    return this.handler.getTemplateRoomPageContainer(e)
}
}, {

key: "getHouseTypePanel",
value: function() {

    return S.default
}
}, {

key: "getAIResultPage",
value: function() {

    return b.AIResultPage
}
}, {

key: "getProductItem",
value: function(e) {

    return this.handler.getProductItem(e)
}
}, {

key: "changeCatalogSidebarTop",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 0;
    this.appCatalogManager.changeCatalogSidebarTop(e)
}
}, {

key: "getSpecialTopicPage",
value: function() {

    return this.handler.getSpecialTopicPage()
}
}, {

key: "getMakeCustomPage",
value: function() {

    return this.handler.getMakeCustomPage()
}
}, {

key: "checkEnvironments",
value: function(e) {

    return [HSFPConstants.Environment.CustomizedBackgroundWall, HSFPConstants.Environment.CustomizedCeilingModel, HSFPConstants.Environment.CustomizedPlatform, HSFPConstants.Environment.NCustomizedCeilingModel, HSFPConstants.Environment.NCustomizedPlatform, HSFPConstants.Environment.NCustomizedBackgroundWall, HSFPConstants.Environment.CustomizedModeling, HSFPConstants.Environment.MixPaint, HSFPConstants.Environment.ContentMaterialReplace, HSFPConstants.Environment.FaceMaterial, HSFPConstants.Environment.CustomizedPM, HSFPConstants.Environment.ConcealedWorkV2, HSFPConstants.Environment.TPZZCabinet, HSFPConstants.Environment.EditOriginDesign].includes(e)
}
}, {

key: "getPageMap",
value: function() {

    return this.handler.getPageMap()
}
}, {

key: "setCatalogReadonly",
value: function() {

    if ("fp"   == =  P.HSApp.Config.TENANT) this.appCatalogManager.enableExpandModel(!1, !0);
    else {

        var e = P.HSApp.Catalog.DataConfig.MenuIdEnum.makeCustom;
        this.showPageByCategoryId({

            categoryId: e,
            menuId: e
        })
}
this.appCatalogManager.setEditModel(P.HSApp.EditStatus.ENUM_EDIT_MODEL.READONLY)
}
}, {

key: "setCatalogEdit",
value: function() {

    var e = P.HSApp.Catalog.DataConfig.MenuIdEnum.draw;
    this.showPageByCategoryId({

        categoryId: e,
        menuId: e
    }), this.appCatalogManager.setEditModel(P.HSApp.EditStatus.ENUM_EDIT_MODEL.EDIT)
}
}, {

key: "QueryTemplate",
value: function(e, t, n) {

    return this.handler.QueryPublicTemplate(e, t, n)
}
}, {

key: "getTemplateRoomProductBuilder",
value: function() {

    return this.handler.getTemplateRoomProductBuilder()
}
}, {

key: "getEnterpriseLibraryData",
value: function(e) {

    return this.handler.getEnterpriseLibraryData(e)
}
}]);
var n
}(P.HSApp.Plugin.IPlugin);
P.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.Catalog, H, M.HSCore.Util.Object.nullFunction)
}
