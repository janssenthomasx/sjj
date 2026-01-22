/**
 * Module: module_523284
 * Original ID: 523284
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
r = n(635589),
l = n(936885);
t.default = function() {

    function e() {

        (0, o.default)(this, e)
    }
return (0, i.default)(e, null, [{

        key: "build",
        value: function(t) {

            var n, a, o, i, s, c, u, p, d, g, f, m, h, y, v, C, _, S, b, M, P, x, w = HSApp.App.getApp().floorplan,
            T = e._toProductMini(t);
            switch (T.productType) {

                case r.HSCatalog.ProductTypeEnum.StylerTemplate:
                n = HSApp.Util.UnitFormater.toAreaDisplayString(t.customizedRoom.roomArea, w.displayAreaUnit, w.displayAreaPrecisionDigits, !0), a = l.Utils.getRoomNameAttribute("roomTypeAttribute", t.customizedRoom.roomType), o = l.Utils.getRoomNameAttribute("roomStyleAttribute", t.customizedRoom.roomStyle), i = t.customizedRoom.creator, s = t.customizedRoom.designId, c = t.customizedRoom.roomId, u = t.customizedRoom, p = t.jsonUrl, d = t.copyright, g = t.dataType, f = t.showFavorite, m = t.favoritesId, C = t.imageRenderingUid, _ = t.imageRenderingType, S = t.imageDesignVersion, b = t.supportSelect, M = t.hasPano, P = t.sellType, x = t.paid, Object.assign(T, {

                    area: n,
                    roomTypeName: a,
                    roomStyleName: o,
                    creatorGuid: i,
                    designId: s,
                    roomId: c,
                    customizedRoom: u,
                    jsonUrl: p,
                    copyright: d,
                    dataType: g,
                    showFavorite: f,
                    favoritesId: m,
                    imageRenderingUid: C,
                    imageRenderingType: _,
                    imageDesignVersion: S,
                    supportSelect: b,
                    hasPano: M,
                    sellType: P,
                    paid: x
                });
            case r.HSCatalog.ProductTypeEnum.FullRoom:
            n = HSApp.Util.UnitFormater.toAreaDisplayString(t.customizedRoom.roomArea, w.displayAreaUnit, w.displayAreaPrecisionDigits, !0), a = l.Utils.getRoomNameAttribute("roomTypeAttribute", t.customizedRoom.roomType), o = l.Utils.getRoomNameAttribute("roomStyleAttribute", t.customizedRoom.roomStyle), h = t.customizedRoom.bathroomCount, y = t.customizedRoom.bedroomCount, v = t.customizedRoom.livingroomCount, i = t.customizedRoom.creator, s = t.customizedRoom.designId, c = t.customizedRoom.roomId, u = t.customizedRoom, p = t.jsonUrl, d = t.copyright, g = t.dataType, f = t.showFavorite, m = t.favoritesId, C = t.imageRenderingUid, _ = t.imageRenderingType, S = t.imageDesignVersion, b = t.supportSelect, M = t.hasPano, P = t.sellType, x = t.paid, Object.assign(T, {

                area: n,
                roomTypeName: a,
                roomStyleName: o,
                bathroomCount: h,
                bedroomCount: y,
                livingroomCount: v,
                creatorGuid: i,
                designId: s,
                roomId: c,
                customizedRoom: u,
                jsonUrl: p,
                copyright: d,
                dataType: g,
                showFavorite: f,
                favoritesId: m,
                imageRenderingUid: C,
                imageRenderingType: _,
                imageDesignVersion: S,
                supportSelect: b,
                hasPano: M,
                sellType: P,
                paid: x
            })
    }
return e._executeProcessors(T, t), T
}
}, {

key: "_toProductMini",
value: function(e) {

    var t = new r.HSCatalog.ContentType(e.contentType),
    n = r.HSCatalog.Util.getProductType(e, t);
    return {

        id: e.id,
        name: e.name,
        description: e.description,
        image: e.image,
        productType: n,
        contentType: t
    }
}
}, {

key: "_executeProcessors",
value: function(e, t) {

    HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Autostyler).getMetaProcessor().miniProcess(e, t)
}
}])
}()
}
