/**
 * Module: CameraPosition
 * Original ID: 334004
 * Exports: CameraPosition
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CameraPosition = void 0;
var a = o(n(420799)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(690294)),
u = n(304883);
n(707447);
var d = n(500992),
p = n(591498),
g = n(700537);

function m(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
t.CameraPosition = function(e) {

    function t(e) {

        var n;
        return (0, i.default)(this, t),
        (n = m(this, t, [e])).tabData = void 0,
        n.app = void 0,
        n.showTabs = void 0,
        n._updateCameras = function() {

            n.setState({

                currentCameras: n.app.floorplan.snapshots.filter((function(e) {

                    return e.type   == =  HSApp.View.ViewModeEnum.FirstPerson
                }))
        }),
    n.showTabs  &&  (n.setState({

        isIntelligenceLoading: !0,
        autoCameras: []
    }), (0, g.getIntelligenceCameras)().then((function(e) {

    var t;
    n.setState({

        isIntelligenceLoading: !1,
        autoCameras: null  ! ==   (t = null  ==  e ? void 0 : e.imageCamera)  &&  void 0  ! ==   t ? t : []
    })
})))
},
n._createCamera = function() {

    (0, p.createSparkCamera)(n.state.currentCameras, n.props.frameBound).then((function(e) {

        n.setState({

            currentCameras: [e].concat((0, a.default)(n.state.currentCameras))
        })
}))
},
n._refreshCamera = function(e) {

    var t = n.app.floorplan,
    o = n.state.currentCameras.find((function(t) {

        return t.id  ==  e
    })).name;
t.removeSnapshot(e),
(0, p.createSparkCamera)(void 0, n.props.frameBound, e, o).then((function(t) {

    n.setState({

        currentCameras: [t].concat(n.state.currentCameras.filter((function(t) {

            return t.id  ! ==   e
        })))
})
}))
},
n._setCamera = function(e, t, n) {

    (0, p.setSparkCamera)(e, t, n)
},
n._deleteCamera = function(e) {

    var t = n.app.floorplan;
    n.setState({

        currentCameras: n.state.currentCameras.filter((function(t) {

            return t.id  ! ==   e
        }))
}),
t.removeSnapshot(e)
},
n.handleEnter = function(e) {

    13   == =  e.nativeEvent.keyCode  &&  e.currentTarget.blur()
},
n._changeSnapName = function(e, t) {

    var o = e.currentTarget.value;
    n.setState({

        currentCameras: n.state.currentCameras.map((function(e) {

            return e.id   == =  t  &&  (e.name = o), e
        }))
});
for (var a = n.app.floorplan.snapshots, i = 0; i < a.length; i++)
if (a[i].id   == =  t) {

    a[i].name = o;
    break
}
},
n.app = HSApp.App.getApp(),
n.tabData = [{

        value: "1",
        label: ResourceManager.getString("plugin_render_camera_view_manual")
    },
{

    value: "2",
    label: ResourceManager.getString("plugin_render_camera_view_intelligence")
}],
n.state = {

    tabValue: "1",
    currentCameras: n.app.floorplan.snapshots.filter((function(e) {

        return e.type   == =  HSApp.View.ViewModeEnum.FirstPerson
    })),
isIntelligenceLoading: !1,
autoCameras: []
},
n.showTabs = !1,
n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "componentDidUpdate",
        value: function(e, t) {

            e.visible  ! ==   this.props.visible  &&  this.props.visible  &&  this._updateCameras()
        }
}, {

key: "componentDidMount",
value: function() {

    this._updateCameras()
}
}, {

key: "render",
value: function() {

    var e = this;
    return React.createElement("div", {

        className: "camera-position"
    }, React.createElement("div", {

    className: "title"
}, React.createElement("span", null, ResourceManager.getString("plugin_render_camera_cameraHorizontalFov"))), this.showTabs  &&  React.createElement(d.Tabs, {

className: "camera-position-tabs",
tabs: this.tabData,
triggerOnMount: !1,
onChange: function(t, n) {

    return e.setState({

        tabValue: n
    })
}
}), "1"   == =  this.state.tabValue  &&  React.createElement("div", {

className: "camera-position-main"
}, React.createElement("div", {

className: "camera-position-card"
}, React.createElement("div", {

className: "camera-position-plus-btn",
onClick: function() {

    return e._createCamera()
},
id: "sparkCreateCamera"
}, React.createElement(d.IconfontView, {

showType: "hs_mian_baocunshijiao",
customStyle: {

    fontSize: "22px",
    color: "#396efe"
}
}), React.createElement("span", {

className: "camera-position-button-description"
}, ResourceManager.getString("project_save_camera_position")))), React.createElement("div", {

className: "camera-positon-group"
}, this.state.currentCameras.map((function(t) {

var n = t.id,
o = t.thumbnail,
a = t.type,
i = t.camera,
r = t.name,
l = t.renderType,
s = t.oriRenderUI;
return React.createElement("div", {

    className: "camera-position-card",
    key: n
}, React.createElement("div", {

style: {

    backgroundImage: "url(".concat(o, ")")
},
className: "camera-position-normal-card",
onClick: function() {

    e._setCamera(i, a, {

        renderType: l,
        oriRenderUI: s
    })
}
}, React.createElement(HSApp.UI.Popover.Heavy, {

placement: "topR",
trigger: "click",
className: "popup-overlay-dark",
text: ResourceManager.getString("camera_propbar_cameraHorizontalFov_delete_confirm"),
showConfirm: !0,
cancelText: ResourceManager.getString("cancel"),
okText: ResourceManager.getString("confirm"),
onOk: function(t) {

    t.stopPropagation(), e._deleteCamera(n)
},
onCancel: function() {
},
dismissOnClick: !0
}, React.createElement("div", {

className: "camera-position-delete",
onClick: function(e) {

    e.stopPropagation()
}
}, React.createElement(d.IconfontView, {

showType: "hs_mian_shanchu",
customStyle: {

    fontSize: "12px",
    color: "#9B9FAB"
},
hoverColor: "#396efe"
}))), React.createElement("div", {

className: "camera-position-refresh"
}, React.createElement("div", {

className: "camera-position-refresh-icon",
onClick: function(t) {

    t.stopPropagation(), e._refreshCamera(n)
}
}, React.createElement(d.IconfontView, {

showType: "hs_xian_qiehuan",
customStyle: {

    fontSize: "12px",
    color: "#ffffff"
}
})))), React.createElement("input", {

maxLength: 20,
key: r,
className: "camera-position-snapname",
defaultValue: r,
onKeyUp: e.handleEnter,
onBlur: function(t) {

    return e._changeSnapName(t, n)
}
}))
})))), this.showTabs  &&  "2"   == =  this.state.tabValue  &&  React.createElement("div", {

className: "intelligence-camera-position-group",
id: "intelligence-camera-groups"
}, this.state.isIntelligenceLoading  &&  React.createElement("div", {

className: "intelligence-loading"
}), this.state.autoCameras.map((function(t, n) {

var o = t.camera,
a = t.roomTypeDisplayName,
i = t.thumbnail;
return React.createElement("div", {

    className: "intelligence-camera-positon",
    onClick: function() {

        e._setCamera(o, "firstperson")
    }
}, React.createElement("img", {

src: i
}), React.createElement("p", {

className: "camera-position-snapname"
}, a))
}))))
}
}])
}(u.PureComponent)
}
