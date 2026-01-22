/**
 * Module: module_236091
 * Original ID: 236091
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.recognizeImage = t.inspirationImageSearch = t.getInspirationImageRecognizeCategory = t.getData = void 0;
var o = a(n(564678)),
i = n(528656),
r = (t.getData = function(e) {

    var t = HSApp.Catalog.Manager.getHSCatalogLib(),
    n = new o.default,
    a = n.productBuilder.bind(n),
    r = (0, i.v4)();
    return Object.assign(e, {

        requestId: r,
        limit: 150
    }), t.ProductDatabase.getProducts(e, l, a)
}, function(e, t, n) {

return e(t, n).then((function(e) {

    var t = e.data;
    return e  &&  e.ret  &&  e.ret[0]  &&  e.ret[0].includes("SUCCESS")  &&  t ? t : Promise.reject(e)
})).catch((function(e) {

return Promise.reject(e)
}))
}),
l = t.inspirationImageSearch = function(e) {

    var t = {

        imgUrl: e.imgUrl,
        category: e.category,
        boxStr: e.boxStr,
        requestId: e.requestId
    };
return r(NWTK.mtop.Catalog.InspirationImageSearch, {

    data: t
})
};
t.getInspirationImageRecognizeCategory = function() {

    return r(NWTK.mtop.Catalog.getInspirationImageRecognizeCategory)
},
t.recognizeImage = function(e) {

    return r(NWTK.mtop.Catalog.InspirationImageRecognize, {

        data: {

            imgUrl: e
        }
})
}
}
