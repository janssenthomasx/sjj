/**
 * Module: module_169096
 * Original ID: 169096
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var n = {

    getCategories: function(e) {

        var t = {

            tenant: "ezhome",
            lang: "zh_CN",
            sort: "rank",
            order: "desc",
            offset: 0,
            limit: 30,
            status: 1,
            attributeIds: "dbd9b78c-fbae-4931-ac30-ff218059b3c6_44dbc810-eaa0-40c1-9223-b6b9a8d5a1a2",
            brandsIds: e   == =  BrandIdEnum.Zhibang ? "37478a77-5390-46ab-b703-5992ff57b4b2" : "brand-generic"
        },
    n = HSApp.Util.Url.getQueryStrings();
    return n.env  &&  Object.assign(t, {

        env: n.env
    }),
NWTK.mtop.Search.searchModel({

    data: t
}).then((function(e) {

var t = e.data;
return e  &&  e.ret[0].includes("SUCCESS") ? t : Promise.reject(e)
})).catch((function(e) {
}))
},
getProduct: function(e) {

    return HSCatalog.Manager.instance().getProductBySeekId(e)
},
getUserCategories: function() {

    return NWTK.api.catalog.getMiniProductsForMe("b8dc6fff-1b49-429f-a08c-bbc197c26f66", 0, 40)
},
getSampleCabinetsInDetail: function(e) {

    return new Promise((function(t, a) {

        n.getCategories(e).then((function(e) {

            var t = e.items.filter((function(e) {

                return e.id
            })).map((function(e) {

            return e.id
        }));
    return {

        categories: e,
        products: t
    }
})).then((function(e) {

HSApp.App.getApp().catalogManager.getProductsBySeekIds(e.products).then((function(n) {

    Object.keys(n).forEach((function(t) {

        var a = e.categories.items.find((function(e) {

            return e.id   == =  t
        }));
    if (a) {

        var o = n[t];
        a.cabinetDetail = o
    }
})), t(e.categories)
}))
})).catch((function(e) {

a(e)
}))
}))
},
getUserCabinetsInDetail: function() {

    return new Promise((function(e, t) {

        n.getUserCategories().then((function(e) {

            var t = e.items.filter((function(e) {

                return e.id
            })).map((function(e) {

            return e.id
        }));
    return {

        categories: e,
        products: t
    }
})).then((function(t) {

HSApp.App.getApp().catalogManager.getProductsBySeekIds(t.products).then((function(n) {

    Object.keys(n).forEach((function(e) {

        var a = t.categories.items.find((function(t) {

            return t.id   == =  e
        }));
    if (a) {

        var o = n[e];
        a.cabinetDetail = o
    }
})), e(t.categories)
}))
})).catch((function(e) {

t(e)
}))
}))
},
delUserStyle: function(e) {

    var t = {

        productId: e
    };
return NWTK.mtop.Catalog.delete({

    data: t
}).then((function(e) {

var t = e.data;
return e  &&  e.ret[0].includes("SUCCESS")  &&  t  &&  t.result ? t.result : Promise.reject(t)
})).catch((function(e) {

return Promise.reject(e)
}))
},
getStylesBySeekIds: function(e) {

    var t = HSApp.App.getApp().catalogManager,
    n = e.filter((function(e) {

        return e.categoryId  &&  e.value
    })).map((function(e) {

    return e.value
}));
return t.getProductsBySeekIds(n, !0).then((function(t) {

    e.forEach((function(e) {

        e.meta = t[e.value]
    }))
})).catch((function(e) {

e.stack
}))
},
getUserDefaultBrand: function(e) {

    return Promise.resolve("shejijia")
},
setUserDefaultBrand: function(e, t) {

    return Promise.resolve(!0)
},
getProductsByTag: function(e) {

    var t = {

        tenant: "ezhome",
        lang: "zh_CN",
        sort: "rank",
        order: "desc",
        offset: 0,
        limit: 30,
        status: 1,
        treeId: "front-category-root-ezhome",
        attributeIds: "attr-product-tags_".concat(e)
    },
n = HSApp.Util.Url.getQueryStrings();
return n.env  &&  Object.assign(t, {

    env: n.env
}),
NWTK.mtop.Search.searchModel({

    data: t
}).then((function(e) {

var t = e.data;
return e  &&  e.ret[0].includes("SUCCESS") ? t : Promise.reject(e)
})).catch((function(e) {
}))
}
};
t.default = n
}
