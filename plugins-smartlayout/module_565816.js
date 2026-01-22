/**
 * Module: module_565816
 * Original ID: 565816
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(325289)),
l = o(n(189947));
t.default = function() {

    return (0, i.default)((function e() {

        (0, a.default)(this, e), this.storage = void 0, this.builder = void 0, this.defaultLimit = void 0, this.pending = void 0, this.currentEnv = void 0, this.processFilters = function(e) {

            var t = e.facetResults;
            return t  &&  t.CategoryLevelTwoEnhance ? t.CategoryLevelTwoEnhance : []
        }, this.storage = new Map, this.builder = HSApp.Catalog.ProductBuilder.getInstance(), this.pending = !1, this.defaultLimit = 6, this.currentEnv = this.getCurrentEnv()
}), [{

    key: "getRecommendStorage",
    value: function(e) {

        var t = this.getKey(e);
        return this.storage.get(t)
    }
}, {

key: "setRecommendStorage",
value: function(e, t) {

    var n = this.getKey(e),
    o = this.getRecommendStorage(e);
    o ? o.items = o.items.concat(t.items) : o = t, t.hasGetAllItems  &&  (o.hasGetAllItems = !0), o.offset = e.offset, o.limit = e.limit, this.storage.set(n, o)
}
}, {

key: "getKey",
value: function(e) {

    var t = {

        designId: e.designId,
        otherModelIds: e.otherModelIds,
        roomsAttribute: e.roomsAttribute,
        selectedModelId: e.selectedModelId
    },
n = JSON.stringify(t);
return n.split("").reduce((function(e, t) {

    return (e = (e << 5) - e + t.charCodeAt(0)) & e
}), 0)
}
}, {

key: "getCurrentEnv",
value: function() {

    var e = HSApp.Util.Url.getQueryStrings().env;
    return e  ||  "shejijia"
}
}, {

key: "getList",
value: function(e) {

    return NWTK.mtop.Search.searchModelRecommend({

        data: e
    }).then((function(e) {

    return e  &&  e.data
}))
}
}, {

key: "getData",
value: function(e) {

    var t = e;
    t.limit = 36, t.offset = 0;
    var n = r.default.uuid();
    return t.requestId = n, l.default.ProductDatabase.getProducts(t, this.getList, null, this.processFilters)
}
}, {

key: "getProductData",
value: function(e) {

    var t = this,
    n = this.getRecommendStorage(e);
    if (n) return Promise.resolve(n);
    var o = r.default.uuid();
    return e.requestId = o, this.getData(e).then((function(n) {

        var a = n.items  ||  [];
        if (n  &&  n.items  &&  a.length) {

            var i = a.map((function(e) {

                return e.id
            }));
        HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Recommendation, "plugin_right_propertybar_model_event", {

            uid: adskUser.uid,
            pageSize: 6,
            requestId: o,
            modelId: e.selectedModelId,
            productList: i,
            env: t.currentEnv,
            timestamp: Date.now()
        })
}
return n
}))
}
}])
}()
}
