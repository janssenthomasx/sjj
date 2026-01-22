/**
 * Module: ApplyTypeEnum
 * Original ID: 263767
 * Exports: CmdHomeGptSmartLayout, ApplyTypeEnum
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdHomeGptSmartLayout = t.ApplyTypeEnum = void 0;
var o = i(n(796219)),
a = i(n(751224)),
r = i(n(684190)),
s = i(n(999944)),
l = i(n(126007)),
c = i(n(474653)),
u = i(n(690294)),
d = n(518193),
p = n(635589);

function h(e, t, n) {

    return t = (0, c.default)(t),
    (0, l.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
var g = function(e) {

    return e.All = "ToolInspirationGenerateAll",
    e.SoftDecoration = "ToolInspirationGenerateFurnishingLayout",
    e.HardDecoration = "ToolInspirationGenerateInteriorFinishLayout",
    e
}(g  ||  {
}),
m = t.ApplyTypeEnum = function(e) {

    return e.All = "all",
    e.SoftDecoration = "softDecoration",
    e.HardDecoration = "hardDecoration",
    e
}({
});
t.CmdHomeGptSmartLayout = function(e) {

    function t(e, n, i, o) {

        var a;
        return (0, r.default)(this, t),
        (a = h(this, t))._app = void 0,
        a._storage = void 0,
        a._session = void 0,
        a._wholeHouseFlag = void 0,
        a._infos = void 0,
        a._applyType = void 0,
        a._completeCount = void 0,
        a.existFailRooms = void 0,
        a.failRooms = void 0,
        a._app = e,
        a._applyType = n,
        a._storage = i,
        a._infos = o,
        a._wholeHouseFlag = 1  ==  o.length  &&  !!o[0].stylerTemplate.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.FullRoom),
        a._completeCount = 0,
        a.failRooms = [],
        a
    }
return (0, u.default)(t, e),
(0, s.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this;
            this._session = this.context.transManager.startSession(), this._wholeHouseFlag ? this.wholeHouseToDesign() : this._infos.forEach((function(t) {

                e.applyRoomDesign(t)
            }))
    }
}, {

key: "applyRoomDesign",
value: function(e) {

    var t = e.room.roomType,
    n = e.stylerTemplate.designId,
    i = d.HSApp.App.getApp().designMetadata.get("designId"),
    o = d.HSApp.Util.EventTrack.instance(),
    a = d.HSApp.Util.Url.getQueryStrings().env,
    r = a  ||  "shejijia";
    o.track(d.HSApp.Util.EventGroupEnum.Catalog, "import_styler_template_event", {

        designID: "".concat(i),
        roomType: "".concat(t),
        templateId: n,
        env: r,
        timestamp: Date.now()
    }), d.HSApp.UI.FullScreenLoading.show(ResourceManager.getString("autostyler_importing")), this._addToDesign(e)
}
}, {

key: "wholeHouseToDesign",
value: function() {

    var e = [];
    if (Object.values(this._app.floorplan.rooms).forEach((function(t) {

        t.roomType  &&  e.push(t.roomType)
    })), 0  ! ==   this._infos.length) {

    var t = this._infos[0].stylerTemplate.designId,
    n = d.HSApp.App.getApp().designMetadata.get("designId"),
    i = d.HSApp.Util.EventTrack.instance(),
    o = d.HSApp.Util.Url.getQueryStrings().env,
    a = o  ||  "shejijia";
    i.track(d.HSApp.Util.EventGroupEnum.Catalog, "import_styler_template_event", {

        designID: "".concat(n),
        roomType: "".concat(e),
        templateId: t,
        env: a,
        timestamp: Date.now()
    }), d.HSApp.UI.FullScreenLoading.show(ResourceManager.getString("autostyler_importing")), this._addToDesign(this._infos[0])
} else this.layoutFailed(ResourceManager.getString("livehint_autotyler_apply_design_noroomtype"))
}
}, {

key: "_addToDesign",
value: (l = (0, a.default)(o.default.mark((function e(t) {

    var n, i, a, r, s, l, c, u, p = this;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = t.stylerTemplate, i = n.id, a = n.roomId ? n.roomId : "", r = null, s = void 0, this._wholeHouseFlag  ||  (r = [{

                    templateRoom: t.room,
                    designRoom: n
                }], s = t.room), e.prev = 1, e.next = 2, NWTK.mtop.TemplateRoom.getTemplateDesignMiddleDataJsonUrl({

            data: {

                roomId: i
            }
    }).then((function(e) {

    return e.data.result
}));
case 2:
if (l = e.sent, c = n.customizedRoom.roomType, !this._getBathroomTypes().includes(c)) {

    e.next = 3;
    break
}
this._applyToDesignV2(t, l, a), e.next = 5;
break;
case 3:
return e.next = 4, d.HSApp.Util.TemplateDesignUtil.getAlgorithmSoftDecorationData(i, s, l, a);
case 4:
return u = e.sent, e.next = 5, d.HSApp.Util.ImportUtil.getNewAutostylerData(i, r, n, u, l).then((function(e) {

    return p._applyToDesign(t, e, u)
}));
case 5:
e.next = 7;
break;
case 6:
e.prev = 6, e.catch(1), this.layoutFailed(ResourceManager.getString("livehint_autotyler_apply_design_failed"));
case 7:
case 8:
case "end":
return e.stop()
}
}), e, this, [
[1, 6]
])
}))), function(e) {

return l.apply(this, arguments)
})
}, {

key: "_applyToDesign",
value: (i = (0, a.default)(o.default.mark((function e(t, n, i) {

    var a, r, s, l, c, u, p, h, f, g, m, v, y, b, _, C, k, x = this;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (a = n.roomData, r = void 0   == =  a ? {
            } : a, s = n.replacedOpenings, l = void 0   == =  s ? {
        } : s, c = n.materials, u = void 0   == =  c ? {
    } : c, p = n.metas, h = void 0   == =  p ? {
} : p, f = n.templateDesignId, g = void 0   == =  f ? "" : f, 0  ! ==   Object.keys(r).length) {

e.next = 1;
break
}
return this.layoutFailed(null, null   == =  (m = t.room)  ||  void 0   == =  m ? void 0 : m.id), e.abrupt("return");
case 1:
v = {

    ceilingAndFeatureWallData: {
    },
featureWallIds: []
}, b = h, _ = Object.keys(r)  ||  [];
try {

    v = d.HSApp.Util.ImportUtil.handleCeilingAndFeatureWallData(_, r)
} catch (e) {
}
return y = d.HSApp.Util.ImportUtil.collectSeekIds(t.stylerTemplate.apply, i, v, l, b), e.next = 2, d.HSApp.Util.ImportUtil.getProductBySeekIds(y, b);
case 2:
return C = new d.HSApp.Util.SudaDefaultProvider(t.stylerTemplate), k = C.importToFloorplan(r, h, this._wholeHouseFlag, l, u, t.room, g, i, b  ||  {
}, v.ceilingAndFeatureWallData, n.cabinetStyles, n.version, void 0, void 0), d.HSApp.Util.EventTrack.instance().track(d.HSApp.Util.EventGroupEnum.AutoStyler, "apply_styler_template_event", {

sampleRoomID: g
}), e.abrupt("return", k.then((function() {

x._storage.proxyObjectsMap = C.proxyObjectsMap, x.layoutTerminate()
})).catch((function(e) {

var n;
x.layoutFailed(null, null   == =  (n = t.room)  ||  void 0   == =  n ? void 0 : n.id)
})));
case 3:
case "end":
return e.stop()
}
}), e, this)
}))), function(e, t, n) {

return i.apply(this, arguments)
})
}, {

key: "_getBathroomTypes",
value: function() {

    return [p.HSCore.Model.RoomTypeEnum.Bathroom, p.HSCore.Model.RoomTypeEnum.MasterBathroom, p.HSCore.Model.RoomTypeEnum.SecondBathroom, p.HSCore.Model.RoomTypeEnum.BathroomDryArea]
}
}, {

key: "_isRoomTypeMatched",
value: function(e, t) {

    switch (e) {

        case p.HSCore.Model.RoomTypeEnum.BathroomDryArea:
        return e   == =  t;
        case p.HSCore.Model.RoomTypeEnum.Bathroom:
        case p.HSCore.Model.RoomTypeEnum.MasterBathroom:
        case p.HSCore.Model.RoomTypeEnum.SecondBathroom:
        return [p.HSCore.Model.RoomTypeEnum.Bathroom, p.HSCore.Model.RoomTypeEnum.MasterBathroom, p.HSCore.Model.RoomTypeEnum.SecondBathroom].includes(t);
        default:
        return !1
    }
}
}, {

key: "_getHSImportData",
value: function(e) {

    if (e) {

        var t = {
        };
    switch (this._applyType) {

        case m.SoftDecoration:
        t.furnishingLayout = e.furnishingLayout, t.interiorFinishLayout = {
        };
    break;
    case m.HardDecoration:
    t.furnishingLayout = {
    }, t.interiorFinishLayout = e.interiorFinishLayout;
break;
case m.All:
t.furnishingLayout = e.furnishingLayout, t.interiorFinishLayout = e.interiorFinishLayout
}
return t
}
}
}, {

key: "_isValidFurnishingLayout",
value: function(e, t) {

    var n = this,
    i = d.HSApp.Util.HSImportErrorCodeEnum;
    return Object.values(e).map((function(e) {

        var o = e.statusCode;
        if (o   == =  i.Success) return !0;
        var a = [i.AlgFurnitureLoss - i.AlgSuccess, i.AlgSampleUnsupportedVersion - i.AlgSuccess];
        if (o  >=  a[0]  &&  o  <=  a[1]) {

            var r, s = ResourceManager.getString("hs_import_alg_tip_".concat(o));
            n.layoutFailed(s, null   == =  (r = t.room)  ||  void 0   == =  r ? void 0 : r.id)
        }
    return !1
})).filter((function(e) {

return !!e
})).length
}
}, {

key: "_applyToDesignV2",
value: (n = (0, a.default)(o.default.mark((function e(t, n, i) {

    var a, r, s, l, c, u, p, h, f, v;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (!this._wholeHouseFlag) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        if (a = t.stylerTemplate.customizedRoom.roomType, this._isRoomTypeMatched(t.room.roomType, a)) {

            e.next = 2;
            break
        }
    return this.layoutFailed(null, null   == =  (r = t.room)  ||  void 0   == =  r ? void 0 : r.id), e.abrupt("return");
    case 2:
    e.prev = 2, v = t.stylerTemplate.apply, e.next = v   == =  m.SoftDecoration ? 3 : v   == =  m.HardDecoration ? 4 : (m.All, 5);
    break;
    case 3:
    return s = g.SoftDecoration, e.abrupt("continue", 6);
    case 4:
    return s = g.HardDecoration, e.abrupt("continue", 6);
    case 5:
    return s = g.All, e.abrupt("continue", 6);
    case 6:
    return e.next = 7, d.HSApp.Util.TemplateDesignUtil.getAlgorithmSoftDecorationDataV2(t.room, n, i, s);
    case 7:
    if (l = e.sent, c = l  &&  l.result, (u = this._getHSImportData(c))  &&  this._isValidFurnishingLayout(c.furnishingLayout, t)) {

        e.next = 8;
        break
    }
return this.layoutFailed(null, null   == =  (p = t.room)  ||  void 0   == =  p ? void 0 : p.id), e.abrupt("return");
case 8:
return h = new d.HSApp.Util.HomeStylerImportProvider(t.stylerTemplate), e.next = 9, h.cleanHouse(this._wholeHouseFlag, t.room);
case 9:
return e.next = 10, h.import(u);
case 10:
this.layoutTerminate(), e.next = 12;
break;
case 11:
e.prev = 11, e.catch(2), this.layoutFailed("".concat(t.room.roomTypeDisplayName, " ").concat(ResourceManager.getString("livehint_autotyler_apply_design_failed")), null   == =  (f = t.room)  ||  void 0   == =  f ? void 0 : f.id);
case 12:
case "end":
return e.stop()
}
}), e, this, [
[2, 11]
])
}))), function(e, t, i) {

return n.apply(this, arguments)
})
}, {

key: "layoutFailed",
value: function(e, t) {

    var n = this;
    this.existFailRooms = !0, t ? !this.failRooms.includes(t)  &&  this.failRooms.push(t) : this._infos.forEach((function(e) {

        e.room  &&  n.failRooms.push(e.room.id)
    })), this.layoutTerminate()
}
}, {

key: "layoutTerminate",
value: function() {

    if (this._completeCount++, !(this._completeCount < this._infos.length)) {

        if (this._wholeHouseFlag) this._storage.redoData = d.HSApp.Util.ImportUtil.collectRestoreData([]);
        else {

            var e = this._infos.map((function(e) {

                return e.room.id
            }));
        this._storage.redoData = d.HSApp.Util.ImportUtil.collectRestoreData(e)
    }
this._session  &&  this._session.end(), d.HSApp.UI.FullScreenLoading.isShowing()  &&  d.HSApp.UI.FullScreenLoading.hide(), this.mgr.complete(this)
}
}
}]);
var n,
i,
l
}(d.HSApp.Cmd.Command)
}
