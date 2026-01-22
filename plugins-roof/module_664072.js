/**
 * Module: module_664072
 * Original ID: 664072
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(796219)),
o = a(n(751224)),
i = a(n(797560)),
s = a(n(684190)),
l = a(n(999944)),
u = a(n(193971)),
c = a(n(967752)),
d = n(635589),
p = n(518193),
f = a(n(590631)),
g = n(929750),
h = a(n(468280));

function v(e, t) {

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
    t % 2 ? v(Object(n), !0).forEach((function(t) {

        (0, i.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : v(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var y = function() {

    function e() {

        (0, s.default)(this, e)
    }
return (0, l.default)(e, null, [{

        key: "isTemplateDesignOnly",
        value: function() {

            return adskUser.adaId   == =  window.HSApp.Config.ADAIDFORTEMPLATES
        }
}, {

key: "getfloorplanarea",
value: function(e) {

    return p.HSApp.Util.Floorplan.getFloorplanArea(e)
}
}, {

key: "getFloorplanGrossFloorArea",
value: function(e) {

    return p.HSApp.Util.Floorplan.getFloorplanGrossFloorArea(e)
}
}, {

key: "getFloorplanGrossInternalArea",
value: function(e) {

    return p.HSApp.Util.Floorplan.getFloorplanGrossInternalArea(e)
}
}, {

key: "exportImgFromCanvas",
value: function(e, t, n) {

    return t = t  ||  "thumbnail 3d", n = n  ||  {

        width: 294,
        height: 294,
        forground: !1
    }, new Promise((function(a) {

    e.saveDocument(t, n, (function(e) {

        return a(e)
    }))
}))
}
}, {

key: "uploadDataURLToS3",
value: function(e) {

    return p.HSApp.Io.Request.Design.uploadFile(e, void 0)
}
}, {

key: "uploadTemplateDesign",
value: function(t, n) {

    var a = t.designMetadata,
    r = t.floorplan,
    o = r.saveToString({

        ignoreMixPaintTextureURI: !0,
        ignoreUnderlay: !n.needUnderlay,
        encrypt: !0,
        userId: adskUser.guid
    }),
i = m(m({
}, e.getMetaRequestData(t.floorplan)), {
}, {

designType: 4,
data: o
}),
s = n.image2D;
i.meta.image2d = {

    url: s
}, i.data = o;
var l = a.get("designId");
return !n.isSaveas  &&  l  &&  (i.assetId = l), r.underlay.url  &&  n.needUnderlay  &&  (i.meta.backgroundimage = {

    url: r.underlay.url
}), p.HSApp.Io.Request.Design.saveDesign(c.default.getSessionId(), i, "v3.0")
}
}, {

key: "getSaveRequestData",
value: function(t, n) {

    var a, r = t.designMetadata,
    o = t,
    i = o.saveToString({

        ignoreMixPaintTextureURI: !0,
        ignoreUnderlay: !n.needUnderlay,
        encrypt: !0,
        userId: adskUser.guid
    }),
s = r.get("designId"),
l = r.get("originApartmentId"),
u = r.get("address"),
c = r.get("basicAttributes"),
d = r.get("couponPlatform"),
p = r.get("bizDomain"),
f = r.get("originalAccessoryAssetId"),
g = m(m({
}, e.getMetaRequestData(t, n.isAutoCreate)), {
}, {

data: i
});
return !n.isSaveas  &&  s  &&  (g.designId = s), n.isSaveas  &&  (g.lastDesignId = s), l  &&  (g.originApartmentId = l), null  ! ==   (a = o.scene.rootLayer.underlay)  &&  void 0  ! ==   a  &&  a.url  &&  n.needUnderlay  &&  (g.meta.backgroundimage = {

    url: o.scene.rootLayer.underlay.url
}), g.address = u  ||  {

neighbor: "",
provinceId: 0,
provinceName: "",
cityId: 0,
cityName: "",
districtId: 0,
districtName: ""
}, g.basicAttributes = c  ||  {

bedroomNum: 0,
livingroomNum: 0,
bathroomNum: 0,
style: {

    code: "emptyStyle",
    name: ResourceManager.getString("model_roomtype_OtherRoom")
},
area: e.getfloorplanarea(t),
grossFloorArea: e.getFloorplanGrossFloorArea(t),
grossInternalArea: e.getFloorplanGrossInternalArea(t)
}, d  &&  (g.couponPlatform = d), p  &&  (g.bizDomain = p), f  &&  (g.originalAccessoryAssetId = f), n.isAutoCreate  &&  (g.saveType = 3), g
}
}, {

key: "getMetaRequestData",
value: function(e, t) {

    var n = e.designMetadata,
    a = "".concat(t ? ResourceManager.getString("auto_create_name") : "") + (n.get("designName")  ||  ResourceManager.getString("design_name_none")),
    r = n.get("description"),
    o = n.get("documentStatus"),
    i = n.get("mainAssetId"),
    s = n.get("assetType"),
    l = {

        designType: s  ||  2,
        name: a,
        description: r,
        tenant: p.HSApp.Util.Request.getTenant(),
        status: void 0  ! ==   o ? o : 1,
        meta: {

            image: {

                url: n.get("threeDThumbnail")
            },
        image2d: {

            url: n.get("image2d")
        }
},
magic: d.HSCore.Doc.FloorplanMeta.magic
};
return i  &&  (l.mainAssetId = i), l
}
}, {

key: "populateSaveDesignData",
value: function(t, n, a) {

    var r = t.designMetadata,
    o = r.get("meta")  ||  {
    };
o.bom  &&  (n.meta.bom = o.bom), o.image2d  &&  (n.meta.image2d = {

    url: r.get("image2d")
}), a  &&  a.dwg  &&  (n.dwg = a.dwg);
var i = r.get("attributes")  ||  {
},
s = r.get("basicAttributes")  ||  {
};
return s.area = e.getfloorplanarea(t), s.grossFloorArea = e.getFloorplanGrossFloorArea(t), s.grossInternalArea = e.getFloorplanGrossInternalArea(t), n.attributes = JSON.stringify(i), n.basicAttributes = s, n
}
}, {

key: "uploadDesign",
value: function(t, n) {

    var a = e.getSaveRequestData(t.floorplan, n);
    return this.populateSaveDesignData(t.floorplan, a, void 0), n.isSaveas ? p.HSApp.Io.Request.Design.saveAsDesign(a) : p.HSApp.Io.Request.Design.saveDesign(a)
}
}, {

key: "updateDesignMeta",
value: function(e, t) {

    return p.HSApp.Io.Request.Design.updateDesignByAssetId(e, t)
}
}, {

key: "refreshDesignMeta",
value: (n = (0, o.default)(r.default.mark((function e(t, n, a) {

    var o, i, s, l, u, c;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return o = p.HSApp.Util.Url.getQueryStrings(), i = HSFPConstants.DesignVersionType.NormalVersionType, "check"   == =  o.editorMode  &&  (i = HSFPConstants.DesignVersionType.HiddenVersionType), s = o.subOrderId, e.next = 1, p.HSApp.Io.Request.Design.getDesignDetail(n, i, s);
            case 1:
            if ((l = e.sent)  &&  0  ! ==   Object.keys(l).length) {

                e.next = 2;
                break
            }
        return e.abrupt("return", l);
        case 2:
        return u = m({
        }, l), (c = t.designMetadata).set("designId", n), c.set("designName", u.name), c.set("description", u.description), c.set("documentStatus", u.status), c.set("versionId", void 0), u.meta.image  &&  c.set(d.HSCore.Doc.MetadataEnum.image3d, u.meta.image.url), u.meta.image2d  &&  c.set(d.HSCore.Doc.MetadataEnum.image2d, u.meta.image2d.url), c.set("userId", u.userId), u.templateId ? c.set("templateId", u.templateId) : c.delete("templateId", ""), c.set("originalAccessoryAssetId", u.originalAccessoryAssetId  ||  ""), c.set("removedAccessoryAssetId", u.removedAccessoryAssetId  ||  ""), c.set("newAccessoryAssetId", u.newAccessoryAssetId  ||  ""), u.address  &&  c.set("address", u.address), u.basicAttributes  &&  c.set("basicAttributes", u.basicAttributes), !a  &&  c.flush(), e.abrupt("return", l);
    case 3:
    case "end":
    return e.stop()
}
}), e)
}))), function(e, t, a) {

return n.apply(this, arguments)
})
}, {

key: "transformError",
value: function(e) {

    if (e  &&  ["error", "cancel"].includes(e.status)) return e;
    for (var t = [{

            name: "null",
            test: function(e) {

                return !e
            },
        getErrorData: function() {

            return {

                status: "error"
            }
    }
}, {

name: "error",
test: function(e) {

    return e instanceof Error
},
getErrorData: function(e) {

    return {

        status: "error",
        error: e,
        message: e.message
    }
}
}], n = 0; n < t.length; n++) {

var a = t[n];
if (a.test(e)) return m(m({
}, a.getErrorData(e)), {
}, {

originalResult: e.originalResult  ||  e
})
}
return {

    status: "error",
    originalResult: e
}
}
}, {

key: "transformResultData",
value: function(e) {

    var t = function(e) {

        if (!e) return Promise.reject({

            status: "error"
        });
    if (e instanceof Error) return Promise.reject({

        status: "error",
        error: e
    });
if (e.id  ||  e.designId  ||  e.value  ||  "Success"   == =  e.code) return e.er = f.default.SUCCESS, Promise.resolve(e);
var t = f.default.ERR_FAILED,
n = e.ret;
if (!n  ||  !n[0]) return (0   == =  e.status  &&  void 0  ! ==   e.readyState  &&  e.readyState < 4  ||  e.code  &&  e.code   == =  f.default.NETWORK_ERR_FAILED)  &&  (t = f.default.NETWORK_ERR_FAILED), Promise.reject({

    status: "error",
    errorType: t,
    originalResult: e
});
var a = n[0].split("::")[0];
return Promise.reject({

    status: "error",
    errorType: a  ||  t,
    originalResult: e
})
};
return Array.isArray(e) ? Promise.all(e).then((function(e) {

    return Promise.all(e.map((function(e) {

        return t(e)
    })))
})).catch((function(e) {

return t(e)
})) : e.catch((function(e) {

return e
})).then((function(e) {

return t(e)
}))
}
}, {

key: "transformResult",
value: function(e) {

    var t = NWTK.mtop.ErrorStatusEnum,
    n = function(e) {

        if (!e) {

            var n = t.ERR_FAILED;
            return Promise.reject({

                error: n,
                originError: e
            })
    }
if (e.id  ||  e.designId  ||  e.value  ||  "Success"   == =  e.code) return e.er = t.SUCCESS, Promise.resolve(e);
var a = t.ERR_FAILED,
r = e.ret;
if (!r  ||  !r[0]) return (0   == =  e.status  &&  void 0  ! ==   e.readyState  &&  e.readyState < 4  ||  e.code  &&  e.code   == =  t.NETWORK_ERR_FAILED)  &&  (a = t.NETWORK_ERR_FAILED), Promise.reject({

    error: a,
    originError: e
});
var o = r[0].split("::")[0];
switch (o) {

    case t.SUCCESS:
    return Promise.resolve(e);
    case t.FAIL_BIZ_RESOURCE_NOT_FOUND:
    var i = ResourceManager.getString("load_design_error_deleted");
    LiveHint.show(i, void 0, void 0, {

        status: LiveHint.statusEnum.warning,
        canclose: !0
    });
break;
case t.FAIL_BIZ_PERMISSION_DENIED:
var s = ResourceManager.getString("load_design_notAllow");
LiveHint.show(s, void 0, void 0, {

    status: LiveHint.statusEnum.warning,
    canclose: !0
});
break;
case t.TIMEOUT:
var l = ResourceManager.getString("save_retry_tips");
LiveHint.show(l, void 0, void 0, {

    status: LiveHint.statusEnum.warning,
    canclose: !0
})
}
return Promise.reject({

    error: o  ||  a,
    originError: e
})
};
return e.catch((function(e) {

    return e
})).then((function(e) {

return Array.isArray(e) ? Promise.all(e.map((function(e) {

    return n(e)
}))) : n(e)
}))
}
}, {

key: "showLiveHint",
value: function(e, t) {

    var n = (0, i.default)((0, i.default)((0, i.default)((0, i.default)({
    }, u.default.LOADING, (function() {

    var e = ResourceManager.getString("save_my_design_start");
    LiveHint.show(e, void 0, t, {

        status: LiveHint.statusEnum.loading
    })
})), u.default.COMPLETE, (function() {

var e = ResourceManager.getString("userStrings_saveStext");
LiveHint.show(e, 3e3, t, {

    status: LiveHint.statusEnum.completed
})
})), u.default.WARNING, (function() {

var e = ResourceManager.getString("userStrings_saveEtext"),
n = ResourceManager.getString("retry_load"),
a = ResourceManager.getString("learn_more");
LiveHint.show(e, 5e3, t, {

    status: LiveHint.statusEnum.warning,
    canclose: !0,
    append: a + ' <span class="action">' + n + "</span>"
})
})), u.default.HighFrequencyCreation, (function() {

var e = ResourceManager.getString("save_highfrequencycreation_warning");
LiveHint.show(e, 5e3, void 0, {

    status: LiveHint.statusEnum.warning
})
}));
n[e]  &&  n[e]()
}
}, {

key: "hideLiveHint",
value: function() {

    LiveHint.hide()
}
}, {

key: "updateUrlBar",
value: function(t) {

    var n = t.designMetadata,
    a = e.getAttributes(t),
    r = p.HSApp.Util.Design.generateQueryParams(n.get("designId"), a);
    r = Object.assign(r, {

        versionID: void 0
    });
var o = p.HSApp.Util.Url.getQueryStrings();
["publicdesign", "eadesign"].includes(o.designType)  &&  (r = Object.assign(r, {

    designType: void 0
})), o.designData  &&  (r = Object.assign(r, {

designData: void 0
})), o.actionType  &&  (r = Object.assign(r, {

actionType: void 0
})), o.importUrl  &&  (r = Object.assign(r, {

importUrl: void 0
})), o.importArea  &&  (r = Object.assign(r, {

importArea: void 0
}));
var i = p.HSApp.Util.Url.replaceParamsInUrl(r);
p.HSApp.Util.Url.addWindowHistoryState("savedesign", n.get("designName"), i);
var s = {

    designId: n.get("designId"),
    designAttributes: a,
    title: n.get("designName"),
    status: n.get("documentStatus")
};
p.HSApp.Util.Design.postDesignInfo(s)
}
}, {

key: "removeUnderlay",
value: function(e) {

    var t = e.cmdManager,
    n = t.createCommand(HSFPConstants.CommandType.UpdateUnderlay);
    n  &&  (t.execute(n), t.receive("removeunderlay", {

        all: !0
    }), t.complete())
}
}, {

key: "populateRefreshMetaResult",
value: function(e, t) {

    var n = e.designMetadata;
    if (t.attributes) {

        var a = n.get("attributes");
        n.set("attributes", Object.assign(JSON.parse(t.attributes), a))
    }
var r = n.get("meta")  ||  {
};
t.meta  &&  (t.meta.image2d  &&  (r.image2d = t.meta.image2d), t.meta.bom  &&  (r.bom = t.meta.bom)), n.set("meta", r)
}
}, {

key: "postSaveDesignRequest",
value: function(e) {

    return arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1] ? p.HSApp.Io.Request.Design.saveAsDesign(e) : p.HSApp.Io.Request.Design.saveDesign(e)
}
}, {

key: "getAcsProjectId",
value: function(e) {

    return p.HSApp.Util.Url.getQueryStrings().acs_project_id  ||  e.designMetadata.get("acs_project_id")  ||  null
}
}, {

key: "getAcsAssetId",
value: function(e) {

    return p.HSApp.Util.Url.getQueryStrings().acs_asset_id  ||  e.designMetadata.get("acs_asset_id")  ||  null
}
}, {

key: "getAddress",
value: function(e) {

    return e.designMetadata.get("address")  ||  {
    }
}
}, {

key: "getBasicAttributes",
value: function(e) {

    return e.designMetadata.get("basicAttributes")  ||  {
    }
}
}, {

key: "getAttributes",
value: function(e) {

    return e.designMetadata.get("attributes")  ||  {
    }
}
}, {

key: "extractDesignExtraInfoToJson",
value: function(e) {

    var t = p.HSApp.Util.Design.getRoomInfo();
    return e.data = t, p.HSApp.Io.Request.Design.extractDesignExtraInfo(e)
}
}, {

key: "getDataWithDumpData",
value: (t = (0, o.default)(r.default.mark((function e(t, n) {

    var a, o, i, s, l, u, c;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (a = [], !n.size) {

                e.next = 2;
                break
            }
        return o = [], n.forEach((function(e, t) {

            a.push(t), o.push(e.prepareDumpAsync())
        })), e.next = 1, Promise.all(o).then((function(e) {

        return {

            ready: e.every((function(e) {

                return e
            }))
    }
})).catch((function(e) {

return Promise.reject({

    status: "error",
    message: "dumpService prepareDumpAsync error" + ((null  ==  e ? void 0 : e.stack)  ||  (null  ==  e ? void 0 : e.toString()))
})
}));
case 1:
if (e.sent.ready) {

    e.next = 2;
    break
}
return e.abrupt("return", Promise.reject({

    status: "error",
    errorType: NWTK.mtop.ErrorStatusEnum.EXTERNAL_DUMP_NOT_READY,
    message: "dumpService not ready"
}));
case 2:
return i = t  &&  t(), s = p.HSApp.App.getApp().floorplan.designMetadata.get("designId"), l = {
}, u = new Map, n.forEach((function(e, t) {

u.set(t, e.dumpSync())
})), c = [], n.forEach((function(e, t) {

var n = (0, g.withTimeOut)((function() {

    return e.postDumpAsync(u.get(t))
}), h.default.dumpServiceTimeout);
c.push(n)
})), e.next = 3, Promise.all(c).then((function(e) {

for (var t = [], n = 0; n < e.length; n++) {

    var r, o = e[n],
    i = a[n];
    o.timeout  &&  t.push(i), l[i] = null   == =  (r = o.data)  ||  void 0   == =  r ? void 0 : r.value
}
if (t.length) throw p.HSApp.App.getApp().errorLogger.push("dump-timeout", {

    description: "保存获取dump数据出错",
    errorInfo: {

        errorDump: t
    }
}, {
}), {

status: "error",
errorType: NWTK.mtop.ErrorStatusEnum.TIMEOUT,
errorDump: t,
message: "dump-timeout"
}
}));
case 3:
return e.abrupt("return", {

    data: i,
    ext: l,
    designId: s
});
case 4:
case "end":
return e.stop()
}
}), e)
}))), function(e, n) {

return t.apply(this, arguments)
})
}, {

key: "loadAddressData",
value: function() {

    var e = window.HSApp.Config.GET_NEW_ADDRESS_API + "pcd.json";
    return NWTK.ajax.get(e).catch((function(e) {

        return []
    }))
}
}, {

key: "loadStyleData",
value: function() {

    return NWTK.mtop.Design.getDesignStyles().then((function(e) {

        var t = e.data;
        return e  &&  e.ret[0].includes("SUCCESS")  &&  t  &&  t.items ? t.items.filter((function(e) {

            return "all"  ! ==   e.code
        })) : []
})).catch((function(e) {

return []
}))
}
}]);
var t,
n
}();
t.default = y
}
