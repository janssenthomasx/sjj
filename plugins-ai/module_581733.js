/**
 * Module: module_581733
 * Original ID: 581733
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
var u = function(e) {

    return e.designType = "1",
    e.cityType = "2",
    e
}(u  ||  {
});
t.default = function(e) {

    var t,
    n = e.headerBackClick,
    a = e.data,
    o = e.refreshNum,
    i = (0, l.useState)([]),
    s = (0, r.default)(i, 2),
    p = s[0],
    d = s[1],
    g = (0, l.useState)(void 0),
    f = (0, r.default)(g, 2),
    m = f[0],
    h = f[1],
    y = (0, l.useState)({

        isLoading: !0,
        items: [],
        total: 0,
        stylerMember: !1
    }),
v = (0, r.default)(y, 2),
C = v[0],
_ = v[1],
S = C.isLoading,
b = C.items,
M = C.total,
P = C.stylerMember,
x = (0, l.useRef)(null),
w = HSApp.Catalog.BaseApiManager.getInstance(),
T = HSApp.Catalog.Manager.getHSCatalogLib(),
H = HSApp.App.getApp().userTrackLogger,
k = function() {

    return _((function(e) {

        return c(c({
        }, e), {
    }, {

    isLoading: !0
})
})),
E().then((function(e) {

    0   == =  p.length  &&  d(e.categoryFacets  ||  []), _({

        isLoading: !1,
        items: e.items  ||  [],
        total: e.total  ||  0,
        stylerMember: e.stylerMember
    }), B()
}))
};
(0, l.useEffect)((function() {

    var e = new HSCore.Util.SignalHook(undefined),
    t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.CheckIn);
    return e.listen(t.refreshTopicModelPageSignal, k),
    function() {

        e.unlisten(t.refreshTopicModelPageSignal, k), e.dispose()
    }
}), [m]);
var E = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 1,
    t = {

        poolId: a.poolId,
        categoryId: m,
        offset: 30 * (e - 1),
        limit: 30,
        disableAgg: !1
    };
return T.ProductDatabase.getProducts(t, R).then((function(t) {

    var n = t.items  ||  [],
    o = t.traceIds  ||  {
    };
return n.forEach((function(e) {

    e.topicPoolId = a.poolId, e.traceIds = o, e.signModelCalendarConfig = a.signModelCalendarConfig
})), H.push("catalog.special.model.list", {

description: "专题模型列表",
param: {

    poolId: a.poolId,
    pageNum: e,
    modelAmount: n.length,
    traceIds: o
}
}, {
}), t
}))
},
R = function(e) {

    return w.dataManager.searchModelTopics(e)
};
(0, l.useEffect)((function() {

    k()
}), [m, o]);
var A = function(e, t) {

    return e  &&  e.current ? e.current.getBoundingClientRect()[t] : 0
},
I = (0, l.useState)(A(x, "height")),
z = (0, r.default)(I, 2),
O = z[0],
F = z[1],
B = function() {

    var e = A(N, "height"),
    t = A(D, "height");
    F(e - t)
},
D = (0, l.useRef)(),
N = (0, l.useRef)(),
L = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Favorite).favTopicContainer,
U = function(e, t) {

    H.push("catalog.special.model.click", {

        description: "专题模型点击",
        param: {

            jid: t.id,
            poolId: a.poolId,
            pageNum: t.page,
            traceIds: t.traceIds
        }
}, {
}),
w.eventsManager.handleItemClick(e, t)
};
return l.default.createElement("div", {

    className: "special-topic-model-page",
    ref: N
}, l.default.createElement("div", {

ref: D,
className: "special-topic-model-header"
}, l.default.createElement("div", {

className: "special-topic-model-first-row"
}, l.default.createElement("div", {

className: "special-topic-model-back",
onClick: n
}, l.default.createElement(T.IconfontView, {

showType: "hs_xian_fanhui"
}), l.default.createElement("span", {

className: "back-tip"
}, ResourceManager.getString("catalog_header_back"))), "fp"  ! ==   HSApp.Config.TENANT  &&  a.topicType   == =  u.designType ? l.default.createElement(L, {

item: a,
succeededTitle: ResourceManager.getString("catalog_model_topic_fav-popup-title")
}) : null), l.default.createElement("div", {

className: "banner-wrapper"
}, l.default.createElement("img", {

className: "banner",
src: a.coverUrl  ||  (null   == =  (t = a.attributes)  ||  void 0   == =  t ? void 0 : t.COVER)  ||  "".concat(HSApp.Config.RES_BASEPATH, "v2/image/logo/specialtopicbanner.png"),
onClick: function() {

    "fp"   == =  HSApp.Config.TENANT  &&  b  &&  b.length  &&  HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ModelCharge).show(b[0])
}
})), l.default.createElement("div", {

className: "filters-area"
}, p.length > 0 ? l.default.createElement(T.CatalogFilter, {

data: p,
onCatalogClick: function(e) {

    h("all"  ! ==   e ? e : void 0)
},
changeHeight: B
}) : null)), l.default.createElement("div", {

className: "model-list",
ref: x,
onScroll: function(e) {

    HSApp.Catalog.BaseApiManager.getInstance().eventsManager.listenMouseEvent(e)
}
}, O  ||  b.length > 0 ? l.default.createElement(T.InfiniteLoaderContainer, {

isLoading: S,
requestLimit: 30,
items: b,
getData: function(e) {

    return E(e).then((function(e) {

        return e.items  ||  []
    }))
},
changeHeight: B,
containerHeight: O,
total: M
}, (function(e) {

return e.map((function(e) {

    var t = e.uuid;
    return l.default.createElement(T.ProductItemContainer, {

        key: t,
        item: e,
        stylerMember: P,
        onItemClick: U
    })
}))
})) : null))
}
}
