/**
 * Module: ThumbnailViewHandler
 * Original ID: 753966
 * Exports: ThumbnailViewHandler
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ThumbnailViewHandler = void 0;
var a = o(n(797560)),
i = o(n(332541)),
r = o(n(684190)),
l = o(n(999944)),
s = o(n(304883)),
c = o(n(276033)),
u = n(841732);
n(709339);
var d = n(518193),
p = n(635589);

function g(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var o = Object.getOwnPropertySymbols(e);
        t  &&  (o = o.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, o)
}
return n
}

function m(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? g(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : g(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}(t.ThumbnailViewHandler = function() {

function e(t) {

    (0, r.default)(this, e), this.thumbnailView = void 0, this.app = void 0, this.layoutMgr = void 0, this.eventTrack = void 0, this.thumbnailViewMountNode = void 0, this._prevShowHalfWall = void 0, this.thumbnailViewProps = void 0, this._selectRoomAux2DView = void 0, this._selectRoomAux2DContainer = void 0, this.app = d.HSApp.App.getApp(), this.layoutMgr = this.app.layoutMgr, this.eventTrack = d.HSApp.Util.EventTrack.instance(), this.thumbnailViewMountNode = t, this._prevShowHalfWall = !0, this.thumbnailViewProps = {

        handler: this,
        showExitElevationBtn: !1,
        showSingleRoomModeBtn: !0,
        isSingleRoomMode: !1,
        switchScreenTooltip: ResourceManager.getString("resizeWidget_resize_tip"),
        visible: !0,
        simple: !1,
        onClickModal: this.onClickModal.bind(this),
        onDragStart: this.onDragStart.bind(this),
        onDragEnd: this.onDragEnd.bind(this),
        onZoomStart: this.onZoomStart.bind(this),
        onZooming: this.onZooming.bind(this),
        onZoomEnd: this.onZoomEnd.bind(this),
        onToggle: this.onToggle.bind(this),
        onSwitchView: this.onSwitchView.bind(this),
        onToggleSingleRoomMode: this.onToggleSingleRoomMode.bind(this),
        onExitElevation: this.onExitElevation.bind(this),
        onSwitch3DView: this.onSwitch3DView.bind(this)
    }
}
return (0, l.default)(e, [{

        key: "thumbnailModal",
        get: function() {

            var e;
            return null   == =  (e = this.thumbnailView)  ||  void 0   == =  e ? void 0 : e.thumbnailModal
        }
}, {

key: "rootEditorContainerNode",
get: function() {

    var e;
    return null   == =  (e = this.thumbnailView)  ||  void 0   == =  e ? void 0 : e.rootEditorContainerNode
}
}, {

key: "rootContainerNode",
get: function() {

    var e;
    return null   == =  (e = this.thumbnailView)  ||  void 0   == =  e ? void 0 : e.rootContainerNode
}
}, {

key: "thumbnailRootNode",
get: function() {

    return document.querySelector(".thumbnailview-draggable")
}
}, {

key: "size",
get: function() {

    var e;
    return null   == =  (e = this.rootContainerNode)  ||  void 0   == =  e ? void 0 : e.getBoundingClientRect()
}
}, {

key: "render",
value: function(e) {

    var t = this;
    c.default.render(s.default.createElement(u.ThumbnailView, (0, i.default)({

        ref: function(e) {

            t.thumbnailView = e
        }
}, this.thumbnailViewProps)), this.thumbnailViewMountNode, (function() {

return e  &&  e()
}))
}
}, {

key: "getToggleModalShowStatus",
value: function() {

    var e;
    return null   == =  (e = this.thumbnailModal)  ||  void 0   == =  e ? void 0 : e.getToggleModalShowStatus()
}
}, {

key: "toggleModalShow",
value: function(e) {

    var t;
    return null   == =  (t = this.thumbnailModal)  ||  void 0   == =  t ? void 0 : t.toggleModalShow(e)
}
}, {

key: "activeModal",
value: function() {

    this.layoutMgr.activeModal(e.ThumbnailViewName)
}
}, {

key: "deactiveModal",
value: function(t) {

    this.layoutMgr.deactiveModal(e.ThumbnailViewName, t)
}
}, {

key: "onClickModal",
value: function(e) {

    e  &&  this.activeModal()
}
}, {

key: "onDragStart",
value: function() {

    this.activeModal()
}
}, {

key: "onDragEnd",
value: function(e, t) {

    this.deactiveModal(t)
}
}, {

key: "onZoomStart",
value: function() {

    var e;
    null  ! ==   (e = this.thumbnailView)  &&  void 0  ! ==   e  &&  e.isSelectRoomAux2DVisible()  &&  (this.app.is3DViewActive() ? this.app.getActive2DView().hide() : this.app.getActive3DView().hide())
}
}, {

key: "onZoomEnd",
value: function() {

    var e;
    null  ! ==   (e = this.thumbnailView)  &&  void 0  ! ==   e  &&  e.isSelectRoomAux2DVisible()  &&  (this.app.is3DViewActive() ? this.app.getActive2DView().show() : this.app.getActive3DView().show())
}
}, {

key: "onZooming",
value: function(t) {

    var n = t.width,
    o = t.height,
    a = t.padding;
    this.app.is3DViewActive() ? this.app.getActive2DView().resize(n - a, o - a, !0) : this.app.getActive3DView().onSizeChange(), this.layoutMgr.update(e.ThumbnailViewName, {

        height: o,
        width: n
    })
}
}, {

key: "onToggle",
value: function(t, n) {

    var o = this;
    t ? (this.layoutMgr.update(e.ThumbnailViewName, {

        left: document.documentElement.clientWidth - this.layoutMgr.getPosition(e.ThumbnailViewName).width
    }), setTimeout((function() {

    if (!o.app.is3DViewActive()  &&  "none"  ! ==   o.layoutMgr.getPosition(e.ThumbnailViewName).display) {

        var t = o.app.getActive3DView();
        t  &&  t.onSizeChange()
    }
}), 300)) : (this.layoutMgr.update(e.ThumbnailViewName, {

left: document.documentElement.clientWidth
}), n  &&  this.eventTrack.track(d.HSApp.Util.EventGroupEnum.ThumbnailView, "collapse_auxiliary_views_event", {

env: d.HSApp.Util.Url.getQueryStrings().env  ||  "shejijia",
IF_env: this.app.activeEnvironment.id
}))
}
}, {

key: "initLayout",
value: function() {

    var t = this;
    this.app.layoutMgr.register(e.ThumbnailViewName, $(".thumbnailview-draggable")[0], !1, {

        type: "modal",
        component: this.thumbnailModal,
        style: {

            zIndex: 110
        }
}), this.app.layoutMgr.addConstrain("RightPropertyBar", e.ThumbnailViewName, (function(e) {

var n, o, a, i = e.max,
r = e.min;
i  &&  (null   == =  (n = t.thumbnailModal)  ||  void 0   == =  n  ||  n.toggleModalShow(!0), null   == =  (o = t.thumbnailModal)  ||  void 0   == =  o  ||  o.showToggleModalBtn(!0));
r  &&  (null   == =  (a = t.thumbnailModal)  ||  void 0   == =  a  ||  a.toggleModalShow(!1))
})), this.app.layoutMgr.addConstrain("PropertyBar", e.ThumbnailViewName, (function(e) {

var n, o, a, i = e.max,
r = e.min;
i  &&  (null   == =  (n = t.thumbnailModal)  ||  void 0   == =  n  ||  n.toggleModalShow(!0), null   == =  (o = t.thumbnailModal)  ||  void 0   == =  o  ||  o.showToggleModalBtn(!0));
r  &&  (null   == =  (a = t.thumbnailModal)  ||  void 0   == =  a  ||  a.toggleModalShow(!1))
}))
}
}, {

key: "fit2DView",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0],
    t = this.app.getActive2DView(),
    n = this.size;
    t.resize(null  ==  n ? void 0 : n.width, null  ==  n ? void 0 : n.height, e), t.fit()
}
}, {

key: "hide",
value: function(t) {

    var n = this.layoutMgr.getPosition(e.ThumbnailViewName),
    o = n.isModal;
    "hidden"  ! ==   n.visibility  &&  (this.updateVisibility(!1), this.app.layoutMgr.update(e.ThumbnailViewName, m({

        visibility: "hidden",
        isModal: o
    }, t)))
}
}, {

key: "show",
value: function(t) {

    var n = this.layoutMgr.getPosition("ThumbnailView"),
    o = n.isModal;
    "visible"  ! ==   n.visibility  &&  (this.updateVisibility(!0), this.app.layoutMgr.update(e.ThumbnailViewName, m({

        visibility: "visible",
        isModal: o
    }, t)))
}
}, {

key: "changeZIndex",
value: function(t, n) {

    this.updateZIndex(t);
    var o = {

        zIndex: t
    };
void 0  ! ==   (null  ==  n ? void 0 : n.minzIndex)  &&  Object.assign(o, {

    minzIndex: null  ==  n ? void 0 : n.minzIndex
}), void 0  ! ==   (null  ==  n ? void 0 : n.minzIndex)  &&  Object.assign(o, {

maxzIndex: null  ==  n ? void 0 : n.maxzIndex
}), this.layoutMgr.setModalIntializedPosition(e.ThumbnailViewName, m({
}, o))
}
}, {

key: "switchThumbnailView",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "2d",
    t = arguments.length > 1 ? arguments[1] : void 0,
    n = "2d"   == =  e ? "editor2dContainer" : "editor3dContainer",
    o = "2d"   == =  e ? "editor3dContainer" : "editor2dContainer",
    a = document.querySelector(".".concat(n)),
    i = this.rootEditorContainerNode;
    i  &&  i.firstChild  ! ==   a  &&  i.insertBefore(a, i.firstChild), this.thumbnailViewMountNode.before(document.querySelector(".".concat(o))), t  &&  t()
}
}, {

key: "setSingleRoomMode",
value: function(e) {

    this.app.appSettings.isSingleRoomMode = e, this.app.pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom).updateSingleRoomMode(e)
}
}, {

key: "onToggleSingleRoomMode",
value: function() {

    this.thumbnailViewProps.isSingleRoomMode ? (this.setSingleRoomMode(!1), this.app.appSettings.setViewItem("showHalfWall", this._prevShowHalfWall), this.app.userTrackLogger.push("enter.SingleRoomMode", {

        description: "退出单房间模式",
        validOperation: !0,
        group: HSFPConstants.LogGroupTypes.ViewOperation
    }, {

    sendNow: !0,
    triggerType: "end"
})) : (this.setSingleRoomMode(!0), this._prevShowHalfWall = this.app.appSettings.getViewItem("showHalfWall"), this.app.appSettings.setViewItem("showHalfWall", !0), this.app.userTrackLogger.push("enter.SingleRoomMode", {

description: "开始进入单房间",
group: HSFPConstants.LogGroupTypes.ViewOperation
}, {

triggerType: "start"
}))
}
}, {

key: "onSwitchView",
value: function() {

    var e = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.ViewSwitch);
    e  &&  e.switchActiveView(), d.HSApp.Util.AppTip.clearTip()
}
}, {

key: "onExitElevation",
value: function() {

    var e, t, n = null   == =  (e = (t = this.app.activeEnvironment).getViewModeData)  ||  void 0   == =  e  ||  null   == =  (e = e.call(t, d.HSApp.View.ViewModeEnum.Elevation))  ||  void 0   == =  e ? void 0 : e.getLastViewInfo();
    n ? (n.isFrom2D ? this.app.switchTo2DView() : this.fit2DView(), this.app.switch3DViewMode(n.oldView3DMode)) : this.app.switchPrimaryViewMode(HSFPConstants.ViewModeEnum.OrbitView), d.HSApp.Environment.ElevationEntrance.instance.onClose()
}
}, {

key: "onSwitch3DView",
value: function(e) {

    var t = this.app.viewMode3D,
    n = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.ViewSwitch);
    null  ==  n  ||  n.switch3DView(e, !0), this.eventTrack.track(d.HSApp.Util.EventGroupEnum.ThumbnailView, "switch_3d_view_event", {

        mode: e
    });
var o = HSFPConstants.viewNames;
this.app.userTrackLogger.push("swtich.View", {

    type: "secondaryView",
    description: "小视图操作: ".concat(o[t], "视图切换到").concat(o[e], "视图"),
    group: HSFPConstants.LogGroupTypes.ViewOperation
})
}
}, {

key: "updateSwitch3DViewBtn",
value: function() {

    this.render()
}
}, {

key: "updateShowExitElevationBtn",
value: function(e) {

    this.thumbnailViewProps.showExitElevationBtn = e, this.render()
}
}, {

key: "updateShowSingleRoomModeBtn",
value: function(e) {

    this.thumbnailViewProps.showSingleRoomModeBtn = e, this.render()
}
}, {

key: "updateSingleRoomMode",
value: function(e) {

    this.thumbnailViewProps.isSingleRoomMode = e, this.render()
}
}, {

key: "updateScreenTip",
value: function(e) {

    this.thumbnailViewProps.switchScreenTooltip = e, this.render()
}
}, {

key: "updateVisibility",
value: function(e) {

    this.thumbnailViewProps.visible = e, this.render()
}
}, {

key: "updateSimpleMode",
value: function(e) {

    this.thumbnailViewProps.simple = e, this.render()
}
}, {

key: "updateZIndex",
value: function(e) {

    var t;
    null   == =  (t = this.thumbnailModal)  ||  void 0   == =  t  ||  t.updateZIndex(e)
}
}, {

key: "setSelectRoomAux2DContainer",
value: function(e) {

    this._selectRoomAux2DContainer = e
}
}, {

key: "_isSingleRoom",
value: function(e) {

    var t, n, o = null   == =  (t = e.roomInfos[0])  ||  void 0   == =  t ? void 0 : t.floors[0],
    a = null   == =  (n = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom))  ||  void 0   == =  n ? void 0 : n.getTargetRoom();
    return !(!a  ||  a  ! ==   o)
}
}, {

key: "createSelectRoomAux2DView",
value: function() {

    var e = this;
    if (this._selectRoomAux2DContainer  &&  !this._selectRoomAux2DView) {

        this._selectRoomAux2DView = new d.HSApp.View.SVG.AuxCanvas(this._selectRoomAux2DContainer);
        var t = function(t) {

            if (e.app.environmentManager.isWallCeilingPlatformEnv()) {

                var n, o, a = e.app.activeEnvironment.face,
                i = null  ==  a  ||  null   == =  (n = a.roomInfos[0])  ||  void 0   == =  n ? void 0 : n.floors,
                r = null   == =  (o = t.roomInfos[0])  ||  void 0   == =  o ? void 0 : o.floors[0];
                if (null  ==  i  ||  !i.includes(r)) return !0
            }
        return !1
    },
n = {

    canCreateEntity: function(e) {

        return e instanceof p.HSCore.Model.Layer  ||  e instanceof p.HSCore.Model.Wall  ||  e instanceof p.HSCore.Model.Slab  ||  e instanceof p.HSCore.Model.Face
    },
isSingleRoomSelectMode: !0,
canEnterSingleRoomMode: function(e) {

    return !t(e)
},
overrideViewSettings: {

    face: {

        useMixpaint: !1,
        isSelected: function(t) {

            return e._isSingleRoom(t)
        },
    style: {

        getStyle: function(e, n) {

            return t(e) ? {

                fill: "#F1F3F8",
                opacity: 1
            } : n.isSelected ? {

            fill: "#9CB7FE",
            opacity: 1
        } : n.isHover ? {

        fill: "#9CB7FE",
        opacity: .6
    } : {

    fill: "#D7D7D7",
    opacity: 1
}
}
}
}
}
};
this._selectRoomAux2DView.setupCanvas(n), this._selectRoomAux2DView.activate(), this._selectRoomAux2DView.show()
}
}
}, {

key: "destroySelectRoomAux2DView",
value: function() {

    var e;
    null   == =  (e = this._selectRoomAux2DView)  ||  void 0   == =  e  ||  e.clear(), this._selectRoomAux2DView = void 0, this._selectRoomAux2DContainer = void 0
}
}, {

key: "resizeSelectRoomAux2DView",
value: function() {

    this._selectRoomAux2DView  &&  (this._selectRoomAux2DView.onResized(), this._selectRoomAux2DView.fit())
}
}])
}()).ThumbnailViewName = "ThumbnailView"
}
