/**
 * Module: module_19867
 * Original ID: 19867
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(420799)),
l = a(n(797560)),
s = a(n(592136)),
c = a(n(684190)),
u = a(n(999944)),
p = n(936885),
d = n(635589),
g = ["values"];

function f(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function m(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? f(Object(n), !0).forEach((function(t) {

        (0, l.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : f(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var h = {

    LivingDiningRoom: {

        newValue: "model_roomtype_LivingDiningRoom",
        roomTypeMap: [d.HSCore.Model.RoomTypeEnum.LivingDiningRoom,
            d.HSCore.Model.RoomTypeEnum.LivingRoom]
    },
DiningRoom: {

    roomTypeMap: [d.HSCore.Model.RoomTypeEnum.DiningRoom]
},
Bedroom: {

    roomTypeMap: [d.HSCore.Model.RoomTypeEnum.Bedroom,
        d.HSCore.Model.RoomTypeEnum.MasterBedroom,
        d.HSCore.Model.RoomTypeEnum.SecondBedroom]
},
KidsRoom: {

    roomTypeMap: [d.HSCore.Model.RoomTypeEnum.KidsRoom]
},
Kitchen: {

    roomTypeMap: [d.HSCore.Model.RoomTypeEnum.Kitchen]
},
Bathroom: {

    roomTypeMap: [d.HSCore.Model.RoomTypeEnum.Bathroom,
        d.HSCore.Model.RoomTypeEnum.MasterBathroom,
        d.HSCore.Model.RoomTypeEnum.SecondBathroom]
},
Library: {

    roomTypeMap: [d.HSCore.Model.RoomTypeEnum.Library]
}
},
y = t.default = function() {

    return (0, u.default)((function e() {

        (0, c.default)(this, e)
    }), null, [{

        key: "getWholeProductItemTextInfo",
        value: function(e) {

            var t = e.v  ||  e.vendor;
            if (e.contentType) return e.productType   == =  d.HSCatalog.ProductTypeEnum.StylerTemplate ? t = "".concat(e.roomTypeName, " | ").concat(e.area) : e.productType   == =  d.HSCatalog.ProductTypeEnum.FullRoom ? t = "fp"   == =  HSApp.Config.TENANT ? e.area : e.bedroomCount  ||  e.livingroomCount  ||  e.bathroomCount ? "".concat(ResourceManager.getString("catalog_product_item_housetype").replace("{
                bedroom
            }", e.bedroomCount  ||  0).replace("{
            livingroom
        }", e.livingroomCount  ||  0).replace("{
        bathroom
    }", e.bathroomCount  ||  0), " | ").concat(e.area) : e.bedroom  ||  e.livingroom  ||  e.bathroom ? "".concat(ResourceManager.getString("catalog_product_item_housetype").replace("{
    bedroom
}", e.bedroom  &&  e.bedroom.split(" ")[0]  ||  0).replace("{
livingroom
}", e.livingroom  ||  0).replace("{
bathroom
}", e.bathroom  ||  0), " | ").concat(e.area) : "".concat(ResourceManager.getString("unknown_houseTemplate"), " | ").concat(e.area) : e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ModelCollocation)  &&  (t = "".concat(e.roomTypeName, " | ").concat(e.area)), {

title: e.name,
secondtitle: t
}
}
}, {

key: "getTemplateDesignDetailData",
value: function(e) {

    var t = {

        roomId: e.id
    };
return NWTK.mtop.TemplateRoom.getTemplateDesignDetailData({

    data: t
}).then((function(e) {

return (e.data.result  ||  []).map((function(e) {

    var t = "panorama"   == =  e.imageRenderingType,
    n = t  &&  !e.image.endsWith(".front.jpg") ? e.image.replace(".jpg", ".front.jpg") : e.image,
    a = HSApp.Util.Image.getOssImageUrlWithSize(n, 63, 44, "fill");
    return {

        version: e.imageDesignVersion,
        copyright: e.copyright,
        imageUrl: n,
        miniImageUrl: a,
        label: ResourceManager.getString("model_roomtype_" + e.roomType),
        isPano: t,
        id: e.roomId
    }
}))
}))
}
}, {

key: "getFilterDataFromBackendOrCache",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 1,
    t = p.Utils.getPublicStylerFilter(e);
    return t ? (t.attributes  &&  t.attributes.forEach((function(e) {

        delete e.newName
    })), {

    facetResults: t
}) : NWTK.mtop.Catalog.getStylerMetaData({

data: {

    roomCategory: e
}
}).then((function(t) {

var n = [HSApp.App.getApp().catalogManager.getAttribute("Room Styles")];
return 2   == =  e  &&  n.push(HSApp.App.getApp().catalogManager.getAttribute("Room Types")), Promise.all(n).then((function(n) {

    if (t  &&  t.data  &&  t.data.attributes  &&  n[1]) {

        delete n[1].newName;
        var a = n[1],
        o = a.values,
        i = m(m({
        }, (0, s.default)(a, g)), {
    }, {

    values: []
});
o.forEach((function(e) {

    if (h[e.id]) {

        var t = i.values.push(m({
        }, e));
    h[e.id].newValue  &&  (i.values[t - 1].value = ResourceManager.getString(h[e.id].newValue)), i.values[t - 1].name = i.values[t - 1].value
}
})), t.data.attributes.push(i)
}
var r = {

    attributes: t.data.attributes
};
return p.Utils.setPublicStylerFilter(e, r), {

    facetResults: r
}
}))
}))
}
}, {

key: "getPublicTemplateRoom",
value: function(e) {

    return HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).BaseApiManager.dataManager.getPublicTemplateRoom(e)
}
}, {

key: "getModelChannelSearch",
value: function(e) {

    return HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).BaseApiManager.dataManager.getModelChannelSearch(e)
}
}, {

key: "getMerchentPublicStylerProduct",
value: function(e) {

    return HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).BaseApiManager.dataManager.getMerchentPublicStylerProduct(e)
}
}, {

key: "getMyStylerProduct",
value: function(e) {

    return HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).BaseApiManager.dataManager.getMyStylerProduct(e)
}
}])
}();
y.buildFiltersQueryParams = function(e) {

    var t = {
    };
return e.forEach((function(e, n) {

    var a = n.indexOf("bedroomcount");
    if (-1  ! ==   a) {

        var o = 1 * e.id.substr(a + 13);
        t.bedroomNum = o
    }
if (-1  ! ==   n.indexOf("roomsizerange")) {

    var i = e.id.split("-").splice(3),
    r = i[0];
    i.length > 1  &&  (r = i[0] + "to" + i[1]), t.areaRange = r
}
"1094b167-9cf4-4606-ab11-4b351e49ab77"  ! ==   n  &&  "576a11e5-8bc0-41aa-8a54-eb1648b4cd2f"  ! ==   n  &&  "attr-customized-roomstyle"  ! ==   n  ||  (t.roomStyle = e.id), "204ec253-f720-4316-ab9b-4591fc17470e"   == =  n  &&  (t.roomType = e.id, h[e.id]  &&  (t.roomTypes = h[e.id].roomTypeMap))
})),
t
},
y.processFilters = function(e) {

    var t,
    n = e.facetResults.attributes,
    a = [];
    (t = a).push.apply(t, (0, r.default)(n));
    var o = (a = a.filter((function(e) {

        return e.values  &&  0  ! ==   e.values.length
    }))).slice(0, 3);
return {

    outerFilters: o,
    restFilters: [],
    allFilters: o
}
},
y.getHouseDataUrl = function() {

    var e = (0, i.default)(o.default.mark((function e(t) {

        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, NWTK.mtop.TemplateRoom.getTemplateDesignMiddleDataJsonUrl({

                    data: {

                        roomId: t
                    }
            }).then((function(e) {

            return e.data.result
        }));
    case 1:
    return e.abrupt("return", e.sent);
    case 2:
    case "end":
    return e.stop()
}
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}(),
y.getHouseData = function() {

    var e = (0, i.default)(o.default.mark((function e(t) {

        var n;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return n = function(e) {

                    return fetch(e).then(function() {

                        var e = (0, i.default)(o.default.mark((function e(t) {

                            var n;
                            return o.default.wrap((function(e) {

                                for (;;) switch (e.prev = e.next) {

                                    case 0:
                                    return e.next = 1, t.json();
                                    case 1:
                                    return n = e.sent, e.abrupt("return", n);
                                    case 2:
                                    case "end":
                                    return e.stop()
                                }
                        }), e)
                })));
            return function(t) {

                return e.apply(this, arguments)
            }
    }())
}, e.abrupt("return", n(t));
case 1:
case "end":
return e.stop()
}
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}()
}
