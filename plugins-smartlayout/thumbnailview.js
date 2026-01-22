/**
 * Module: ThumbnailView
 * Original ID: 841732
 * Exports: ThumbnailView
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ThumbnailView = void 0;
var a = o(n(332541)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(690294)),
u = o(n(304883)),
d = n(500992),
p = n(868365),
g = n(518193),
m = n(968671);

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.ThumbnailView = function(e) {

    function t(e) {

        var n;
        return (0, i.default)(this, t),
        (n = h(this, t, [e])).draggableModalOptions = void 0,
        n.thumbnailModal = void 0,
        n.rootContainerNode = void 0,
        n.rootEditorContainerNode = void 0,
        n.viewPadding = 16,
        n._topbarDropButtons = void 0,
        n.state = {

            currentSelectedTab: "view"
        },
    n.draggableModalOptions = {

        className: "thumbnailview-draggable hs-hover-shadow",
        initialWidth: 240,
        initialHeight: 180,
        defaultPositionX: -8,
        initialIsModal: !1,
        draggable: {

            used: !0,
            onStart: function() {

                n.props.onDragStart()
            },
        onStop: function(e, t) {

            n.props.onDragEnd(e, t)
        }
},
zoomable: {

    used: !0,
    borderWidth: 13,
    width: function() {

        var e = document.documentElement.clientWidth;
        return {

            min: 240,
            max: e < 240 ? 260 : e
        }
},
height: function() {

    var e,
    t,
    o = null   == =  (e = n)  ||  void 0   == =  e  ||  null   == =  (e = e.thumbnailModal)  ||  void 0   == =  e  ||  null   == =  (t = e.getSnappingStatus)  ||  void 0   == =  t ? void 0 : t.call(e),
    a = document.documentElement.clientHeight,
    i = o ? a - 50 - 8 : a - 200 - 50 - 16;
    return {

        min: 180,
        max: i = i < 180 ? 200 : i
    }
},
direction: ["left-bottom"],
onZoomStart: function() {

    n.props.onZoomStart()
},
onZooming: function(e) {

    var t = e.width,
    o = e.height;
    n.props.onZooming({

        width: t,
        height: o,
        padding: n.viewPadding
    })
},
onZoomEnd: function() {

    n.props.onZoomEnd()
}
},
snapSetting: {

    snapoffset: 15,
    direction: "right",
    setPosition: function() {

        return {

            x: -8,
            y: 0
        }
}
},
enableToggleModal: !0,
setClickModalZIndex: function(e) {

    n.props.onClickModal(e)
},
onToggle: function(e, t) {

    n.props.onToggle(e, t)
},
scrollType: "simple"
},
n._topbarDropButtons = [{

        key: "view",
        currentItemKey: "3dView",
        items: [{

                key: "3dView",
                label: ResourceManager.getString("viewsetting_birdview"),
                onMouseDown: function(e) {

                    n.setState({

                        currentSelectedTab: "view"
                    }),
                n.props.onSwitch3DView(g.HSApp.View.ViewModeEnum.OrbitView)
            }
    },
{

    key: "roamView",
    label: ResourceManager.getString("viewsetting_roam"),
    onMouseDown: function(e) {

        n.setState({

            currentSelectedTab: "view"
        }),
    n.props.onSwitch3DView(g.HSApp.View.ViewModeEnum.FirstPerson)
}
}]
},
{

    key: "room",
    currentItemKey: "selectRoom",
    items: [{

            key: "selectRoom",
            label: ResourceManager.getString("select_room"),
            onMouseDown: function(e) {

                n.props.handler.createSelectRoomAux2DView(),
                n.setState({

                    currentSelectedTab: "room"
                }),
            g.HSApp.Util.EventTrack.instance().track(g.HSApp.Util.EventGroupEnum.ThumbnailView, "select_room_view_event")
        }
}]
}],
n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "handleViewModeChange",
        value: function(e) {

            switch (e) {

                case "showAllRooms":
                this.props.onToggleSingleRoomMode();
                break;
                case "exitElevation":
                this.props.onExitElevation();
                break;
                case "switchTo2dOr3d":
                this.props.onSwitchView()
            }
        g.HSApp.Util.EventTrack.instance().track(g.HSApp.Util.EventGroupEnum.ThumbnailView, "view_mode_change_event", {

            type: e
        })
}
}, {

key: "_renderShowAllRoomsBtn",
value: function() {

    var e = ResourceManager.getString("resizeWidget_exit_single_room_mode");
    return u.default.createElement(d.Button, {

        className: "thumbnail-view-button",
        type: "default",
        size: "middle",
        onClick: this.handleViewModeChange.bind(this, "showAllRooms")
    }, u.default.createElement(d.SmartText, {

    className: "buttonText"
}, e))
}
}, {

key: "_renderExitElevationBtn",
value: function() {

    return u.default.createElement(d.Button, {

        className: "thumbnail-view-button",
        type: "default",
        size: "middle",
        onClick: this.handleViewModeChange.bind(this, "exitElevation")
    }, u.default.createElement(d.SmartText, {

    className: "buttonText"
}, ResourceManager.getString("resizeWidget_exit_elevation_mode")))
}
}, {

key: "_renderTopbarButtons",
value: function() {

    var e = this;
    return this._updateViewModeButton(), this._topbarDropButtons.map((function(t) {

        return u.default.createElement(p.DropButton, {

            key: t.key,
            items: t.items,
            currentItemKey: t.currentItemKey,
            isSelected: e.state.currentSelectedTab   == =  t.key
        })
}))
}
}, {

key: "_updateViewModeButton",
value: function() {

    var e = "",
    t = g.HSApp.App.getApp().viewMode3D;
    t   == =  g.HSApp.View.ViewModeEnum.OrbitView ? e = "3dView" : t   == =  g.HSApp.View.ViewModeEnum.FirstPerson  &&  (e = "roamView"), this._topbarDropButtons[0].currentItemKey = e
}
}, {

key: "_renderSwitchTo2dOr3dBtn",
value: function() {

    var e = g.HSApp.App.getApp().is3DViewActive(),
    t = ResourceManager.getString(e ? "resizeWidget_resize_3D" : "resizeWidget_resize_2D");
    return u.default.createElement(d.Button, {

        className: "thumbnail-view-button",
        type: "default",
        size: "middle",
        onClick: this.handleViewModeChange.bind(this, "switchTo2dOr3d")
    }, u.default.createElement(d.SmartText, {

    className: "buttonText"
}, t), u.default.createElement(d.IconfontView, {

showType: "hs_xian_changeview",
customClass: "switcher-icon",
customStyle: {

    fontSize: "11px"
}
}))
}
}, {

key: "isSelectRoomAux2DVisible",
value: function() {

    return !this.props.showExitElevationBtn  &&  this.props.showSingleRoomModeBtn  &&  "room"   == =  this.state.currentSelectedTab
}
}, {

key: "_isTopbarButtonsVisible",
value: function() {

    return !this.props.showExitElevationBtn  &&  this.props.showSingleRoomModeBtn
}
}, {

key: "_isSwitchTo2dOr3dBtnVisible",
value: function() {

    return !(this.props.showExitElevationBtn  ||  this.props.showSingleRoomModeBtn  &&  "view"  ! ==   this.state.currentSelectedTab)
}
}, {

key: "_isShowAllRoomsBtnVisible",
value: function() {

    return !this.props.showExitElevationBtn  &&  this.props.showSingleRoomModeBtn  &&  this.props.isSingleRoomMode  &&  "room"   == =  this.state.currentSelectedTab
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.showExitElevationBtn,
    o = t.visible,
    i = t.simple,
    r = this.isSelectRoomAux2DVisible();
    return u.default.createElement(d.DraggableModal, (0, a.default)({
    }, this.draggableModalOptions, {

    ref: function(t) {

        e.thumbnailModal = t
    },
className: "".concat(this.draggableModalOptions.className, " ").concat(o ? "thumbnail-view-visible" : "thumbnail-view-hidden"),
style: {

    position: "absolute",
    zIndex: 110,
    top: 50,
    right: 0
}
}), u.default.createElement("div", {

id: "thumbnail-view",
className: "thumbnail-view-container",
ref: function(t) {

    e.rootContainerNode = t
}
}, u.default.createElement("div", {

className: "thumbnail-view-editor-container ".concat(r ? "hidden-container" : ""),
ref: function(t) {

    e.rootEditorContainerNode = t
}
}), u.default.createElement("div", {

className: "thumbnail-view-aux-container ".concat(r ? "" : "hidden-container")
}, u.default.createElement(m.SelectRoomAux2DView, {

handler: this.props.handler
})), u.default.createElement("div", {

className: "thumbnail-view-topbar"
}, this._isTopbarButtonsVisible()  &&  this._renderTopbarButtons()), u.default.createElement("div", {

className: "thumbnail-view-actions ".concat(i ? "thumbnail-view-actions-hidden" : "thumbnail-view-actions-visible")
}, n  &&  this._renderExitElevationBtn(), this._isSwitchTo2dOr3dBtnVisible()  &&  this._renderSwitchTo2dOr3dBtn(), this._isShowAllRoomsBtnVisible()  &&  this._renderShowAllRoomsBtn())))
}
}])
}(u.default.Component)
}
