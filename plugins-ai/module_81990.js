/**
 * Module: module_81990
 * Original ID: 81990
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
l = n(500992),
s = a(n(189947)),
c = a(n(414793));
var u = function(e) {

    return e.designType = "1",
    e.cityType = "2",
    e
}(u  ||  {
});
t.default = function(e) {

    var t = e.item,
    n = e.topicType,
    a = e.specialTopicModelClick,
    o = e.stylerMember,
    p = (0, r.useState)(!1),
    d = (0, i.default)(p, 2),
    g = d[0],
    f = d[1],
    m = t.saleInfo,
    h = 1   == =  (null  ==  m ? void 0 : m.paid),
    y = m  &&  [1,
        2].includes(null  ==  m ? void 0 : m.sale),
    v = m  &&  4   == =  m.sale,
    C = {

        right: v  ||  !o  &&  y  &&  !h ? "24px" : "5px",
        fontSize: "12px"
    },
_ = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Favorite).favTopicContainer;
return r.default.createElement("div", {

    className: "special-topic-list-fav-wrapper",
    onMouseEnter: function() {

        f(!0)
    },
onMouseLeave: function() {

    f(!1)
}
}, r.default.createElement("img", {

className: "img-cover",
src: "fp"   == =  HSApp.Config.TENANT ? t.coverUrl : t.attributes.COVER  ||  c.default,
onClick: function() {

    return function(e) {

        var t = e.name,
        o = Object.assign(e, {

            topicType: n
        });
    "fp"   == =  HSApp.Config.TENANT  &&  (o = Object.assign(e, {

        poolId: e.id
    }));
var i = HSApp.Util.EventTrack.instance();
"fp"   == =  HSApp.Config.TENANT ? i.track(HSApp.Util.EventGroupEnum.ModelChannel, "list_click_event", {

    pool_id: e.id
}) : i.track(HSApp.Util.EventGroupEnum.Catalog, "open_model_column_event", {

sColumnNo: t
}), a(o)
}(t)
}
}), t.poolTrendTag  &&  r.default.createElement("span", {

className: "new",
style: C
}, t.poolTrendTag), v  &&  r.default.createElement(s.default.IconfontView, {

customClass: "icon-styler",
showType: "juxing",
customStyle: {

    fontSize: "20px"
}
}), !v  &&  !o  &&  y  &&  !h  &&  r.default.createElement(l.IconfontView, {

customClass: "icon-styler",
showType: "hs_zhanshi_styler",
customStyle: {

    fontSize: "20px",
    opacity: .8
}
}), "fp"  ! ==   HSApp.Config.TENANT  &&  n   == =  u.designType ? r.default.createElement(_, {

succeededTitle: ResourceManager.getString("catalog_model_topic_fav-popup-title"),
item: t,
isShowLabel: !1,
isHover: g,
isShowHover: !0,
className: "special-topic-list-fav-icon"
}) : null)
}
}
