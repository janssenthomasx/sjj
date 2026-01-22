/**
 * Module: OpenDesignHandler
 * Original ID: 11719
 * Exports: OpenDesignHandler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpenDesignHandler = void 0;
var r = a(n(796219)),
o = a(n(194243)),
i = a(n(751224)),
s = a(n(425418)),
l = n(635589),
u = n(518193),
c = n(325289);

function d() {

    return u.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).keepDesignMeta()
}
var p = t.OpenDesignHandler = {

    handler: null,
    loading: !1,
    loadSuccessSignal: new l.HSCore.Util.Signal,
    migrateParams: {

        stage: 0,
        result: null,
        isNewFp: "u6tklt3u60yg"   == =  l.HSCore.Doc.FloorplanMeta.magic,
        isFpcollection: !1,
        originalAccessoryData: null,
        isOriginalAccessoryMigrate: !1,
        oldMagic: "61cd47b78148",
        newMagic: "u6tklt3u60yg"
    },
checkCurrentSession: function() {

    return "fp"   == =  u.HSApp.Config.TENANT ? NWTK.ajax.get("".concat(u.HSApp.PartnerConfig.PASSPORT_SERVER, "v1.0/base")) : NWTK.mtop.User.checkUserLoginStatus()
},
updateDesignStatus: function(e, t) {

    var n = u.HSApp.App.getApp().designMetadata;
    return e   == =  n.get("designId") ? (n.set("documentStatus", t), Promise.resolve()) : u.HSApp.Util.Request.updateDesignStatusByAssetId(e, t)
},
buildDesignData: function(e) {

    if (!e) return null;
    var t = {

        assetType: 2
    };
return void 0  ! ==   e.attributes  &&  (t.attributes = JSON.stringify(e.attributes)),
void 0  ! ==   e.name  &&  (t.name = e.name),
void 0  ! ==   e.description  &&  (t.description = e.description),
void 0  ! ==   e.status  &&  (t.status = e.status),
t
},
processAjaxData: function(e, t, n, a) {

    var r = u.HSApp.Util.Design.generateQueryParams(n, a),
    o = u.HSApp.Util.Url.replaceParamsInUrl(r);
    u.HSApp.Util.Url.addWindowHistoryState("savedesign", e, o);
    var i = {

        designId: n,
        designAttributes: a,
        title: e,
        status: t
    };
u.HSApp.Util.Design.postDesignInfo(i)
},
emptyUrlPath: function() {

    var e = {
    },
t = u.HSApp.Util.Url.isInFrame();
t ? (e.hs_design_id = "", e.acs_asset_id = "", e.acs_project_id = "") : (e.assetId = "", e.versionID = "", e.magic = "");
var n = u.HSApp.Util.Url.replaceParamsInUrl(e);
u.HSApp.Util.Url.addWindowHistoryState("newdesign", "", n),
t  &&  window.parent.postMessage({

    hs_design_id: "",
    acs_asset_id: "",
    acs_project_id: "",
    hs_design_status: l.HSCore.Doc.DocumentStatus.Public
}, "*")
},
updateDesignData: function(e, t) {

    var n = p.buildDesignData(t);
    return u.HSApp.Io.Request.Design.updateDesignByAssetId(e, n).then((function(e) {

        return e
    }), (function(e) {

    return e
}))
},
updateCurrentDesignStatus: function(e) {

    u.HSApp.App.getApp().designMetadata.set("documentStatus", e)
},
_verifyLoadingDesignData: function(e, t, n, a) {

    var r = null,
    o = u.HSApp.App.getApp(),
    i = adskUser.guid;
    if (a  ||  !1) return r;
    if (e.data)
    if (e.status  ! ==   l.HSCore.Doc.DocumentStatus.Deleted) {

        if ("fp"  ! ==   o.appParams.tenant  &&  (i = adskUser.partnerUID  ||  i), "ea"   == =  u.HSApp.Config.VERSION  ||  "fp"   == =  o.appParams.tenant) return;
        u.HSApp.Util.Design.isReadOnly()  ||  e.userId   == =  u.HSApp.Config.FP_COLLECTION_SUPER_MANAGER_USER_ID  ||  e.userId   == =  i  ||  ["publicdesign",
            "eadesign"].includes(n)  ||  (r = "permissionerror")
    } else e.status   == =  l.HSCore.Doc.DocumentStatus.Deleted  &&  (r = "designerror_deleted");
else r = "designerror";
return hsw.plugin.loadingfeedback  &&  r  &&  hsw.plugin.loadingfeedback.Handler.designloading(!0, r),
r
},
loadDesignData: function(e, t, n) {

    var a = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : HSFPConstants.DesignVersionType.NormalVersionType,
    r = arguments.length > 4 ? arguments[4] : void 0;
    p.loading = !0;
    var o = u.HSApp.Util.Url.getQueryStrings().magic;
    if ("fp"   == =  u.HSApp.Config.TENANT  &&  "3614ec83716a"   == =  o) return p.loadMagicDesign(e),
    void(p.loading = !1);
    hsw.plugin.loadingfeedback  &&  hsw.plugin.loadingfeedback.Handler.designloading(!0, "start"),
    p.setFPFlag(!!n),
    p.emptyUrlPath(),
    p.preTask({

        designId: e,
        isFpcollection: n
    }).then((function() {

    p.loadAsset(e, t, n, a, r);
    var o = "personal",
    i = "打开个人设计";
    n  &&  (o = "floorplan", i = "打开公共库设计"), u.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).signalStartLoadingDesign.dispatch({

        description: i,
        type: o
    })
})).catch((function(e) {

var t, n;
p.loading = !1, !0  ! ==   (null  ==  e ? void 0 : e.cancel)  &&  (console.error(e), p.hiddenDesignMigrateStage(), null   == =  (t = hsw)  ||  void 0   == =  t  ||  null   == =  (t = t.plugin)  ||  void 0   == =  t  ||  null   == =  (t = t.loadingfeedback)  ||  void 0   == =  t  ||  null   == =  (t = t.Handler)  ||  void 0   == =  t  ||  null   == =  (n = t.designloading)  ||  void 0   == =  n  ||  n.call(t, !0, "designerror"))
}))
},
registerOpenPreTask: function(e, t) {

    p.preTaskMap.set(e, t)
},
unregisterOpenPreTask: function(e, t) {

    p.preTaskMap.get(e)   == =  t  &&  p.preTaskMap.delete(e)
},
preTaskMap: new Map,
preTask: function(e) {

    var t = Promise.resolve();
    return p.preTaskMap.forEach((function(n, a) {

        t = t.then((function() {

            return n(e)
        }))
})),
t
},
setFPFlag: function(e) {

    p.migrateParams.isFpcollection = e
},
jumpToDesignCaseDetail: function(e) {

    var t = {

        designId: e
    };
return NWTK.mtop.Design.checkDesignDetailPage({

    data: t
}).then((function(e) {

var t = e.data;
if (e  &&  e.ret[0].includes("SUCCESS")  &&  t  &&  t.caseId) {

    var n, a, r = (n = t.caseId, a = s.default.enc.Base64.stringify(s.default.enc.Utf8.parse(n + "mPrkjU^q6z3Md53wKfRTA4lQ#xUMieu@")), s.default.MD5(a).toString().substr(16)),
    o = "".concat(u.HSApp.PartnerConfig.EZHOME_DESIGN_CASE, "anlixiangqing/my/").concat(r).concat(t.caseId);
    "fp"   == =  u.HSApp.Config.TENANT  &&  (o = "".concat(u.HSApp.PartnerConfig.EZHOME_DESIGN_CASE, "projectDetail/").concat(t.caseId)), window.location.href = o
} else {

var i = ResourceManager.getString("load_design_notAllow");
if (e  &&  e.ret[0].includes("FAIL_BIZ_RESOURCE_NOT_FOUND")) {

    var l = e.ret[0].split("::")[1];
    i = "".concat(l, ", ").concat(i)
}
LiveHint.show(i, void 0, void 0, {

    status: LiveHint.statusEnum.warning,
    canclose: !0
})
}
})).catch((function(e) {

log.logger("ui.open").error(e), hsw.plugin.loadingfeedback  &&  hsw.plugin.loadingfeedback.Handler.designloading(!0, "designerror")
}))
},
loadAsset: function(e, t, n) {

    var a = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : HSFPConstants.DesignVersionType.NormalVersionType,
    o = arguments.length > 4 ? arguments[4] : void 0,
    s = p,
    l = c.uuid();
    log.info("".concat(l, "#Start loading design"), "HSApp.Io.Load", !0);
    var d = Date.now(),
    f = u.HSApp.Util.EventTrack.instance(),
    g = function() {

        var a = (0, i.default)(r.default.mark((function a(o) {

            var i, c;
            return r.default.wrap((function(a) {

                for (;;) switch (a.prev = a.next) {

                    case 0:
                    f.api("/network/OpenDesign", {

                        success: !0,
                        time: Date.now() - d,
                        code: "SUCCESS",
                        designId: e
                    }), i = u.HSApp.App.getApp(), !(c = s._verifyLoadingDesignData(o, e, t, n))  ||  "permissionerror"   == =  c  &&  u.HSApp.Util.Design.isReadOnly() ? p.migrateParams.isNewFp  ||  "u6tklt3u60yg"  ! ==   o.magic ? p.openDesign(e, n, o, i, l) : p.openFPToolDesign(!1, e, "", !0) : "permissionerror"  ! ==   c  ||  u.HSApp.Util.Design.isReadOnly()  ||  (p.loading = !1, p.jumpToDesignCaseDetail(e));
                case 1:
                case "end":
                return a.stop()
            }
    }), a)
})));
return function(e) {

    return a.apply(this, arguments)
}
}();
return f.addTag(u.HSApp.Util.EventGroupEnum.OpenDesign, "begin", {

    time: d
}),
u.HSApp.Io.Request.Design.loadDesign(e, t, void 0, a, o).then(g).catch((function(t) {

    var n, a;
    ((null   == =  (n = t = t  ||  {
    })  ||  void 0   == =  n ? void 0 : n.ret)  &&  t.ret[0].includes("FAIL_SYS_HSF")  &&  f.api("/network/OpenDesign", {

    success: !1,
    time: Date.now() - d,
    code: "ERROR",
    designId: e,
    message: t,
    unique: !0
}), log.info("".concat(l, "#Failed loading design with code ").concat(t.er), "HSApp.Io.Load", !0), null  ! ==   (a = t)  &&  void 0  ! ==   a  &&  a.ret  &&  t.ret[0].includes("FAIL_BIZ_PERMISSION_DENIED")) ? p.jumpToDesignCaseDetail(e): (log.logger("ui.open").error(t), hsw.plugin.loadingfeedback  &&  hsw.plugin.loadingfeedback.Handler.designloading(!0, "designerror"));
p.loading = !1, p.hiddenDesignMigrateStage()
}))
},
openOriginalDesign: function(e) {

    return (0, i.default)(r.default.mark((function t() {

        var n, a, o;
        return r.default.wrap((function(t) {

            for (;;) switch (t.prev = t.next) {

                case 0:
                return t.next = 1, u.HSApp.Io.Request.Design.loadDesign(e, adskUser.sid);
                case 1:
                return n = t.sent, a = l.HSCore.Doc.Metadata.getDesignMeta(e, n), t.next = 2, l.HSCore.Doc.getDocManager().newDocument(n.data, a, "", !1);
                case 2:
                return o = t.sent, t.abrupt("return", o);
                case 3:
                case "end":
                return t.stop()
            }
    }), t)
})))()
},
openDesign: function(e, t, n, a, s) {

    var c = this;
    return (0, i.default)(r.default.mark((function i() {

        var f, g, h, v, m, y, S, b, _, C, k, P, w, M, x;
        return r.default.wrap((function(r) {

            for (;;) switch (r.prev = r.next) {

                case 0:
                if (f = a.designMetadata.get("designId"), g = n.magic   == =  l.HSCore.Doc.FloorplanMeta.magic, h = p.migrateParams.isNewFp  &&  !g, !t  &&  h  &&  p.showDesignMigrateStage(1), v = {

                    province: null,
                    city: null,
                    district: null,
                    neighbor: null,
                    bedroomNum: -1,
                    livingroomNum: -1,
                    bathroomNum: -1,
                    style: null
                }, "string"  ==  typeof n.attributes ? v = JSON.parse(n.attributes) : "object"   == =  (0, o.default)(n.attributes)  &&  (v = n.attributes), m = t  &&  d() ? f  ||  "" : e, p.processAjaxData(n.name, n.status, m, v), t  &&  (n.originApartmentId = n.id), y = f  &&  t  &&  d() ? a.designMetadata.toObject() : l.HSCore.Doc.Metadata.getDesignMeta(m, n), !h) {

                r.next = 3;
                break
            }
        if (!y.originalAccessoryAssetId) {

            r.next = 2;
            break
        }
    return p.migrateParams.isOriginalAccessoryMigrate = !0, r.next = 1, c.openOriginalDesign(y.originalAccessoryAssetId);
    case 1:
    p.migrateParams.originalAccessoryData = r.sent;
    case 2:
    p.migrateParams.result = n;
    case 3:
    return r.prev = 3, p.migrateParams.isOriginalAccessoryMigrate = !1, (C = y.attributes)  &&  "houseremodeling"   == =  C.viewMode  &&  (C.viewMode = "default"), a.appParams.assetId = e, k = l.HSCore.Migration.disableDiyJoint, t  &&  (l.HSCore.Migration.disableDiyJoint = !0), r.next = 4, null   == =  (S = p.handler)  ||  void 0   == =  S ? void 0 : S.dumpServicesBeforeOpenDocument(a, n, {

        isFpcollection: t,
        designId: e
    });
case 4:
return r.next = 5, a.openDocument(n.data, y);
case 5:
return l.HSCore.Migration.disableDiyJoint = k, n.userId   == =  u.HSApp.Config.FP_COLLECTION_SUPER_MANAGER_USER_ID  &&  a.designMetadata.set("attributes", {

    floorplanId: e
}), t  &&  !f  &&  (P = {

bedroomNum: n.bedroomNum,
livingroomNum: n.livingroomNum,
bathroomNum: n.bathroomNum
}, w = {

neighbor: n.neighbor,
provinceId: n.provinceId,
provinceName: n.provinceName,
cityId: n.cityId,
cityName: n.cityName,
districtId: n.districtId,
districtName: n.districtName
}, a.designMetadata.set("designName", n.neighbor), a.designMetadata.set("basicAttributes", P), a.designMetadata.set("address", w), p.setFPFlag(!1)), r.next = 6, null   == =  (b = p.handler)  ||  void 0   == =  b  ||  null   == =  (_ = b.openDumpServicesData)  ||  void 0   == =  _ ? void 0 : _.call(b, a, n, {

isFpcollection: t,
designId: e
});
case 6:
!t  &&  h  &&  p.showDesignMigrateStage(3, 3e3), log.info("".concat(s, "#Success loading design"), "HSApp.Io.Load", !0), p.loading = !1, p.loadSuccessSignal.dispatch(), hsw.plugin.loadingfeedback.Handler.designloading(!0, "opened"), t  &&  d()  &&  a.designMetadata.flush(), r.next = 8;
break;
case 7:
r.prev = 7, x = r.catch(3), log.logger("ui.open").error("app.openDocument() " + ((null  ==  x ? void 0 : x.stack)  ||  x)), hsw.plugin.loadingfeedback  &&  (M = !1   == =  (null  ==  x ? void 0 : x.success) ? null  ==  x ? void 0 : x.message : void 0, hsw.plugin.loadingfeedback.Handler.designloading(!0, "designerror", M)), p.loading = !1, p.hiddenDesignMigrateStage();
case 8:
case "end":
return r.stop()
}
}), i, null, [
[3, 7]
])
})))()
},
postMessageWithDesignId: function(e) {

    var t = u.HSApp.Util.Url.getQueryStrings(),
    n = t.env,
    a = t.taobaoId,
    r = t.reenterurl;
    n  &&  a  &&  r  &&  window.parent  &&  window.parent.postMessage({

        eventType: "refreshDesignId",
        data: {

            designId: e
        }
}, "*")
},
openNewDocument: function(e) {

    e.pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom).cancelSingleRoom();
    var t = e.pluginManager.getPlugin("hsw.plugin.persistence.Plugin");
    t  &&  t.execteActionWithCheckSavingStatus((function() {

        var n = document.getElementById("totalOverlay");
        n  &&  (n.style.display = "none"), e.clearAutoSave(), onNewDocument(), t.openDumpServicesData({
        }), $(".uploadedImage").html("").hide(), $(".designTitle .dname").html(ResourceManager.getString("pageHeader_name_of_design")), p.emptyUrlPath()
})),
p.loading = !1
},
openFPToolDesign: function(e, t, n, a, r) {

    var o = u.HSApp.Util.Url,
    i = window.location.href;
    i.includes("assetId") ? t ? (i = o.replaceParamsInUrl({

        assetId: t
    }), r  &&  (i = o.addParam(i, "versionID", r))) : e  &&  (i = o.replaceParamsInUrl({

    assetId: ""
})) : t  &&  (i = o.addParam(i, "assetId", t), r  &&  (i = o.addParam(i, "versionID", r))),
void 0  ! ==   e  &&  void 0   == =  o.getQueryStrings().preciseFP ? i = o.addParam(i, "preciseFP", !e) : void 0  ! ==   e ? i = o.replaceParamsInUrl({

    preciseFP: String(!e)
}, i) : void 0   == =  e  &&  (i = o.deleteParamInUrl(i, "preciseFP"), i = o.deleteParamInUrl(i, "assetId")),
a ? window.location.href = i : window.open(i, n, "noopener=yes, noreferrer=yes"),
p.loading = !1
},
showDesignMigrateStage: function(e, t) {

    if (!("tpzz"   == =  u.HSApp.App.getApp().appParams.biz)) {

        var n = "",
        a = "";
        1   == =  e ? n = ResourceManager.getString("migrate_design_case_dialog_stage_one") : 2   == =  e ? n = ResourceManager.getString("migrate_design_case_dialog_stage_two") : 3   == =  e  &&  (n = ResourceManager.getString("migrate_design_case_dialog_stage_three"), a = ResourceManager.getString("migrate_design_case_dialog_stage_three_extra")),
        setTimeout((function() {

            p.migrateParams.stage = e, u.HSApp.UI.FullScreenLoading.show(n, 2, a, e, 3)
        }), t  ||  0)
}
},
hiddenDesignMigrateStage: function() {

    p.migrateParams.stage = 0,
    u.HSApp.UI.FullScreenLoading.hide()
}
}
}
