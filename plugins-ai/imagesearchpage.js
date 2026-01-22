/**
 * Module: ImageSearchPage
 * Original ID: 645587
 * Exports: ImageSearchPage
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ImageSearchPage = void 0;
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
s = n(961510),
c = n(759438),
u = n(740237),
p = n(236091),
d = n(616706),
g = a(n(775403));

function f(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return m(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function m(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
n(795175);
t.ImageSearchPage = function(e) {

    var t = e.imgData,
    n = e.onBack,
    a = (0, r.useState)(t.imgSearchUrl),
    o = (0, i.default)(a, 2),
    m = o[0],
    h = o[1],
    y = (0, r.useState)(t.imgSearchUrl),
    v = (0, i.default)(y, 2),
    C = v[0],
    _ = v[1],
    S = (0, r.useState)(t.imgWidth),
    b = (0, i.default)(S, 2),
    M = b[0],
    P = b[1],
    x = (0, r.useState)(t.imgHeight),
    w = (0, i.default)(x, 2),
    T = w[0],
    H = w[1],
    k = (0, r.useState)(!1),
    E = (0, i.default)(k, 2),
    R = E[0],
    A = E[1],
    I = (0, r.useState)(!1),
    z = (0, i.default)(I, 2),
    O = z[0],
    F = z[1],
    B = (0, r.useState)([]),
    D = (0, i.default)(B, 2),
    N = D[0],
    L = D[1],
    U = (0, r.useState)([]),
    V = (0, i.default)(U, 2),
    W = V[0],
    j = V[1],
    q = (0, r.useState)(),
    G = (0, i.default)(q, 2),
    Y = G[0],
    X = G[1],
    Z = (0, r.useState)([]),
    K = (0, i.default)(Z, 2),
    $ = K[0],
    J = K[1],
    Q = (0, r.useState)(!1),
    ee = (0, i.default)(Q, 2),
    te = ee[0],
    ne = ee[1],
    ae = (0, r.useState)(!0),
    oe = (0, i.default)(ae, 2),
    ie = oe[0],
    re = oe[1],
    le = (0, r.useState)(u.ECategoryUpdateState.default),
    se = (0, i.default)(le, 2),
    ce = se[0],
    ue = se[1],
    pe = (0, r.useRef)(),
    de = (0, r.useRef)([]),
    ge = (0, r.useRef)(null),
    fe = (0, r.useRef)(null),
    me = (0, r.useRef)(null),
    he = (0, r.useRef)(new Map),
    ye = (0, r.useRef)(0),
    ve = HSApp.Catalog.Manager.getHSCatalogLib(),
    Ce = document.querySelector(".hsc-expand-area .hsc-btn-content");
    (0, r.useEffect)((function() {

        (0, p.getInspirationImageRecognizeCategory)().then((function(e) {

            var t = e.categoryList;
            j(t)
        }))
}), []),
(0, r.useEffect)((function() {

    return Se(), n
}), [t]),
(0, r.useEffect)((function() {

    re(!0), ye.current = 0
}), [m]);
var _e = function() {

    A(!0),
    ge.current.style.display = "none"
},
Se = function() {

    A(!1),
    ge.current.style.display = "block"
},
be = function(e, t, n) {

    var a = !(arguments.length > 3  &&  void 0  ! ==   arguments[3])  ||  arguments[3];
    e  &&  4   == =  e.length ? de.current = e : void 0  ! ==   t  &&  (e = de.current),
    re(!1),
    ye.current  +=  1,
    a  &&  (L([]), ue(u.ECategoryUpdateState.clear)),
    ne(!0),
    he.current.clear(),
    n  &&  _(n);
    var o = {

        imgUrl: m,
        category: t  ||  void 0,
        boxStr: e.toString()
    };
(0, p.getData)(o).then((function(e) {

    1   == =  ye.current  &&  (L(e.predictCategories), X(e.filters), pe.current = e.items, J(e.items), ne(!1), a  &&  ue(u.ECategoryUpdateState.update)), ye.current  -=  1
})).catch((function(e) {

L([]), X(void 0), J([]), ne(!1)
}))
};
return r.default.createElement("div", {

    className: "aigc-image-search-page-container",
    ref: fe
}, r.default.createElement("div", {

className: "image-search-page-header",
style: {

    width: "".concat(O ? 631 : 247, "px")
}
}, r.default.createElement("div", {

onClick: n
}, r.default.createElement(l.IconfontView, {

showType: "hs_xian_guanbi",
customStyle: {

    fontSize: "20px"
},
hoverBgColor: "#F5F5F5",
clickColor: "#396EFE"
})), r.default.createElement("div", {

className: "image-search-page-header-title"
}, ResourceManager.getString("inspiration_image_search_search_page")), r.default.createElement(c.ImageSearchButton, {

showPicture: function(e) {

    ! function(e) {

        h(e.imgSearchUrl), _(e.imgSearchUrl), P(e.imgWidth), H(e.imgHeight)
    }(e)
},
isReUpLoadButton: !0
}), r.default.createElement(ve.IconfontRadiusView, {

customClass: "expand-btn",
customStyle: {

    fontSize: "20px"
},
iconOnclick: function() {

    F(!O)
},
showType: O ? "hs_xian_suoxiao" : "hs_xian_zhankai",
background: {

    width: "30px",
    height: "30px",
    borderRadius: "30px",
    background: "#F5F5F5"
}
})), r.default.createElement(u.ImageView, {

imageUrl: C,
isPanelHidden: R,
onShowPanel: Se,
searchPictureCategories: function(e) {

    if (!e  ||  !e.length) return [];
    var t = function(e, n) {

        var a, o = f(n);
        try {

            for (o.s(); !(a = o.n()).done;) {

                var i = a.value;
                if (i.code   == =  e) return i;
                if (i.children) {

                    var r = t(e, i.children);
                    if (r) return r
                }
        }
} catch (e) {

o.e(e)
} finally {

o.f()
}
},
n = e.map((function(e) {

    return t(e, W)
}));
return n.unshift({

    code: 0,
    name: ResourceManager.getString("inspiration_image_search_all")
}), n
}(N),
searchPicture: be,
defaultState: ie,
categoryList: W,
updateCategoryList: ce
}), r.default.createElement("div", {

className: "image-panel-root",
ref: ge,
onMouseEnter: function() {

    Ce  &&  (Ce.style.visibility = "hidden")
},
onMouseLeave: function() {

    Ce  &&  (Ce.style.visibility = "visible")
}
}, r.default.createElement(s.ImagePanel, {

originImageUrl: m,
originImageWidth: M,
originImageHeight: T,
onHidePanel: _e,
onShowPanel: Se,
onCancel: n,
changeImagePanelPosition: function() {

    ge.current  ||  _e();
    var e = fe.current,
    t = null  ==  e ? void 0 : e.getBoundingClientRect().right,
    n = null  ==  e ? void 0 : e.getBoundingClientRect().top;
    ge.current.style.top = n + "px", ge.current.style.left = t + "px"
},
searchPicture: be
})), !ie  &&  r.default.createElement("div", {

className: "image-search-product-page-content"
}, r.default.createElement(d.Loading, {

show: te
}), !te  &&  r.default.createElement("div", {

className: "hsc-model-container",
style: {

    width: "".concat(O ? 664 : 280, "px")
}
}, Y  &&  r.default.createElement(ve.FilterContainer, {

filters: Y,
ref: me,
onFilterSearch: function(e) {

    if (pe.current  &&  pe.current.length) {

        var t = e.brandsIds,
        n = e.attributeIds  &&  e.attributeIds.split("_")[1],
        a = e.colorBlock;
        t  &&  HSApp.App.getApp().userTrackLogger.push("inspiration.imagesearch.filter.brandsId", {

            description: "灵感图搜，条件筛选，品牌",
            param: {

                id: t
            }
    }, {
}), n  &&  HSApp.App.getApp().userTrackLogger.push("inspiration.imagesearch.filter.styleId", {

description: "灵感图搜，条件筛选，风格",
param: {

    id: n
}
}, {
}), a  &&  HSApp.App.getApp().userTrackLogger.push("inspiration.imagesearch.filter.color", {

description: "灵感图搜，条件筛选，颜色",
param: {

    id: a
}
}, {
});
var o = pe.current.filter((function(e) {

    return function(e) {

        return !(t  &&  e.vendorId  ! ==   t  ||  n  &&  e.styleId  ! ==   n  ||  !(!a  ||  e.colorBlocks  &&  e.colorBlocks.includes(parseInt(a))))
    }(e)
}));
J(o)
}
},
filterMap: he.current,
title: "title"
}), !$.length  &&  r.default.createElement("div", {

className: "no-result-page"
}, r.default.createElement("img", {

className: "icon",
src: g.default
}), r.default.createElement("div", {

className: "tooltipstext"
}, ResourceManager.getString("inspiration_image_search_no_result"))), !!$.length  &&  r.default.createElement("div", {

className: "image-search-page-product-list-container"
}, r.default.createElement("div", {

className: "image-search-page-product-list"
}, $.map((function(e) {

var t = e.uuid;
return r.default.createElement(ve.ProductItemContainer, {

    key: t,
    item: e
})
})))))))
}
}
