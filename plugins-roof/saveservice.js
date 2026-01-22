/**
 * Module: SaveService
 * Original ID: 646316
 * Exports: SaveService
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SaveService = void 0;
var r = a(n(796219)),
o = a(n(797560)),
i = a(n(751224)),
s = a(n(684190)),
l = a(n(999944)),
u = a(n(126007)),
c = a(n(474653)),
d = a(n(713688)),
p = a(n(690294)),
f = a(n(761219)),
g = n(635589),
h = n(675047),
v = n(721705),
m = n(90850),
y = n(256765),
S = n(55766);

function b(e, t) {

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

function _(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? b(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : b(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function C(e, t, n) {

    return t = (0, c.default)(t),
    (0, u.default)(e, k() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function k() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (k = function() {

    return !!e
})()
}

function P(e, t, n, a) {

    var r = (0, d.default)((0, c.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.SaveService = function(e) {

    function t(e) {

        var n;
        return (0, s.default)(this, t),
        (n = C(this, t, [e])).savePostDataStage = void 0,
        n.savePostDataStage = new v.SavePostDataStage({

            app: n.app
        }),
    n.registerService("loadingCheck", m.SaveStageEnum.Check, new y.LoadingCheckTask),
    n.registerService({

        name: "loginCheck"
    }, m.SaveStageEnum.Check, new y.LoginCheckTask),
n.registerService("designEditStateTask", m.SaveStageEnum.Check, new y.DesignEditStateTask),
n.registerService("readOnlyCheck", m.SaveStageEnum.Check, new y.ReadonlyCheckTask),
n.registerService("readonlyModeCheck", m.SaveStageEnum.Check, new y.ReadonlyModeCheckTask),
n.registerService("versionCheck", m.SaveStageEnum.Check, new y.VersionCheckTask),
n.registerService("roomClosedCheckTask", m.SaveStageEnum.Check, new y.RoomClosedCheckTask),
n.registerService("saveFormCheck", m.SaveStageEnum.Check, new y.SaveFormCheckTask(n)),
n.registerService("saveAsCheckTask", m.SaveStageEnum.Check, new y.SaveAsCheckTask),
n.registerService("uploadThumbTask", m.SaveStageEnum.Check, new y.UploadThumbTask),
n.registerService("exportRoominfoTask", m.SaveStageEnum.Subsequent, y.ExportRoominfoTask.getExportRoominfoTask()),
n.registerService("updateSceneJson", m.SaveStageEnum.Subsequent, new y.UpdateSceneJson),
n
}
return (0, p.default)(t, e),
(0, l.default)(t, [{

        key: "save",
        value: function(e) {

            return this.currentSaveParams  &&  this.currentSaveParams.isSaveas  !=  e.isSaveas ? new Promise((function() {
            })) : P(t, "save", this, 3)([e])
    }
}, {

key: "saveGetData",
value: function(e, n) {

    var a = this.getSoftClothList();
    return a.length > 0  &&  NWTK.mtop.SoftCloth.saveDesignSimulate({

        data: {

            json_arg: JSON.stringify({

                clothJidList: a
            })
    }
}), P(t, "saveGetData", this, 3)([e, n])
}
}, {

key: "saveSubsequent",
value: function(e, t) {

    return this.saveSubsequentStage.execute(e, t)
}
}, {

key: "getData",
value: function(e) {

    var t = e.isSaveas;
    return this.API.getSaveRequestData(this.app.floorplan, {

        needUnderlay: e.needUnderlay,
        isSaveas: t,
        isAutoCreate: e.isAutoCreate
    })
}
}, {

key: "savePostDate",
value: (n = (0, i.default)(r.default.mark((function e(t, n) {

    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.abrupt("return", this.savePostDataStage.execute(t, n));
            case 1:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function(e, t) {

return n.apply(this, arguments)
})
}, {

key: "onSaveSucceeded",
value: function(e, n) {

    var a = this;
    return P(t, "onSaveSucceeded", this, 3)([e, n]).then((function() {

        e.needUnderlay  ||  a.API.removeUnderlay(a.app), a.API.updateUrlBar(a.app)
    })).then((function() {

    var e = a.globalAPI.getDesignId(a.app),
    t = HSApp.Util.Url.getQueryStrings(),
    n = t.env,
    r = t.taobaoId,
    o = t.reenterurl;
    return n  &&  r  &&  o  &&  window.parent  &&  window.parent.postMessage({

        eventType: "refreshDesignId",
        data: {

            designId: e
        }
}, "*"), HSApp.Util.Url.isInFrame()  &&  window.parent.postMessage({

eventType: "SaveSuccess"
}, "*"), a.saveSuccessfullyTime(), a.app.isFloorplanDirty = !1, {

status: "success"
}
}))
}
}, {

key: "getSignalData",
value: function(e, n) {

    var a = e.isSaveas ? "saveas" : this.globalAPI.getDesignId(this.app) ? "update" : "save",
    r = e.isSaveas;
    return _(_({
    }, P(t, "getSignalData", this, 3)([e, n])), {
}, {

create: r,
saveType: a
})
}
}, {

key: "showSaveDialog",
value: function(e) {

    var t = this,
    n = e.isSaveas;
    return new Promise((function(e, a) {

        var r = t.app.designMetadata,
        o = document.querySelector(".popupcontainer");
        if (!o) return a("cannot find dom .popupcontainer to show save dialog");
        var i, s, l = function() {

            (ReactDOM.unmountComponentAtNode(o), a({

                status: "cancel"
            }), HSApp.PartnerConfig.ENABLE_FIRST_SAVE_SURVEY)  &&  (window.localStorage  &&  (window.localStorage.getItem("firstSaveSuccessfullyTime")  ||  window.open(HSApp.PartnerConfig.FIRST_SAVE_CANCEL_SAVE_SURVEY, "_blank", "noopener=yes, noreferrer=yes")))
    },
u = t.app.pluginManager.getPlugin(HSFPConstants.PluginType.CommonUI),
c = null  ==  u ? void 0 : u.createDropdownMenu,
d = n ? ResourceManager.getString("save_design_as") : ResourceManager.getString("save_design"),
p = "";
n  ||  g.HSCore.Util.String.matchGUID(t.globalAPI.getDesignId(t.app))  &&  !t.globalAPI.isOwner() ? (i = "0", s = "0", p = ResourceManager.getString("save_design_as_name_prefix")  ||  "copy of ") : (i = t.API.getAcsProjectId(t.app), s = t.API.getAcsAssetId(t.app));
var h = {

    windowname: "savedialog",
    title: d,
    contents: React.createElement(f.default, {

        designName: p + r.get("designName"),
        description: r.get("description"),
        documentStatus: r.get("documentStatus"),
        acsprojectid: i,
        acsassetid: s,
        address: t.API.getAddress(t.app),
        basicAttributes: t.API.getBasicAttributes(t.app),
        dropdown: c,
        onCancel: l,
        onSave: function(t) {

            return ReactDOM.unmountComponentAtNode(o), r.set("designName", t.designName), r.set("documentStatus", t.documentStatus), r.set("attributes", t.attributes), r.set("address", t.address), r.set("basicAttributes", t.basicAttributes), e({

                status: "success",
                data: {

                    formData: t
                }
        })
}
}),
width: (0, S.isHXRR)() ? 520 : 500,
submitcall: new Function,
cancelcall: l
},
v = u.createPopupwindow(h);
ReactDOM.render(v, o)
}))
}
}, {

key: "updateThumbnail",
value: function() {

    var e = this;
    return !(arguments.length > 0  &&  void 0  ! ==   arguments[0])  ||  arguments[0] ? this.API.exportImgFromCanvas(this.app, "thumbnail 3d", {

        width: 1920,
        height: 1080,
        forground: !1
    }).then((function(t) {

    return e.app.designMetadata.set("threeDThumbnail", t), Promise.resolve("Success")
})) : Promise.resolve("Success")
}
}, {

key: "getSoftClothList",
value: function() {

    var e = [];
    return this.app.floorplan.forEachContent((function(t) {

        t instanceof g.HSCore.Model.SoftCloth  &&  !t.isSimulated  &&  (e.includes(t.simulatedContent.jid)  ||  e.push(t.simulatedContent.jid))
    })), e
}
}, {

key: "saveSuccessfullyTime",
value: function() {

    if (window.localStorage) {

        var e = window.localStorage;
        e.getItem("firstSaveSuccessfullyTime")  ||  e.setItem("firstSaveSuccessfullyTime", new Date(Date.now()).toISOString())
    }
}
}]);
var n
}(h.BaseSaveService)
}
