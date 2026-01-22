/**
 * Module: MerchantListPageContainer
 * Original ID: 823842
 * Exports: MerchantListPageContainer
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MerchantListPageContainer = void 0;
var i = a(n(416996)),
r = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883)),
l = a(n(677886));
t.MerchantListPageContainer = function(e) {

    var t = e.shopGroupId,
    n = e.shopGroupName,
    a = e.shopName,
    o = e.levelChildren,
    s = e.allFavIds,
    c = e.onBack,
    u = e.onShopCardClick,
    p = e.handleSearchBack,
    d = e.handleSearchShop,
    g = e.type,
    f = e.defaultSearchKey,
    m = {

        offset: 0,
        limit: 30,
        levelOne: t,
        levelTwo: "",
        shopName: f  ||  a
    },
h = (0, r.useState)({

    firstPageShopList: [],
    total: 0
}),
y = (0, i.default)(h, 2),
v = y[0],
C = y[1],
_ = (0, r.useState)(!0),
S = (0, i.default)(_, 2),
b = S[0],
M = S[1],
P = HSApp.Catalog.BaseApiManager.getInstance(),
x = HSApp.Catalog.Manager.getHSCatalogLib(),
w = "fp"   == =  HSApp.Config.TENANT,
T = v.firstPageShopList,
H = v.total;
(0, r.useEffect)((function() {

    M(!0), P.dataManager.getMerchantShopList({

        data: m
    }).then((function(e) {

    e.data.map((function(e) {

        var t = s.includes(e.ownerId);
        e.active = t
    })), C({

    firstPageShopList: e.data  ||  [],
    total: e.total
}), M(!1)
})).catch((function() {

M(!1)
}))
}), [t, a, f]),
(0, r.useEffect)((function() {

    B()
}), []);
var k,
E = (0, r.useRef)(null),
R = (0, r.useRef)(null),
A = function(e, t) {

    return e  &&  e.current ? e.current.getBoundingClientRect()[t] : 0
},
I = (0, r.useState)(0),
z = (0, i.default)(I, 2),
O = z[0],
F = z[1],
B = function() {

    F(A(E, "height") - A(R, "height") - 12)
};
return r.default.createElement("div", {

    className: "hsc-merchant-page-container",
    ref: E
}, r.default.createElement("div", {

className: "header-area",
ref: R
}, "shop_list_page"   == =  g ? r.default.createElement(x.BackHeader, {

title: n,
onBack: c,
showBackIcon: !0
}) : r.default.createElement(x.BackHeader, {

title: n  ||  ResourceManager.getString("brandsIds"),
onBack: c,
showBackIcon: !1
}), r.default.createElement("div", {

className: "merchant-list-searchbox"
}, r.default.createElement(x.SearchBox, {

useDiyPlaceholder: !0,
placeholder: (k = n  ||  ResourceManager.getString("brandsIds"), "".concat(ResourceManager.getString("catalog_search_placeholder_1"), " ").concat(k, " ").concat(ResourceManager.getString("catalog_search_placeholder_2"))),
handleSearch: function(e) {

    d(n, e)
},
backIconType: "back",
notNeedAutoSuggest: !0,
handleBack: p,
showBackIcon: "shop_list_page_search"   == =  g,
isInSearchState: "shop_list_page_search"   == =  g,
defaultSearchKey: f
})), r.default.createElement("div", {

style: {

    display: "shop_list_page"   == =  g  &&  (null  ==  o ? void 0 : o.length) > 0 ? "block" : "none"
}
}, r.default.createElement(x.CatalogFilter, {

data: o,
onCatalogClick: function(e) {

    Object.assign(m, {

        levelTwo: "all"  ! ==   e ? e : ""
    }), P.dataManager.getMerchantShopList({

    data: m
}).then((function(e) {

e.data  &&  e.data.map((function(e) {

    var t = s.includes(e.ownerId);
    e.active = t
})), C({

firstPageShopList: e.data  ||  [],
total: e.total
})
}))
},
changeHeight: B
}))), r.default.createElement("div", {

className: "shop-list",
style: {

    height: "inherit"
},
onScroll: function(e) {

    HSApp.Catalog.BaseApiManager.getInstance().eventsManager.listenMouseEvent(e)
}
}, r.default.createElement(x.InfiniteLoaderContainer, {

isLoading: b,
requestLimit: 30,
items: T,
itemHeight: 154,
itemWidth: 255,
getData: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 1,
    t = Object.assign({
    }, m, {

    offset: 30 * (e - 1)
});
return P.dataManager.getMerchantShopList({

    data: t
}).then((function(e) {

return e.data  ||  []
}))
},
changeHeight: B,
containerHeight: O,
total: H,
noResultHint: ResourceManager.getString("business_catalog_brands_search_empty_tip"),
noResultIcon: l.default
}, (function(e) {

return e.map((function(e) {

    var t = e.ownerId,
    n = e.brandId,
    a = e.shopName,
    o = e.brandName,
    i = w ? n : t,
    l = w ? o : a;
    return r.default.createElement(x.ShopCard, {

        key: t,
        item: e,
        onClick: function() {

            return u(i, l, !1)
        }
})
}))
}))))
}
}
