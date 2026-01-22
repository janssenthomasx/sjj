/**
 * Module: ECategoryUpdateState
 * Original ID: 740237
 * Exports: ImageView, ECategoryUpdateState
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ImageView = t.ECategoryUpdateState = void 0;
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
s = n(286565),
c = n(303769);
n(377642);
t.ECategoryUpdateState = function(e) {

    return e[e.default = 0] = "default",
    e[e.clear = 1] = "clear",
    e[e.update = 2] = "update",
    e
}({
}),
t.ImageView = function(e) {

    var t = e.searchPictureCategories,
    n = e.categoryId,
    a = void 0   == =  n ? "" : n,
    o = e.searchPicture,
    u = e.defaultState,
    p = void 0  ! ==   u  &&  u,
    d = e.categoryList,
    g = e.updateCategoryList,
    f = (0, r.useState)(void 0),
    m = (0, i.default)(f, 2),
    h = m[0],
    y = m[1],
    v = (0, r.useState)(null),
    C = (0, i.default)(v, 2),
    _ = C[0],
    S = C[1],
    b = (0, r.useState)(t),
    M = (0, i.default)(b, 2),
    P = M[0],
    x = M[1];
    (0, r.useEffect)((function() {

        g  &&  (x(t), S(null), y(a))
    }), [g]);
var w = function(e) {

    e.code  ! ==   h  &&  (HSApp.App.getApp().userTrackLogger.push("inspiration.imagesearch.category", {

        description: "灵感图搜, 类目筛选",
        param: {

            type: 0   == =  e.code ? "all" : "top-three-categories",
            category: e.name
        }
}, {
}), S(null), y(e.code), o(void 0, e.code, void 0, !1))
};
return r.default.createElement("div", {

    className: "aigc-image-view"
}, r.default.createElement("div", {

className: "image-view-left"
}, r.default.createElement("div", {

className: "image-view-image-container"
}, r.default.createElement("img", {

src: e.imageUrl,
alt: ""
}), e.isPanelHidden  &&  r.default.createElement("div", {

className: "image-view-expand",
onClick: e.onShowPanel
}, r.default.createElement("div", {

className: "image-view-expand-button"
}, r.default.createElement(l.Icons, {

type: "hs_mian_shoudongkuangxuan"
})), ResourceManager.getString("search_picture_screenshot")))), r.default.createElement("div", {

className: "image-view-right"
}, !p  &&  r.default.createElement("div", {

className: "image-category-tree"
}, !!P.length  &&  r.default.createElement("ul", {

className: "image-category-items"
}, P.map((function(e, t) {

return function(e, t) {

    if (!e) return "";
    var n = e.code   == =  h;
    return h  ||  0   == =  h  ||  1  ! ==   t  ||  (n = !0), r.default.createElement(s.CategoryItemControl, {

        handleCategoryClick: w,
        selected: n,
        keyName: e.name,
        category: e
    })
}(e, t)
})), r.default.createElement("li", {

className: "image-category-filter-item"
}, r.default.createElement(c.ImageSearchDropdown, {

categoryName: _ ? _.name : ResourceManager.getString("inspiration_image_search_more"),
selectedMoreCategory: _,
categoryList: d,
disabledCategories: P,
onCategoryClick: function(e) {

    HSApp.App.getApp().userTrackLogger.push("inspiration.imagesearch.category", {

        description: "灵感图搜, 类目筛选",
        param: {

            type: "more",
            category: e.name
        }
}, {
}), e  &&  e.code  &&  (S(e), y(e.code + " more"), o(void 0, e.code, void 0, !1))
}
}))))))
}
}
