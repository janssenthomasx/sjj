/**
 * Module: module_363527
 * Original ID: 363527
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a,
r,
s = i(n(797560)),
l = i(n(416996)),
c = function(e, t) {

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
u = i(n(276033)),
d = n(481420),
p = n(948579),
h = n(579490),
f = i(n(753130)),
g = i(n(904624));

function m(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function v(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? m(Object(n), !0).forEach((function(t) {

        (0, s.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : m(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var y = (0, p.connect)((function(e) {

    return {

        favoriteGroups: e.groupItems
    }
}))((function(e) {

var t = e.favoriteGroups,
n = e.dispatch,
i = e.children,
o = e.showPopup,
s = e.addFav,
p = e.cancelFav,
g = e.item,
m = e.isBatchMove,
y = e.isTopicBatchMove,
b = e.idList,
_ = e.handleMove,
C = e.updateFav,
k = e.entityName,
x = e.showEditName,
S = e.type,
w = e.onSubmitCallback,
T = e.onCancelCallback,
M = e.seekId,
P = HSApp.App.getApp(),
E = (0, c.useRef)(null),
A = (0, c.useRef)(null),
H = P.pluginManager.getPlugin(HSFPConstants.PluginType.Favorite),
I = HSApp.Catalog.EventTrackManager.getInstance(),
R = HSApp.Catalog.Manager.baseApiManager.baseDataManager,
D = function(e, t, n) {

    var i = R.updateCustomFavData(e, t, n);
    H.setCustomFavData(i)
};
g  &&  g.dataId  &&  (M = g.jid);
var z = H.getFavoritesData().has(M),
F = (0, c.useState)(z),
O = (0, l.default)(F, 2),
L = O[0],
N = O[1],
B = function(e) {

    return HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, "create_favorate_folder"), n((0, h.addGroup)(e, M))
},
V = function(e) {

    return D("add", null  ==  g ? void 0 : g.dataId, null  ==  g ? void 0 : g.productType), H.addFavorite(M, void 0, e, S)
},
G = function(e, t) {

    var n = HSApp.Catalog.BaseApiManager.getInstance().baseDataManager.getTopicEACustomFavData();
    if (y) {

        var i = v({

            favoritesId: t,
            sourceIdList: b,
            type: 2
        }, n);
    return H.topicFavBatchMove(i).then((function(e) {

        return _  &&  _(), e
    })).catch((function(e) {

    _  &&  _()
}))
}
if (m) {

    var o = v({

        sourceFavoritesId: e,
        targetFavoritesId: t,
        sourceIdList: b
    }, n);
return H.updateFavorite(o).then((function(e) {

    return _  &&  _(), e
}))
}
D("update", null  ==  g ? void 0 : g.dataId, null  ==  g ? void 0 : g.productType);
var a = v({

    sourceFavoritesId: e,
    targetFavoritesId: t,
    sourceIdList: [M]
}, n);
return H.updateFavorite(a)
},
U = function() {

    r  &&  clearTimeout(r)
},
j = function() {

    a  &&  a.children.length > 0  &&  u.default.unmountComponentAtNode(a)
},
W = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : [];
    if (HSApp.Catalog.BaseApiManager.getInstance().canShowFloatView()) {

        if (!e  ||  e.length  <=  0  ||  !E.current) return null;
        a = document.querySelector(".catalogFavListPanel");
        var t = c.default.createElement("div", {

            className: "catalog-fav-panel",
            ref: A
        }, c.default.createElement(d.FavListPanel, {

        handleMouseEnter: U,
        favoriteGroups: e,
        addGroup: B,
        updateFavorite: G,
        handleAddFavorite: V,
        hasFaved: L,
        removeDom: j,
        changeViewPosition: q,
        isBatchMove: m,
        isTopicBatchMove: y
    }));
u.default.render(t, a)
}
},
q = function() {

    var e = X(E, "right");
    a.style.left = e + "px";
    var t = X(E, "top") + 15,
    n = X(A, "height"),
    i = document.documentElement.offsetHeight;
    a.style.top = t + n > i ? i - n - 86 + "px" : t + "px"
},
X = function(e, t) {

    return e  &&  e.current ? e.current.getBoundingClientRect()[t] : 0
};
return c.default.createElement("div", {

    onMouseEnter: function() {

        m  ||  (r  &&  clearTimeout(r), j(), L  &&  (D("refresh", null  ==  g ? void 0 : g.dataId, null  ==  g ? void 0 : g.productType), C ? C(g) : H.requestAllGroupItems(M).then((function(e) {

            e  &&  e[0]  &&  W(e)
        }))))
},
onMouseLeave: function() {

    r  &&  clearTimeout(r), r = window.setTimeout((function() {

        j()
    }), 1e3)
},
className: o ? "fav-popup-container" : "",
ref: E
}, i  &&  i((function() {

if (r  &&  clearTimeout(r), m  ||  y) {

    if (!b  ||  0   == =  b.length) return;
    f.default.requestAllGroupItems(M).then((function(e) {

        e  &&  e[0]  &&  W(e)
    }))
} else L ? (N(!1), p ? p(g) : function(e) {

D("delete", null  ==  g ? void 0 : g.dataId, null  ==  g ? void 0 : g.productType), H.removeFavorite(e)
}(M), j(), I.signalCatalogToLog({

logType: "favorite",
targetType: "model",
id: M,
isFav: !1
})) : (N(!0), s ? s(g) : f.default.requestAllGroupItems(M).then((function(e) {

e  &&  e[0]  &&  W(e)
})), I.signalCatalogToLog({

logType: "favorite",
targetType: "model",
id: M,
isFav: !0
}))
}), L), o  &&  c.default.createElement("div", {

className: "catalog-fav-panel"
}, c.default.createElement(d.FavListPanel, {

favoriteGroups: t,
addGroup: B,
updateFavorite: G,
handleAddFavorite: V,
hasFaved: L,
showEditName: x,
entityName: k,
showCloseBtn: !0,
removeDom: function() {

    var e = document.querySelector("#favGroup_panel_collection");
    u.default.unmountComponentAtNode(e)
},
handleUpdateEntityName: function(e) {

    return NWTK.mtop.Catalog.updateAssemblyProduct({

        data: {

            id: M,
            name: e
        }
})
},
isTopicBatchMove: y,
onSubmitCallback: w,
onCancelCallback: T
})))
}));
t.default = function(e) {

    return c.default.createElement(p.Provider, {

        store: g.default
    }, c.default.createElement(y, e))
}
}
