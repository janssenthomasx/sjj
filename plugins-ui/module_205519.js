/**
 * Module: module_205519
 * Original ID: 205519
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(796219)),
a = i(n(751224)),
r = i(n(797560)),
s = i(n(684190)),
l = i(n(999944)),
c = i(n(304883)),
u = i(n(276033)),
d = i(n(904624)),
p = i(n(530109)),
h = i(n(363527)),
f = i(n(738394)),
g = i(n(903370)),
m = i(n(471341)),
v = n(579490),
y = i(n(753130)),
b = n(500992),
_ = n(643775);

function C(e, t) {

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

function k(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? C(Object(n), !0).forEach((function(t) {

        (0, r.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : C(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var x = 1e3;
t.default = function() {

    return (0, l.default)((function e() {

        (0, s.default)(this, e)
    }), [{

        key: "init",
        value: function(e) {

            var t = e.dependencies["hsw.plugin.signin.Plugin"];
            this.signinPlugin = t, this.favoritesData = new Set, this.favoritesTopicData = new Set, this.favoritesTopicFolderId = "", this._promiseGetFavoriteIds = void 0, this._promiseGetFavoritesByUser = void 0, this._oldConfig = {
            }, this.signalHook = new HSCore.Util.SignalHook(this), this._favoriteInit(), this._listenGroupPanelHide(), $("#plugin-container").append('<div id="favGroup_panel_collection"></div>'), this._templateFavoriteMap = new Map, this.favContainer = h.default, this.favTopicContainer = f.default, this.favGroupContainer = g.default, this.appCatalogApiManager = HSApp.Catalog.BaseApiManager.getInstance(), this.allMerchantFavIds = [], this.isMerchantFavIdsInitialized = !1, this.customFavData = {
        }, this.uploader = new _.Uploader
}
}, {

key: "getOriginGroupData",
value: function() {

    d.default.dispatch((0, v.getAllGroupItems)())
}
}, {

key: "_favoriteInit",
value: function() {

    var e = this;
    this.signinPlugin.signals.signalSignoutSucceeded.listen((function() {

        e.favoritesData.clear(), e.favoritesTopicData.clear(), e._promiseGetFavoriteIds = void 0, e._promiseGetFavoritesByUser = void 0, e.resetTemplateFavoriteMap()
    })), this.signinPlugin.signals.signalSigninSucceeded.listen((function() {

    e.getOriginGroupData(), e.getFavoriteIds(), e.getFavoriteTopicIds()
})), this.signalHook.listen(HSApp.Catalog.CatalogSignalManager.getInstance().signalUpdateFavIdList, (function(t) {

e.getFavoriteIds(t, !0)
}))
}
}, {

key: "getStore",
value: function() {

    return d.default
}
}, {

key: "getGroupPanel",
value: function() {

    return p.default
}
}, {

key: "getGroupListPanel",
value: function() {

    return m.default
}
}, {

key: "getFavoriteIds",
value: function(e, t) {

    var n = this;
    if (!adskUser.sid) return Promise.resolve("no session found!");
    if (this._promiseGetFavoriteIds  &&  !t) return this._promiseGetFavoriteIds;
    t  &&  this.favoritesData.clear();
    var i = e ? e.data : this.customFavData;
    return this._promiseGetFavoriteIds = HSApp.Io.Request.Favorites  &&  HSApp.Io.Request.Favorites.getFavoriteIds(i).then((function(e) {

        var t = e.items;
        if (t)
        for (var i = 0; i < t.length; i++) n.favoritesData.add(t[i]);
        return e
    })).catch((function(e) {

    return n._promiseGetFavoriteIds = void 0, Promise.resolve(e)
})), this._promiseGetFavoriteIds
}
}, {

key: "getFavoriteTopicIds",
value: function() {

    var e = this;
    if (!adskUser.sid) return Promise.resolve("no session found!");
    this.favoritesTopicFolderId  ||  this.getFavoriteTopicFolderId().then((function(t) {

        return e.getFavTopidIds(t)
    })).catch((function(e) {
}))
}
}, {

key: "getFavTopidIds",
value: function(e) {

    var t = this;
    if (this._promiseGetFavoriteTopicIds) return this._promiseGetFavoriteTopicIds;
    var n = this;
    return this._promiseGetFavoriteTopicIds = NWTK.mtop.Catalog.getFavTopicIdList({

        data: {

            pageNum: 1,
            limit: 30,
            favoritesId: e
        }
}).then((function(e) {

var t, i = null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.items;
if (i)
for (var o = 0; o < i.length; o++) n.favoritesTopicData.add(i[o]);
return e
})).catch((function(e) {

return t._promiseGetFavoriteTopicIds = void 0, Promise.resolve(e)
})), this._promiseGetFavoriteTopicIds
}
}, {

key: "getFavoriteTopicFolderId",
value: function() {

    var e = this;
    return adskUser.sid ? (this._promiseGetFavoritesTopicFolderId  ||  (this._promiseGetFavoritesTopicFolderId = NWTK.mtop.Catalog.getFavTopicFolderId({

        data: {

            favoritesType: 4
        }
}).then((function(t) {

var n, i = null  ==  t  ||  null   == =  (n = t.data)  ||  void 0   == =  n ? void 0 : n.result;
return i  &&  i[0]  &&  i[0].favoritesId ? (e.favoritesTopicFolderId = i[0].favoritesId, e.favoritesTopicFolderId) : Promise.reject()
})).catch((function(t) {

return e._promiseGetFavoritesTopicFolderId = void 0, Promise.resolve(t)
}))), this._promiseGetFavoritesTopicFolderId) : Promise.resolve("no session found!")
}
}, {

key: "getFavoritesByUser",
value: function() {

    var e = this;
    return adskUser.sid ? (this._promiseGetFavoritesByUser  ||  (this._promiseGetFavoritesByUser = HSApp.Io.Request.Favorites.getFavoriteProducts().then((function(e) {

        return e
    })).catch((function(t) {

    return e._promiseGetFavoritesByUser = void 0, Promise.resolve(t)
}))), this._promiseGetFavoritesByUser) : Promise.resolve("no session found!")
}
}, {

key: "addFavorite",
value: function(e, t, n, i) {

    var o = this;
    return e ? (this.favoritesData.add(e), HSApp.Io.Request.Favorites.addFavorite(k({

        seekId: e,
        fid: n,
        type: i
    }, this.customFavData)).then((function(t) {

    if (!t) throw new Error("error result");
    return !t.error  &&  t.d, HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, "plugin_favoritelist_add_event", {

        label: e,
        GUID: e
    }), HSApp.App.getApp().userTrackLogger.push("favoriteList.addFavorite", {

    description: "收藏模型",
    activeSection: HSApp.Util.EventGroupEnum.Leftmenu,
    clicksRatio: {

        id: e,
        name: e,
        subItem: {

            id: i ? "ModelMaterial" : "Model",
            name: i ? "ModelMaterial" : "Model"
        }
}
}), o.favoritesData
})).catch((function(t) {

return o.favoritesData.delete(e), t
}))) : Promise.resolve("no session or seekId found!")
}
}, {

key: "addFavoritesTopic",
value: function(e) {

    var t = this;
    return e ? (this.favoritesTopicData.add(e.toString()), NWTK.mtop.Catalog.addFavoriteTopic({

        data: {

            sourceId: e,
            favoritesType: 4,
            favoritesId: this.favoritesTopicFolderId
        }
}).then((function(e) {

return e  &&  e.ret[0].includes("SUCCESS") ? e : Promise.reject()
})).catch((function(n) {

return t.favoritesTopicData.delete(e.toString()), Promise.reject(n)
}))) : Promise.resolve("no session or seekId found!")
}
}, {

key: "deleteFavoritesTopic",
value: function(e) {

    var t = this,
    n = e.sourceId,
    i = void 0   == =  n ? "" : n,
    o = e.favoritesType,
    a = void 0   == =  o ? 4 : o;
    return i ? (this.favoritesTopicData.delete(i.toString()), NWTK.mtop.Catalog.deleteFavoriteTopic({

        data: {

            sourceId: i,
            favoritesType: a,
            favoritesId: this.favoritesTopicFolderId
        }
}).then((function(e) {

return e  &&  e.ret[0].includes("SUCCESS") ? e : Promise.reject()
})).catch((function(e) {

return t.favoritesTopicData.add(i.toString()), Promise.reject(e)
}))) : Promise.resolve("no session or seekId found!")
}
}, {

key: "requestAllGroupItems",
value: function(e) {

    return y.default.requestAllGroupItems(e)
}
}, {

key: "removeFavorite",
value: function(e) {

    var t = this;
    return e ? HSApp.Io.Request.Favorites.deleteFavorite(k({

        seekId: e
    }, this.customFavData)).then((function(n) {

    return n ? (t.favoritesData.delete(e), Promise.resolve(t.favoritesData)) : Promise.reject("error result")
})).then((function(e) {

return LiveHint.show(ResourceManager.getString("merchant_fav_cancel_success"), 3e3, void 0, {

    status: LiveHint.statusEnum.completed
}), e
})).catch((function(e) {

return LiveHint.show(ResourceManager.getString("merchant_fav_cancel_fail"), 3e3, void 0, {

    status: LiveHint.statusEnum.warning
}), e
})) : Promise.resolve("no session or seekId found!")
}
}, {

key: "updateFavorite",
value: function(e) {

    return HSApp.Io.Request.Favorites.updateFavorite(e)
}
}, {

key: "topicFavBatchMove",
value: function(e) {

    var t = this;
    return (null  ==  e ? void 0 : e.sourceIdList)  &&  (null  ==  e  ||  e.sourceIdList.map((function(e) {

        t.favoritesData.add(e)
    }))), HSApp.Io.Request.Favorites.topicFavBatchMove(e)
}
}, {

key: "showPopupGroupPanel",
value: function(e, t, n, i) {

    HSApp.App.getApp().cmdManager.cancel();
    var o = document.querySelector("#favGroup_panel_collection");
    return new Promise((function(a, r) {

        if (!o) return r("cannot find dom to show dialog");
        u.default.render(c.default.createElement(h.default, {

            className: "fav-popup-container",
            showPopup: !0,
            seekId: e,
            entityName: n,
            showEditName: t,
            type: i,
            onSubmitCallback: function(e) {

                return a({

                    status: "success",
                    data: e
                })
        },
    onCancelCallback: function(e) {

        return r(e)
    }
}), o)
}))
}
}, {

key: "hiddenPopupGroupPanel",
value: function() {

    var e = document.querySelector("#favGroup_panel_collection");
    u.default.unmountComponentAtNode(e)
}
}, {

key: "checkIfRepeatConfig",
value: function(e) {

    var t = this,
    n = Object.keys(e).every((function(n, i) {

        return t._oldConfig[n]   == =  e[n]
    }));
return Object.assign(this._oldConfig, e), n
}
}, {

key: "cleanup",
value: function() {

    this.signalHook.unlistenAll()
}
}, {

key: "_listenGroupPanelHide",
value: function() {

    var e = this;
    this.signalHook.listen(y.default.signalHiddenGroupPanel, (function(t) {

        var n = !1;
        e.favoritesData.has(t.data.seekId)  ||  (n = !0), e.checkIfRepeatConfig(t.data)  &&  !n  ||  e.addFavorite(t.data.seekId, t.data.categoryId, t.data.itemId).then((function() {

            var t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog);
            n  &&  t.toggleFavTip(n), e.hiddenPopupGroupPanel()
        }))
}))
}
}, {

key: "addTemplateFavorite",
value: function(e) {

    var t = this,
    n = e.sourceId,
    i = e.favoritesType;
    return NWTK.mtop.TemplateRoom.templateFavoriteAdd({

        data: {

            sourceId: n,
            favoritesType: i
        }
}).then((function(e) {

return e  &&  e.ret[0].includes("SUCCESS")  &&  e.data  &&  e.data.favoritesId ? (t._templateFavoriteMap.set(n, {

    favoritesId: e.data.favoritesId
}), k({

isSucceed: !0
}, e)) : Promise.reject()
})).catch((function(e) {

return {

    isSucceed: !1
}
}))
}
}, {

key: "removeTemplateFavorite",
value: function(e) {

    var t = this,
    n = e.sourceId,
    i = e.favoritesType,
    o = e.favoritesId;
    return !o  &&  this._templateFavoriteMap.has(e.sourceId)  &&  (o = this._templateFavoriteMap.get(e.sourceId).favoritesId), NWTK.mtop.TemplateRoom.templateFavoriteCancel({

        data: {

            sourceId: n,
            favoritesType: i,
            favoritesId: o
        }
}).then((function(n) {

return n  &&  n.ret[0].includes("SUCCESS") ? (t._templateFavoriteMap.delete(e.sourceId), k({

    isSucceed: !0
}, n)) : Promise.reject()
})).catch((function(e) {

return {

    isSucceed: !1
}
}))
}
}, {

key: "resetTemplateFavoriteMap",
value: function() {

    this._templateFavoriteMap.clear()
}
}, {

key: "changeTemplateFavoriteStatus",
value: function(e) {

    return HSApp.App.getApp().userTrackLogger.push("favorite.TemplateDesign", {

        description: "".concat(e.isFavorite ? "添加收藏样本间" : "取消收藏样本间"),
        argInfo: {

            data: e
        },
    group: HSFPConstants.LogGroupTypes.TemplateDesign
}), e.isFavorite ? this.addTemplateFavorite(e).then((function(e) {

return e.isSucceed ? {

    isSucceed: !0
} : (LiveHint.show(ResourceManager.getString("auto_styler_add_favorite_fail"), 5e3, null, {

status: LiveHint.statusEnum.warning,
canclose: !0
}), {

isSucceed: !1
})
})) : this.removeTemplateFavorite(e).then((function(e) {

return e.isSucceed ? {

    isSucceed: !0
} : (LiveHint.show(ResourceManager.getString("auto_styler_cancel_favorite_fail"), 5e3, null, {

status: LiveHint.statusEnum.warning,
canclose: !0
}), {

isSucceed: !1
})
}))
}
}, {

key: "getTemplateFavoriteId",
value: function(e) {

    return this._templateFavoriteMap.get(e)  &&  this._templateFavoriteMap.get(e).favoritesId
}
}, {

key: "initMerchantFavIds",
value: function() {

    var e = this;
    this.isMerchantFavIdsInitialized  ||  this.getFavIds().then((function(t) {

        e.isMerchantFavIdsInitialized = !0, e.allMerchantFavIds = t  ||  []
    }))
}
}, {

key: "getFavIds",
value: function() {

    var e = this;
    return this.appCatalogApiManager.dataManager.getMyMerchantFolderId({

        data: {

            whetherDefault: 0
        }
}).then((function(t) {

var n = [];
return t  &&  (n = e.fetchAllFavIds(t)), n
}))
}
}, {

key: "fetchAllFavIds",
value: function(e) {

    var t = this,
    n = {

        favoritesId: e,
        pageNum: 1,
        limit: x
    };
return this.appCatalogApiManager.dataManager.fetchFavMerchantIds({

    data: n
}).then(function() {

var n = (0, a.default)(o.default.mark((function n(i) {

    var a, r, s, l, c;
    return o.default.wrap((function(n) {

        for (;;) switch (n.prev = n.next) {

            case 0:
            if (!(i  &&  i.model  &&  i.model.items  &&  i.model.total)) {

                n.next = 1;
                break
            }
        if (a = i.model.items, r = i.model.total, s = r / x + 1, r  &&  s)
        for (l = 2; l  <=  s; l++) c = {

            favoritesId: e,
            pageNum: l,
            limit: x
        }, t.appCatalogApiManager.dataManager.fetchFavMerchantIds({

        data: c
    }).then((function(e) {

    a.concat(e.model.items)
}));
return n.abrupt("return", a);
case 1:
return n.abrupt("return", []);
case 2:
case "end":
return n.stop()
}
}), n)
})));
return function(e) {

    return n.apply(this, arguments)
}
}())
}
}, {

key: "handleMerchantFav",
value: function(e, t, n) {

    var i, o = this;
    if (t) this.appCatalogApiManager.dataManager.getMyMerchantFolderId({

        data: {

            whetherDefault: 0
        }
}).then((function(t) {

if (t) {

    var n = {

        favoritesId: t,
        shopId: e
    };
o.appCatalogApiManager.dataManager.cancelFavMerchant({

    data: n
}).then((function() {

b.Message.success("".concat(ResourceManager.getString("merchant_fav_cancel_success")));
var t = o.allMerchantFavIds.findIndex((function(t) {

    return t   == =  e
}));
- 1  ! ==   t  &&  o.allMerchantFavIds.splice(t, 1)
}))
}
}));
else {

    var a = {

        shopId: e
    };
this.appCatalogApiManager.dataManager.addFavoriteMerchant({

    data: a
}).then((function() {

b.Message.success("".concat(ResourceManager.getString("merchant_fav_success"))), o.allMerchantFavIds.push(e)
}))
}
var r = HSApp.Catalog.EventTrackManager.getInstance();
null  ==  r  ||  null   == =  (i = r.signalCatalogToLog)  ||  void 0   == =  i  ||  i.call(r, {

    logType: "favorite",
    targetType: "merchant",
    area: n,
    id: e,
    isFav: !t
})
}
}, {

key: "setCustomFavData",
value: function(e) {

    e  &&  (this.customFavData = e)
}
}, {

key: "getCustomFavData",
value: function() {

    return this.customData
}
}, {

key: "uploaderModelWithMaterial",
value: function(e) {

    var t = this;
    this.uploader.createModel(e).then((function(e) {

        t.showPopupGroupPanel(e, void 0, void 0, "replaceMaterial")
    })).catch((function(e) {
}))
}
}])
}()
}
