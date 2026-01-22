/**
 * Module: Handler
 * Original ID: 300625
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var a = o(n(796219)),
i = o(n(751224)),
r = o(n(684190)),
l = o(n(999944)),
s = o(n(758919)),
c = o(n(565816));
t.Handler = function() {

    return (0, l.default)((function e(t, n) {

        (0, r.default)(this, e), this._app = t, this.searchParams = void 0, this.entityCategoryIdsMap = void 0, this.currentEnv = this._getCurrentEnv(), this._catalogPlugin = n[HSFPConstants.PluginType.Catalog], this._signalHook = new HSCore.Util.SignalHook(this), this._selectedContent = void 0, this._needShowDialog = !1, this._recommendation = new c.default, this._noShowDialog = !1
    }), [{

        key: "init",
        value: function() {

            var e = this._app.selectionManager,
            t = this._app.cmdManager;
            this._signalHook.listen(e.signalSelectionChanged, this._onSelectionChange).listen(this._app.environmentManager.signalEnvironmentActivating, this._hideDialog).listen(this._catalogPlugin.signalMenuItemClick, this._hideDialog).listen(this._catalogPlugin.signalShowCatalog, this.signalShowCatalog).listen(t.signalCommandTerminated, this.commandTerminated).listen(t.signalCommandStarting, this.commandStarting).listen(this._app.signalDocumentOpened, this._onDocumentOpened), this._throttleSelectionChanged = _.throttle(this.updateRecommend.bind(this), 50, {

                leading: !1,
                trailing: !0
            }), this.canRecommend = !0;
        var n = HSApp.Util.Url.getQueryStrings();
        this._hideRecommendEntry = "string"  ==  typeof n.env  &&  "icbu"   == =  n.env  ||  "fp"   == =  HSApp.Config.TENANT
    }
}, {

key: "signalShowCatalog",
value: function(e) {

    var t = (null  ==  e ? void 0 : e.data).isShow;
    this.canRecommend = t
}
}, {

key: "_onDocumentOpened",
value: function(e) {

    this.setNoShowDialog(!1)
}
}, {

key: "setNoShowDialog",
value: function(e) {

    this._noShowDialog = e
}
}, {

key: "getNoShowDialog",
value: function() {

    return this._noShowDialog
}
}, {

key: "commandStarting",
value: function(e) {

    this.isCurrCmdIncludes(e)  &&  (this.canRecommend = !1)
}
}, {

key: "commandTerminated",
value: function(e) {

    this.isCurrCmdIncludes(e)  &&  (this.canRecommend = !0)
}
}, {

key: "isCurrCmdIncludes",
value: function(e) {

    var t = e  &&  e.data  &&  e.data.cmd  &&  e.data.cmd.type;
    return [HSFPConstants.CommandType.SmartReplaceContent, HSFPConstants.CommandType.PlaceProduct].includes(t)
}
}, {

key: "_uninit",
value: function() {

    this._signalHook.unlistenAll()
}
}, {

key: "_onSelectionChange",
value: function(e) {

    this._throttleSelectionChanged(e, !1)
}
}, {

key: "_getAutoRecommendData",
value: function(e) {

    var t = {

        isShowAutoRecommendItem: !1,
        floor: {
        },
    entity: {
    }
};
if (e instanceof HSCore.Model.Content) {

    var n = HSApp.Util.Recommend.getTargetSpace(e),
    o = HSApp.Util.Recommend.isNeedToRecommend(n, e);
    Object.assign(t, {

        isShowAutoRecommendItem: o,
        floor: o ? n : {
        },
    entity: o ? e : {
    }
})
}
return t
}
}, {

key: "updateRecommend",
value: (e = (0, i.default)(a.default.mark((function e(t) {

    var n, o, i, r, l, s, c, u, d, p, g = arguments;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (n = g.length > 1  &&  void 0  ! ==   g[1]  &&  g[1], this._hideDialog(), adskUser.merchentCustomizedConfig.enableAutoRecommend) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        if (!this._hideRecommendEntry) {

            e.next = 2;
            break
        }
    return e.abrupt("return");
    case 2:
    if (this.canRecommend) {

        e.next = 3;
        break
    }
return e.abrupt("return");
case 3:
if (!(o = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Guide))  ||  !o.showGuide()) {

    e.next = 4;
    break
}
return e.abrupt("return");
case 4:
if (i = this._app.selectionManager.selected(), !((r = t  &&  t.data)  &&  r.newEntities  &&  1   == =  i.length  ||  n  &&  1   == =  i.length)) {

    e.next = 10;
    break
}
if (s = i[0], null   == =  (l = s.getProxyObject)  ||  void 0   == =  l  ||  !l.call(s)) {

    e.next = 5;
    break
}
return e.abrupt("return");
case 5:
if (this._viewEnvEnable()) {

    e.next = 6;
    break
}
return e.abrupt("return");
case 6:
if (!this._selectedContent  ||  this._selectedContent.id  ! ==   s.id  ||  n) {

    e.next = 7;
    break
}
return e.abrupt("return");
case 7:
if (this._selectedContent = s, this._needShowDialog = !0, c = this._getAutoRecommendData(s), u = {

    entity: s,
    autoRecommendData: c,
    recommendDecorationsData: {

        isShowRecommendDecorationsItem: !1,
        entity: {
        }
}
}, !(s instanceof HSCore.Model.Content)  ||  s instanceof HSCore.Model.CustomizedModel  ||  s instanceof HSCore.Model.PAssembly) {

e.next = 9;
break
}
return p = this._searchFieldBuildV2(s), u.searchParams = p, this.searchParams = p, e.next = 8, this._recommendation.getProductData(this.searchParams);
case 8:
d = e.sent;
case 9:
u.modelData = d, this._showDialog(u), e.next = 11;
break;
case 10:
this.dialogComp  &&  (r  &&  r.oldEntities  ||  i.length  >=  1)  &&  this._hideDialog();
case 11:
case "end":
return e.stop()
}
}), e, this)
}))), function(t) {

return e.apply(this, arguments)
})
}, {

key: "_hideDialog",
value: function() {

    if (this._viewEnvEnable()) {

        var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Guide);
        e  &&  e.showGuide()  ||  (this.dialogComp  &&  this.dialogComp.hideDialog(), this._needShowDialog = !1)
    }
}
}, {

key: "getRecommendationProducts",
value: function(e) {

    return this._recommendation.getProductData(e)
}
}, {

key: "_showDialog",
value: function(e) {

    var t, n = this;
    if (null  !=  e  &&  null  ! ==   (t = e.modelData)  &&  void 0  ! ==   t  &&  t.total) {

        var o = document.querySelector("#plugin-container"),
        a = "fp"   == =  HSApp.Config.TENANT ? "recommend-position-global" : "recommend-position-ezhome",
        i = o.querySelector(".recommend-collocations-dialog-container");
        if (!i) {

            var r = document.createElement("div");
            r.className = "recommend-collocations-dialog-container ".concat(a), i = o.appendChild(r)
        }
    e.hideDialogCallback = function() {

        n._selectedContent = void 0
    }, this._needShowDialog  &&  (this.dialogComp = ReactDOM.render(React.createElement(s.default, {

    data: e
}), i)), HSApp.App.getApp().userTrackLogger.push("recommend.collocations.dialog", {

activeSection: "recommend",
activeSectionName: "智能推荐",
description: "智能推荐-弹框显示",
clicksRatio: {

    id: "dialogShow",
    name: "智能推荐弹框显示"
}
})
} else this._hideDialog()
}
}, {

key: "_viewEnvEnable",
value: function() {

    var e = this._app,
    t = e.activeEnvironmentId,
    n = e.viewMode2D;
    return ![HSFPConstants.Environment.CustomizedCeilingModel, HSFPConstants.Environment.CustomizedBackgroundWall, HSFPConstants.Environment.CustomizedPlatform, HSFPConstants.Environment.NCustomizedCeilingModel, HSFPConstants.Environment.NCustomizedBackgroundWall, HSFPConstants.Environment.NCustomizedPlatform, HSFPConstants.Environment.ContentMaterialReplace, HSFPConstants.Environment.ContentPartMaterialReplace, HSFPConstants.Environment.Render, HSFPConstants.Environment.ManualLighting, HSFPConstants.Environment.Bom].includes(t)  &&  (e.is3DViewActive()  ||  t   == =  e.defaultEnvironmentId  &&  n   == =  HSApp.View.ViewModeEnum.Plane)
}
}, {

key: "_updateDataEnable",
value: function(e) {

    return e instanceof HSCore.Model.Content  &&  !(e instanceof HSCore.Model.CustomizedModel)  ||  e instanceof HSCore.Model.Floor  ||  e instanceof HSCore.Model.Face  ||  e instanceof HSCore.Model.CustomizedModel  &&  e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)  ||  e.instanceOf(HSConstants.ModelClass.NgWall)
}
}, {

key: "_searchFieldBuildV2",
value: function(e) {

    var t = this,
    n = this._app,
    o = [],
    a = {

        designId: n.designMetadata.get("designId"),
        selectedModelId: e.seekId,
        roomsAttribute: [],
        otherModelIds: []
    },
i = HSCore.Util.Room.getRoomContentIn(e);
return n.floorplan.forEachFloor((function(e) {

    var r = {
    },
l = n.geometryManager.getGeometry(e);
if (l) {

    l = l.slice();
    var s = HSCore.Util.Geometry.getMassProperties(l);
    r.area = Math.abs(s[0]), r.roomId = e.id, r.roomType = e.roomType  ||  "none", r.isCurrent = !(!i  ||  i.id  ! ==   e.id), r.modelIds = [];
    var c = t._getContentsInRoom(e, t._app.floorplan);
    Object.values(c).forEach((function(e) {

        r.modelIds.push(e.seekId), o.push(e.ID)
    })), a.roomsAttribute.push(r)
}
})), n.floorplan.forEachContent((function(e) {

o.includes(e.ID)  ||  a.otherModelIds.push(e.seekId)
})), a
}
}, {

key: "_getContentsInRoom",
value: function(e, t) {

    var n = [];

    function o(t) {

        if (!e) return !0;
        if (!t) return !1;
        if (t.isContentInRoom) return t.isContentInRoom(e);
        var n = HSCore.Util.Room.getRoomContentIn(t);
        return n  &&  n.ID   == =  e.ID
    }
return t.forEachContent((function(e) {

    e instanceof HSCore.Model.Content  &&  !e.instanceOf(HSConstants.ModelClass.NgOpening)  &&  !e.group  &&  !e.instanceOf(HSConstants.ModelClass.NgCornerWindow)  &&  o(e)  &&  n.push(e)
})), t.forEachGroup((function(e) {

o(e)  &&  !e.group  &&  n.push(e)
})), n
}
}, {

key: "_getCurrentEnv",
value: function() {

    var e = HSApp.Util.Url.getQueryStrings().env;
    return e  ||  "shejijia"
}
}]);
var e
}()
}
