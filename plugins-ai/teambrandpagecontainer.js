/**
 * Module: TeamBrandPageContainer
 * Original ID: 465719
 * Exports: TeamBrandPageContainer
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TeamBrandPageContainer = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(304883)),
u = a(n(118374)),
p = a(n(546401));
n(160612);
var d = a(n(189947)),
g = n(471083);

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
t.TeamBrandPageContainer = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = f(this, t, [e])).shopGroupId = "",
        n.shopGroupName = "",
        n.shopName = "",
        n.levelChildren = [],
        n.brandsId = 0,
        n.appCatalogApiManager = HSApp.Catalog.BaseApiManager.getInstance(),
        n.favoritePlugin = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Favorite),
        n.defaultSearchKey = "",
        n.allFirstLevelIds = [],
        n.getFirstPageContent = function() {

            return n.getMerchantListPage()
        },
    n.handleSearchShop = function(e, t) {

        n.shopName = e,
        n.defaultSearchKey = t,
        HSApp.Catalog.Manager.signalToCatalog(d.default.EventBusType.showSubMenuItemSelectedState, !1),
        n.gotoPage(u.default.TEAM_BRAND_PAGE_TYPE.BRAND_LIST_PAGE_SEARCH, n.getMerchantListPage(u.default.TEAM_BRAND_PAGE_TYPE.BRAND_LIST_PAGE_SEARCH))
    },
n.resetListPageParams = function() {

    n.shopName = "",
    n.shopGroupId = "",
    n.shopGroupName = "",
    n.levelChildren = [],
    n.defaultSearchKey = "",
    n.brandsId = "",
    n.allFirstLevelIds = []
},
n.searchProducts = function(e) {

    return e.brandsIds  ||  (e.brandsIds = n.brandsId),
    e.categoriesIds   == =  HSApp.Catalog.DataConfig.CustomAttributeIdEnum.teamBrandPage  &&  (e.categoriesIds = n.allFirstLevelIds.join(", ")),
    n.appCatalogApiManager.dataManager.teamBrandSearch(e)
},
n.handleSearchBack = function() {

    HSApp.Catalog.Manager.signalToCatalog(d.default.EventBusType.showSubMenuItemSelectedState, !0),
    n.resetListPageParams(),
    n.backtoPage()
},
n.getProductPage = function(e, t) {

    var a = {

        brandIdList: [e]
    };
return n.brandsId = e,
n.appCatalogApiManager.dataManager.teamBrandCategory({

    data: a
}).then((function(a) {

var o = HSApp.Catalog.Manager;
n.allFirstLevelIds = a  &&  a.items ? a.items.map((function(e) {

    return e.id
})) : [];
var i = {

    categoriesIds: n.allFirstLevelIds.join(", "),
    brandsIds: e,
    offset: 0,
    limit: 30
},
r = n.favoritePlugin.getAllMerchantFavIds(),
l = {

    headerBackData: {

        onHeaderBack: n.handleSearchBack,
        backTitle: t
    },
showHeaderBack: !0,
config: i,
subMenuId: HSApp.Catalog.DataConfig.MenuIdEnum.enterpriseModelLibrary,
searchData: n.searchProducts,
catalogData: {

    categories: a.items
},
defaultExpandCatalogTree: !0,
isExpandTree: !0,
noResultHint: ResourceManager.getString("business_shop_with_no_catalog_tip"),
noResultIcon: p.default,
showFavShopIcon: "fp"  ! ==   HSApp.Config.TENANT,
favShopData: {

    isShopCollected: r.includes(e),
    ownerId: e
},
useDiyPlaceholder: !0,
placeholder: "".concat(ResourceManager.getString("catalog_search_placeholder_1"), " ").concat(t, " ").concat(ResourceManager.getString("catalog_search_placeholder_2")),
backIconType: "back",
showBackIcon: !0,
uncontrolled: !0,
showSearchPicture: !1
},
s = o.getDefaultProductPage(l);
n.gotoPage(u.default.TEAM_BRAND_PAGE_TYPE.PRODUCT_PAGE, s)
}))
},
n.getMerchantListPage = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "shop_list_page";
    return c.default.createElement(g.TeamBrandListPageContainer, {

        shopGroupId: n.shopGroupId,
        shopGroupName: n.shopGroupName,
        shopName: n.shopName,
        levelChildren: n.levelChildren,
        onBack: n.handleSearchBack,
        onShopCardClick: n.getProductPage,
        handleSearchBack: n.handleSearchBack,
        handleSearchShop: n.handleSearchShop,
        allFavIds: n.favoritePlugin.getAllMerchantFavIds(),
        type: e,
        defaultSearchKey: n.defaultSearchKey
    })
},
n.handleSearchShop = n.handleSearchShop.bind(n),
n.resetListPageParams = n.resetListPageParams.bind(n),
n.searchProducts = n.searchProducts.bind(n),
n.handleSearchBack = n.handleSearchBack.bind(n),
n.getProductPage = n.getProductPage.bind(n),
n.getMerchantListPage = n.getMerchantListPage.bind(n),
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.favoritePlugin.initMerchantFavIds()
        }
}])
}(d.default.PageController)
}
