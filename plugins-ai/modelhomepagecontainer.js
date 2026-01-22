/**
 * Module: ModelHomePageContainer
 * Original ID: 759796
 * Exports: PageType, ModelHomePageContainer
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.PageType = t.ModelHomePageContainer = void 0;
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
l = n(500992),
s = a(n(916482));
n(388015);
var c = a(n(118374)),
u = a(n(370121)),
p = a(n(885483)),
d = a(n(55409)),
g = a(n(24278)),
f = a(n(225122)),
m = a(n(223714)),
h = a(n(959938)),
y = a(n(277966)),
v = a(n(93616)),
C = a(n(720956)),
_ = n(55766);
var S,
b = t.PageType = function(e) {

    return e.homePage = "homePage",
    e.ProductPage = "ProductPage",
    e.topicPage = "topicPage",
    e.ModelPage = "ModelPage",
    e.commissionPage = "commissionPage",
    e.brandPage = "brandPage",
    e.activityPage = "activityPage",
    e.searchPicPage = "searchPicPage",
    e.jiyoujiaPage = "jiyoujiaPage",
    e
}({
}),
M = {

    commissionPage: {

        activeSection: "catalog",
        activeSectionName: "公共库-推荐-首页",
        description: "打开公共库-推荐-首页",
        id: "YongjingML",
        name: "公共库-推荐-佣金模型库"
    },
activityPage: {

    activeSection: "catalog",
    activeSectionName: "公共库-推荐-活动",
    description: "打开公共库-推荐-活动",
    id: "HuodongML",
    name: "公共库-推荐-活动"
},
brandPage: {

    activeSection: "catalog",
    activeSectionName: "公共库-推荐-品牌",
    description: "打开公共库-推荐-首页",
    id: "PingpaiML",
    name: "公共库-推荐-品牌"
},
openSpecialTopic: {

    activeSection: "catalog",
    activeSectionName: "公共库-推荐-模型专题",
    description: "打开公共库-推荐-模型专题列表中的模型包",
    id: "specialTopic_open_banner",
    name: "公共库-推荐-模型专题"
},
jiyoujiaPage: {

    activeSection: "catalog",
    activeSectionName: "公共库-推荐-极有家",
    description: "打开公共库-推荐-极有家",
    id: "jiyoujiaML",
    name: "公共库-推荐-极有家"
}
},
P = t.ModelHomePageContainer = function(e) {

    var t = e.catalogData,
    n = HSApp.Catalog.Manager.getHSCatalogLib(),
    a = u.default.TreeIdEnum,
    o = HSApp.PartnerConfig.MODEL_LIBRARY_POOL,
    P = (0, r.useRef)(null),
    x = {

        modelActivity: {

            img: m.default,
            className: "model-recommend-img model-recommend-img-small",
            onClick: function(e, t) {

                F(e, t)
            }
    },
modelCommission: {

    img: y.default,
    className: "model-recommend-img model-recommend-img-large",
    isHidden: (0, _.isHXRR)(),
    onClick: function() {

        T()
    }
},
modelBrand: {

    img: h.default,
    className: "model-recommend-img model-recommend-img-small model-recommend-img-small-brand",
    onClick: function() {

        L(b.brandPage)
    }
},
modelTopic: {

    img: v.default,
    className: "model-recommend-img model-recommend-img-large",
    onClick: function() {

        L(b.topicPage)
    }
},
modelJiYouJia: {

    img: C.default,
    className: "model-recommend-img model-recommend-img-large",
    isHidden: (0, _.isHXRR)(),
    onClick: function(e, t) {

        H(t)
    }
}
},
w = function(e) {

    var t = [],
    n = {
    };
return e.forEach((function(e, n) {

    e  &&  ("modelSize"   == =  n ? Object.keys(e).forEach((function(n) {

        t.push("".concat(n, "_").concat(null  ==  e ? void 0 : e[n]))
    })) : t.push("".concat(n, "_").concat(e.id)))
})),
n.attributeIds = t.join(", "),
n.trackFilters = JSON.stringify({
}),
n
},
T = function() {

    var e = o.high_commission;
    s.default.getCategories(e).then((function(t) {

        var n = t.categories[0],
        o = n  &&  n.attributes.find((function(e) {

            return "attr-pool-tag-id"   == =  e.typeId
        })),
    i = {

        offset: 0,
        limit: 30,
        treeId: a.GeneralCategoryRoot,
        poolId: e.poolId,
        attrPoolTagId: "",
        categoriesIds: n  &&  n.id,
        filterShowAuth: "size"
    };
if (o  &&  o.free) {

    var r = o.free;
    i.attrPoolTagId = r.length > 1 ? r.join(", ") : r[0]
}
z(i, !1, t, b.commissionPage, {

    isCategoryPool: !0,
    defaultExpandCatalogTree: !0,
    useDiyPlaceholder: !0,
    placeholder: ResourceManager.getString("catalog_model_library_commission_placeholder"),
    backIconType: "back",
    showBackIcon: !0,
    uncontrolled: !0,
    showSearchPicture: !1,
    buildFiltersQueryParams: w
}), L(b.commissionPage)
}))
},
H = function(e) {

    var t,
    n = (null  ==  e  ||  null   == =  (t = e.extInfo)  ||  void 0   == =  t ? void 0 : t.poolId)  ||  2388717;
    s.default.getCategories({

        poolId: n
    }).then((function(e) {

    var t = e.categories[0],
    o = t  &&  t.attributes.find((function(e) {

        return "attr-pool-tag-id"   == =  e.typeId
    })),
i = {

    offset: 0,
    limit: 30,
    treeId: a.GeneralCategoryRoot,
    poolId: n,
    attrPoolTagId: "",
    categoriesIds: t  &&  t.id,
    filterShowAuth: "size"
};
if (o  &&  o.free) {

    var r = o.free;
    i.attrPoolTagId = r.length > 1 ? r.join(", ") : r[0]
}
z(i, !1, e, b.jiyoujiaPage, {

    isCategoryPool: !0,
    defaultExpandCatalogTree: !0,
    useDiyPlaceholder: !0,
    placeholder: ResourceManager.getString("catalog_model_library_jiyoujia_placeholder"),
    backIconType: "back",
    showBackIcon: !0,
    uncontrolled: !0,
    showSearchPicture: !1,
    buildFiltersQueryParams: w
}), L(b.jiyoujiaPage)
}))
},
k = function() {

    L(b.homePage)
},
E = function(e, t) {

    if (e) return ResourceManager.getString("catalog_model_library");
    if (t   == =  b.commissionPage) {

        var n = HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.TPZZ ? "high_commission_pool_tpzz" : "high_commission_pool";
        return ResourceManager.getString(n)
    }
return t   == =  b.jiyoujiaPage ? ResourceManager.getString("jiyoujia_title") : t   == =  b.activityPage ? ResourceManager.getString("activity_pool_back_title") : ""
},
R = function(e) {

    var t;
    return !(null  ==  e  ||  null   == =  (t = e.custAttr)  ||  void 0   == =  t  ||  !t.match(b.homePage))
},
A = function(e, n) {

    var a,
    o;
    return (null  ==  t  ||  null   == =  (a = t.custAttr)  ||  void 0   == =  a  ||  !a.match("homePage")  ||  n  ! ==   b.ProductPage)  &&  !!(e  &&  null  !=  e  &&  e.categories  &&  (null  ==  e  ||  null   == =  (o = e.categories)  ||  void 0   == =  o ? void 0 : o.length) > 0)
},
I = function(e) {

    return ""   == =  e
},
z = function(e) {

    var t,
    n = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
    a = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {

        categories: []
    },
o = arguments.length > 3 ? arguments[3] : void 0,
i = arguments.length > 4 ? arguments[4] : void 0,
r = {

    headerBackData: {

        onHeaderBack: k,
        backTitle: E(n, o)
    },
showTreeControl: A(a, o),
catalogData: a,
showHeaderBack: !0,
config: e,
isExpandTree: o   == =  b.commissionPage  ||  o   == =  b.jiyoujiaPage,
title: e.text  ||  ResourceManager.getString("new_catalog_all_category"),
searchData: n ? s.default.searchProducts : s.default.searchActivities,
subMenuId: HSApp.Catalog.DataConfig.MenuIdEnum.modelLibrary,
subMenuDataList: n ? (t = (HSApp.Catalog.Manager.getCurrentMenuData()  ||  []).find((function(e) {

    return e.id   == =  HSApp.Catalog.DataConfig.MenuIdEnum.modelLibrary
})), t  &&  t.data ? t.data : []) : [],
showBackIcon: !1,
noNeedShowCategoryOption: R(a),
showAutoSuggestCategory: I(o),
uncontrolled: !0
};
i  &&  Object.assign(r, i);
var l = HSApp.Catalog.Manager;
S = l.getDefaultProductPage(r)
},
O = function(e) {

    var t = "";
    if (e  &&  e.attributes) {

        var n = e.attributes.find((function(e) {

            return "attr-pool-tag-id"   == =  e.id  ||  "attr-pool-tag-id"   == =  e.typeId
        }));
    if (n  &&  n.free) {

        var a = n.free;
        t = a.length > 1 ? a.join(", ") : a[0]
    }
}
return t
},
F = function(e, t) {

    s.default.getActivityCategories({

        poolType: "3"
    }).then((function(e) {

    var n = e[0];
    s.default.getCategories({

        categoryId: n.poolId,
        poolId: n.poolId
    }).then((function(n) {

    var o = e.map((function(e, t) {

        return e.categories = 0   == =  t ? null  ==  n ? void 0 : n.categories : [], Array.isArray(e.attributes)  ||  (e.attributes = []), e
    }));
t.categories = o;
var i = {

    offset: 0,
    limit: 30,
    treeId: a.GeneralCategoryRoot,
    poolId: n.id,
    attrPoolTagId: O(n),
    text: "",
    categoriesIds: n.categories[0].id
};
z(i, !1, t, b.activityPage, {

    selectedCategory: t,
    isActivity: !0,
    subMenuData: o,
    useDiyPlaceholder: !0,
    placeholder: ResourceManager.getString("catalog_model_library_activity_placeholder"),
    backIconType: "back",
    showBackIcon: !0,
    uncontrolled: !0,
    showSearchPicture: !1,
    defaultExpandCatalogTree: !0
}), L(b.activityPage)
}))
}))
},
B = (0, r.useState)(b.homePage),
D = (0, i.default)(B, 2),
N = D[0],
L = D[1],
U = (0, r.useState)(),
V = (0, i.default)(U, 2),
W = V[0],
j = V[1],
q = (0, r.useState)((function() {

    s.default.searchTopicList({

        poolType: "1"
    }).then((function(e) {

    var t = e.data;
    X(void 0   == =  t ? [] : t)
}))
})),
G = (0, i.default)(q, 2),
Y = G[0],
X = G[1],
Z = function(e, n, o) {

    if (e  &&  e.trim()) {

        var i = {

            offset: 0,
            limit: 30,
            treeId: a.GeneralCategoryRoot,
            text: e  &&  e.trim()  ||  ""
        };
    z(i, !0, t, b.ProductPage, {

        useDiyPlaceholder: !0,
        placeholder: ResourceManager.getString("catalog_model_library_placeholder"),
        defaultExpandCatalogTree: "categoryRecommend"   == =  o,
        showTreeControl: !1,
        inSearchState: !0
    }),
L(b.ProductPage)
}
},
K = function(e) {

    j(e),
    L(b.ModelPage),
    Q("openSpecialTopic")
},
$ = function(e) {

    var t = {

        offset: 0,
        limit: 30,
        treeId: a.GeneralCategoryRoot,
        text: ""
    };
e.headerBackClick = k,
e.uncontrolled = !0,
z(t, !1, null, "", e),
L(b.searchPicPage)
},
J = function() {

    return r.default.createElement("div", {

        className: "hsc-model-homepage-landing-page"
    }, r.default.createElement(n.PageTitle, {

    mainTitle: ResourceManager.getString("catalog_model_library_public"),
    secondTitle: t.name
}), r.default.createElement(n.SearchBox, {

placeholder: ResourceManager.getString("catalog_model_library_placeholder"),
handleSearch: Z,
showSearchPicture: !0,
searchPictureFunc: $,
showAutoSuggestCategory: !0,
noNeedShowCategoryOption: !0,
useDiyPlaceholder: !0
}), r.default.createElement(l.Scroll, {

scrollYTip: !0,
className: "hsc-model-homepage-content"
}, r.default.createElement("div", {

className: "model-recommend-img-wrapper"
}, r.default.createElement("div", {

className: "model-homepage-title"
}, ResourceManager.getString("catalog_model_recommend")), r.default.createElement("div", null, (null  ==  t ? void 0 : t.categories)  &&  (null  ==  t ? void 0 : t.categories.map((function(e) {

var t = x[e.custAttr];
if (!t) return null;
var n = t.img,
a = t.className,
o = t.onClick;
return t.isHidden ? null : r.default.createElement("img", {

    className: a,
    src: n,
    onClick: function(t) {

        return o(t, e)
    }
})
}))))), r.default.createElement("div", {

className: "model-recommend-img-wrapper"
}, r.default.createElement("div", {

className: "model-homepage-title"
}, ResourceManager.getString("catalog_model_topic_recommend")), r.default.createElement("div", {

className: "special-topic-list"
}, (null  ==  Y ? void 0 : Y.length) > 0 ? Y.map((function(e, t) {

return r.default.createElement(g.default, {

    newTag: 0   == =  t,
    item: e,
    specialTopicModelClick: K
})
})) : null))), r.default.createElement("div", {

ref: P
}))
},
Q = function(e) {

    var t = M["".concat(e)];
    t  &&  HSApp.App.getApp().userTrackLogger.push("catalog.model.homepage", {

        activeSection: t.activeSection,
        activeSectionName: t.activeSectionName,
        description: t.description,
        clicksRatio: {

            id: t.id,
            name: t.name
        }
}, void 0)
};
return r.default.createElement("div", {

    className: "hsc-model-home-page"
}, function() {

switch (Q(N), N) {

    case b.homePage:
    return J();
    case b.activityPage:
    return S;
    case b.brandPage:
    return r.default.createElement(d.default, {

        intialPageKey: c.default.MERCHANT_PAGE_TYPE.LANDING_PAGE,
        onHeaderBack: k
    });
case b.commissionPage:
case b.jiyoujiaPage:
return S;
case b.topicPage:
return r.default.createElement(p.default, {

    entryText: ResourceManager.getString("catalog_topic_model"),
    onHeaderBack: k
});
case b.ProductPage:
return S;
case b.ModelPage:
return r.default.createElement(f.default, {

    data: W,
    headerBackClick: k
});
case b.searchPicPage:
return S;
default:
return J()
}
}())
};
t.default = P
}
