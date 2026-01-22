/**
 * Module: module_17393
 * Original ID: 17393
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
n(433180);
var s = a(n(973772)),
c = a(n(518932)),
u = n(936885),
p = a(n(873185));

function d(e, t) {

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

function g(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? d(Object(n), !0).forEach((function(t) {

        (0, i.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : d(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var f = new c.default,
m = "all",
h = "accessories",
y = [{

        name: "全部",
        id: m,
        items: []
    },
{

    name: "家具",
    id: "furniture",
    items: []
},
{

    name: "配饰",
    id: h,
    items: []
},
{

    name: "硬装",
    id: "hard_load",
    items: []
},
{

    name: "结构",
    id: "structure",
    items: []
}];
t.default = function(e) {

    var t = (0, l.useRef)(null),
    n = (0, l.useRef)(null),
    a = (0, l.useRef)(null),
    o = (0, l.useRef)(null),
    i = HSApp.Catalog.Manager.getHSCatalogLib(),
    c = function() {

        return u.Utils.calcHeight("height", [t], [n, a, o])
    },
d = e.data,
v = (0, l.useState)(e.data.models.map((function(e) {

    return f.build(e)
}))),
C = (0, r.default)(v, 1)[0],
_ = (0, l.useState)(""),
S = (0, r.default)(_, 2),
b = S[0],
M = S[1],
P = (0, l.useState)({

    items: [],
    total: 0,
    filterData: [],
    isLoading: !0
}),
x = (0, r.default)(P, 2),
w = x[0],
T = x[1],
H = w.items,
k = w.total,
E = w.filterData,
R = w.isLoading,
A = {

    offset: 0,
    id: ""
},
I = function(e, t) {

    for (var n = Object.assign(g({
    }, A), e), a = t  ||  E, o = a[0].items, i = n.id ? n.id : b, r = a.length, l = 0; l < r; l++)
if (a[l].id   == =  i) {

    o = a[l].items;
    break
}
var s = o.length,
c = o.slice(n.offset, n.offset + 30);
return Promise.resolve({

    items: c,
    total: s
})
};
(0, l.useEffect)((function() {

    var e, t, n, a, o, i, r, l, s = (e = C, a = p.default.cloneDeep(y), o = [], i = "", r = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).BaseApiManager, l = r.getFilteredCatalogTrees(), e.forEach((function(e) {

        i = e, o.push(i), t = e.categories[0];
        var s, c = HSApp.Config.DEFAULT_CATEGORY_TREE_ID,
        p = r.getReversedCategoryMapping(c);
        t  &&  p  &&  (s = p.get(t)), n = s  ||  t;
        var d = [];
        u.Utils.getEntryCategoryById(n, l, d), a.forEach((function(e) {

            e.id  ! ==   m  &&  d[0]  &&  d[0].name  &&  (d[1]  &&  e.name   == =  d[1].name  &&  e.id   == =  h  ||  e.name   == =  d[0].name)  &&  e.items.push(i), e.id   == =  m  &&  e.items.push(i)
        }))
})), a.filter((function(e) {

return e.items.length > 0
}))  ||  []);
I(A, s).then((function(e) {

    var t = e.items,
    n = e.total;
    T({

        items: t,
        total: n,
        filterData: s,
        isLoading: !1
    }), B(c())
}))
}), []);
var z = (0, l.useState)(0),
O = (0, r.default)(z, 2),
F = O[0],
B = O[1],
D = function() {

    B(c())
};
return l.default.createElement("div", {

    className: "hsc-model-collocation-product-page-container",
    ref: t
}, l.default.createElement("div", {

ref: n
}, l.default.createElement(i.BackHeader, {

title: d.name,
onBack: function() {

    e.onSwitchPage()
}
})), d.roomTypeName  &&  l.default.createElement("span", {

className: "model-collocation-product-page-room-type-name"
}, d.roomTypeName), l.default.createElement("div", {

ref: a
}, l.default.createElement(s.default, {

picture: d.image,
imgStyle: {

    display: "block"
},
onPictureLoad: function() {
}
})), E  &&  E.length > 0 ? l.default.createElement("div", {

className: "filters-area",
ref: o
}, l.default.createElement(i.CatalogFilter, {

data: E,
onCatalogClick: function(e) {

    M(e), T((function(e) {

        return g(g({
        }, e), {
    }, {

    isLoading: !0
})
})), I({

id: e,
offset: 0
}).then((function(e) {

var t = e.items,
n = e.total;
T({

    items: t,
    total: n,
    filterData: E,
    isLoading: !1
})
}))
},
changeHeight: D
})) : null, l.default.createElement("div", {

className: "model-collocation-product-page"
}, l.default.createElement("div", {

className: "hsc-model-container"
}, l.default.createElement(i.InfiniteLoaderContainer, {

isLoading: R,
requestLimit: 30,
items: H,
getData: function() {

    var e = 30 * ((arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 1) - 1);
    return I(g(g({
    }, A), {
}, {

offset: e
})).then((function(e) {

return e.items
}))
},
changeHeight: D,
containerHeight: F,
total: k
}, (function(e) {

return e.map((function(e) {

    var t = e.uuid;
    return l.default.createElement(i.ProductItemContainer, {

        key: t,
        item: e,
        currentConfig: A
    })
}))
})))))
}
}
