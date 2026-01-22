/**
 * Module: module_152050
 * Original ID: 152050
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(796219)),
o = n(a(797560)),
i = n(a(420799)),
l = n(a(751224)),
c = n(a(684190)),
s = n(a(999944)),
u = n(a(126007)),
d = n(a(474653)),
p = n(a(690294)),
f = a(518193),
m = n(a(989885)),
g = n(a(195455)),
h = a(635589),
y = a(750121);

function v(e, t) {

    var a = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var n = Object.getOwnPropertySymbols(e);
        t  &&  (n = n.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    a.push.apply(a, n)
}
return a
}

function b(e) {

    for (var t = 1; t < arguments.length; t++) {

        var a = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? v(Object(a), !0).forEach((function(t) {

        (0, o.default)(e, t, a[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : v(Object(a)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
}))
}
return e
}

function _(e, t, a) {

    return t = (0, d.default)(t),
    (0, u.default)(e, C() ? Reflect.construct(t, a  ||  [], (0, d.default)(e).constructor) : t.apply(e, a))
}

function C() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (C = function() {

    return !!e
})()
}
var S = a(164011),
P = a(193735),
k = "SelectRoom",
w = "Default",
T = function(e) {

    return e.All = "ToolInspirationGenerateAll",
    e.SoftDecoration = "ToolInspirationGenerateFurnishingLayout",
    e.HardDecoration = "ToolInspirationGenerateInteriorFinishLayout",
    e
}(T  ||  {
}),
M = function(e) {

    return e.All = "all",
    e.SoftDecoration = "softDecoration",
    e.HardDecoration = "hardDecoration",
    e
}(M  ||  {
}),
D = "popup_confirm_apply_hard_decoration_title",
I = "popup_confirm_apply_soft_decoration_title",
E = "popup_confirm_apply_template_title",
x = {

    all: "All",
    softDecoration: "Soft",
    hardDecoration: "Hard"
};
t.default = function(e) {

    function t(e) {

        var a;
        (0, c.default)(this, t),
        (a = _(this, t))._wholeHouseFlag = void 0,
        a._app = void 0,
        a._selectedRoom = void 0,
        a._stylerTemplate = void 0,
        a._appliedRooms = void 0;
        var n = e.app,
        r = e.catalogPlugin,
        o = e.storage,
        i = e.stylerTemplate,
        l = e.room,
        s = e.restore,
        u = e.isHelpDesign,
        d = e.showMaterialPickUpPage,
        p = e.disablePanel,
        f = void 0  ! ==   p  &&  p,
        m = e.signalTemplateDesignToLog;
        return a._app = n,
        a._catalogPlugin = r,
        a._storage = o,
        a._stylerTemplate = i,
        a._selectedRoom = l,
        a._showMaterialPickUpPage = d,
        a._currentRoom = void 0,
        a._isSelectingRoom = !1,
        a._restore = s,
        a._isHelpDesign = u,
        a._signalHook = new h.HSCore.Util.SignalHook(a),
        a._wholeHouseFlag = !!a._stylerTemplate.contentType.isTypeOf(HSCatalog.ContentTypeEnum.FullRoom),
        a._setTimeoutId = void 0,
        a._softDecoData = void 0,
        a._disablePanel = f,
        a._signalTemplateDesignToLog = m,
        a._startLogging = !1,
        a._appliedRooms = [],
        a
    }
return (0, p.default)(t, e),
(0, s.default)(t, [{

        key: "onExecute",
        value: function() {

            this._onStatusChanged()
        }
}, {

key: "onReceive",
value: function(e, t) {

    var a = !0;
    switch (e) {

        case HSFPConstants.CommandMessage.Content:
        t.productType   == =  HSCatalog.ProductTypeEnum.StylerTemplate ? (this._stylerTemplate = t, this._onStatusChanged()) : a = !1;
        break;
        case "mouseover":
        this._app.is3DViewActive()  &&  this._updateCursorStatus(k);
        break;
        case "mouseout":
        this._app.is3DViewActive()  &&  this._updateCursorStatus(w);
        break;
        case "keydown":
        t.keyCode   == =  f.HSApp.Util.Keyboard.KeyCodes.ESC  &&  this._cancelImport();
        break;
        case "click":
        if (this._selectedRoom) return this._cancelImport(), a;
        var n;
        if (t.entity  &&  t.entity instanceof h.HSCore.Model.Floor) n = t.entity;
        else if (t.position) {

            var r = Object.values(this._app.floorplan.rooms);
            n = m.default.getClickEventPositionRoom(t.position, r)
        }
    n ? (this._selectedRoom = n, this._selectRoomEnd(), this._onStatusChanged()) : this._cancelImport();
    break;
    default:
    a = !1
}
return a
}
}, {

key: "_onStatusChanged",
value: function() {

    this._stylerTemplate  &&  (this._startLogging  ||  (this._addTrackLog("start"), this._startLogging = !0), this._selectedRoom  ||  this._wholeHouseFlag ? (this._appliedRooms.length = 0, this._wholeHouseFlag ? this._applyWholehouseDesign() : this._applyRoomDesign()) : this._selectRoomStart())
}
}, {

key: "_dehighlightRoom",
value: function(e) {

    this._isSelectingRoom  &&  (e.setFlagOff(h.HSCore.Model.RoomFlagEnum.hoverOn, !0), this._updateCursorStatus(w), this._currentRoom = void 0)
}
}, {

key: "_highlightRoom",
value: function(e) {

    this._isSelectingRoom  &&  (e.setFlagOn(h.HSCore.Model.RoomFlagEnum.hoverOn, !0), this._updateCursorStatus(k), this._currentRoom = e)
}
}, {

key: "_cancelImport",
value: function() {

    this._onTerminate(!0), this._addTrackLog("end", "cancel")
}
}, {

key: "_completeImport",
value: function() {

    this._onTerminate(!1)
}
}, {

key: "_onTerminate",
value: function(e) {

    this._signalHook.unlistenAll(), e  ||  (this._isSelectingRoom ? this._storage.redoData = f.HSApp.Util.ImportUtil.collectRestoreData([this._currentRoom.id]) : this._storage.redoData = f.HSApp.Util.ImportUtil.collectRestoreData()), this._selectRoomEnd(), this._session  &&  this._session.end(), this.mgr.complete(this)
}
}, {

key: "_selectRoomStart",
value: function() {

    this._isSelectingRoom = !0, f.HSApp.Selection.Manager.unselectAll(), this._app.getActive2DView().fit();
    var e = ResourceManager.getString("livehint_autotyler_choose_room");
    LiveHint.show(e, void 0, void 0, {

        canclose: !0
    }), this._app.is3DViewActive()  &&  this._updateCursorStatus(k)
}
}, {

key: "_updateCursorStatus",
value: function(e) {

    var t = f.HSApp.View.CursorEnum.default;
    if (e   == =  k) t = "cursor:url(".concat(S, "), url(").concat(P, "), pointer");
    else t = f.HSApp.View.CursorEnum.default;
    this._app.activeView.context.cursorStatus.setCurrentStatus(t)
}
}, {

key: "_selectRoomEnd",
value: function() {

    this._isSelectingRoom  &&  (LiveHint.hide(), this._currentRoom  &&  this._dehighlightRoom(this._currentRoom), this._isSelectingRoom = !1)
}
}, {

key: "_importDesignCanceled",
value: function() {

    this._cancelImport()
}
}, {

key: "_roomDesignApplied",
value: function() {

    this._saveToFloorplanExt(), this._completeImport()
}
}, {

key: "_saveToFloorplanExt",
value: function() {

    if (this._appliedRooms.length) {

        var e = f.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Autostyler);
        null  ==  e  ||  e.saveImportTemplateToFloorplanExt(this._stylerTemplate, this._appliedRooms)
    }
}
}, {

key: "_createApplyMessageBox",
value: function() {

    var e = "";
    switch (this._stylerTemplate.apply) {

        case "hardDecoration":
        e = D;
        break;
        case "softDecoration":
        e = I;
        break;
        default:
        e = E
    }
return MessageBox.create(ResourceManager.getString("popup_confirm_import_design_msg"), [ResourceManager.getString("popup_confirm_import_design_cancel"), ResourceManager.getString("popup_confirm_import_design_ok")], 1, {

    title: ResourceManager.getString(e)
})
}
}, {

key: "_applyRoomDesign",
value: function() {

    var e = this;
    if (this._selectedRoom  &&  this._stylerTemplate) {

        if (!this._stylerTemplate.designId  ||  !this._stylerTemplate.roomId) {

            var t = ResourceManager.getString("livehint_autotyler_apply_design_template_invalid"),
            a = {

                status: LiveHint.statusEnum.warning,
                canclose: !0
            };
        return LiveHint.show(t, 4500, void 0, a), void this._cancelImport()
    }
var n = this._selectedRoom.roomType,
r = this._stylerTemplate.designId,
o = function() {

    (new Date).toLocaleString("zh", {

        hour12: !1
    });
var t = f.HSApp.App.getApp().designMetadata.get("designId"),
a = f.HSApp.Util.EventTrack.instance(),
o = f.HSApp.Util.Url.getQueryStrings().env,
i = o  ||  "shejijia";
a.track(f.HSApp.Util.EventGroupEnum.Catalog, "import_styler_template_event", {

    designID: "".concat(t),
    roomType: "".concat(n),
    templateId: r,
    env: i,
    timestamp: Date.now()
}), f.HSApp.UI.FullScreenLoading.show(ResourceManager.getString("autostyler_importing")), requestAnimationFrame((function() {

requestAnimationFrame((function() {

    e.cmdHelper = new g.default, e._signalHook.listen(e.cmdHelper.signalImportDesignCanceled, e._importDesignCanceled), e._signalHook.listen(e.cmdHelper.signalRoomDesignApplied, e._roomDesignApplied), e._addToDesign(!1)
}))
}))
};
if (this._storage.DontShowImportConfirmDialog) o();
else this._createApplyMessageBox().show((function(t, a) {

    a  &&  (e._storage.DontShowImportConfirmDialog = a), 0   == =  t ? o() : e._cancelImport()
}))
} else this._cancelImport()
}
}, {

key: "_applyWholehouseDesign",
value: function() {

    var e = this;
    if (this._stylerTemplate) {

        if (0   == =  Object.keys(this._app.floorplan.rooms).length) {

            var t = ResourceManager.getString("livehint_autotyler_apply_design_noroom");
            return LiveHint.show(t, void 0, void 0, {

                canclose: !0
            }), void this._cancelImport()
    }
var a = [];
if (Object.values(this._app.floorplan.rooms).forEach((function(e) {

    e.roomType  &&  a.push(e.roomType)
})), 0   == =  a.length) {

var n = ResourceManager.getString("livehint_autotyler_apply_design_noroomtype");
return LiveHint.show(n, void 0, void 0, {

    canclose: !0
}), void this._cancelImport()
}
var r = this._stylerTemplate.designId;
if (!r) {

    var o = ResourceManager.getString("livehint_autotyler_apply_design_template_invalid"),
    i = {

        status: LiveHint.statusEnum.warning,
        canclose: !0
    };
return LiveHint.show(o, 4500, void 0, i), void this._cancelImport()
}
var l = function() {

    (new Date).toLocaleString("zh", {

        hour12: !1
    });
var t = f.HSApp.App.getApp().designMetadata.get("designId"),
n = f.HSApp.Util.EventTrack.instance(),
o = f.HSApp.Util.Url.getQueryStrings().env,
i = o  ||  "shejijia";
n.track(f.HSApp.Util.EventGroupEnum.Catalog, "import_styler_template_event", {

    designID: "".concat(t),
    roomType: "".concat(a),
    templateId: r,
    env: i,
    timestamp: Date.now()
}), f.HSApp.UI.FullScreenLoading.show(ResourceManager.getString("autostyler_importing")), requestAnimationFrame((function() {

requestAnimationFrame((function() {

    e.cmdHelper = new g.default, e._signalHook.listen(e.cmdHelper.signalImportDesignCanceled, e._importDesignCanceled), e._signalHook.listen(e.cmdHelper.signalRoomDesignApplied, e._roomDesignApplied), e._addToDesign(!0)
}))
}))
};
if (this._storage.DontShowImportConfirmDialog) l();
else this._createApplyMessageBox().show((function(t, a) {

    a  &&  (e._storage.DontShowImportConfirmDialog = a), 0   == =  t ? l() : e._cancelImport()
}))
} else this._cancelImport()
}
}, {

key: "_applyToDesign",
value: (u = (0, l.default)(r.default.mark((function e(t, a, n) {

    var o, l, c, s, u, d, p, m, g, y, v, b, _, C, S, P, k, w, T, M, D = this,
    I = arguments;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (l = I.length > 3  &&  void 0  ! ==   I[3] ? I[3] : [], c = I.length > 4  &&  void 0  ! ==   I[4] ? I[4] : [], s = t.roomData, u = void 0   == =  s ? {
            } : s, d = t.replacedOpenings, p = void 0   == =  d ? {
        } : d, m = t.materials, g = void 0   == =  m ? {
    } : m, y = t.metas, v = void 0   == =  y ? {
} : y, b = t.templateDesignId, _ = void 0   == =  b ? "" : b, "softDecoration"   == =  this._stylerTemplate.apply  ||  0  ! ==   c.length) {

e.next = 1;
break
}
return this._handleFail("", ResourceManager.getString("livehint_autotyler_apply_design_failed")), e.abrupt("return");
case 1:
C = {

    ceilingAndFeatureWallData: {
    },
featureWallIds: []
}, P = v, k = Object.keys(u)  ||  [];
try {

    C = f.HSApp.Util.ImportUtil.handleCeilingAndFeatureWallData(k, u)
} catch (e) {
}
return "hardDecoration"  ! ==   this._stylerTemplate.apply  &&  (this._softDecoData = n), S = f.HSApp.Util.ImportUtil.collectSeekIds(this._stylerTemplate.apply, n, C, p, P), e.next = 2, f.HSApp.Util.ImportUtil.getProductBySeekIds(S, P);
case 2:
return this._session = this.context.transManager.startSession(), (w = new f.HSApp.Util.SudaDefaultProvider(this._stylerTemplate)).excludedFloors = l, T = w.importToFloorplan(u, v, a, p, g, this._selectedRoom, _, n, P  ||  {
}, C.ceilingAndFeatureWallData, t.cabinetStyles, t.version, void 0), M = k.map((function(e) {

return D._app.floorplan.getEntityById(e)
})).filter((function(e) {

return e  &&  e instanceof h.HSCore.Model.Floor
})), (o = this._appliedRooms).push.apply(o, (0, i.default)(M)), f.HSApp.Util.EventTrack.instance().track(f.HSApp.Util.EventGroupEnum.AutoStyler, "apply_styler_template_event", {

sampleRoomID: _
}), e.abrupt("return", T.then((function() {

D._storage.proxyObjectsMap = w.proxyObjectsMap, (new Date).toLocaleString("zh", {

    hour12: !1
});
var e = f.HSApp.View.Base.LoadingTaskManager.instance();
D._signalHook.listen(e.signalFlushEnd, (function() {

    D.handleImportEnding(), D._signalHook.unlisten(e.signalFlushEnd)
}));
var t = D;
D._setTimeoutId = setTimeout((function() {

    0   == =  e.getInProgressTasks().length  &&  t.handleImportEnding()
}), 5e3), D._app.transManager.clear()
})).catch((function(e) {

D.cmdHelper.dealwithSuccessLogicAfterImport("finished!"), D._app.transManager.clear()
})));
case 3:
case "end":
return e.stop()
}
}), e, this)
}))), function(e, t, a) {

return u.apply(this, arguments)
})
}, {

key: "handleImportEnding",
value: function(e) {

    this._setTimeoutId  &&  (clearTimeout(this._setTimeoutId), this._setTimeoutId = null);
    var t = [],
    a = this._softDecoData,
    n = !1,
    r = "hardDecoration"  ! ==   this._stylerTemplate.apply;
    try {

        if (r) {

            var o = {
            };
        a  &&  Object.values(a).forEach((function(e) {

            var t = e.sourceRoomType,
            a = e.sourceRoomRestContents,
            n = e.sourceRoom;
            a  &&  a.length > 0  &&  n  &&  (o[n] ? o[n].contents = o[n].contents.filter((function(e) {

                return a.indexOf(e) > -1
            })) : o[n] = {

            roomType: ResourceManager.getString("model_roomtype_" + (t  ||  "undefined")),
            contents: a
        })
}));
var i = [];
Object.values(o).forEach((function(e) {

    t.push([e.roomType, e.contents]), i.xPushCollection(e.contents)
})), t.length > 0  &&  (t.length > 1  &&  t.unshift([ResourceManager.getString("auto_styler_all"), Array.from(new Set(i))]), n = !0)
}
} catch (e) {
} finally {

this.cmdHelper.dealWithSuccessLogicAfterImport(this._restore, this._selectedRoom, n, e)
}
try {

    if (r) {

        f.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog);
        if (this._disablePanel  &&  (n = !1), n) {

            var l = this._stylerTemplate;
            this._showMaterialPickUpPage  &&  this._showMaterialPickUpPage({

                data: t,
                showPanel: !0,
                copyright: l.copyright,
                area: l.area,
                name: l.name,
                isWholeHouse: this._wholeHouseFlag
            })
    } else this._showMaterialPickUpPage  &&  this._showMaterialPickUpPage({

    data: t,
    showPanel: !1,
    copyright: "",
    area: "",
    name: "",
    isWholeHouse: !0
})
}
} catch (e) {
}
this._addTrackLog("end")
}
}, {

key: "_getFailureTip",
value: function(e) {

    if (isNaN(e)) return ResourceManager.getString("livehint_autotyler_apply_design_failed");
    switch (e) {

        case 14513:
        default:
        return ResourceManager.getString("livehint_autotyler_apply_design_template_invalid");
        case 14517:
        return ResourceManager.getString("livehint_autotyler_apply_design_noroommatched");
        case 14521:
        return ResourceManager.getString("livehint_autotyler_apply_design_timeout")
    }
}
}, {

key: "_postApplyToDesignByConstraintLayout",
value: (o = (0, l.default)(r.default.mark((function e(t, a) {

    var n, o, i = this;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            t  &&  (this._softDecoData  ||  (this._softDecoData = {
            }), this._softDecoData = b(b({
        }, this._softDecoData), t), f.HSApp.Util.EventTrack.instance().track(f.HSApp.Util.EventGroupEnum.AutoStyler, "apply_styler_template_event", {

        sampleRoomID: this._stylerTemplate.id
    }), n = f.HSApp.View.Base.LoadingTaskManager.instance(), this._signalHook.listen(n.signalFlushEnd, (function() {

    i.handleImportEnding(a), i._signalHook.unlisten(n.signalFlushEnd)
})), o = this, this._setTimeoutId = setTimeout((function() {

0   == =  n.getInProgressTasks().length  &&  o.handleImportEnding(a)
}), 5e3), this._app.transManager.clear());
case 1:
case "end":
return e.stop()
}
}), e, this)
}))), function(e, t) {

return o.apply(this, arguments)
})
}, {

key: "_addToDesign",
value: (n = (0, l.default)(r.default.mark((function e(t) {

    var a, n, o, l, c, s, u, d, p, m, g, v, _, C, S, P, k, w, T, M, D, I, E, A, R, H, O, N, B, F, L = this;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (a = this._stylerTemplate, n = a.id, o = a.roomId ? a.roomId : "", l = null, c = void 0, t  ||  (l = [{

                    templateRoom: this._selectedRoom,
                    designRoom: a
                }], c = this._selectedRoom), this._isHelpDesign  ||  f.HSApp.Util.EventTrack.instance().track(f.HSApp.Util.EventGroupEnum.AutoStyler, "migrate_room_event", {

            sRoomType: t ? "Full" : c.roomType,
            sType: x[a.apply]
        }), s = !0, u = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.ConstraintLayout), d = [], p = new Map, m = [], g = [], v = null  ==  u ? void 0 : u.getUseConstraintLayoutFlag(), !u  ||  !v) {

        e.next = 10;
        break
    }
if (t  ||  !u.isSupportableRoomType(null  ==  a  ||  null   == =  (_ = a.customizedRoom)  ||  void 0   == =  _ ? void 0 : _.roomType, null   == =  (C = this._selectedRoom)  ||  void 0   == =  C ? void 0 : C.roomType, !1)) {

    e.next = 5;
    break
}
return s = !1, (S = !u.isSupportableRoomType(a.customizedRoom.roomType, this._selectedRoom.roomType))  &&  (P = this._selectedRoom.roomType, this._selectedRoom.roomType = a.customizedRoom.roomType), e.next = 1, u.applyTemplateToSingleRoom({

    targetFloor: this._selectedRoom,
    designId: a.designId,
    floorId: a.roomId,
    applyType: a.apply,
    replace: !0,
    canUseInternal: !0
});
case 1:
if (k = e.sent, S  &&  (this._selectedRoom.roomType = P), !k) {

    e.next = 3;
    break
}
return this._appliedRooms.push(this._selectedRoom), e.next = 2, this._postApplyToDesignByConstraintLayout(k.softDecoData, {

    useConstraintLayout: !0
});
case 2:
e.next = 4;
break;
case 3:
s = !0;
case 4:
e.next = 10;
break;
case 5:
if (!t) {

    e.next = 10;
    break
}
if (T = [], h.HSCore.Util.Layer.getActiveLayer().forEachRoom((function(e) {

    T.push(e), u.isSupportableRoomType(e.roomType, e.roomType)  &&  d.push(e)
})), M = [], !d.length) {

e.next = 9;
break
}
I = 0;
case 6:
if (!(I < d.length)) {

    e.next = 9;
    break
}
return E = d[I], e.next = 7, u.applyTemplateToSingleRoom({

    targetFloor: E,
    designId: a.designId,
    floorId: "",
    applyType: a.apply,
    replace: !0,
    canUseInternal: !0,
    payloadGroups: D
});
case 7:
(A = e.sent) ? (A.groupsResult  &&  (D = A.groupsResult), p.set(E, A), (R = y.DecorationUtil.getCeilingByFloor(E))  &&  m.push(R.id), A.hardResults  &&  A.hardResults.forEach((function(e) {

    e.openings  &&  e.openings.forEach((function(e) {

        g.push(e.id)
    }))
}))) : M.push(E);
case 8:
I++, e.next = 6;
break;
case 9:
if (d = d.filter((function(e) {

    return !M.includes(e)
})), (w = this._appliedRooms).push.apply(w, (0, i.default)(d)), !(d.length > 0  &&  d.length   == =  T.length)) {

e.next = 10;
break
}
return s = !1, H = {
}, p.forEach((function(e) {

H = b(b({
}, H), e.softDecoData)
})), e.next = 10, this._postApplyToDesignByConstraintLayout(H);
case 10:
if (!s) {

    e.next = 18;
    break
}
return e.prev = 11, e.next = 12, NWTK.mtop.TemplateRoom.getTemplateDesignMiddleDataJsonUrl({

    data: {

        roomId: n
    }
}).then((function(e) {

return e.data.result
}));
case 12:
if (O = e.sent, N = this._stylerTemplate.customizedRoom.roomType, !this._getBathroomTypes().includes(N)) {

    e.next = 13;
    break
}
this._applyToDesignV2(c, O, o, t), e.next = 15;
break;
case 13:
return e.next = 14, f.HSApp.Util.TemplateDesignUtil.getAlgorithmSoftDecorationData(n, c, O, o);
case 14:
return B = e.sent, d.forEach((function(e) {

    B[e.id] = p.get(e).softDecoData[e.id]
})), e.next = 15, f.HSApp.Util.ImportUtil.getNewAutostylerData(n, l, a, B, O).then((function(e) {

var a, n = Object.keys(null  ! ==   (a = null  ==  e ? void 0 : e.roomData)  &&  void 0  ! ==   a ? a : {
});
return d.forEach((function(t) {

    var a, n;
    null  !=  e  &&  e.roomData  &&  delete e.roomData[t.id], null  !=  e  &&  null  ! ==   (a = e.materials)  &&  void 0  ! ==   a  &&  a.floors  &&  delete e.materials.floors[t.id], null  !=  e  &&  null  ! ==   (n = e.materials)  &&  void 0  ! ==   n  &&  n.walls  &&  delete e.materials.walls[t.id]
})), m.forEach((function(t) {

var a;
null  !=  e  &&  null  ! ==   (a = e.materials)  &&  void 0  ! ==   a  &&  a.ceilings  &&  delete e.materials.ceilings[t]
})), g.forEach((function(t) {

null  !=  e  &&  e.replacedOpenings  &&  delete e.replacedOpenings[t]
})), L._applyToDesign(e, t, B, d, n)
})).catch((function(e) {

var t = e  &&  e.status ? e.status.code : void 0,
a = L._getFailureTip(t);
L._handleFail("the template design id is invalid!", a, t)
}));
case 15:
e.next = 17;
break;
case 16:
e.prev = 16, F = e.catch(11), this._handleFail(F, ResourceManager.getString("livehint_autotyler_apply_design_failed"));
case 17:
case 18:
case "end":
return e.stop()
}
}), e, this, [
[11, 16]
])
}))), function(e) {

return n.apply(this, arguments)
})
}, {

key: "_applyToDesignV2",
value: (a = (0, l.default)(r.default.mark((function e(t, a, n, o) {

    var i, l, c, s, u, d;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (!o) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        if (this._isRoomTypeMatched(t.roomType)) {

            e.next = 2;
            break
        }
    return this._handleFail("", ResourceManager.getString("hs_import_room_type_not_match")), e.abrupt("return");
    case 2:
    e.prev = 2, d = this._stylerTemplate.apply, e.next = d   == =  M.SoftDecoration ? 3 : d   == =  M.HardDecoration ? 4 : (M.All, 5);
    break;
    case 3:
    return i = T.SoftDecoration, e.abrupt("continue", 6);
    case 4:
    return i = T.HardDecoration, e.abrupt("continue", 6);
    case 5:
    return i = T.All, e.abrupt("continue", 6);
    case 6:
    return e.next = 7, f.HSApp.Util.TemplateDesignUtil.getAlgorithmSoftDecorationDataV2(t, a, n, i);
    case 7:
    if (l = e.sent, c = l  &&  l.result, s = this._getHSImportData(c), this._isValidFurnishingLayout(c.furnishingLayout)) {

        e.next = 8;
        break
    }
return e.abrupt("return");
case 8:
return this._session = this.context.transManager.startSession(), u = new f.HSApp.Util.HomeStylerImportProvider(this._stylerTemplate), e.next = 9, u.cleanHouse(o, t);
case 9:
return e.next = 10, u.import(s);
case 10:
this._appliedRooms.push(t), this.handleImportEndingV2(s), e.next = 12;
break;
case 11:
e.prev = 11, e.catch(2), this._handleFail("", ResourceManager.getString("livehint_autotyler_apply_design_failed"));
case 12:
case "end":
return e.stop()
}
}), e, this, [
[2, 11]
])
}))), function(e, t, n, r) {

return a.apply(this, arguments)
})
}, {

key: "handleImportEndingV2",
value: function(e) {

    var t = this,
    a = [],
    n = [];
    e.furnishingLayout  &&  Object.values(e.furnishingLayout).forEach((function(e) {

        var r = t._stylerTemplate.customizedRoom.roomType,
        o = ResourceManager.getString("model_roomtype_".concat(r));
        n.push([o, e.sourceRoomRestContents]), a = [].concat((0, i.default)(a), (0, i.default)(e.sourceRoomRestContents))
    }));
var r = !!a.length;
if (r) {

    var o = this._stylerTemplate,
    l = {

        data: n,
        showPanel: !0,
        copyright: o.copyright,
        area: o.area,
        name: o.name,
        isWholeHouse: this._wholeHouseFlag
    };
this._showMaterialPickUpPage  &&  this._showMaterialPickUpPage(l)
}
this.cmdHelper.dealWithSuccessLogicAfterImport(this._restore, this._selectedRoom, r)
}
}, {

key: "_getHSImportData",
value: function(e) {

    if (e) {

        var t = {
        };
    switch (this._stylerTemplate.apply) {

        case M.SoftDecoration:
        t.furnishingLayout = e.furnishingLayout, t.interiorFinishLayout = {
        };
    break;
    case M.HardDecoration:
    t.furnishingLayout = {
    }, t.interiorFinishLayout = e.interiorFinishLayout;
break;
case M.All:
t.furnishingLayout = e.furnishingLayout, t.interiorFinishLayout = e.interiorFinishLayout
}
return t
}
}
}, {

key: "_isValidFurnishingLayout",
value: function(e) {

    var t = this,
    a = f.HSApp.Util.HSImportErrorCodeEnum;
    return Object.values(e).map((function(e) {

        var n = e.statusCode;
        if (n   == =  a.Success) return !0;
        var r = [a.AlgFurnitureLoss - a.AlgSuccess, a.AlgSampleUnsupportedVersion - a.AlgSuccess];
        if (n  >=  r[0]  &&  n  <=  r[1]) {

            var o = ResourceManager.getString("hs_import_alg_tip_".concat(n));
            t._handleFail("", o, "".concat(n))
        }
    return !1
})).filter((function(e) {

return !!e
})).length
}
}, {

key: "_getBathroomTypes",
value: function() {

    return [h.HSCore.Model.RoomTypeEnum.Bathroom, h.HSCore.Model.RoomTypeEnum.MasterBathroom, h.HSCore.Model.RoomTypeEnum.SecondBathroom, h.HSCore.Model.RoomTypeEnum.BathroomDryArea]
}
}, {

key: "_isRoomTypeMatched",
value: function(e) {

    var t = this._stylerTemplate.customizedRoom.roomType;
    switch (e) {

        case h.HSCore.Model.RoomTypeEnum.BathroomDryArea:
        return e   == =  t;
        case h.HSCore.Model.RoomTypeEnum.Bathroom:
        case h.HSCore.Model.RoomTypeEnum.MasterBathroom:
        case h.HSCore.Model.RoomTypeEnum.SecondBathroom:
        return [h.HSCore.Model.RoomTypeEnum.Bathroom, h.HSCore.Model.RoomTypeEnum.MasterBathroom, h.HSCore.Model.RoomTypeEnum.SecondBathroom].includes(t);
        default:
        return !1
    }
}
}, {

key: "_handleFail",
value: function(e, t) {

    var a = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : "other";
    f.HSApp.Util.EventTrack.instance().track(f.HSApp.Util.EventGroupEnum.AutoStyler, "migrate_room_fail_event", {

        errCode: a
    }), this.cmdHelper.dealWithFailLogicAfterImport(e, t), this._addTrackLog("end", "fail")
}
}, {

key: "_addTrackLog",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "end",
    t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "";
    this._signalTemplateDesignToLog.dispatch({

        logType: "apply",
        data: {

            triggerType: e,
            stylerTemplate: this._stylerTemplate,
            targetRoom: this._selectedRoom,
            isHelpDesign: this._isHelpDesign,
            isWholeHouse: this._wholeHouseFlag,
            status: t
        }
})
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "getDescription",
value: function() {

    return "样本间应用功能开始-提示框弹出"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.TemplateDesign
}
}]);
var a,
n,
o,
u
}(f.HSApp.Cmd.Command)
}
