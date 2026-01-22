/**
 * Module: module_50261
 * Original ID: 50261
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = a(n(684190)),
    o = a(n(999944)),
    i = a(n(126007)),
    s = a(n(474653)),
    l = a(n(690294)),
    u = n(518193),
    c = a(n(709503));

    function d(e, t, n) {

        return t = (0, s.default)(t),
        (0, i.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
    }

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
var f = "hsw.plugin.orbitview",
g = u.HSApp.Util.Core.define(f),
h = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = d(this, t, [{

                name: "Orbit View plugin",
                description: "Switch different cameras",
                dependencies: [HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.ResizeWidget, "hsw.plugin.orbitview.orbitviewpopup.Plugin", "hsw.plugin.cameraposition.Plugin", "hsw.plugin.render.Plugin"]
            }])).signalOrbitViewPopup = new HSCore.Util.Signal(e),
    e.signalCameraPositionPopup = new HSCore.Util.Signal(e),
    e
}
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            g.Handler.init(e.app, t, this.signalOrbitViewPopup, this.signalCameraPositionPopup);
            var n = t[HSFPConstants.PluginType.ContextualTools];
            this.contextualToolsPlugin = n, n  &&  n.signalPopulateStatusBar.listen(g.Handler.onPopulateStatusBar, g.Handler)
        }
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "getCurrentCameraType",
value: function() {

    return g.Handler.currentCameraType
}
}, {

key: "update3DModeToolbar",
value: function() {

    g.Handler.update3DModeToolbar()
}
}, {

key: "onFitCenterClick",
value: function() {

    g.Handler.onFitCenterClick()
}
}])
}(u.HSApp.Plugin.IPlugin);
u.HSApp.Plugin.registerPlugin(f + ".Plugin", h),
g.Handler = {

    _doNotShowLivehint: !1,
    currentCameraType: void 0,
    init: function(e, t, n, a) {

        var r = this;
        this.cmdMgr = e.cmdManager,
        this.signalOrbitViewPopup = n,
        this.signalCameraPositionPopup = a,
        this.currentCameraType = HSCore.Model.CameraTypeEnum.FirstPerson,
        this.app = e,
        this.dependencies = t,
        this.isShowViewSwitchPopup = !1,
        this._hasShowCameraSettingsPopup = !1,
        this.signalCameraViewSwitchPopup = new HSCore.Util.Signal(this),
        g.UI.init();
        var o = $.cookie("plugin.orbitview.doNotShowLivehint");
        void 0  ! ==   o  &&  (this._doNotShowLivehint = o),
        document.addEventListener("mousedown", (function(e) {

            r._documentClickedHidePopup(e)
        })),
    e.signalViewActivated.listen((function() {

        r._hidePopup()
    }), this)
},
onPopulateStatusBar: function(e) {

    var t = e.data,
    n = t.view;
    if (!(n  &&  n.is2DView()  ||  this.app.activeEnvironmentId   == =  HSFPConstants.Environment.FaceMaterial)) {

        var a = t.rightItems,
        r = $("body .customizedModelingPanel").is(":visible");
        if (this.app.is3DViewActive()  &&  !r) {

            var o = this.initStatusBarItems();
            a.xInsertCollection(0, o)
        }
}
},
initStatusBarItems: function() {

    var e,
    t = this,
    n = this.app,
    a = !1,
    r = this.dependencies["hsw.plugin.orbitview.orbitviewpopup.Plugin"];
    r  &&  r.isPin()  &&  (a = !0);
    var o = function() {

        return this.currentCameraType = n.floorplan.active_camera.type,
        0
    }.bind(this),
i = function(e) {

    (this.app.userTrackLogger.push("set.camera.params", {

        activeSection: u.HSApp.Util.EventGroupEnum.Statusbar,
        activeSectionName: "状态栏",
        description: ResourceManager.getString("camera_settings")
    }, {
}), this._hasShowCameraSettingsPopup = !0, this.currentCameraType  ==  HSCore.Model.CameraTypeEnum.FirstPerson)  &&  u.HSApp.Util.EventTrack.instance().track(u.HSApp.Util.EventGroupEnum.Camera, "camera_view_mode_tooltip_event");
var t = e.currentTarget.getClientRects()[0],
n = {

    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height
},
a = this.getCameraByType(this.currentCameraType);
return this.dependencies["hsw.plugin.orbitview.orbitviewpopup.Plugin"].toggle(n, a)
}.bind(this),
s = [{

        id: "cameraSwitchWidget",
        type: PropertyBarControlTypeEnum.cameraSwitchWidget,
        data: {

            selectedIndex: o(),
            btns: [{

                    id: "firstcamerabtn",
                    tooltip: ResourceManager.getString("camera_firstperson_view_title"),
                    className: "fpBtn",
                    cameraposition: {

                        id: "cpBtnSetting",
                        imgShowType: "hs_mian_baocunshijiao",
                        imgNormalColor: "#1C1C1C",
                        imgHoverColor: "#1C1C1C",
                        imgClickColor: "#396EFE",
                        tooltip: ResourceManager.getString("camera_positions_save"),
                        className: "",
                        onclick: function(e) {

                            t.app.userTrackLogger.push("save.camera.perspective", {

                                activeSection: u.HSApp.Util.EventGroupEnum.Statusbar,
                                activeSectionName: "状态栏",
                                description: ResourceManager.getString("camera_positions_save")
                            }, {
                        });
                    var n = t.dependencies["hsw.plugin.cameraposition.Plugin"];
                    if (n) return n.isShown() ? (n.hide(), !1) : (n.show("orbitPlugin"), !0)
                },
            hasBottomTriangle: !0,
            signal: this.signalCameraPositionPopup,
            keepClickStatus: !0,
            tooltipClassName: "dark-arc-tooltip",
            tooltipColor: "dark"
        },
    setting: (null   == =  (e = n.floorplan.active_camera)  ||  void 0   == =  e ? void 0 : e.type)   == =  HSCore.Model.CameraTypeEnum.OrthView ? null : {

        id: "fpBtnSetting",
        imgShowType: "hs_mian_xiangjicanshu",
        imgNormalColor: "#1C1C1C",
        imgHoverColor: "#1C1C1C",
        imgClickColor: "#396EFE",
        tooltip: ResourceManager.getString("camera_settings"),
        className: "",
        isPin: a,
        onclick: i,
        hasBottomTriangle: !0,
        signal: this.signalOrbitViewPopup,
        keepClickStatus: !0,
        tooltipClassName: "dark-arc-tooltip",
        tooltipColor: "dark"
    },
fitcenter: {

    id: "fpBtnFitCenter",
    imgShowType: "hs_mian_juzhongshitu",
    imgNormalColor: "#1C1C1C",
    imgHoverColor: "#1C1C1C",
    imgClickColor: "#396EFE",
    tooltip: ResourceManager.getString("toolBar_fit_screen_title"),
    className: "",
    onclick: this.onFitCenterClick.bind(this),
    tooltipClassName: "dark-arc-tooltip",
    tooltipColor: "dark"
}
}]
},
order: 400
}];
return this._addCameraViewSwitch(s),
s
},
_addCameraViewSwitch: function(e) {

    var t = this;
    [HSCore.Model.CameraTypeEnum.OrthView,
        HSCore.Model.CameraTypeEnum.FirstPerson].includes(this.app.floorplan.active_camera.type)  ||  this.app.defaultEnvironmentId   == =  HSFPConstants.Environment.Default  &&  (e[0].data.btns[0].view = {

        id: "viewswitch",
        class: "",
        hasBottomTriangle: !0,
        imgClickColor: "#396EFE",
        imgHoverColor: "#1C1C1C",
        imgNormalColor: "#1C1C1C",
        imgShowType: "hs_mian_qiehuanshitu",
        keepClickStatus: !0,
        keepHoverStatus: !1,
        signal: this.signalCameraViewSwitchPopup,
        onclick: function(e) {

            if (t.app.userTrackLogger.push("switch.camera.view", {

                activeSection: u.HSApp.Util.EventGroupEnum.Statusbar,
                activeSectionName: "状态栏",
                description: ResourceManager.getString("camera_witch_view")
            }, {
        }), t.isShowViewSwitchPopup) t._hidePopup();
    else {

        var n = e.currentTarget.getClientRects()[0],
        a = {

            left: n.left,
            top: n.top,
            width: n.width,
            height: n.height
        },
    r = [{

            label: ResourceManager.getString("camera_front_view"),
            onClick: u.HSApp.View.T3d.ViewUtil.toFrontView
        }, {

        label: ResourceManager.getString("camera_left_view"),
        onClick: u.HSApp.View.T3d.ViewUtil.toLeftView
    }, {

    label: ResourceManager.getString("camera_right_view"),
    onClick: u.HSApp.View.T3d.ViewUtil.toRightView
}, {

label: ResourceManager.getString("camera_rear_view"),
onClick: u.HSApp.View.T3d.ViewUtil.toRearView
}, {

label: ResourceManager.getString("camera_top_view"),
onClick: u.HSApp.View.T3d.ViewUtil.toTopView
}];
ReactDOM.render(React.createElement(c.default, {

    data: a,
    items: r
}), document.querySelector(".camera-setting-popup-container")), t.isShowViewSwitchPopup = !0
}
},
tooltipClassName: "dark-arc-tooltip",
tooltipColor: "dark",
tooltip: ResourceManager.getString("camera_witch_view")
})
},
_hidePopup: function(e) {

    if (this.isShowViewSwitchPopup  ||  this._hasShowCameraSettingsPopup) {

        this.isShowViewSwitchPopup  &&  (this.signalCameraViewSwitchPopup.dispatch({

            isActive: !1
        }), this.isShowViewSwitchPopup = !1),
    this._hasShowCameraSettingsPopup  &&  (this.signalOrbitViewPopup.dispatch({

        isActive: !1
    }), this._hasShowCameraSettingsPopup = !1);
var t = document.querySelector(".camera-setting-popup-container");
t  &&  ReactDOM.unmountComponentAtNode(t)
}
},
_documentClickedHidePopup: function(e) {

    if (this.isShowViewSwitchPopup) {

        var t = $(".camera-setting-popup-container, .camera-view");
        (!t.is(e.target)  &&  0   == =  t.has(e.target).length  ||  3   == =  e.which)  &&  this._hidePopup()
    }
},
onFitCenterClick: function() {

    this.currentCameraType   == =  HSCore.Model.CameraTypeEnum.FirstPerson ? this.setCameraToLargestRoom() : this.cameraFitScreen(),
    this.app.userTrackLogger.push("fit.canvas.toscreen", {

        activeSection: u.HSApp.Util.EventGroupEnum.Statusbar,
        activeSectionName: "状态栏",
        description: ResourceManager.getString("toolBar_fit_screen_title")
    }, {
})
},
_launchCmd: function(e, t) {

    var n = this.cmdMgr.createCommand(e, [t]);
    return this.cmdMgr.execute(n),
    n
},
getCameraByType: function(e) {

    var t = this.app.floorplan.cameras;
    for (var n in t) {

        var a = t[n];
        if (a.type  ==  e) return a
    }
return null
},
cameraFitScreen: function() {

    var e = this.app.activeView;
    e  &&  e.fitCamera  &&  e.fitCamera({

        keepPitch: !0
    })
},
setCameraToLargestRoom: function() {

    var e = u.HSApp.Util.Room.getLargestRoomCenter();
    e.room  &&  this.fitViewBoxToRoom(e.room);
    var t = this.getCameraByType(this.currentCameraType);
    this._launchCmd(HSFPConstants.CommandType.MoveCamera, t),
    this.cmdMgr.receive("moveto", {

        position: e.point
    })
},
fitViewBoxToRoom: function(e) {

    if (e) {

        var t = this.app.geometryManager.getGeometry(e, {

            side: HSCore.Model.WallSurfaceTypeEnum.outer
        });
    if (t  &&  t.floor) {

        var n = new HSCore.Util.BrepBound(1 / 0, 1 / 0, 0, 0);
        t.floor.forEach((function(e) {

            n.appendPoint(e)
        }));
    var a = this.dependencies[HSFPConstants.PluginType.ResizeWidget];
    if (!a) return;
    var r,
    o,
    i,
    s,
    l = a.getSize(),
    c = l.width / l.height;
    n.width / n.height > c ? o = (r = n.width) / c : r = (o = n.height) * c,
    i = n.top + n.height / 2 + o / 2,
    s = n.left + n.width / 2 - r / 2;
    var d = u.HSApp.View.SVG.Util.ModelPointToCanvas([s, i]),
    p = r * HSFPConstants.Constants.PIXEL_TO_M_FACTOR,
    f = o * HSFPConstants.Constants.PIXEL_TO_M_FACTOR;
    this.app.getActive2DView().setViewBox(d[0], d[1], p, f)
}
}
},
update3DModeToolbar: function(e) {

    e  &&  (this.currentCameraType = e),
    this.app.activeEnvironment.activateToolbar()
}
},
g.UI = {

    init: function() {
    },
focusCanvas: function() {

    $("body").find("#editor3d canvas").focus()
},
showLivehint: function() {

    var e = this;
    if (!e._doNotShowLivehint) {

        var t = ResourceManager.getString("camera_webgl_livehint");
        LiveHint.show(t, void 0, (function() {

            $.cookie("plugin.orbitview.doNotShowLivehint", !0), e.hideLivehint()
        }), {

        id: "plugin_ORBITVIEW_livehint"
    }),
e._doNotShowLivehint = !0
}
},
hideLivehint: function() {

    LiveHint.hide()
}
}
}
