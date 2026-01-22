/**
 * Module: TeamBrandListPageContainer
 * Original ID: 471083
 * Exports: TeamBrandListPageContainer
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TeamBrandListPageContainer = void 0;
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
l = a(n(137622)),
s = a(n(118374));
t.TeamBrandListPageContainer = function(e) {

    var t = e.shopGroupId,
    n = e.shopGroupName,
    a = e.shopName,
    o = e.levelChildren,
    c = e.allFavIds,
    u = e.onBack,
    p = e.onShopCardClick,
    d = e.handleSearchBack,
    g = e.handleSearchShop,
    f = e.type,
    m = e.defaultSearchKey,
    h = {

        offset: 0,
        limit: 30,
        levelOne: t,
        levelTwo: "",
        brandName: m  ||  a
    },
y = (0, r.useState)({

    firstPageShopList: [],
    total: 0
}),
v = (0, i.default)(y, 2),
C = v[0],
_ = v[1],
S = (0, r.useState)(m),
b = (0, i.default)(S, 2),
M = b[0],
P = b[1],
x = (0, r.useState)(!0),
w = (0, i.default)(x, 2),
T = w[0],
H = w[1],
k = HSApp.Catalog.BaseApiManager.getInstance(),
E = HSApp.Catalog.Manager.getHSCatalogLib(),
R = "fp"   == =  HSApp.Config.TENANT,
A = C.firstPageShopList,
I = C.total;
(0, r.useEffect)((function() {

    H(!0), k.dataManager.getTeamBrandList({

        data: h
    }).then((function(e) {

    e.data.map((function(e) {

        var t = c.includes(e.ownerId);
        e.active = t
    })), _({

    firstPageShopList: e.data  ||  [],
    total: e.total
}), H(!1)
})).catch((function() {

H(!1)
}))
}), [t, a, m]),
(0, r.useEffect)((function() {

    V()
}), []);
var z,
O = (0, r.useRef)(null),
F = (0, r.useRef)(null),
B = function(e, t) {

    return e  &&  e.current ? e.current.getBoundingClientRect()[t] : 0
},
D = (0, r.useState)(0),
N = (0, i.default)(D, 2),
L = N[0],
U = N[1],
V = function() {

    U(B(O, "height") - B(F, "height") - 20)
};
return r.default.createElement("div", {

    className: "hsc-team-brand-page-container",
    ref: O
}, r.default.createElement("div", {

className: "header-area",
ref: F
}, r.default.createElement(E.BackHeader, {

title: ResourceManager.getString("brandsIds"),
onBack: u,
showBackIcon: !1
}), r.default.createElement("div", {

className: "brand-list-searchbox"
}, r.default.createElement(E.SearchBox, {

useDiyPlaceholder: !0,
placeholder: (z = n  ||  ResourceManager.getString("brandsIds"), "".concat(ResourceManager.getString("catalog_search_placeholder_1"), " ").concat(z, " ").concat(ResourceManager.getString("catalog_search_placeholder_2"))),
handleSearch: function(e) {

    var t = f   == =  s.default.TEAM_BRAND_PAGE_TYPE.BRAND_LIST_PAGE_SEARCH ? e : "";
    P(e), setTimeout((function() {

        P(t), g(n, e)
    }), 0)
},
backIconType: "back",
notNeedAutoSuggest: !0,
handleBack: d,
showBackIcon: f   == =  s.default.TEAM_BRAND_PAGE_TYPE.BRAND_LIST_PAGE_SEARCH,
isInSearchState: f   == =  s.default.TEAM_BRAND_PAGE_TYPE.BRAND_LIST_PAGE_SEARCH,
defaultSearchKey: M
})), r.default.createElement("div", {

style: {

    display: "shop_list_page"   == =  f  &&  (null  ==  o ? void 0 : o.length) > 0 ? "block" : "none"
}
}, r.default.createElement(E.CatalogFilter, {

data: o,
onCatalogClick: function(e) {

    Object.assign(h, {

        levelTwo: "all"  ! ==   e ? e : ""
    }), k.dataManager.getTeamBrandList({

    data: h
}).then((function(e) {

e.data  &&  e.data.map((function(e) {

    var t = c.includes(e.ownerId);
    e.active = t
})), _({

firstPageShopList: e.data  ||  [],
total: e.total
})
}))
},
changeHeight: V
}))), r.default.createElement("div", {

className: "shop-list",
style: {

    height: "inherit"
},
onScroll: function(e) {

    HSApp.Catalog.BaseApiManager.getInstance().eventsManager.listenMouseEvent(e)
}
}, r.default.createElement(E.InfiniteLoaderContainer, {

isLoading: T,
requestLimit: 30,
items: A,
itemHeight: 154,
itemWidth: 255,
getData: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 1,
    t = Object.assign({
    }, h, {

    offset: 30 * (e - 1)
});
return k.dataManager.getTeamBrandList({

    data: t
}).then((function(e) {

return e.data  ||  []
}))
},
changeHeight: V,
containerHeight: L,
total: I,
noResultHint: ResourceManager.getString("business_catalog_brands_search_empty_tip"),
noResultIcon: l.default
}, (function(e) {

return e.map((function(e) {

    var t = e.ownerId,
    n = e.brandId,
    a = e.shopName,
    o = e.brandName,
    i = R ? n : t,
    l = R ? o : a;
    return r.default.createElement(E.ShopCard, {

        key: t,
        item: e,
        onClick: function() {

            return p(i, l, !1)
        }
})
}))
}))))
}
}
