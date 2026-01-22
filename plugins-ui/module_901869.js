/**
 * Module: module_901869
 * Original ID: 901869
 * Dependencies: Promise was cancelled
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.showTeachingDialog = t.selectedTargetRoom = t.popupFeedback = t.parseParams = t.isShowAIEntry = t.isSameRoomType = t.isMemberGradeFunc = t.isAIMode = t.getSelectedInfo = t.getRoomsByIdOrType = t.getRoomLists = t.getRoomGeneralType = t.getLangType = t.getDesignInfo = t.getCameraRoom = t.createCancellablePromise = t.convertAreaToSettingUnit = t.cameraMoveToRoom = t.bugGradePopup = t.bugAIModelerPopup = t.addItemToCanvas = void 0,
t.shuffleArray = function(e) {

    for (var t = e.length - 1; t > 0; t--) {

        var n = Math.floor(Math.random() * (t + 1)),
        i = [e[n],
            e[t]];
        e[t] = i[0],
        e[n] = i[1]
    }
return e
},
t.trackLog = void 0,
t.truncateTextIfNeeded = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 150,
    n = y(e);
    if (!t  ||  n  <=  t) return e;
    var i = e;
    for (; y(i + "…") > t  &&  i.length > 0;) i = i.slice(0, -1);
    return i + "…"
},
t.unitMapToSquareUnit = void 0;
var o = i(n(796219)),
a = i(n(420799)),
r = i(n(751224)),
s = i(n(797560)),
l = n(518193),
c = n(463412),
u = n(635589);

function d(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function p(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? d(Object(n), !0).forEach((function(t) {

        (0, s.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : d(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
t.parseParams = function(e) {

    try {

        var t = JSON.parse(e);
        return p(p({
        }, t), {
    }, {

    reply: t.reply
})
} catch (t) {

return console.error(e),
g("Home.Copilot.Parse.Params.Error", "解析大语言模型参数失败", {

    params: e
}),
{

    operationType: c.OperationId.Others,
    reply: ResourceManager.getString("homegpt_error_message"),
    params: {

        type: ""
    }
}
}
},
t.getDesignInfo = function() {

    var e = (0, r.default)(o.default.mark((function e() {

        var t, n, i, a;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return t = {

                    designInfo: {
                    },
                roomList: []
            }, e.prev = 1, n = l.HSApp.App.getApp(), e.next = 2, n.pluginManager.getPlugin(HSFPConstants.PluginType.BomService).processBom2({

            noJointRet: !0,
            isGetObstaclePath: !1
        });
    case 2:
    t = e.sent, e.next = 4;
    break;
    case 3:
    e.prev = 3, e.catch(1);
    case 4:
    return i = {

        floorPlanInfo: t.designInfo,
        roomInfo: t.roomList
    }, a = JSON.stringify(i), e.abrupt("return", a);
case 5:
case "end":
return e.stop()
}
}), e, null, [
[1, 3]
])
})));
return function() {

    return e.apply(this, arguments)
}
}(),
t.getCameraRoom = function() {

    var e,
    t = l.HSApp.App.getApp(),
    n = t.floorplan.active_camera;
    return n ? (t.floorplan.forEachRoom((function(t) {

        if (!e) {

            var i = null  ==  t ? void 0 : t.getOuterLoopPolygon();
            u.HSCore.Util.Math.isPointInPolygon(n, i)  &&  (e = t)
        }
})), e) : null
},
t.getSelectedInfo = function() {

    var e = l.HSApp.App.getApp().selectionManager.selected(),
    t = {

        selectedId: "",
        inputRoomId: "",
        inputRoomType: "",
        inputRoomDescription: ""
    };
if (e.length > 0) {

    var n = e[0].id;
    if (t.selectedId = n, e[0] instanceof u.HSCore.Model.Floor) t.inputRoomId = e[0].id,
    t.inputRoomType = e[0].roomType  ||  "",
    t.inputRoomDescription = "current selected room";
    else {

        var i = u.HSCore.Util.Room.getRoomContentIn(e[0]);
        i  &&  (t.inputRoomId = i.id, t.inputRoomType = i.roomType  ||  "", t.inputRoomDescription = "selected model in room")
    }
}
return t
},
t.getLangType = function() {

    var e,
    t = l.HSApp.App.getApp(),
    n = t.appParams.locale,
    i = (null   == =  (e = t.appParams)  ||  void 0   == =  e  ||  null   == =  (e = e.defaultRegion)  ||  void 0   == =  e ? void 0 : e.langs).find((function(e) {

        return e.code   == =  n
    })).displayName;
return i  &&  i.split("[")[0]
};
var h = t.cameraMoveToRoom = function(e) {

    if (e) {

        var t = l.HSApp.App.getApp(),
        n = t.floorplan.getEntityById(e);
        if (n) {

            var i = u.HSCore.Doc.getDocManager().geometryManager.getGeometry(n, void 0),
            o = u.HSCore.Util.Room.getProperCenterPosition(i);
            f(n);
            var a = t.floorplan.active_camera,
            r = l.HSApp.App.getApp().cmdManager,
            s = r.createCommand(HSFPConstants.CommandType.MoveCamera, [a]);
            r.execute(s),
            r.receive("moveto", {

                position: o
            })
    }
}
},
f = function(e) {

    if (e) {

        var t = l.HSApp.App.getApp(),
        n = t.geometryManager.getGeometry(e);
        if (null  !=  n  &&  n.floor) {

            var i = new u.HSCore.Util.BrepBound(1 / 0, 1 / 0, 0, 0);
            n.floor.forEach((function(e) {

                i.appendPoint(e)
            }));
        var o = t.pluginManager.getPlugin("hsw.plugin.resizewidget.Plugin");
        if (!o) return;
        var a,
        r,
        s,
        c,
        d = o.getSize(),
        p = d.width / d.height;
        i.width / i.height > p ? r = (a = i.width) / p : a = (r = i.height) * p,
        s = i.top + i.height / 2 + r / 2,
        c = i.left + i.width / 2 - a / 2;
        var h = l.HSApp.View.SVG.Util.ModelPointToCanvas([c, s]),
        f = a * HSFPConstants.Constants.PIXEL_TO_M_FACTOR,
        g = r * HSFPConstants.Constants.PIXEL_TO_M_FACTOR;
        t.getActive2DView().setViewBox(h[0], h[1], f, g)
    }
}
},
g = (t.getRoomLists = function() {

    return l.HSApp.App.getApp().floorplan.getRoomsInFloorplan()
}, t.getRoomsByIdOrType = function(e, t) {

var n = [],
i = [];
return l.HSApp.App.getApp().floorplan.scene.activeLayer.forEachFloor((function(e) {

    return i.push(e)
})), e  &&  (n = e.split(", ").map((function(e) {

return i.find((function(t) {

    return t.id  ==  e.replace(/\s/g, "")
}))
})).filter((function(e) {

return !!e
}))), 0  ==  n.length  &&  t  &&  (t.split(", ").forEach((function(e) {

var t, o, r = e.replace(/\s/g, ""),
s = i.filter((function(e) {

    var t;
    return (null   == =  (t = e.roomType)  ||  void 0   == =  t ? void 0 : t.toLowerCase())   == =  (null  ==  r ? void 0 : r.toLowerCase())
}));
s.length > 0 ? (t = n).push.apply(t, (0, a.default)(s)) : (s = i.filter((function(e) {

    return r  &&  e.roomType  &&  m(r, e.roomType)
}))).length  &&  (o = n).push.apply(o, (0, a.default)(s))
})), n = n.filter((function(e) {

return !!e
}))), n
}, t.trackLog = function(e, t, n) {

l.HSApp.App.getApp().userTrackLogger.push(e, {

    description: t,
    activeSection: "AIDesignCopilot",
    activeSectionName: "AI Design Copilot",
    argInfo: n
}, {
})
}),
m = t.isSameRoomType = function(e, t) {

    return e   == =  t  ||  (e.toLowerCase()   == =  u.HSCore.Model.RoomTypeEnum.LivingRoom.toLowerCase() ? t.toLowerCase()   == =  u.HSCore.Model.RoomTypeEnum.LivingDiningRoom.toLowerCase() : e.toLowerCase()   == =  u.HSCore.Model.RoomTypeEnum.Bedroom.toLowerCase() ? t.toLowerCase()   == =  u.HSCore.Model.RoomTypeEnum.MasterBedroom.toLowerCase()  ||  t.toLowerCase()   == =  u.HSCore.Model.RoomTypeEnum.SecondBedroom.toLowerCase() : e.toLowerCase()   == =  u.HSCore.Model.RoomTypeEnum.Bathroom.toLowerCase()  &&  (t.toLowerCase()   == =  u.HSCore.Model.RoomTypeEnum.MasterBathroom.toLowerCase()  ||  t.toLowerCase()   == =  u.HSCore.Model.RoomTypeEnum.SecondBathroom.toLowerCase()))
},
v = (t.getRoomGeneralType = function(e) {

    switch (e) {

        case u.HSCore.Model.RoomTypeEnum.LivingDiningRoom:
        case u.HSCore.Model.RoomTypeEnum.LivingRoom:
        return "LivingDiningRoom";
        case u.HSCore.Model.RoomTypeEnum.DiningRoom:
        return "DiningRoom";
        case u.HSCore.Model.RoomTypeEnum.Bedroom:
        case u.HSCore.Model.RoomTypeEnum.MasterBedroom:
        case u.HSCore.Model.RoomTypeEnum.SecondBedroom:
        return "Bedroom";
        case u.HSCore.Model.RoomTypeEnum.KidsRoom:
        return "KidsRoom";
        case u.HSCore.Model.RoomTypeEnum.Kitchen:
        return "Kitchen";
        case u.HSCore.Model.RoomTypeEnum.Bathroom:
        case u.HSCore.Model.RoomTypeEnum.MasterBathroom:
        case u.HSCore.Model.RoomTypeEnum.SecondBathroom:
        return "Bathroom";
        case u.HSCore.Model.RoomTypeEnum.Library:
        return "Library";
        case u.HSCore.Model.RoomTypeEnum.NannyRoom:
        case u.HSCore.Model.RoomTypeEnum.ElderlyRoom:
        return "Bedroom";
        case u.HSCore.Model.RoomTypeEnum.Lounge:
        return "LivingDiningRoom";
        default:
        return
    }
}, t.selectedTargetRoom = function(e) {

var t = l.HSApp.App.getApp();
(t.viewMode2D  ! ==   l.HSApp.View.ViewModeEnum.Plane  ||  t.is3DViewActive())  &&  t.switchPrimaryViewMode(l.HSApp.View.ViewModeEnum.Plane);
var n = t.selectionManager;
n.unselectAll(), e  &&  (n.select(e), h(null  ==  e ? void 0 : e.id))
}, t.bugGradePopup = function(e, t) {

if ("fp"   == =  l.HSApp.Config.TENANT) {

    var n = "all";
    t ? n = t : adskUser.memberInfo.stylerMember ? n = "render" : adskUser.memberInfo.memberType   == =  HSFPConstants.GlobalMemberType.Pro ? n = "render_master" : adskUser.memberInfo.memberType   == =  HSFPConstants.GlobalMemberType.Master  &&  (n = "render_team");
    var i, o, a = l.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
    if (a) null   == =  (i = (o = a).showMarketModal)  ||  void 0   == =  i  ||  i.call(o, n, e)
} else {

var r = "pre"   == =  l.HSApp.Config.ENV ? "pre-" : "",
s = "https://".concat(r, "www.shejijia.com/business/sa/vip#image");
"ea"   == =  l.HSApp.Config.VERSION  &&  (s = "https://".concat(r, "b.shejijia.com/topic/equitycenter#image")), window.open(s, "_blank")
}
});
t.bugAIModelerPopup = function() {

    var e = "",
    t = adskUser.memberInfo  ||  {
    },
n = t.memberType;
if (t.enterpriseInfo) e = "team_aigc";
else switch (n) {

    case 2:
    e = "render-master-aigc";
    break;
    case 3:
    e = "aigc";
    break;
    default:
    e = "render-aigc"
}
v("ai_modeler", e)
},
t.convertAreaToSettingUnit = function(e, t) {

    return l.HSApp.Util.ParseUtil.tryGetAreaDatabaseUnitValue(e, t)
},
t.unitMapToSquareUnit = function(e, t) {

    var n = u.HSCore.Util.Unit.LengthUnitTypeEnum;
    switch (t) {

        case n.centimeter:
        return "".concat(1e4 * e, "cm²");
        case n.millimeter:
        return "".concat(1e6 * e, "mm²");
        case n.foot:
        case n.inch:
        return "".concat((10.7639 * e).toFixed(2), "ft²");
        default:
        return "".concat(e, "m²")
    }
};

function y(e) {

    var t = document.createElement("div");
    t.style.position = "absolute",
    t.style.visibility = "hidden",
    t.style.whiteSpace = "nowrap",
    t.style.overflow = "hidden",
    t.style.width = "auto",
    t.textContent = e,
    document.body.appendChild(t);
    var n = t.offsetWidth;
    return document.body.removeChild(t),
    n
}
t.createCancellablePromise = function(e) {

    var t = l.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.HomeGPT),
    n = new Promise((function(e, n) {

        null  ==  t  ||  t.queryTerminate().listen((function() {

            n("Promise was cancelled")
        }))
}));
return Promise.race([e, n])
},
t.popupFeedback = function() {

    var e,
    t,
    n = l.HSApp.App.getApp(),
    i = null   == =  (e = n.pluginManager.getPlugin("hsw.plugin.renderImageBrowserPlugin.Plugin"))  ||  void 0   == =  e  ||  null   == =  (t = e.getIsInImageBrowserEnv)  ||  void 0   == =  t ? void 0 : t.call(e),
    o = n.activeEnvironmentId   == =  HSFPConstants.Environment.Render,
    a = n.pluginManager.getPlugin(HSFPConstants.PluginType.Feedback);
    null  ==  a  ||  a.showFeedbackEntry({

        style: {

            isBlack: i  ||  o
        },
    defaultValueList: [{

            type: "type",
            value: "home_copilot"
        }]
})
},
t.isAIMode = function() {

    var e;
    return "demo"   == =  (null   == =  (e = l.HSApp.Util.Url.getQueryStrings())  ||  void 0   == =  e ? void 0 : e.AIMode)
},
t.isShowAIEntry = function() {

    var e;
    return "true"   == =  (null   == =  (e = l.HSApp.Util.Url.getQueryStrings())  ||  void 0   == =  e ? void 0 : e.AIMode)
},
t.addItemToCanvas = function(e, t) {

    if (t) {

        var n = l.HSApp.App.getApp();
        n.is2DViewActive()  &&  n.switchTo3DView()
    }
HSCatalog.Manager.instance().getProductBySeekId(e).then(function() {

    var e = (0, r.default)(o.default.mark((function e(t) {

        var n, i, a, r, s, c, d;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (n = l.HSApp.App.getApp().cmdManager, l.HSApp.Catalog.Utils.switchEnvironment(t), i = l.HSApp.App.getApp(), a = i.is2DViewActive(), r = {

                    ignoreSnapOffset: !0,
                    defaultGround: a
                }, n.cancel(), s = n.createCommand(HSFPConstants.CommandType.PlaceProduct, [t, r]), !u.HSCore.Util.Content.isParametricOpening(t)) {

                e.next = 2;
                break
            }
        return e.next = 1, u.HSCore.Model.ParametricOpening.preFetchDependentMeta(t);
        case 1:
        c = e.sent, (d = new Array(5)).push({

            depMates: c
        }), s = n.createCommand(HSFPConstants.CommandType.PlaceProduct, [t, r].concat(d));
    case 2:
    n.execute(s);
    case 3:
    case "end":
    return e.stop()
}
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}())
},
t.showTeachingDialog = function(e, t, n, i) {

    var o,
    a = null   == =  (o = l.HSApp.App.getApp())  ||  void 0   == =  o ? void 0 : o.pluginManager.getPlugin(HSFPConstants.PluginType.TeachingAbility);
    e  &&  (a  &&  null  !=  a  &&  a.showModel ? (null  ==  a  ||  a.closeModel(), a.showModel({

        showPage: {

            name: "ArticlePage",
            data: {

                url: e,
                title: t
            }
    }
})) : window.open(e, "_blank"), g("Home.Copilot.Tutorial", "点击教程链接", {

tutorial: {

    title: t,
    url: e
},
userQuery: n  ||  "",
content: i  ||  ""
}))
},
t.isMemberGradeFunc = function() {

    var e,
    t;
    return [HSFPConstants.GlobalMemberType.Pro,
        HSFPConstants.GlobalMemberType.Master].includes(adskUser.memberInfo.memberType)  ||  adskUser.memberInfo.stylerMember  ||  !(null   == =  (e = adskUser)  ||  void 0   == =  e  ||  !e.isEnterprise  ||  null   == =  (t = adskUser)  ||  void 0   == =  t  ||  null   == =  (t = t.memberInfo)  ||  void 0   == =  t  ||  !t.validMember)
}
}
