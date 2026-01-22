/**
 * Module: module_518932
 * Original ID: 518932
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
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(325289)),
u = n(635589),
p = a(n(363873));

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.default = function(e) {

    function t() {

        return (0, o.default)(this, t),
        d(this, t)
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_toProductMini",
        value: function(e) {

            var t = e.otherInfo  &&  e.otherInfo.canCustomized  &&  "attr-can-customized-value-yes"   == =  e.otherInfo.canCustomized,
            n = new u.HSCatalog.ContentType(e.contentType),
            a = u.HSCatalog.Util.getProductType(e, n);
            return n.isTypeOf(u.HSCatalog.ContentTypeEnum.Unknown)  &&  a   == =  u.HSCatalog.ProductTypeEnum.Material  &&  (n = new u.HSCatalog.ContentType(u.HSCatalog.ContentTypeEnum.Material)), {

                id: e.modelId,
                name: e.name,
                description: e.description,
                image: this._toLargeImage(e.imagesResize),
                imageResized: e.imagesResize  &&  e.imagesResize[0],
                renderImage: e.renderImage,
                sku: e.sku,
                variations: this._toVariationMini(e.variations),
                status: e.status,
                boundingBox: e.boundingBox,
                postProcessingStatus: e.postProcessingStatus,
                vendorId: e.brandId,
                vendorUrl: e.brandLogo,
                vendor: e.vendor,
                productType: a,
                contentType: n,
                unit: this._toUnit(e.unit),
                isMiniProduct: !0,
                isUserData: e.isUserUpload,
                canCustomized: t,
                categories: e.categories,
                showfavorite: !0,
                uuid: c.default.uuid()
            }
    }
}, {

key: "_toLargeImage",
value: function(e) {

    return e  &&  e[0] ? e[0].split(/resized/)[0] + "iso.jpg" : ""
}
}])
}(p.default)
}
