/**
 * Module: MerchantLandingPageContainer
 * Original ID: 418827
 * Exports: MerchantLandingPageContainer
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MerchantLandingPageContainer = void 0;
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
l = n(843276),
s = n(500992),
c = a(n(292207));
t.MerchantLandingPageContainer = function(e) {

    var t = e.onClickMore,
    n = e.onShopClick,
    a = e.handleSearchShop,
    o = e.onHeaderBack,
    u = (0, r.useState)([]),
    p = (0, i.default)(u, 2),
    d = p[0],
    g = p[1],
    f = (0, r.useState)([]),
    m = (0, i.default)(f, 2),
    h = m[0],
    y = m[1],
    v = (0, r.useState)(!0),
    C = (0, i.default)(v, 2),
    _ = C[0],
    S = C[1],
    b = HSApp.Catalog.BaseApiManager.getInstance(),
    M = HSApp.Catalog.Manager.getHSCatalogLib();
    (0, r.useEffect)((function() {

        H()
    }), []);
var P = (0, r.useState)(""),
x = (0, i.default)(P, 2),
w = x[0],
T = x[1],
H = function() {

    "fp"  ! ==   HSApp.Config.TENANT  &&  b.dataManager.getMerchantRankData({

        data: {

            offset: 0,
            limit: 5
        }
}).then((function(e) {

k(e.shopInfoList);
var t = function(e) {

    if (!e) return "";
    var t = new Date(parseInt(e)),
    n = t.getMonth() + 1,
    a = t.getDate();
    return ResourceManager.getString("catalog_newproduct_time").replace("{
        month
    }", "".concat(n)).replace("{
    day
}", "".concat(a))
}(e.createRankTime);
T(t), S(!1)
})).catch((function() {

S(!1)
})),
b.dataManager.getMerchantLandingData().then((function(e) {

    E(e.result), S(!1)
})).catch((function() {

S(!1)
}))
},
k = function(e) {

    var t = [];
    e.forEach((function(e, a) {

        t.push(r.default.createElement(l.ShopRank, {

            data: e,
            index: a,
            key: a,
            onClick: function() {

                return function(e, t, a, o) {

                    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, "check_merchant_ranking_event", {

                        merchant_no: o + 1
                    }), n(e, t, a)
            }(e.ownerId, e.shopName, !0, a)
    }
}))
})),
g(t)
},
E = function(e) {

    var a = [];
    e.forEach((function(e, o) {

        var i = e.name,
        l = e.id,
        s = e.shopList,
        c = e.levelChildren,
        u = s.slice(0, 3).map((function(e, t) {

            var a = e.picUrl,
            o = e.ownerId,
            i = e.title;
            return r.default.createElement("div", {

                className: "merchant-img",
                onClick: function() {

                    return n(o, i, !0)
                },
            key: t
        }, r.default.createElement("img", {

        src: a,
        alt: ""
    }))
})),
p = r.default.createElement("div", {

    className: "merchant-category-card",
    key: o
}, r.default.createElement("div", {

className: "merchant-category-card-name"
}, i), r.default.createElement("div", {

className: "merchant-category-more",
onClick: function() {

    t(l, i, c)
}
}, ResourceManager.getString("plugin_pano_see_more")), r.default.createElement("div", {

className: "merchant-img-container"
}, u));
a.push(p)
})),
y(a)
};
return r.default.createElement("div", {

    className: "hsc-merchant-page-container"
}, _  &&  r.default.createElement("div", {

className: "loading"
}, r.default.createElement("img", {

src: c.default
})), "fp"   == =  HSApp.Config.TENANT ? r.default.createElement(M.PageTitle, {

mainTitle: ResourceManager.getString("catalog_model_library"),
secondTitle: ResourceManager.getString("catalog_business_model_library")
}) : r.default.createElement(M.BackHeader, {

onBack: o,
title: ResourceManager.getString("brandsIds")
}), r.default.createElement(M.SearchBox, {

placeholder: ResourceManager.getString("brandsIds"),
useDiyPlaceholder: !0,
handleSearch: function(e) {

    var t = e.trim();
    t  &&  a("", t)
},
notNeedAutoSuggest: !0
}), r.default.createElement(s.Scroll, {

className: "high-commision",
onScrollY: function(e) {

    HSApp.Catalog.BaseApiManager.getInstance().eventsManager.listenMouseEvent(e)
},
scrollYTip: !0
}, "fp"  ! ==   HSApp.Config.TENANT ? r.default.createElement("div", {

className: "header"
}, r.default.createElement("span", {

className: "text"
}, ResourceManager.getString("high_commision_merchants")), r.default.createElement("span", {

className: "date"
}, w)) : null, "fp"  ! ==   HSApp.Config.TENANT ? d : null, h))
}
}
