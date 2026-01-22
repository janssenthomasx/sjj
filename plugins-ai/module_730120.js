/**
 * Module: module_730120
 * Original ID: 730120
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = a(n(332541)),
r = a(n(797560)),
l = a(n(416996)),
s = function(e, t) {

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
c = a(n(276033)),
u = a(n(19867)),
p = a(n(523284)),
d = a(n(686269)),
g = a(n(220342)),
f = a(n(964089)),
m = a(n(859179)),
h = n(500992),
y = n(936885),
v = a(n(219976));
n(109263);
var C = n(635589),
_ = n(889585),
S = a(n(320311));

function b(e, t) {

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

function M(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? b(Object(n), !0).forEach((function(t) {

        (0, r.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : b(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var P = n(264898),
x = n(293023),
w = new Map,
T = new Map,
H = [{

        value: "singleRoom",
        label: ""
    },
{

    value: "wholeHouse",
    label: ""
}];
t.default = function(e) {

    var t,
    n,
    a,
    o,
    r = (0, s.useState)(!1),
    b = (0, l.default)(r, 2),
    k = b[0],
    E = b[1],
    R = (0, s.useState)(""),
    A = (0, l.default)(R, 2),
    I = A[0],
    z = A[1],
    O = (0, s.useState)(1),
    F = (0, l.default)(O, 2),
    B = (F[0], F[1], (0, s.useState)(1)),
    D = (0, l.default)(B, 2),
    N = (D[0], D[1], (0, s.useState)(!0)),
    L = (0, l.default)(N, 2),
    U = (L[0], L[1]),
    V = k ? T : w,
    W = (0, s.useState)(0),
    j = (0, l.default)(W, 2),
    q = j[0],
    G = j[1],
    Y = (0, s.useRef)(null),
    X = (0, s.useRef)(null),
    Z = (0, s.useRef)(null),
    K = (0, s.useRef)(null),
    $ = (0, s.useRef)(null),
    J = HSApp.Catalog.Manager.getHSCatalogLib(),
    Q = (0, s.useRef)(),
    ee = (0, s.useState)(!1),
    te = (0, l.default)(ee, 2),
    ne = te[0],
    ae = te[1],
    oe = (0, s.useState)({

        isLoading: !0,
        filters: {

            outerFilters: [],
            restFilters: []
        },
    items: [],
    total: 0
}),
ie = (0, l.default)(oe, 2),
re = ie[0],
le = ie[1],
se = re.isLoading,
ce = re.filters,
ue = re.items,
pe = re.total,
de = (0, s.useState)(2),
ge = (0, l.default)(de, 2),
fe = ge[0],
me = ge[1];
H[1].label = s.default.createElement(h.SmartText, null, ResourceManager.getString("catalog_product_item_wholehouse_name")),
H[0].label = s.default.createElement(h.SmartText, null, ResourceManager.getString("catalog_product_item_single_house_name"), " ");
var he = function() {

    return y.Utils.calcHeight("height", [Y], [X, Z, K, $])
};
(0, s.useEffect)((function() {

    HSApp.ABManager.register({

        scene: "abRAutostyler",
        buckets: ["A", "B"],
        notFetch: "fp"  ! ==   HSApp.Config.TENANT,
        describe: "灵感库应用按钮调整",
        default: "A",
        onLoad: function() {
        }
})
}), []),
(0, s.useEffect)((function() {

    Pe(), w.clear(), T.clear(), V = k ? T : w, ye(), U("public_styler_template_page"   == =  e.type  ||  "my_styler_template"   == =  e.type)
}), [e.type]);
var ye = function() {

    le((function(e) {

        return M(M({
        }, e), {
    }, {

    isLoading: !0
})
})),
ke({

    offset: 0,
    limit: 30
}).then((function(e) {

var t = e.filters,
n = e.items,
a = e.total,
o = e.stylerMember;
ae(o), le({

    filters: t,
    items: n,
    total: a,
    isLoading: !1
}), G(he())
}))
},
ve = function(t, n) {

    var a,
    o,
    i,
    r = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : "",
    l = "应用全部",
    s = HSApp.Util.EventTrack.instance(),
    c = HSApp.Util.EventGroupEnum.Catalog;
    if (n.productType   == =  C.HSCatalog.ProductTypeEnum.StylerTemplate ? (a = "catalog_load_sample_single_room_event", i = "应用单房间") : n.productType   == =  C.HSCatalog.ProductTypeEnum.FullRoom  &&  (a = "catalog_load_sample_full_room_event", i = "应用全屋"), "hardDecoration"   == =  n.apply  &&  (o = "catalog_load_hard_sample_room_event", l = "应用硬装"), "softDecoration"   == =  n.apply  &&  (o = "catalog_load_soft_sample_room_event", l = "应用软装"), "productItem"   == =  r  &&  (l = "小卡应用全部"), a  &&  c  &&  s.track(c, a, {

        label: "".concat(n.id),
        GUID: "".concat(n.id),
        sampleRoomID: "".concat(n.id)
    }), o  &&  c  &&  s.track(c, o, {

    sSampleroomID: "".concat(n.id)
}), HSApp.App.getApp().userTrackLogger.push("catalog.templateRoom", {

activeSection: "templateRoom",
activeSectionName: "灵感库",
description: "点击应用",
clicksRatio: {

    id: a,
    name: i,
    subItem: {

        id: n.id,
        name: n.id,
        subItem: {

            id: r,
            name: l
        }
}
}
}, {
}), n  &&  n.contentType  &&  n.contentType.isTypeOf(C.HSCatalog.ContentTypeEnum.ModelCollocation)) return s.track(HSApp.Util.EventGroupEnum.Catalog, "catalog_view_model_collocation_event"),
void e.onSwitchPage(n);
HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).BaseApiManager.eventsManager.handleItemClick(t, n)
},
Ce = function(e) {

    var t = HSApp.Catalog.Manager.getCurrentMenuData().filter((function(e) {

        return e.isSelected
    }));
if (t.length) {

    var n = t[0];
    if ("styler"   == =  n.id) {

        var a = "public_styler_template"   == =  n.selectCategoryId ? "public template" : "private template";
        HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.AutoStyler, e, {

            origin: a
        })
}
}
},
_e = (0, s.useState)(!1),
Se = (0, l.default)(_e, 2),
be = Se[0],
Me = Se[1],
Pe = function() {

    var e = document.getElementsByClassName("template-recommend-page")[0];
    null  ==  e  ||  e.remove(),
    Me(!1)
},
xe = function(e) {

    Pe();
    var t = e.data,
    n = e.top,
    a = e.imgList,
    o = e.baseHouseDataUrl;
    we(t, n, a, o)
},
we = function(t, n, a, o) {

    if (t) {

        var i = document.querySelector("#plugin-container"),
        r = null  ==  i ? void 0 : i.querySelector(".carousel-panel-root");
        if (!r) {

            var l = document.createElement("div");
            l.className = "carousel-panel-root",
            r = null  ==  i ? void 0 : i.appendChild(l)
        }
    var u = function() {

        var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Autostyler);
        (null  ==  e ? void 0 : e.getStrategyManager()).deleteData(),
        c.default.unmountComponentAtNode(r),
        clearTimeout(Q.current),
        _.carouselPanelToast.close()
    };
u(),
function() {

    var i = HSApp.ABManager.getBucket("abRAutostyler");
    HSApp.App.getApp().userTrackLogger.push("catalog.templateRoom.CarouselPanel", {

        activeSection: "templateRoom",
        activeSectionName: "灵感库",
        description: "显示大卡面板",
        clicksRatio: {

            id: "showCarouselPanel",
            name: "显示大卡面板",
            subItem: {

                id: t.id,
                name: t.id
            }
    }
}, {
}),
HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.AutoStyler, "show_carousel_panel");
var l = "panorama"   == =  t.imageRenderingType,
p = l  &&  !t.image.endsWith(".front.jpg") ? t.image.replace(".jpg", ".front.jpg") : t.image,
d = [];
try {

    var f,
    m;
    d = null  !=  t  &&  null  ! ==   (f = t.customizedRoom)  &&  void 0  ! ==   f  &&  f.colorLump ? JSON.parse(null  ==  t  ||  null   == =  (m = t.customizedRoom)  ||  void 0   == =  m ? void 0 : m.colorLump) : []
} catch (e) {
}
var h = {

    onClose: u,
    baseHouseDataUrl: o,
    data: t,
    top: n,
    imgList: 0   == =  a.length ? [{

            version: t.imageDesignVersion,
            imageUrl: p,
            isPano: l,
            miniImageUrl: "",
            copyright: t.copyright,
            label: "",
            id: t.roomId
        }] : a,
buttons: [{

        key: "all",
        eventKey: "my_lib_apply_all",
        label: ResourceManager.getString("A"   == =  i ? "quick_apply" : "popup_confirm_apply_all_room_title"),
        active: !0,
        click: function(e) {

            t.apply = "all",
            ve(e, t, "my_lib_apply_all"),
            Ce("my_lib_apply_all"),
            HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.TaskCenter).inspirationLibrarySignal.dispatch({

                type: "all"
            })
    }
},
{

    key: "hardDecoration",
    eventKey: "my_lib_apply_furnishing",
    label: ResourceManager.getString("popup_confirm_apply_hard_decoration_title"),
    active: !1,
    hide: "A"   == =  i,
    click: function(e) {

        t.apply = "hardDecoration",
        ve(e, t, "my_lib_apply_furnishing"),
        Ce("my_lib_apply_furnishing"),
        HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.TaskCenter).inspirationLibrarySignal.dispatch({

            type: "hardDecoration"
        })
}
},
{

    key: "softDecoration",
    eventKey: "my_lib_apply_furniture",
    label: ResourceManager.getString("popup_confirm_apply_soft_decoration_title"),
    active: !1,
    hide: "A"   == =  i,
    click: function(e) {

        t.apply = "softDecoration",
        ve(e, t, "my_lib_apply_furniture"),
        Ce("my_lib_apply_furniture"),
        HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.TaskCenter).inspirationLibrarySignal.dispatch({

            type: "softDecoration"
        })
}
}].filter((function(e) {

return !e.hide
})),
type: e.type,
colorList: d,
jumpToModelPage: function() {

    return function(e) {

        var t = Y.current.parentElement,
        n = document.getElementsByClassName("template-recommend-page")[0];
        n  ||  ((n = document.createElement("div")).className = "template-recommend-page", t.appendChild(n)),
        Me(!0),
        c.default.render(s.default.createElement(S.default, {

            back: xe,
            cacheData: e
        }), n)
}({

data: t,
top: n,
imgList: a,
baseHouseDataUrl: o,
colorList: d
})
},
abRAutostyler: i
};
Q.current = setTimeout((function() {

    c.default.render(s.default.createElement(g.default, h), r)
}), 150)
}()
}
},
Te = function(t) {

    if (t.contentType.isTypeOf(C.HSCatalog.ContentTypeEnum.ModelCollocation)) return s.default.createElement(f.default, {

        data: t,
        onClick: e.onSwitchPage
    });
t.contentType  &&  (t.contentType.isTypeOf(C.HSCatalog.ContentTypeEnum.FullRoom)  ||  t.contentType.isTypeOf(C.HSCatalog.ContentTypeEnum.StylerTemplate))  &&  t.creatorGuid  &&  adskUser.uid  ! ==   t.creatorGuid  &&  (t.contextmenu = void 0);
var n = t.contextmenu,
a = [];
if (!t.showFavorite  &&  n  &&  n.items  &&  n.items.length)
for (var o = function() {

    var e, o = n.items[i],
    r = o.popover,
    l = (o.disabled, s.default.createElement(J.IconfontView, {

        showType: "edit"   == =  o.id ? "hs_mian_bianji" : "hs_mian_shanchu",
        iconOnclick: function(e) {

            return function(e, t, n) {

                return n.preventDefault(), n.stopPropagation(), e.onclick instanceof Function  &&  (e.onclick(M(M({
                }, t), {
            }, {

            isWholeHouse: 1   == =  fe
        }), (function() {

        le((function(e) {

            return M(M({
            }, e), {
        }, {

        isLoading: !0
    })
})), ke({

offset: 0,
limit: 30
}).then((function(e) {

var t = e.filters,
n = e.items,
a = e.total;
le({

    filters: t,
    items: n,
    total: a,
    isLoading: !1
}), G(he())
}))
})), !1)
}(o, t, e)
}
}));
e = r  &&  r instanceof Object ? s.default.createElement(HSApp.UI.Popover.Heavy, {

    placement: r.placement,
    trigger: r.trigger,
    delay: r.delay,
    delayOpen: r.delayOpen,
    delayClose: r.delayClose,
    imageUrl: r.imageUrl,
    videoUrl: r.videoUrl,
    text: r.text,
    showBtn: r.showBtn,
    onBtnClick: r.onBtnClick,
    btnText: r.btnText,
    linkText: r.linkText,
    linkUrl: r.linkUrl
}, l) : o.name ? s.default.createElement(h.Tooltip, {

placement: "top",
title: o.name,
color: "dark",
overlayClassName: "hsc-template-room-basic-page-tooltip"
}, s.default.createElement("div", {

className: "sample-content"
}, l)) : l, a.push(e)
}, i = 0; i < n.items.length; i++) o();
return a
},
He = function(e) {

    var t = "panorama"   == =  e.imageRenderingType,
    n = t  &&  !e.image.endsWith(".front.jpg") ? e.image.replace(".jpg", ".front.jpg") : e.image;
    return n = HSApp.Util.Image.getOssImageUrlWithSize(n, 492, 276, "fill"),
    "fp"   == =  HSApp.Config.TENANT  &&  (e.payInfo = {

        needPay: 3  ! ==   e.sellType,
        paid: e.paid,
        isVip: ne
    }),
M(M({
}, u.default.getWholeProductItemTextInfo(e)), {
}, {

operations: Te(e),
isPano: t,
hasPano: e.hasPano,
imgSrc: n,
payInfo: e.payInfo
}, function(e) {

return {

    onWholeProductItemClick: function(t, n) {

        if (e) {

            var a = e.contentType  &&  e.contentType.isTypeOf(C.HSCatalog.ContentTypeEnum.FullRoom);
            if (e.contentType  &&  e.contentType.isTypeOf(C.HSCatalog.ContentTypeEnum.ModelCollocation)) return we(e, n, [], "");
            var o = a ? u.default.getTemplateDesignDetailData(e) : Promise.resolve(),
            i = u.default.getHouseDataUrl(e.id);
            return Promise.all([o, i]).then((function(t) {

                var a = t[0]  ||  [],
                o = t[1];
                we(e, n, a, o)
            }))
    }
},
onFavoriteClick: function(e) {

    var t = {

        sourceId: e.favoriteCallBackData.id,
        favoritesType: 3,
        isFavorite: e.isFavorite
    };
return e.isFavorite  ||  (t.favoritesId = e.favoriteCallBackData.favoritesId), HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Favorite).changeTemplateFavoriteStatus(t)
}
}
}(e))
},
ke = function(t) {

    if ("public_styler_template_page"   == =  e.type  ||  "enterprise_styler_template_page"   == =  e.type) {

        var n = {

            roomCategory: fe,
            name: I,
            offset: 0,
            limit: 30
        };
    return Object.assign(n, u.default.buildFiltersQueryParams(V), t),
    Promise.all([J.ProductDatabase.getProducts(n, e.queryProductApi, p.default.build), u.default.getFilterDataFromBackendOrCache(n.roomCategory)]).then((function(e) {

        var t = {
        },
    n = u.default.processFilters({

        facetResults: e[1].facetResults
    });
return e[0]  &&  Object.assign(t, M(M({
}, e[0]), {
}, {

filters: n
})), t
}))
}
if ("my_styler_template"   == =  e.type) {

    var a = {

        roomCategory: fe,
        name: I,
        offset: 0,
        limit: 30
    };
return Object.assign(a, u.default.buildFiltersQueryParams(V), t),
J.ProductDatabase.getProducts(a, e.queryProductApi, e.productBuilder).then((function(e) {

    return Object.assign(e, {

        filters: void 0
    })
}))
}
if ("model_collocation_page"   == =  e.type) {

    var o = {

        offset: 0,
        limit: 30,
        modelSelected: !0,
        modelStatus: 1,
        onlineStatus: 1,
        search: I
    },
i = HSApp.App.getApp().catalogManager;
return Object.assign(o, u.default.buildFiltersQueryParams(V), t),
Promise.all([J.ProductDatabase.getProducts(o, e.queryProductApi, v.default.build), i.getAttribute("Room Types"), i.getAttribute("Room Styles")]).then((function(e) {

    e[1].values.forEach((function(e) {

        e.name = e.value
    })), e[2].values.forEach((function(e) {

    e.name = e.value
}));
var t = {

    attributes: [e[1], e[2]]
},
n = u.default.processFilters({

    facetResults: t
});
return Object.assign(e[0], {

    items: e[0].items.filter((function(e) {

        return 1   == =  e.status
    }))
}, {

filters: n
})
}))
}
},
Ee = function() {

    if (adskUser.isLogin()) {

        var e,
        t,
        n,
        a,
        o = !(null   == =  (e = adskUser)  ||  void 0   == =  e  ||  null   == =  (e = e.memberInfo)  ||  void 0   == =  e  ||  !e.portfolioMember)  ||  !(null   == =  (t = adskUser)  ||  void 0   == =  t  ||  null   == =  (t = t.memberInfo)  ||  void 0   == =  t  ||  !t.stylerMember)  ||  !(null   == =  (n = adskUser)  ||  void 0   == =  n  ||  !n.isEnterprise  ||  null   == =  (a = adskUser)  ||  void 0   == =  a  ||  null   == =  (a = a.memberInfo)  ||  void 0   == =  a  ||  !a.validMember);
        if ("fp"   == =  HSApp.Config.TENANT  &&  !o  &&  !window.isDev) return;
        var i = "wholeHouse";
        2   == =  fe  &&  (i = "singleRoom");
        HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Autostyler).createTemplateRoom(i, (function() {

            le((function(e) {

                return M(M({
                }, e), {
            }, {

            isLoading: !0
        })
})), ke({

offset: 0,
limit: 30
}).then((function(e) {

var t = e.filters,
n = e.items,
a = e.total;
le({

    filters: t,
    items: n,
    total: a,
    isLoading: !1
}), G(he())
}))
})),
HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.AutoStyler, "my_lib_create")
} else adskUser.openLoginWindow()
},
Re = !(null   == =  (t = adskUser)  ||  void 0   == =  t  ||  null   == =  (t = t.memberInfo)  ||  void 0   == =  t  ||  !t.portfolioMember)  ||  !(null   == =  (n = adskUser)  ||  void 0   == =  n  ||  null   == =  (n = n.memberInfo)  ||  void 0   == =  n  ||  !n.stylerMember)  ||  !(null   == =  (a = adskUser)  ||  void 0   == =  a  ||  !a.isEnterprise  ||  null   == =  (o = adskUser)  ||  void 0   == =  o  ||  null   == =  (o = o.memberInfo)  ||  void 0   == =  o  ||  !o.validMember),
Ae = function() {

    if (!Re) {

        var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
        e  &&  e.showMarketModal("model_portfolio", "autostyler_my")
    }
},
Ie = I ? ResourceManager.getString("plugin_catalog_stylertemplates_noresult") : "fp"   == =  HSApp.Config.TENANT ? ResourceManager.getString("plugin_catalog_stylertemplates_nodata") : ResourceManager.getString("plugin_catalog_stylertemplates_noresult");
return s.default.createElement("div", {

    className: "hsc-template-room-basic-page-container",
    ref: Y,
    style: {

        display: be ? "none" : ""
    }
}, !k  &&  s.default.createElement("div", {

className: "special-topic-header",
ref: X
}, s.default.createElement(J.PageTitle, {

mainTitle: ResourceManager.getString("catalog_styler_room"),
secondTitle: e.subTitle,
tooltipContent: e.tooltipContent
})), !k  &&  s.default.createElement(J.IconfontView, {

showType: "hs_xian_sousuo",
customClass: "template-room-basic-search-icon",
iconOnclick: function() {

    return E(!0)
}
}), k  &&  s.default.createElement("div", {

className: "template-room-basic-list-searchbox",
ref: X
}, s.default.createElement(J.SearchBox, {

placeholder: ResourceManager.getString("catalog_styler_room"),
handleSearch: function(t) {

    z(t);
    var n = {
    };
"public_styler_template_page"   == =  e.type  ||  "enterprise_styler_template_page"   == =  e.type  ||  "my_styler_template"   == =  e.type ? n.name = t  ||  "" : "model_collocation_page"   == =  e.type  &&  (n.search = t  ||  ""), le((function(e) {

    return M(M({
    }, e), {
}, {

isLoading: !0
})
})), ke(n).then((function(e) {

var t = e.filters,
n = e.items,
a = e.total;
le({

    filters: t,
    items: n,
    total: a,
    isLoading: !1
}), G(he())
}))
},
backIconType: "delete",
notNeedAutoSuggest: !0,
notNeedHotWords: !0,
handleBack: function() {

    E(!1), V = w, z(""), T.clear(), le((function(e) {

        return M(M({
        }, e), {
    }, {

    isLoading: !0
})
})), ke({

name: ""
}).then((function(e) {

var t = e.filters,
n = e.items,
a = e.total;
le({

    filters: t,
    items: n,
    total: a,
    isLoading: !1
}), G(he())
}))
}
})), e.showTabs  &&  s.default.createElement("div", {

className: "template-room-switch-room-type",
ref: Z
}, s.default.createElement(h.Tabs, {

tabs: H,
onChange: function(e) {

    var t = 2;
    1   == =  e  &&  (t = 1), fe  ! ==   t  &&  (w.clear(), T.clear(), me(t), le((function(e) {

        return M(M({
        }, e), {
    }, {

    isLoading: !0
})
})), ke({

roomCategory: t
}).then((function(e) {

var t = e.filters,
n = e.items,
a = e.total;
le({

    filters: t,
    items: n,
    total: a,
    isLoading: !1
}), G(he())
})))
}
})), e.showCreateTemplateRoomButton  &&  "ea"  ! ==   HSApp.Config.VERSION  &&  "fp"   == =  HSApp.Config.TENANT  &&  s.default.createElement("div", {

className: "template-room-create-template-room ".concat(Re ? "" : "disabled"),
ref: K
}, s.default.createElement("div", {

className: "upload-template-room",
onClick: Ee
}, s.default.createElement(J.IconfontView, {

showType: "hs_xian_tianjia",
customClass: "icon",
customStyle: {

    fontSize: "16px"
}
}), s.default.createElement("span", {

className: "upload-text"
}, ResourceManager.getString("catalog_create_styler_room")), !Re  &&  s.default.createElement("div", {

className: "icon-wrapper",
onClick: function() {

    return Ae()
}
}, s.default.createElement("img", {

src: P,
alt: ""
}))), !Re  &&  s.default.createElement("div", {

className: "popover-styler-membership"
}, s.default.createElement("div", {

className: "popover-header-area"
}, s.default.createElement("div", {

className: "text-area"
}, ResourceManager.getString("catalog_create_styler_templates")), s.default.createElement("div", {

className: "upgrade-area"
}, s.default.createElement("span", {

onClick: function() {

    return Ae()
}
}, ResourceManager.getString("plugin_spark_pic_upgrade")))), s.default.createElement("img", {

className: "aistyler-membership-example-img",
src: x,
alt: ""
}), s.default.createElement("div", {

className: "popover-bottom-desc-area"
}, ResourceManager.getString("catalog_create_styler_templates_description")), s.default.createElement("div", {

className: "fake-expand"
}))), e.showCreateTemplateRoomButton  &&  "ea"  ! ==   HSApp.Config.VERSION  &&  "fp"  ! ==   HSApp.Config.TENANT  &&  s.default.createElement("div", {

className: "template-room-create-template-room",
ref: K
}, s.default.createElement("div", {

className: "upload-template-room",
onClick: Ee
}, s.default.createElement(J.IconfontView, {

showType: "hs_xian_tianjia",
customClass: "icon",
customStyle: {

    fontSize: "16px"
}
}), s.default.createElement("span", {

className: "upload-text"
}, ResourceManager.getString("catalog_create_styler_room")))), s.default.createElement("div", {

className: "hsc-model-container"
}, ce  &&  s.default.createElement(J.FilterContainer, {

filters: ce,
ref: $,
onFilterSearch: function(t) {

    var n = t.text  ||  "";
    z(n);
    var a = {
    };
"public_styler_template_page"   == =  e.type  ||  "enterprise_styler_template_page"   == =  e.type  ||  "my_styler_template"   == =  e.type ? a.name = n : "model_collocation_page"   == =  e.type  &&  (a.search = n), le((function(e) {

    return M(M({
    }, e), {
}, {

isLoading: !0
})
})), ke(a).then((function(e) {

var t = e.filters,
n = e.items,
a = e.total;
le({

    filters: t,
    items: n,
    total: a,
    isLoading: !1
}), G(he())
}))
},
filterMap: V,
currentConfig: {
}
}), s.default.createElement(J.InfiniteLoaderContainer, {

isLoading: se,
requestLimit: 30,
items: ue,
itemHeight: 197,
itemWidth: 244,
getData: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 1,
    t = Object.assign({
    }, {

    offset: 0,
    limit: 30
}, {

offset: 30 * (e - 1)
});
return ke(t).then((function(e) {

    if (e) return e.items
}))
},
changeHeight: function() {

    G(he())
},
containerHeight: q,
total: pe,
noResultHint: Ie,
needModelApply: "model_collocation_page"   == =  e.type
}, (function(t) {

return t.map((function(t) {

    var n = t.id;
    return s.default.createElement(d.default, (0, i.default)({

        key: n,
        type: e.type
    }, function(e) {

    var t = e.index,
    n = {

        pageNum: e.page,
        pos: t
    },
a = He(e),
o = a.title,
i = a.secondtitle,
r = a.operations,
l = a.isPano,
s = a.hasPano,
c = a.payInfo,
u = a.imgSrc,
p = a.onWholeProductItemClick,
d = a.onFavoriteClick,
g = {

    id: e.id,
    realPage: e.page,
    realIndex: t,
    data: e,
    itemPosition: n,
    title: o,
    secondtitle: i,
    operations: r,
    isPano: l,
    hasPano: s,
    imgSrc: u,
    payInfo: c,
    supportSelect: e.supportSelect,
    clickItem: p
};
if (e.showFavorite) {

    var f = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Favorite).getTemplateFavoriteId(e.id);
    g.favorite = {

        onFavoriteClick: d,
        showFavorite: !0,
        isFavorite: 1   == =  e.dataType  ||  !!f,
        favoriteCallBackData: {

            id: e.id,
            favoritesId: e.favoritesId  ||  f
        }
}
}
return M({
}, g)
}(t)))
}))
})), e.showSurvey  &&  s.default.createElement(m.default, {

showApplyEntry: e.showApplyEntry,
surveyType: e.surveyType
})))
}
}
