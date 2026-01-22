/**
 * Module: module_738394
 * Original ID: 738394
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(416996)),
r = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? i : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(304883)),
s = n(948579),
l = i(n(189947)),
c = i(n(904624)),
u = n(500992);
var d = (0, s.connect)((function(e) {

    return {

        favoriteGroups: e.groupItems
    }
}))((function(e) {

var t = e.item,
n = e.isShowLabel,
i = void 0   == =  n  ||  n,
o = e.className,
s = e.isHover,
c = void 0  ! ==   s  &&  s,
d = e.isShowHover,
p = void 0  ! ==   d  &&  d,
h = e.succeededTitle,
f = void 0   == =  h ? "" : h,
g = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Favorite),
m = (null  ==  t ? void 0 : t.poolId)  &&  (null  ==  t ? void 0 : t.poolId.toString()),
v = g.getFavoritesTopicData().has(m)  ||  !1,
y = (0, r.useState)(v),
b = (0, a.default)(y, 2),
_ = b[0],
C = b[1];
(0, r.useEffect)((function() {

    var e = g.getFavoritesTopicData().has(m)  ||  !1;
    C(e)
}), [t]);
var k = {

    color: _ ? "#FFB739" : "#9B9FAB",
    fontSize: "14px"
},
x = _ ? ResourceManager.getString("catalog_topic_isFav_tooltip") : ResourceManager.getString("catalog_topic_unFav_tooltip"),
S = _ ? ResourceManager.getString("catalog_topic_isfav_icon_text") : ResourceManager.getString("catalog_topic_unfav_icon_text");
return p  &&  !c ? null : r.default.createElement(u.Tooltip, {

    title: x,
    placement: "top",
    color: "dark"
}, r.default.createElement("div", {

className: "".concat(o, " special-topic-model-fav"),
onClick: function() {

    _ ? g.deleteFavoritesTopic({

        sourceId: t.poolId,
        favoritesType: 4
    }).then((function(e) {

    C(!_)
})).catch((function(e) {
})) : g.addFavoritesTopic(t.poolId).then((function(e) {

e  &&  (C(!_), u.Message.success(f))
})).catch((function(e) {
}))
}
}, r.default.createElement(l.default.IconfontView, {

showType: "hs_mian_shoucang",
customStyle: k,
hoverColor: _ ? "#FFB739" : "#60646f"
}), i  &&  r.default.createElement("span", {

className: "fav-text"
}, S)))
}));
t.default = function(e) {

    return r.default.createElement(s.Provider, {

        store: c.default
    }, r.default.createElement(d, e))
}
}
