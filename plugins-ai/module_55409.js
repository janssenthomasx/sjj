/**
 * Module: module_55409
 * Original ID: 55409
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(304883)),
u = a(n(118374)),
p = n(418827),
d = n(823842),
g = a(n(403081));
n(389449);
var f = a(n(189947));

function m(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
var y = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = m(this, t, [e])).shopGroupId = "",
        n.shopGroupName = "",
        n.shopName = "",
        n.levelChildren = [],
        n.appCatalogApiManager = HSApp.Catalog.BaseApiManager.getInstance(),
        n.favoritePlugin = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Favorite),
        n.onHeaderBack = void 0,
        n.defaultSearchKey = "",
        n.getFirstPageContent = function() {

            return n.getLandingPage()
        },
    n.handleClickMore = function(e, t, a) {

        n.shopGroupId = e,
        n.shopGroupName = t,
        n.levelChildren = a,
        n.gotoPage(u.default.MERCHANT_PAGE_TYPE.SHOP_LIST_PAGE, n.getMerchantListPage(u.default.MERCHANT_PAGE_TYPE.SHOP_LIST_PAGE))
    },
n.handleSearchShop = function(e, t) {

    n.shopName = e,
    n.defaultSearchKey = t,
    HSApp.Catalog.Manager.signalToCatalog(f.default.EventBusType.showSubMenuItemSelectedState, !1),
    n.gotoPage("".concat(u.default.MERCHANT_PAGE_TYPE.SHOP_LIST_PAGE, "_search"), n.getMerchantListPage("".concat(u.default.MERCHANT_PAGE_TYPE.SHOP_LIST_PAGE, "_search")))
},
n.resetListPageParams = function() {

    n.shopName = "",
    n.shopGroupId = "",
    n.shopGroupName = "",
    n.levelChildren = [],
    n.defaultSearchKey = ""
},
n.searchProducts = function(e) {

    return n.appCatalogApiManager.dataManager.searchProducts(e)
},
n.handleSearchBack = function() {

    HSApp.Catalog.Manager.signalToCatalog(f.default.EventBusType.showSubMenuItemSelectedState, !0),
    n.resetListPageParams(),
    n.backtoPage()
},
n.getProductPage = function(e, t) {

    var a = n.props.exclude2DOr3D,
    o = {

        shopIds: e,
        type: a
    };
return n.appCatalogApiManager.dataManager.getMerchantCatalog({

    data: o
}).then((function(a) {

var o = HSApp.Catalog.Manager,
i = {

    categoriesIds: (a  &&  a.items ? a.items.map((function(e) {

        return e.id
    })) : []).join(", "),
shopId: e,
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
subMenuId: HSApp.Catalog.DataConfig.MenuIdEnum.modelLibrary,
searchData: n.searchProducts,
catalogData: {

    categories: a.items
},
defaultExpandCatalogTree: !0,
isExpandTree: !0,
noResultHint: ResourceManager.getString("business_shop_with_no_catalog_tip"),
noResultIcon: g.default,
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
n.gotoPage(u.default.MERCHANT_PAGE_TYPE.PRODUCT_PAGE, s)
}))
},
n.getMerchantListPage = function(e) {

    return c.default.createElement(d.MerchantListPageContainer, {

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
n.getLandingPage = function() {

    return c.default.createElement(p.MerchantLandingPageContainer, {

        onClickMore: n.handleClickMore,
        onShopClick: n.getProductPage,
        handleSearchShop: n.handleSearchShop,
        onHeaderBack: n.onHeaderBack
    })
},
n.handleClickMore = n.handleClickMore.bind(n),
n.handleSearchShop = n.handleSearchShop.bind(n),
n.resetListPageParams = n.resetListPageParams.bind(n),
n.searchProducts = n.searchProducts.bind(n),
n.handleSearchBack = n.handleSearchBack.bind(n),
n.getProductPage = n.getProductPage.bind(n),
n.getMerchantListPage = n.getMerchantListPage.bind(n),
n.getLandingPage = n.getLandingPage.bind(n),
n.onHeaderBack = e.onHeaderBack,
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.favoritePlugin.initMerchantFavIds()
        }
}])
}(f.default.PageController);
t.default = y
}
