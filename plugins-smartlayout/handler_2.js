/**
 * Module: Handler
 * Original ID: 965687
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
s = n(635589),
c = n(745312),
u = n(760059),
d = n(411085);
t.Handler = function() {

    return (0, l.default)((function e(t) {

        (0, r.default)(this, e), this.signalHook = void 0, this._app = void 0, this._validAreaResult = void 0, this.toolbarPlugin = void 0, this.checkSave = function() {

            var e = HSApp.App.getApp(),
            t = e.pluginManager.getPlugin("hsw.plugin.persistence.Plugin");
            return t.ensureSaved(null, null, !1).then((function(n) {

                return !!n  &&  (e.isFloorplanDirty ? t.save(!1) : n)
            })).catch((function(e) {

            throw {

                error: e,
                errType: "SaveFailed",
                errMsg: {

                    msg: "Failed to save"
                }
        }
}))
}, this.MAX_TIME = 192e4, this.intervalId = null, this.retryNum = 0, this._app = t
}), [{

    key: "init",
    value: function() {

        var e = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.Login);
        this.signalHook = new s.HSCore.Util.SignalHook(this), this.signalHook.listen(e.signalCheckPermissionsCompleted, this._onPermissionsCompleted).listen(this._app.signalDocumentOpened, this._onDesignOpened)
    }
}, {

key: "_onPermissionsCompleted",
value: function() {

    if (adskUser.storeSmartLayout) {

        var e;
        this.signalHook.listen(this._app.signalEnvironmentActivated, this._onEnvironmentActivated), this.toolbarPlugin = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar), null   == =  (e = this.toolbarPlugin.getItem("toolBar_file/toolBar_fpCollection"))  ||  void 0   == =  e  ||  e.hide();
        var t = HSApp.Util.Url.getQueryStrings();
        !this.toolbarPlugin.getItem("toolbar_smart_layout")  &&  t.storeSmartLayout  &&  this.toolbarPlugin.addItem({

            name: "toolbar_smart_layout",
            order: 540,
            type: "button",
            label: ResourceManager.getString("store_smart_layout_title"),
            icon: "hs_mian_zhinengbuju",
            onclick: this.smartLayout.bind(this)
        }, "", this.toolbarPlugin.ToolbarIdEnum.DEFAULT_TOOLBAR_ID);
    var n = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.PageHeader);
    n.removeItem("ValidAreaBar"), n.addItem(new c.ValidAreaBar, "right", "ValidAreaBar")
}
}
}, {

key: "_onDesignOpened",
value: function() {

    adskUser.storeSmartLayout  &&  this.getPollingLayout()
}
}, {

key: "_onEnvironmentActivated",
value: function(e) {

    var t = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.PageHeader);
    e.data.newEnvironmentId  ! ==   HSFPConstants.Environment.Default ? t.removeItem("ValidAreaBar") : t.addItem(new c.ValidAreaBar, "right", "ValidAreaBar")
}
}, {

key: "formatArea",
value: function(e) {

    var t = Math.round(100 * e) / 100;
    return parseFloat(t.toFixed(2))
}
}, {

key: "getValidArea",
value: (n = (0, i.default)(a.default.mark((function e(t) {

    var n, o, i = this;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.LayerEdit), e.next = 1, n.exportFloorplanModificationData(adskUser.enterpriseId);
            case 1:
            return o = e.sent, e.abrupt("return", NWTK.mtop.StoreSmartLayout.getValidArea({

                data: {

                    paramJson: JSON.stringify(o),
                    assetId: t
                }
        }).then((function(e) {

        var t = e.data;
        if (!e  ||  !e.ret[0].includes("SUCCESS")) return Promise.reject(e);
        var n = i.formatArea(t.area);
        return i._validAreaResult = t, i._validAreaResult.area = n, n
    })).catch((function(e) {
})));
case 2:
case "end":
return e.stop()
}
}), e, this)
}))), function(e) {

return n.apply(this, arguments)
})
}, {

key: "checkCondition",
value: function() {

    var e = s.HSCore.Doc.getDocManager().activeDocument,
    t = Object.values(e.rooms).filter((function(t) {

        return t.parent  ! ==   e.scene.outdoorLayer
    })).length,
n = this.getEntryDoors().length;
return t > 0  &&  n > 0
}
}, {

key: "getEntryDoors",
value: function() {

    return Object.values(this._app.floorplan.scene.activeLayer.openings).concat(Object.values(this._app.floorplan.scene.activeLayer.parametricOpenings)).filter((function(e) {

        return e instanceof s.HSCore.Model.Door  ||  e instanceof s.HSCore.Model.ParametricDoor  ||  e instanceof s.HSCore.Model.Hole
    })).filter((function(e) {

    return e.linkFaces.some((function(e) {

        return 0   == =  e.spaceInfos.length
    }))
}))
}
}, {

key: "previewValidArea",
value: function() {

    (0, u.PreviewValidArea)(this._validAreaResult)
}
}, {

key: "smartLayout",
value: function() {

    (0, d.showSmartLayoutDialog)({

        checkCondition: this.checkCondition.bind(this),
        MAX_TIME: this.MAX_TIME,
        getDesignInfo: this.getDesignInfo.bind(this),
        getTaskResult: this.getTaskResult.bind(this),
        submitCallback: this.getPollingLayout.bind(this)
    })
}
}, {

key: "getPollingLayout",
value: (t = (0, i.default)(a.default.mark((function e() {

    var t, n = this;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (clearInterval(this.intervalId), !this.toolbarPlugin.getItem("toolbar_smart_layout")) {

                e.next = 1;
                break
            }
        this.toolbarPlugin.updateItems(["toolbar_smart_layout"], {

            hasDot: !1
        }, "default"), e.next = 2;
    break;
    case 1:
    return e.abrupt("return");
    case 2:
    return e.next = 3, this.getTaskResult();
    case 3:
    if ((t = e.sent).taskStatus  ! ==   d.SmartLayoutState.Success) {

        e.next = 4;
        break
    }
return this.toolbarPlugin.updateItems(["toolbar_smart_layout"], {

    hasDot: !0
}, "default"), e.abrupt("return");
case 4:
if (t.taskStatus  ! ==   d.SmartLayoutState.Error) {

    e.next = 5;
    break
}
return e.abrupt("return");
case 5:
this.intervalId = setInterval((0, i.default)(a.default.mark((function e() {

    var t, o, i;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.prev = 0, e.next = 1, n.getTaskResult();
            case 1:
            t = e.sent, (o = (t  ||  {
            }).taskStatus)   == =  d.SmartLayoutState.Success ? (n.toolbarPlugin.updateItems(["toolbar_smart_layout"], {

            hasDot: !0
        }, "default"), clearInterval(n.intervalId)) : o   == =  d.SmartLayoutState.Error  &&  clearInterval(n.intervalId), e.next = 3;
    break;
    case 2:
    e.prev = 2, i = e.catch(0), console.error("后端请求失败:", i), clearInterval(n.intervalId);
    case 3:
    case "end":
    return e.stop()
}
}), e, null, [
[0, 2]
])
}))), 3e4);
case 6:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return t.apply(this, arguments)
})
}, {

key: "getDesignInfo",
value: function() {

    var e = HSApp.App.getApp();
    return {

        designId: e.designMetadata.get("designId"),
        designVersion: e.designMetadata.get("designVersion")
    }
}
}, {

key: "getTaskResult",
value: (e = (0, i.default)(a.default.mark((function e() {

    var t, n;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.prev = 0, e.next = 1, this.fetchResult();
            case 1:
            return t = e.sent, e.abrupt("return", t);
            case 2:
            return e.prev = 2, n = e.catch(0), console.error("获取taskStatus失败:", n), e.abrupt("return", {
            });
        case 3:
        case "end":
        return e.stop()
    }
}), e, this, [
[0, 2]
])
}))), function() {

return e.apply(this, arguments)
})
}, {

key: "fetchResult",
value: function() {

    var e = this.getDesignInfo().designId;
    return e ? NWTK.mtop.StoreSmartLayout.queryTask({

        data: {

            designId: e
        }
}).then((function(e) {

var t = e.data;
return e  &&  e.ret[0].includes("SUCCESS") ? t : Promise.reject(t)
})) : Promise.reject()
}
}]);
var e,
t,
n
}()
}
