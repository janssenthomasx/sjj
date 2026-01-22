/**
 * Module: PageType
 * Original ID: 915963
 * Exports: PoolEnum, PageType
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.PoolEnum = t.PageType = void 0;
var i = a(n(416996)),
r = a(n(592136)),
l = function(e, t) {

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
s = a(n(808716)),
c = a(n(581733)),
u = a(n(336850));
n(662068);
var p = a(n(370121)),
d = ["pageType",
    "refreshNum",
    "catalogData",
    "fromMyPaid",
    "entryText",
    "title"];
var g,
f = t.PoolEnum = function(e) {

    return e.HighQualityPool = "high_quality_pool",
    e.HighCommissionPool = "high_commission_pool",
    e
}({
}),
m = t.PageType = function(e) {

    return e.LandingPage = "landingPage",
    e.ProductPage = "ProductPage",
    e.ModelPage = "ModelPage",
    e
}({
}),
h = p.default.TreeIdEnum;
t.default = function(e) {

    var t = e.pageType,
    n = void 0   == =  t ? m.LandingPage : t,
    a = e.refreshNum,
    o = e.catalogData,
    p = e.fromMyPaid,
    y = e.entryText,
    v = e.title,
    C = (0, r.default)(e, d),
    _ = (0, l.useState)(n),
    S = (0, i.default)(_, 2),
    b = S[0],
    M = S[1],
    P = (0, l.useState)(C),
    x = (0, i.default)(P, 2),
    w = x[0],
    T = x[1],
    H = (0, l.useState)(1),
    k = (0, i.default)(H, 2),
    E = k[0],
    R = k[1],
    A = HSApp.PartnerConfig.MODEL_LIBRARY_POOL,
    I = A.high_quality,
    z = HSApp.Util.EventTrack.instance(),
    O = function() {

        M(m.LandingPage),
        HSApp.Catalog.EventTrackManager.getInstance().signalCatalogToLog({

            logType: "search",
            targetType: "model",
            action: "end",
            area: "specialTopicPage",
            searchType: "text"
        })
},
F = function(e) {

    var t = "high_quality_model_library";
    e   == =  f.HighCommissionPool  &&  (I = A.high_commission, t = "high_commission_model_library"),
    t  &&  z.track(HSApp.Util.EventGroupEnum.Catalog, t),
    W(I, e)
},
B = function(e) {

    T(e),
    M(m.ModelPage)
},
D = function(e) {

    R(e)
},
N = function() {

    HSApp.Catalog.Manager;
    var e = HSApp.Catalog.Manager.getCurrentMenuData()  ||  [];
    HSApp.Catalog.DataConfig.MenuIdEnum.modelLibrary;
    var t = e.find((function(e) {

        return e.id   == =  HSApp.Catalog.DataConfig.MenuIdEnum.modelLibrary
    }));
return t  &&  t.data ? t.data : []
},
L = function() {

    HSApp.Catalog.DataConfig,
    HSApp.Catalog.DataConfig.CustomAttributeIdEnum.specialTopic;
    var e = [];
    return N().map((function(t) {

        t.custAttr  ! ==   HSApp.Catalog.DataConfig.CustomAttributeIdEnum.specialTopic  &&  t.custAttr  ! ==   HSApp.Catalog.DataConfig.CustomAttributeIdEnum.merchantModelLibrary  &&  e.push(t.id)
    })),
e.join(", ")
},
U = function(e, t) {

    if (e) return ResourceManager.getString("catalog_model_library");
    var n = HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.TPZZ ? "high_commission_pool_tpzz" : "high_commission_pool";
    return t   == =  f.HighCommissionPool ? ResourceManager.getString(n) : ResourceManager.getString("high_quality_pool")
},
V = function(e) {

    var t = e.categoriesIds,
    n = e.text,
    a = {

        offset: 0,
        limit: 30,
        treeId: h.GeneralCategoryRoot,
        text: n  ||  "",
        categoriesIds: void 0   == =  t ? L() : t
    };
j(a, !0),
M(m.ProductPage)
},
W = function(e, t) {

    var n = {

        poolId: e.poolId,
        categoryId: e.categoryId
    };
u.default.getCategories(n).then((function(n) {

    var a = n.categories[0],
    o = a  &&  a.attributes.find((function(e) {

        return "attr-pool-tag-id"   == =  e.typeId
    })),
i = {

    offset: 0,
    limit: 30,
    treeId: h.GeneralCategoryRoot,
    poolId: e.poolId,
    attrPoolTagId: "",
    categoriesIds: a  &&  a.id
};
if (o  &&  o.free) {

    var r = o.free;
    i.attrPoolTagId = r.length > 1 ? r.join(", ") : r[0]
}
j(i, !1, n, t), M(m.ProductPage)
}))
},
j = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
    n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {

        categories: []
    },
a = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : f.HighQualityPool,
o = n.categories.length > 0;
HSApp.Catalog,
HSApp.Catalog.DataConfig,
HSApp.Catalog.Manager,
HSApp.Catalog.DataConfig.MenuIdEnum.modelLibrary;
var i = {

    headerBackData: {

        onHeaderBack: O,
        backTitle: U(t, a)
    },
showTreeControl: o,
catalogData: n,
showHeaderBack: !0,
config: e,
title: e.text  ||  ResourceManager.getString("new_catalog_all_category"),
searchData: t ? u.default.searchProducts : u.default.searchActivities,
subMenuId: HSApp.Catalog.DataConfig.MenuIdEnum.modelLibrary,
subMenuDataList: t ? N() : []
},
r = HSApp.Catalog.Manager;
g = r.getDefaultProductPage(i)
};
(0, l.useEffect)((function() {

    void 0   == =  e.poolId  ||  p  ||  M(m.ModelPage)
}), [e.refreshNum, o  &&  o.id]);
return l.default.createElement("div", {

    className: "special-topic-container "
}, function() {

switch (b) {

    case m.LandingPage:
    return l.default.createElement(s.default, {

        entryText: y,
        title: v,
        searchProducts: V,
        onPoolClick: F,
        specialTopicModelClick: B,
        fromMyPaid: p,
        cacheTabsValue: D,
        tabsValue: E
    });
case m.ProductPage:
return g;
case m.ModelPage:
return l.default.createElement(c.default, {

    data: w,
    headerBackClick: O,
    refreshNum: a
});
default:
return l.default.createElement(s.default, {

    entryText: y,
    title: v,
    searchProducts: V,
    onPoolClick: F,
    specialTopicModelClick: B,
    fromMyPaid: p,
    cacheTabsValue: D,
    tabsValue: E
})
}
}())
}
}
