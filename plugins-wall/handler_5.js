/**
 * Module: Handler
 * Original ID: 360596
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(724393)),
s = n(160868),
c = n(529937),
u = n(775769),
d = n(606778),
p = n(463815),
g = n(902528),
h = n(53223),
f = n(581856);
t.Handler = function() {

    function e() {

        (0, o.default)(this, e),
        this.hideFlag = !1,
        this._showAutoSwitchTip = !1,
        this._storedViewModeInfo = {
        }
}
return (0, r.default)(e, [{

        key: "init",
        value: function(t) {

            this._context = t.context, this._app = t.app, this.dependencies = t.dependencies, e.ViewModeEventNameMap = {
            }, e.ViewModeEventNameMap[HSApp.View.ViewModeEnum.Plane] = "contextmenu_viewmode_plane_event", e.ViewModeEventNameMap[HSApp.View.ViewModeEnum.RCP] = "contextmenu_viewmode_rcp_event", e.ViewModeEventNameMap[HSApp.View.ViewModeEnum.Elevation] = "contextmenu_viewmode_elevation_event", e.ViewModeEventNameMap[HSApp.View.ViewModeEnum.FirstPerson] = "camera_firstperson_view_event", e.ViewModeEventNameMap[HSApp.View.ViewModeEnum.OrbitView] = "camera_orbit_view_event", (this._signalHook = new HSCore.Util.SignalHook(this)).listen(this._app.signalViewActivated, this._onViewChanged).listen(this._app.signalPrimaryViewModeChanged, this._onViewChanged).listen(this._app.signal3DViewModeChanged, this._onViewChanged).listen(this._app.signalEnvironmentActivated, this._onViewChanged).listen(this._app.keyboardManager.signalKeyDown, this.onKeyDown).listen(this._app.signalDocumentOpened, this.onOpenDesign)
    }
}, {

key: "_onViewChanged",
value: function() {

    if (!this.hideFlag) {

        var e = this._app.activeEnvironment.getViewOptions();
        if (e) {

            var t = e.viewOptions2D,
            n = e.viewOptions3D;
            this._fulfillViewOptions2D(t), this._fulfillViewOptions3D(n), this.renderViewSwitch([].concat((0, a.default)(t  ||  []), (0, a.default)(n  ||  [])), e.showTip, e.showPopOver)
        } else this._viewSwitchWidget  &&  this._viewSwitchWidget.hide()
}
}
}, {

key: "show",
value: function() {

    this.hideFlag = !1, this._onViewChanged()
}
}, {

key: "hide",
value: function() {

    this.hideFlag = !0, this.renderViewSwitch([], !1, !1)
}
}, {

key: "showAutoSwitchTip",
value: function(e) {

    this._showAutoSwitchTip = e
}
}, {

key: "_item2DClickHandler",
value: function(t, n) {

    this._app.getActive2DView().pixiContext.dirty = !0, this._showAutoSwitchTip = !1, HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Statusbar, e.ViewModeEventNameMap[n]), this._app.switchPrimaryViewMode(n), HSApp.Util.AppTip.clearTip()
}
}, {

key: "_item3DClickHandler",
value: function(t, n) {

    var i = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2];
    this._showAutoSwitchTip = !1;
    var a = this._getCurrentEnvViewParams(),
    o = this._app;
    i ? o.switch3DViewMode(n, a) : (o.switchPrimaryViewMode(n, a), HSApp.Util.AppTip.clearTip());
    var r = e.ViewModeEventNameMap[n];
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Camera, r), t  &&  t.stopPropagation();
    var l = this.dependencies["hsw.plugin.orbitview.orbitviewpopup.Plugin"];
    l  &&  l.hide(!0);
    var s = o.pluginManager.getPlugin("hsw.plugin.orbitview.Plugin");
    s  &&  s.update3DModeToolbar(n)
}
}, {

key: "_getCurrentEnvViewParams",
value: function() {

    var e = void 0,
    t = this._app.environmentManager.activeEnvironment;
    return t.id  ! ==   HSFPConstants.Environment.CustomizedCeilingModel  &&  t.id  ! ==   HSFPConstants.Environment.NCustomizedCeilingModel  ||  (e = {

        isCeilingEnv: !0,
        targetCeiling: t.ceiling
    }), e
}
}, {

key: "renderViewSwitch",
value: function(e, t, n) {

    var i = document.querySelector(".status-bar-plugin-container");
    if (i) {

        var a = this._app.cmdManager.current;
        if (!a  ||  a.type  ! ==   HSFPConstants.CommandType.CustomizedTiles  &&  a.type  ! ==   HSFPConstants.CommandType.ShapeDecoration) {

            this._viewSwitchWidget = ReactDOM.render(React.createElement(l.default, {

                data: e,
                showTip: t,
                showPopOver: n,
                showViewSwitch: !0
            }), i);
        var o = document.querySelector(".viewswitchcontainer");
        o  &&  ReactDOM.render(React.createElement("div", null), o)
    } else this._viewSwitchWidget  &&  this._viewSwitchWidget.hide()
}
}
}, {

key: "switchActiveView",
value: function(e) {

    var t = this;
    if (this.hideFlag  ||  this.switchViewPause) return !0;
    this.switchViewPause = !0, setTimeout((function() {

        t.switchViewPause = !1
    }), 300);
var n = this._app.is2DViewActive();
if (n) {

    this._app.switchTo3DView();
    var i = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.UserGuide);
    i  &&  i.showCardViewer({

        key: "operaterin3d"
    })
} else this._app.switchTo2DView();
var a = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.RecommendModels);
a  &&  a.updateRecommend();
var o = n ? "resizeWidget_resize_3D_event" : "resizeWidget_resize_2D_event";
return HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.ViewSwitch, o), !0
}
}, {

key: "_fulfillViewOptions2D",
value: function(e) {

    var t = this;
    e  &&  e.forEach((function(e) {

        e.data.options.forEach((function(e) {

            t._loadViewOptionResources(e), e.hasOwnProperty("enableSwitchTip")  &&  (e.enableSwitchTip = e.enableSwitchTip  &&  t._showAutoSwitchTip)
        }));
    var n = function(n, i) {

        var a = e.data.options.find((function(e) {

            return e.id   == =  i
        }));
    if (a) {

        var o = a.view  ||  "2D",
        r = t._item2DClickHandler.bind(t);
        "3D"   == =  o  &&  (r = t.switch3DView.bind(t)), r(n, i)
    }
};
if (e.data.onchange) {

    if (e.data.isExtendsChange) {

        var i = e.data.onchange;
        e.data.onchange = function(e, t) {

            i(e, t, n)
        }
}
} else e.data.onchange = n
}))
}
}, {

key: "_fulfillViewOptions3D",
value: function(e) {

    var t = this;
    e  &&  e.forEach((function(e) {

        e.data.options.forEach((function(e) {

            t._loadViewOptionResources(e), e.hasOwnProperty("enableSwitchTip")  &&  (e.enableSwitchTip = e.enableSwitchTip  &&  t._showAutoSwitchTip)
        }));
    var n = t.switch3DView.bind(t);
    if (e.data.onchange) {

        if (e.data.isExtendsChange) {

            var i = e.data.onchange;
            e.data.onchange = function(e, t) {

                i(e, t, n)
            }
    }
} else e.data.onchange = n
}))
}
}, {

key: "switch3DView",
value: function(e, t, n) {

    this._item3DClickHandler(e, t, n)
}
}, {

key: "_loadViewOptionResources",
value: function(t) {

    var n = this;
    t.icons  &&  t.icons.forEach((function(n) {

        t[n.fieldName] = e._getViewOptionIconResource(n.id)
    })), t.strings  &&  t.strings.forEach((function(e) {

    t[e.fieldName] = ResourceManager.getString(e.id), e.hotKey  &&  (n._isDefaultEnvironment()  ||  n._isCustomizedModelEnvironment()  ||  n._isCustomizationProductionEnvironment()  ||  n._isOriginalMoldEnvironment()  ||  n._isConcealedWorkEnvironment())  &&  (t.hotKey = e.hotKey)
}))
}
}, {

key: "onKeyDown",
value: function(e) {

    var t = this;
    if (!this.hideFlag  &&  !0  ! ==   e.data.altKey  &&  !0  ! ==   e.data.ctrlKey) {

        var n = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.Guide),
        i = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.StatusBar);
        if (!(!(this._isDefaultEnvironment()  ||  this._isCustomizedModelEnvironment()  ||  this._isCustomizationProductionEnvironment()  ||  this._isConcealedWorkEnvironment()  ||  this._isOriginalMoldEnvironment())  ||  this._isCustomizedModelEnvironment()  &&  "2"   == =  e.data.key  ||  this._isConcealedWorkEnvironment()  &&  "2"   == =  e.data.key  ||  n  &&  n.showGuide()  ||  i  &&  i.isDisabled("left"))) {

            if (HSApp.Util.NCustomizedFeatureModel.isNCustomizedEnv()) {

                var a = HSApp.App.getApp().activeEnvironment.getEditViewModel();
                if (a   == =  HSFPConstants.EditViewModels.EDIT_VIEW_MODEL_SECTION  ||  a   == =  HSFPConstants.EditViewModels.EDIT_VIEW_MODEL_ELEVATION) return
            }
        switch (e.data.key) {

            case "1":
            var o = this._app.activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedCeilingModel  ||  this._app.activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedCeilingModel ? HSApp.View.ViewModeEnum.RCP : HSApp.View.ViewModeEnum.Plane;
            this._item2DClickHandler(null, o);
            break;
            case "2":
            var r = this._app.cmdManager;
            r.current  &&  r.current.type   == =  HSFPConstants.CommandType.SmartReplaceContent  &&  r.cancel(), this._item2DClickHandler(null, HSApp.View.ViewModeEnum.RCP);
            break;
            case "3":
            this._item3DClickHandler(null, HSApp.View.ViewModeEnum.OrbitView);
            break;
            case "4":
            this._item3DClickHandler(null, HSApp.View.ViewModeEnum.FirstPerson);
            break;
            case "5":
            this._app.activeEnvironment.toElevation(null, HSApp.View.ViewModeEnum.Elevation, (function(e, n) {

                t._item3DClickHandler(null, HSApp.View.ViewModeEnum.Elevation)
            }))
    }
}
}
}
}, {

key: "_isDefaultEnvironment",
value: function() {

    return this._app.isUnderDefaultEnvironment()
}
}, {

key: "_isCustomizedModelEnvironment",
value: function() {

    return this._app.environmentManager.isWallCeilingPlatformEnv()
}
}, {

key: "_isOriginalMoldEnvironment",
value: function() {

    return this._app.activeEnvironmentId   == =  HSFPConstants.Environment.OriginalMoldEnv
}
}, {

key: "_isConcealedWorkEnvironment",
value: function() {

    return this._app.activeEnvironmentId   == =  HSFPConstants.Environment.ConcealedWorkV2
}
}, {

key: "_isCustomizationProductionEnvironment",
value: function() {

    return this._app.activeEnvironmentId   == =  HSFPConstants.Environment.TPZZCabinet  ||  this._app.activeEnvironmentId   == =  HSFPConstants.Environment.TPZZ
}
}, {

key: "storeViewMode",
value: function() {

    var e = this._app,
    t = e.primaryViewMode,
    n = e.viewMode3D,
    i = e.viewMode2D;
    this._storedViewModeInfo.primaryViewMode = t, t   == =  HSApp.View.ViewModeEnum.Elevation  &&  (this._storedViewModeInfo.elevationSelectedFace = HSApp.Util.Face.getValidSelectedWallFace()), HSApp.View.is2DViewMode(t) ? this._storedViewModeInfo.secondaryViewMode = n : this._storedViewModeInfo.secondaryViewMode = i
}
}, {

key: "restoreViewMode",
value: function() {

    var e = this._storedViewModeInfo,
    t = e.primaryViewMode,
    n = e.secondaryViewMode,
    i = e.elevationSelectedFace;
    this._app.getActive2DView().pixiContext.dirty = !0, t   == =  HSApp.View.ViewModeEnum.Elevation  &&  (this._app.selectionManager.unselectAll(), this._app.selectionManager.select(i)), this._app.switchPrimaryViewMode(t), HSApp.View.is2DViewMode(t) ? this._app.switch3DViewMode(n) : this._app.switch2DViewMode(n), this._storedViewModeInfo = {
    }
}
}, {

key: "onOpenDesign",
value: function() {

    var e;
    null  ! ==   (e = adskUser)  &&  void 0  ! ==   e  &&  null  ! ==   (e = e.customizedSetting)  &&  void 0  ! ==   e  &&  e.default3DView  &&  this._app.switch3DViewMode(adskUser.customizedSetting.default3DView)
}
}], [{

key: "_getViewOptionIconResource",
value: function(t) {

    return e._iconResourcesMap  ||  (e._iconResourcesMap = {

        planeIcon: s,
        planeActiveIcon: c,
        rcpIcon: u,
        rcpActiveIcon: d,
        firstpersonIcon: p,
        firstpersonActiveIcon: g,
        roamingIcon: h,
        roamingActiveIcon: f
    }), e._iconResourcesMap[t]
}
}])
}()
}
