/**
 * Module: module_320311
 * Original ID: 320311
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(416996)),
i = n(304883),
r = n(500992);
n(696350);
var l = a(n(540499));
t.default = function(e) {

    var t = e.back,
    n = e.cacheData,
    a = n.data,
    s = n.colorList,
    c = a.id,
    u = HSApp.Catalog.Manager.getHSCatalogLib(),
    p = HSApp.App.getApp().appParams.locale,
    d = (0, i.useState)("all"),
    g = (0, o.default)(d, 2),
    f = g[0],
    m = g[1],
    h = (0, i.useState)({

        items: [],
        categoryFacets: {

            material: [],
            threeDimensional: []
        }
}),
y = (0, o.default)(h, 2),
v = y[0],
C = y[1],
_ = v.items,
S = v.categoryFacets,
b = void 0   == =  S ? {

    material: [],
    threeDimensional: []
} : S,
M = (b.material  ||  []).concat(b.threeDimensional  ||  []),
P = (0, i.useState)([]),
x = (0, o.default)(P, 2),
w = x[0],
T = x[1],
H = (0, i.useState)(!0),
k = (0, o.default)(H, 2),
E = k[0],
R = k[1],
A = function(e) {

    return NWTK.mtop.Catalog.InspirationModelRecommend({

        data: e
    }).then((function(e) {

    var t = e.data;
    return e  &&  e.ret  &&  e.ret[0]  &&  e.ret[0].includes("SUCCESS")  &&  t ? t : Promise.reject(e)
})).catch((function(e) {

return Promise.reject(e)
}))
},
I = function(e) {

    var t = {

        limit: 120,
        inspirationId: parseInt(c),
        colorList: e,
        lang: p
    };
R(!0),
u.ProductDatabase.getProducts(t, A).then((function(e) {

    R(!1), C(e), T(e.items  ||  [])
}))
},
z = function(e) {

    m(e),
    I("all"   == =  e ? s.map((function(e) {

        return e.color
    })) : [e])
};
return (0, i.useEffect)((function() {

    z("all")
}), []),
React.createElement("div", {

    className: "template-recommend-model-page"
}, React.createElement("div", {

onMouseDown: function() {

    return t(n)
},
className: "back"
}, React.createElement(u.IconfontView, {

showType: "hs_xian_fanhui",
customStyle: {

    fontSize: "20px"
}
}), React.createElement("span", {

className: "back-tip"
}, ResourceManager.getString("catalog_header_back"))), React.createElement("div", {

className: "description"
}, ResourceManager.getString("publish.design.add.recommendedmodels")), React.createElement("div", {

className: "color-bar"
}, React.createElement("div", {

className: "color-item all-color ".concat("all"   == =  f ? "active" : ""),
onClick: function() {

    return z("all")
}
}), s.map((function(e) {

return React.createElement("div", {

    onClick: function() {

        return z(e.color)
    },
className: "color-item ".concat(f   == =  e.color ? "active" : ""),
style: {

    background: e.color
}
})
}))), React.createElement("div", {

className: "categories"
}, 0   == =  M.length  ||  E ? null : React.createElement(u.CatalogFilter, {

data: M,
onCatalogClick: function(e) {

    if ("all"   == =  e) T(_);
    else {

        var t = _.filter((function(t) {

            return t.frontCategoryIdList.includes(e)
        }));
    T(t)
}
}
})), E ? React.createElement("div", {

className: "loading"
}, React.createElement("img", {

src: l.default
})) : 0   == =  w.length ? React.createElement("div", {

className: "no-result"
}, React.createElement("img", {

className: "image",
src: "https://img.alicdn.com/imgextra/i1/O1CN01K6vDyB1xflvwSBKM9_!!6000000006471-55-tps-82-81.svg"
}), React.createElement("div", null, ResourceManager.getString("publish.design.add.norelated"))) : React.createElement(React.Fragment, null, React.createElement(r.Scroll, {

className: "product-list"
}, w.map((function(e) {

return React.createElement(u.ProductItemContainer, {

    key: e.id,
    item: e
})
})))))
}
}
