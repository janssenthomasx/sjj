/**
 * Module: PageType
 * Original ID: 885483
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
s = a(n(307740)),
c = a(n(225122)),
u = a(n(916482));
n(321928);
var p = a(n(370121)),
d = ["pageType",
    "refreshNum",
    "catalogData",
    "fromMyPaid",
    "entryText",
    "onHeaderBack",
    "title"];
var g = t.PoolEnum = function(e) {

    return e.HighQualityPool = "high_quality_pool",
    e.HighCommissionPool = "high_commission_pool",
    e
}({
}),
f = t.PageType = function(e) {

    return e.LandingPage = "landingPage",
    e.ProductPage = "ProductPage",
    e.ModelPage = "ModelPage",
    e
}({
}),
m = p.default.TreeIdEnum;
t.default = function(e) {

    var t = e.pageType,
    n = void 0   == =  t ? f.LandingPage : t,
    a = e.refreshNum,
    o = (e.catalogData, e.fromMyPaid, e.entryText),
    p = e.onHeaderBack,
    h = e.title,
    y = (0, r.default)(e, d),
    v = (0, l.useState)(n),
    C = (0, i.default)(v, 2),
    _ = C[0],
    S = C[1],
    b = (0, l.useState)(y),
    M = (0, i.default)(b, 2),
    P = M[0],
    x = M[1],
    w = function(e) {

        x(e),
        S(f.ModelPage)
    },
T = function() {

    var e = (HSApp.Catalog.Manager.getCurrentMenuData()  ||  []).find((function(e) {

        return e.id   == =  HSApp.Catalog.DataConfig.MenuIdEnum.modelLibrary
    }));
return e  &&  e.data ? e.data : []
},
H = function(e, t) {

    if (e) return ResourceManager.getString("catalog_model_library");
    var n = HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.TPZZ ? "high_commission_pool_tpzz" : "high_commission_pool";
    return t   == =  g.HighCommissionPool ? ResourceManager.getString(n) : ResourceManager.getString("high_quality_pool")
},
k = function(e) {

    var t,
    n = e.categoriesIds,
    a = e.text,
    o = {

        offset: 0,
        limit: 30,
        treeId: m.GeneralCategoryRoot,
        text: a  ||  "",
        categoriesIds: void 0   == =  n ? (t = [], T().map((function(e) {

            e.custAttr  ! ==   HSApp.Catalog.DataConfig.CustomAttributeIdEnum.specialTopic  &&  e.custAttr  ! ==   HSApp.Catalog.DataConfig.CustomAttributeIdEnum.merchantModelLibrary  &&  t.push(e.id)
        })), t.join(", ")) : n
};
E(o, !0),
S(f.ProductPage)
},
E = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
    n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {

        categories: []
    },
a = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : g.HighQualityPool,
o = n.categories.length > 0,
i = {

    headerBackData: {

        onHeaderBack: p,
        backTitle: H(t, a)
    },
showTreeControl: o,
catalogData: n,
showHeaderBack: !0,
config: e,
title: e.text  ||  ResourceManager.getString("new_catalog_all_category"),
searchData: t ? u.default.searchProducts : u.default.searchActivities,
subMenuId: HSApp.Catalog.DataConfig.MenuIdEnum.modelLibrary,
subMenuDataList: t ? T() : []
},
r = HSApp.Catalog.Manager;
r.getDefaultProductPage(i)
};
return l.default.createElement("div", {

    className: "special-topic-container-new "
}, function() {

switch (_) {

    case f.LandingPage:
    return l.default.createElement(s.default, {

        entryText: o,
        title: h,
        searchProducts: k,
        specialTopicModelClick: w,
        onHeaderBack: p
    });
case f.ModelPage:
return l.default.createElement(c.default, {

    data: P,
    refreshNum: a,
    headerBackClick: function() {

        return S(f.LandingPage)
    }
});
default:
return l.default.createElement(s.default, {

    entryText: o,
    title: h,
    searchProducts: k,
    specialTopicModelClick: w
})
}
}())
}
}
