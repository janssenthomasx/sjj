/**
 * Module: module_225122
 * Original ID: 225122
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = a(n(797560)),
r = a(n(416996)),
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
}(n(304883));

function s(e, t) {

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

function c(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? s(Object(n), !0).forEach((function(t) {

        (0, i.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : s(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
t.default = function(e) {

    var t,
    n = e.headerBackClick,
    a = e.data,
    o = e.refreshNum,
    i = (0, l.useState)([]),
    s = (0, r.default)(i, 2),
    u = s[0],
    p = s[1],
    d = (0, l.useState)(!1),
    g = (0, r.default)(d, 2),
    f = g[0],
    m = g[1],
    h = (0, l.useState)(void 0),
    y = (0, r.default)(h, 2),
    v = y[0],
    C = y[1],
    _ = (0, l.useState)(""),
    S = (0, r.default)(_, 2),
    b = S[0],
    M = S[1],
    P = (0, l.useState)({

        isLoading: !0,
        items: [],
        total: 0,
        stylerMember: !1
    }),
x = (0, r.default)(P, 2),
w = x[0],
T = x[1],
H = w.isLoading,
k = w.items,
E = w.total,
R = w.stylerMember,
A = (0, l.useRef)(null),
I = HSApp.Catalog.BaseApiManager.getInstance(),
z = HSApp.Catalog.Manager.getHSCatalogLib(),
O = (0, l.useState)(""),
F = (0, r.default)(O, 2),
B = F[0],
D = F[1],
N = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 1,
    t = {

        poolId: a.poolId,
        categoryId: v,
        offset: 30 * (e - 1),
        limit: 30,
        disableAgg: !1,
        attributeIds: b
    };
return z.ProductDatabase.getProducts(t, L)
},
L = function(e) {

    return I.dataManager.searchModelTopics(e)
},
U = function(e) {

    C("all"  ! ==   e ? e : void 0)
};
(0, l.useEffect)((function() {

    T((function(e) {

        return c(c({
        }, e), {
    }, {

    isLoading: !0
})
})), N().then((function(e) {

var t = e.attributes,
n = void 0   == =  t ? [] : t,
a = e.categoryFacets,
o = void 0   == =  a ? [] : a,
i = [],
r = HSApp.App.getApp();
n.length > 0 ? (m(!0), i = i.concat(n), r.userTrackLogger.push("catalog.model.homepage", {

    activeSection: "catalog",
    activeSectionName: "公共库-banner-国家馆",
    description: "打开公共库-banner-国家馆",
    clicksRatio: {

        id: "CountryML",
        name: "公共库-banner-国家馆"
    }
})) : r.userTrackLogger.push("catalog.model.homepage", {

activeSection: "catalog",
activeSectionName: "公共库-banner-活动",
description: "打开公共库-banner-活动",
clicksRatio: {

    id: "XinhaoxuanML",
    name: "公共库-banner-活动"
}
}), i.push({

id: "leimu",
name: "类别",
values: o
}), 0   == =  u.length  &&  p(i), T({

isLoading: !1,
items: e.items  ||  [],
total: e.total  ||  0,
stylerMember: e.stylerMember
}), Y()
}))
}), [v, o, b]);
var V = function(e, t) {

    return e  &&  e.current ? e.current.getBoundingClientRect()[t] : 0
},
W = (0, l.useState)(V(A, "height")),
j = (0, r.default)(W, 2),
q = j[0],
G = j[1],
Y = function() {

    var e = V(Z, "height"),
    t = V(X, "height"),
    n = V(K, "height");
    G(e - t - n)
},
X = (0, l.useRef)(),
Z = (0, l.useRef)(),
K = (0, l.useRef)(),
$ = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Favorite).favTopicContainer,
J = function(e) {

    D(e)
},
Q = function(e, t) {

    if (e)
    if ("leimu"   == =  e) U(null  ==  t ? void 0 : t.id);
    else {

        var n = null  !=  t  &&  t.id ? "".concat(e, "_").concat(null  ==  t ? void 0 : t.id) : "";
        M(n)
    }
},
ee = function(e, t) {

    HSApp.Catalog.BaseApiManager.getInstance().eventsManager.handleItemClick(e, t),
    HSApp.App.getApp().userTrackLogger.push("specialTopic_select_model_put_into_canvas", {

        activeSection: "catalog",
        activeSectionName: "公共库-推荐-模型专题详情页",
        description: "公共库-推荐-模型专题详情页-选用模型",
        specialTopicId: null  ==  a ? void 0 : a.poolId,
        modelId: null  ==  t ? void 0 : t.id
    })
};
return l.default.createElement("div", {

    className: "special-topic-model-page-new",
    ref: Z
}, l.default.createElement("div", {

ref: X,
className: "special-topic-model-header"
}, l.default.createElement("div", {

className: "special-topic-model-first-row"
}, l.default.createElement("div", {

className: "special-topic-model-back",
onClick: n
}, l.default.createElement(z.IconfontView, {

showType: "hs_xian_fanhui"
}), l.default.createElement("span", {

className: "back-tip"
}, ResourceManager.getString("catalog_header_back"))), "fp"  ! ==   HSApp.Config.TENANT ? l.default.createElement($, {

item: a,
succeededTitle: ResourceManager.getString("catalog_model_topic_fav-popup-title")
}) : null), l.default.createElement("div", {

className: "banner-wrapper"
}, l.default.createElement("img", {

className: "banner",
src: a.coverUrl  ||  (null   == =  (t = a.attributes)  ||  void 0   == =  t ? void 0 : t.COVER)  ||  "".concat(HSApp.Config.RES_BASEPATH, "v2/image/logo/specialtopicbanner.png"),
onClick: function() {

    "fp"   == =  HSApp.Config.TENANT  &&  k  &&  k.length  &&  HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ModelCharge).show(k[0])
}
}))), l.default.createElement("div", {

ref: K,
className: "banner-filters-area"
}, !f  &&  u  &&  u[0]  &&  u[0].values ? l.default.createElement(z.CatalogFilter, {

data: u[0].values,
onCatalogClick: U,
changeHeight: Y
}) : null, f  &&  u.map((function(e) {

return l.default.createElement("div", {

    className: "banner-filter-item",
    onMouseEnter: function() {

        return J(null  ==  e ? void 0 : e.id)
    },
onMouseLeave: function() {

    return J("")
}
}, l.default.createElement(z.FilterOption, {

key: null  ==  e ? void 0 : e.id,
showFilterItem: e,
handleSearchPanelItemClick: Q,
handleFilterOptionHover: J,
isHovered: B   == =  (null  ==  e ? void 0 : e.id)
}))
}))), l.default.createElement("div", {

className: "model-list",
ref: A,
onScroll: function(e) {

    HSApp.Catalog.BaseApiManager.getInstance().eventsManager.listenMouseEvent(e)
}
}, q  ||  k.length > 0 ? l.default.createElement(z.InfiniteLoaderContainer, {

isLoading: H,
requestLimit: 30,
items: k,
getData: function(e) {

    var t = {

        poolId: a.poolId,
        categoryId: v,
        offset: 30 * (e - 1),
        limit: 30,
        disableAgg: !1
    };
return z.ProductDatabase.getProducts(t, L).then((function(e) {

    return e.items  ||  []
}))
},
changeHeight: Y,
containerHeight: q,
total: E
}, (function(e) {

return e.map((function(e) {

    var t = e.uuid;
    return l.default.createElement(z.ProductItemContainer, {

        key: t,
        item: e,
        stylerMember: R,
        onItemClick: ee
    })
}))
})) : null))
}
}
