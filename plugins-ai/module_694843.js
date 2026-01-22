/**
 * Module: module_694843
 * Original ID: 694843
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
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
l = a(n(730120)),
s = a(n(17393)),
c = a(n(19867)),
u = a(n(523284)),
p = n(645587);
t.default = function(e) {

    var t = (0, r.useState)(e.type),
    n = (0, i.default)(t, 2),
    a = n[0],
    o = n[1],
    d = (0, r.useState)(null),
    g = (0, i.default)(d, 2),
    f = g[0],
    m = g[1],
    h = (0, r.useState)(""),
    y = (0, i.default)(h, 2),
    v = y[0],
    C = y[1];
    (0, r.useEffect)((function() {

        o(e.type), "public_styler_template_page"   == =  e.type  &&  HSApp.App.getApp().userTrackLogger.push("catalog.styler_room", {

            activeSection: "styler_room",
            activeSectionName: "点击模型搭配",
            description: "速搭",
            clicksRatio: {

                id: "public_styler_template",
                name: "点击模型搭配"
            }
    })
}), [e.type]);
var _ = (0, r.useState)({

    name: "",
    image: "",
    models: [],
    roomTypeName: ""
}),
S = (0, i.default)(_, 2),
b = S[0],
M = S[1],
P = function(e) {

    C(e ? a : ""),
    m(e)
};
if (f  &&  a   == =  v) return r.default.createElement(p.ImageSearchPage, {

    imgData: f,
    onBack: function() {

        P("")
    }
});
if ("my_styler_template"   == =  a) {

    return r.default.createElement(l.default, {

        type: "my_styler_template",
        key: "my_styler_template",
        subTitle: ResourceManager.getString("new_category_styler_my"),
        queryProductApi: c.default.getMyStylerProduct,
        showTabs: !0,
        showCreateTemplateRoomButton: !0,
        productBuilder: function(e) {

            return e.isUserUpload = !0, u.default.build(e)
        },
    toggleImagePage: P
})
}
return "model_collocation_product_page"   == =  a ? r.default.createElement(s.default, {

    data: b,
    onSwitchPage: function() {

        o("model_collocation_page")
    }
}) : "enterprise_styler_template_page"   == =  a ? r.default.createElement(l.default, {

type: "enterprise_styler_template_page",
key: "enterprise_styler_template_page",
subTitle: ResourceManager.getString("new_category_styler_merchant"),
queryProductApi: c.default.getMerchentPublicStylerProduct,
showTabs: !0,
toggleImagePage: P
}) : "model_collocation_page"   == =  a ? r.default.createElement(l.default, {

type: "model_collocation_page",
key: "model_collocation_page",
subTitle: ResourceManager.getString("new_category_styler_model"),
onSwitchPage: function(e) {

    M(e), o("model_collocation_product_page")
},
queryProductApi: c.default.getModelChannelSearch,
showTabs: !1,
toggleImagePage: P
}) : r.default.createElement(l.default, {

type: "public_styler_template_page",
key: "public_styler_template_page",
subTitle: ResourceManager.getString("new_category_styler_public"),
queryProductApi: c.default.getPublicTemplateRoom,
showTabs: !0,
tooltipContent: "fp"   == =  HSApp.Config.TENANT ? {

    icon: "hs_shuxingmianban_xiangqing",
    iconHover: "hs_shuxingmianban_xiangqinghover",
    tooltipTitle: ResourceManager.getString("catalog_autostyler_pageheader_tips")
} : void 0,
showSurvey: "fp"   == =  HSApp.Config.TENANT,
surveyType: "autoStyler",
showApplyEntry: !1,
toggleImagePage: P
})
}
}
