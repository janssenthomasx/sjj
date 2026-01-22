/**
 * Module: B2Content
 * Original ID: 293260
 * Exports: B2Content
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.B2Content = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(778093),
u = a(623493),
d = a(669163),
p = a(569624),
f = a(431038);

function m(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, g() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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
t.B2Content = function(e) {

    function t() {

        return (0, r.default)(this, t),
        m(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildBom2Data",
        value: function() {

            var e = this,
            t = [];
            return this.context.contents.forEach((function(a) {

                var n = e.buildNormalContentData(a);
                n ? t.push(n) : console.error("buildNormalContentData error:", a)
            })), this.context.openings.forEach((function(a) {

            var n = e.buildOpeningContentData(a);
            n ? t.push(n) : console.error("buildOpeningContentData error:", a)
        })), this.context.customizedEntities.forEach((function(a) {

        var n = e.buildCustomizedContentData(a);
        n ? t.push(n) : console.error("buildCustomizedContentData error:", a)
    })), this.context.customizationPMEntities.forEach((function(a) {

    var n = e.buildNormalContentData(a);
    n ? t.push(n) : console.error("customizationPMEntities error:", a)
})), t
}
}, {

key: "buildNormalContentData",
value: function(e) {

    var t, a, n = e.category,
    r = n.seekId,
    o = n.categoryType,
    i = n.displayName,
    l = n.brand,
    c = n.brandId,
    s = n.price,
    d = n.textureUrl,
    m = n.size,
    g = e.getParameterValue("realSize"),
    h = e.getParameterValue("size"),
    y = e.getParameterValue("metaSize");
    a = y  ||  (h  ||  m);
    var v = u.backendCatalogHelper.getValidCategory(o),
    b = {

        seekId: (null   == =  (t = e.source)  ||  void 0   == =  t ? void 0 : t.assemblySeekId)  ||  r,
        categoryType: u.backendCatalogHelper.getCategoryTypeName(v),
        category: v,
        image: d,
        size: (0, p.turnNumberArrayToSize)(a),
        realSizeList: g ? [(0, p.turnNumberArrayToSize)(g)] : h  &&  [(0, p.turnNumberArrayToSize)(h)],
        name: i,
        brand: l,
        brandId: c,
        price: (0, p.isGlobal)() ? (0, p.dollarTransfer)(s) : s,
        count: 1,
        roomId: e.getParameterValue("roomId"),
        unit: f.resourceManager.getString("numberUnit")
    };
return (0, p.addEntityContentToElement)(e, b), b
}
}, {

key: "buildCustomizedContentData",
value: function(e) {

    var t = this.buildNormalContentData(e),
    a = d.categoryHandle.getCategoryByEntity(e);
    if (t) try {

        t.image = void 0, t.categoryType = (null  ==  a ? void 0 : a.nickName)  ||  (null  ==  a ? void 0 : a.name)  ||  "";
        var n = e.type.contentType;
        return t.categoryTypeId = null  ==  a ? void 0 : a.id, (0, p.contentTypeIsTypeOf)(n, /ceiling/) ? (t.imageType = "customizedCeiling", t.name = (0, p.isGlobal)() ? "Custom Ceiling" : "自定义吊顶", t.categoryTypeId = "ceiling") : (0, p.contentTypeIsTypeOf)(n, /platform/) ? (t.imageType = "customizedPlatform", t.name = (0, p.isGlobal)() ? "Custom Platform" : "自定义地台", t.categoryTypeId = "building_components") : (0, p.contentTypeIsTypeOf)(n, /feature wall/)  ||  (0, p.contentTypeIsTypeOf)(n, /background wall/) ? (t.imageType = "customizedWall", t.name = (0, p.isGlobal)() ? "Custom Background Wall" : "自定义背景墙", t.categoryTypeId = "background_wall") : (t.imageType = "swimPool", t.name = (0, p.isGlobal)() ? "Custom" : "自定义"), t
    } catch (e) {

    console.error("buildCustomized error:".concat(e.message).concat(e.stack))
}
return t
}
}, {

key: "buildOpeningContentData",
value: function(e) {

    var t = this.buildNormalContentData(e);
    if (t) return (0, p.setObjectParameterValues)(t, e, {

        isBelongTwoRooms: "isBelongTwoRooms"
    }, !0), t
}
}])
}(s.B2Processor)
}
