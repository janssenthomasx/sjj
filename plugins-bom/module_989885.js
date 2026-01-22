/**
 * Module: module_989885
 * Original ID: 989885
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r,
o,
i = n(a(684190)),
l = n(a(999944));
n(a(325289)),
t.default = function() {

    function e() {

        (0, i.default)(this, e)
    }
return (0, l.default)(e, null, [{

        key: "getClickEventPositionRoom",
        value: function(e, t) {

            for (var a = {

                x: e[0],
                y: e[1]
            }, n = 0; n < t.length; n++) {

            var r = t[n].getOuterLoopPolygon();
            if (r  &&  HSCore.Util.Math.isPointInPolygon(a, r)) return t[n]
        }
    return null
}
}, {

key: "parseURL",
value: function(e) {

    var t = "res/".concat(e);
    return /\.(gif|jpg|jpeg|png|svg|SVG|GIF|JPG|PNG)$/.test(e)  &&  (t = "res/ImgAutoStyler/".concat(e)), ResourceManager.parseURL(t, "./plugin/autostyler/")
}
}, {

key: "uploadPictureToS3_",
value: function(t, a) {

    var n = {

        maxWidth: 600,
        maxHeight: 600,
        beforeSendingToServerCallback: void 0
    };
return Object.assign(n, a), HSApp.Util.File.load("image/png, image/jpeg", "dataURL").then((function(t) {

    return n.beforeSendingToServerCallback  &&  n.beforeSendingToServerCallback(), e.getCenteredResizedImageDataURL_(t, n.maxWidth, n.maxHeight)
})).then((function(e) {

return HSApp.Io.Request.Design.uploadFile(e, {

    key: "autostyler"
})
}))
}
}, {

key: "roomTypeToAttribute_",
value: function(e) {

    if (r) {

        var t = r.values.find((function(t) {

            return t.id   == =  e
        }));
    if (t) return {

        id: r.id,
        name: r.name,
        values: [t]
    }
}
}
}, {

key: "couponTypeToAttribute_",
value: function() {

    var e = HSApp.App.getApp().appParams.getParam("coupon");
    return e  &&  "ysjj"   == =  e.alias ? {

        id: "55d5456e-a5d9-4725-970d-1404f8a8f6ab",
        name: "套餐",
        values: [{

                id: "7f537d66-58de-11e8-9c2d-fa7ae01bbebc",
                value: "云设计家选品库"
            }]
} : null
}
}, {

key: "setRoomTypeAttribute_",
value: function(e) {

    r = e
}
}, {

key: "roomStyleToAttribute_",
value: function(e) {

    if (o) {

        var t = o.values.find((function(t) {

            return t.id   == =  e
        }));
    if (t) return {

        id: o.id,
        name: o.name,
        values: [t]
    }
}
}
}, {

key: "setRoomStyleAttribute_",
value: function(e) {

    o = e
}
}, {

key: "getRoomStyleAttribute_",
value: function() {

    return o
}
}, {

key: "getAvailableRoomTypeList_",
value: function() {

    var e = HSApp.Util.Room.getAvailableRoomTypes(),
    t = [];
    return e.forEach((function(e) {

        "none"  ! ==   e  &&  t.push({

            id: e,
            name: "model_roomtype_".concat(e)
        })
})), t
}
}, {

key: "getInvalidRoomTypeSet_",
value: function() {

    var e = new Set;
    return e.add(HSCore.Model.RoomTypeEnum.none), e.add(HSCore.Model.RoomTypeEnum.OtherRoom), e
}
}, {

key: "getRenderedPicturesFromServer_",
value: function(e) {

    return e ? ("fp"   == =  HSApp.Config.TENANT ? NWTK.mtop.Render.getSnapshotsByDesignIdV2 : NWTK.mtop.Render.getSnapshotsByDesignId)({

        data: {

            designId: e,
            pageNo: 1,
            pageSize: 50
        }
}).then((function(e) {

var t = e.data,
a = "fp"   == =  HSApp.Config.TENANT ? t.result : t.items;
return a ? a.filter((function(e) {

    return 2   == =  e.status
})).map((function(e) {

var t = e.url,
a = "panorama"  ! ==   e.renderingType  ||  t.endsWith(".front.jpg") ? t : t.replace(".jpg", ".front.jpg");
return a = HSApp.Util.Image.getOssImageUrlWithSize(a, 320, 180, "panorama"   == =  e.renderingType ? "fill" : "lfit"), {

    id: e.uid,
    roomId: e.roomId,
    url: a,
    originUrl: t,
    renderingType: e.renderingType,
    type: "rendered",
    iconUrl: "",
    designVersion: e.designVersion
}
})) : []
})) : Promise.reject(new Error("designId is null"))
}
}, {

key: "getSendingStylerTemplateData_",
value: function(t) {

    var a = t.area,
    n = t.roomId,
    r = t.templateName,
    o = t.roomType,
    i = t.designId,
    l = t.designUrl,
    c = t.templateData;
    void 0  ! ==   a  &&  (a = HSCore.Util.Math.toPersistentPrecision(a));
    var s = {

        roomId: n,
        templateName: r,
        area: a,
        roomType: o,
        designId: i,
        designUrl: l,
        templateData: c
    },
u = [],
d = e.roomTypeToAttribute_(t.roomType);
d  &&  u.push(d);
var p = e.roomStyleToAttribute_(t.roomStyle);
p  &&  u.push(p);
var f = e.couponTypeToAttribute_();
return f  &&  u.push(f), {

    id: t.id,
    name: t.templateName,
    thumb: t.thumb,
    description: t.templateName,
    category: NWTK.api.catalog.UserDataCategoryType.StylerTemplate,
    productType: HSCatalog.ProductTypeEnum.StylerTemplate,
    contentType: "".concat(HSCatalog.ContentTypeEnum.CustomizedContent, "/").concat(HSCatalog.ContentTypeEnum.StylerTemplate),
    postProcess: t.usePostProcess ? "floorplan-data-service/actions/autostyler" : void 0,
    attributes: u,
    free: JSON.stringify(s)
}
}
}, {

key: "getSendingWholehouseTemplateData_",
value: function(t) {

    var a = [],
    n = e.couponTypeToAttribute_();
    return n  &&  a.push(n), Object.assign(t, {

        attributes: a
    })
}
}, {

key: "getCenteredResizedImageDataURL_",
value: function(e, t, a) {

    return new Promise((function(n) {

        var r = new Image;
        r.onload = function() {

            var o = r.naturalWidth,
            i = r.naturalHeight;
            if (o > t  &&  i > a) {

                var l = o / t,
                c = i / a,
                s = l < c ? l : c,
                u = HSApp.Util.Image.resize(r, o / s, i / s),
                d = HSApp.Util.Image.toDataURL(u, "image/png");
                u.xRelease(), n(d)
            } else n(e)
    }, r.src = e
}))
}
}, {

key: "get2DImage",
value: function(t) {

    var a = this;
    return new Promise((function(n, r) {

        var o = HSApp.App.getApp(),
        i = {

            format: "image/png",
            width: 400,
            height: 400,
            forground: !1,
            center: !0,
            factor: 1.1
        };
    Object.assign(i, t);
    var l = e.getCameraRoom();
    HSApp.Selection.Manager.select(l);
    var c = o.appSettings.getViewSetting(),
    s = {
    };
s.cameraVisible = c.cameraVisible, s.backgroundVisible = c.backgroundVisible, s.ceilingVisible = c.ceilingVisible, s.gridVisible = c.gridVisible, s.dimensionVisiable = c.dimensionVisiable, s.environmentId = o.activeEnvironmentId, s.viewMode = o.primaryViewMode, o.activateEnvironment(t.environment, {

    viewMode: t.viewMode
}), o.appSettings.setViewItem("backgroundVisible", !1), o.appSettings.setViewItem("gridVisible", !1), o.appSettings.setViewItem("cameraVisible", !1), o.appSettings.setViewItem("dimensionVisiable", !1), o.updateDocumentWithViewOptions();
var u = function() {

    o.signalNewAnimationFrameEnd.unlisten(u, a), o.saveDocument("thumbnail 2d", i, (function(e) {

        o.appSettings.setViewItem("cameraVisible", !1), o.appSettings.setViewItem("backgroundVisible", !1), o.appSettings.setViewItem("ceilingVisible", !1), o.appSettings.setViewItem("gridVisible", !1), o.appSettings.setViewItem("dimensionVisiable", !1), o.activateEnvironment(s.environmentId, {

            viewMode: s.viewMode
        }), o.updateDocumentWithViewOptions(), e ? n(e) : r()
}))
};
o.signalNewAnimationFrameEnd.listen(u, a)
}))
}
}, {

key: "isAutomationTest",
value: function() {

    var e = HSApp.App.getApp();
    return !!e  &&  !!e.appParams._autostylertest
}
}, {

key: "getCameraRoom",
value: function() {

    var e, t = HSApp.App.getApp(),
    a = t.floorplan.active_camera;
    return a ? (t.floorplan.forEachRoom((function(t) {

        if (!e) {

            var n = t.toPolygon();
            HSCore.Util.Math.isPointInPolygon(a, n)  &&  (e = t)
        }
})), e) : null
}
}, {

key: "getTemplateName",
value: function() {

    return HSApp.App.getApp().appParams._templatename
}
}, {

key: "getAutostylerData",
value: function(e, t, a) {

    var n = "".concat(HSApp.PartnerConfig.EZHOME_AUTOSTYLER_SERVER, "/api/rest/v2.0/tenants/ezhome/designs/sync_migrate"),
    r = {

        designId: e,
        templateData: t,
        onlyHardDeco: !1,
        roomConstruct: a
    };
return NWTK.ajax.post(n, r)
}
}, {

key: "saveBase64ToPng",
value: function(e, t) {

    var a = HSApp.App.getApp(),
    n = a.appParams._templatename,
    r = a.designMetadata.get("designId"),
    o = "".concat(n, "_").concat(r, "_").concat(t),
    i = e.split(";
    base64, "),
    l = i[0].replace("data:", ""),
    c = new Uint8Array(HSApp.Util.Base64.decodeStringToByteArray(i[1], !1)),
    s = new Blob([c], {

        type: l
    });
saveAs(s, "".concat(o, ".png"))
}
}, {

key: "getTemplateDesignData",
value: function(e, t, a) {

    var n = {

        roomTypes: e,
        roomStyle: t,
        limit: a
    };
return NWTK.mtop.TemplateRoom.templateRoomRandomSearchSingle({

    data: n
}).then((function(e) {

return e.data  &&  e.data.items  ||  []
}))
}
}])
}()
}
