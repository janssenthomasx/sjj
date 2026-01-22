/**
 * Module: module_336850
 * Original ID: 336850
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(564678));
(t.default = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e)
    }), null, [{

        key: "searchTopicList",
        value: function(e) {

            return this.dataManager.searchTopicList(e)
        }
}, {

key: "getActivityCategories",
value: function(e) {

    return this.dataManager.getActivityCategories(e).then((function(e) {

        return e.result.map((function(e) {

            return e.categories = [], e
        }))
}))
}
}, {

key: "getCategories",
value: function(e) {

    var t = this;
    return this.dataManager.getCatalogPool(e).then((function(e) {

        return e.categories.forEach((function(e) {

            e.categories  &&  e.categories.length > 0  &&  e.categories.forEach((function(e) {

                t.initCategoryTypes(e)
            }))
    })), e
}))
}
}, {

key: "initCategoryTypes",
value: function(e) {

    var t = this;
    e.categoryTypes = [];
    var n = e.categories;
    n  &&  n.forEach((function(e) {

        t.initCategoryTypes(e)
    }))
}
}, {

key: "searchProducts",
value: function(e) {

    HSApp.Catalog, HSApp.Catalog.BaseApiManager.getInstance();
    var t = HSApp.Catalog.BaseApiManager.getInstance();
    return t.dataManager.searchProducts(e), t.dataManager.searchProducts(e)
}
}, {

key: "searchActivities",
value: function(e) {

    HSApp.Catalog, HSApp.Catalog.BaseApiManager.getInstance();
    var t = HSApp.Catalog.BaseApiManager.getInstance();
    return t.dataManager.searchActivities(e), t.dataManager.searchActivities(e)
}
}, {

key: "searchModelTopics",
value: function(e) {

    return this.dataManager.searchModelTopics(e)
}
}, {

key: "getPaidPackageList",
value: function(e) {

    return this.dataManager.getPaidPackageList(e)
}
}])
}()).dataManager = new r.default
}
