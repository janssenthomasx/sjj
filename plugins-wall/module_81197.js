/**
 * Module: module_81197
 * Original ID: 81197
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(796219)),
o = i(n(751224)),
r = i(n(420799)),
l = i(n(684190)),
s = i(n(999944)),
c = i(n(126007)),
u = i(n(474653)),
d = i(n(690294));
n(705497);
var p = i(n(304883)),
g = n(635589),
h = i(n(721320)),
f = n(500992),
m = n(185445),
v = i(n(428156)),
y = n(220642);

function A(e, t, n) {

    return t = (0, u.default)(t),
    (0, c.default)(e, C() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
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
var S = {

    layerHeight: 2.8,
    doorHeight: 2.2,
    windowHeight: 1.6,
    windowfloorHeight: .85,
    bayWindowHeight: 1.6,
    bayWindowfloorHeight: .5
},
w = function(e) {

    function t(e) {

        var n;
        return (0, l.default)(this, t),
        (n = A(this, t, [e])).removeLayer = function() {

            n.props.removeLayer(n.props.layer)
        },
    n
}
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "render",
        value: function() {

            var e = this,
            t = this.props.choosed ? "cad-setting-tab-item cad-setting-tab-item-active" : "cad-setting-tab-item";
            return this.props.current   == =  this.props.nxt  &&  (t  +=  " without-spline"), this.props.layer.name   == =  ResourceManager.getString("plugin_cad_layer_nosetting")  &&  (t  +=  " cad-setting-tab-item-noset"), p.default.createElement("div", {

                className: t,
                onClick: function() {

                    return e.props.setCurrentLayer(e.props.layer)
                }
        }, p.default.createElement("div", {

        className: "c-s-t-i-txt"
    }, p.default.createElement("div", {

    className: "txt"
}, this.props.layer.name), this.props.choosed  &&  p.default.createElement(f.IconfontView, {

iconOnclick: this.removeLayer,
customClass: "icon-close",
showType: "hs_xian_guanbi",
customStyle: {

    color: "#1C1C1C80",
    fontSize: "12px"
}
})))
}
}])
}(p.default.Component),
_ = function(e) {

    function t(e) {

        var n;
        return (0, l.default)(this, t),
        (n = A(this, t, [e])).addLayer = function() {

            if (!n.props.recognizeLayers.every((function(e) {

                var t = y.Util.floorNumberToName(e.floorLayer);
                return n.props.layers.some((function(e) {

                    return e.name   == =  t
                }))
        }))) {

        var e = {

            uuid: Date.now(),
            name: ResourceManager.getString("plugin_cad_layer_nosetting"),
            img: "",
            imgMini: "",
            layerSetting: Object.assign({
            }, S)
    };
n.props.addLayer(e)
}
},
n.showHoverTip = function() {

    n.setState({

        showHoverTip: !0
    })
},
n.hideHoverTip = function() {

    n.setState({

        showHoverTip: !1
    })
},
n.state = {

    showHoverTip: !1
},
n
}
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "render",
        value: function() {

            var e = this,
            t = this.props.commonSetting   == =  this.props.current ? "cad-setting-tab-item cad-setting-tab-common cad-setting-tab-item-active" : "cad-setting-tab-item cad-setting-tab-common";
            this.props.layers.length > 0  &&  this.props.current   == =  this.props.layers[0]  &&  (t  +=  " without-spline");
            var n = this.props.layers.length  >=  this.props.recognizeLayers.length ? "nodisplay" : "cad-setting-tab-item without-spline";
            return this.props.layers.some((function(e) {

                return e.name   == =  ResourceManager.getString("plugin_cad_layer_nosetting")
            })) ? n  +=  " cad-setting-tab-havenoset" : n  +=  " blue_hover", p.default.createElement("div", {

            className: "cad-setting-tab"
        }, p.default.createElement("div", {

        className: t,
        onClick: function() {

            return e.props.setCurrentLayer(e.props.commonSetting)
        }
}, p.default.createElement("div", {

className: "c-s-t-i-txt"
}, p.default.createElement("div", {

className: "txt"
}, ResourceManager.getString("setting_nav_preferences")))), this.props.layers.map((function(t, n) {

return p.default.createElement(w, {

    key: "tb-" + t.uuid,
    nxt: n + 1  >=  e.props.layers.length ? void 0 : e.props.layers[n + 1],
    layer: t,
    current: e.props.current,
    choosed: t   == =  e.props.current,
    setCurrentLayer: e.props.setCurrentLayer,
    removeLayer: e.props.removeLayer
})
})), this.props.layers.some((function(e) {

return e.name   == =  ResourceManager.getString("plugin_cad_layer_nosetting")
})) ? p.default.createElement("div", {

className: n,
onMouseEnter: this.showHoverTip,
onMouseLeave: this.hideHoverTip
}, p.default.createElement("div", {

className: "c-s-t-i-txt"
}, p.default.createElement("div", {

className: "txt"
}, p.default.createElement(f.IconfontView, {

customClass: "icon-add",
showType: "hs_xian_tianjia",
customStyle: {

    color: "inherit",
    fontSize: "14px"
}
}), ResourceManager.getString("plugin_cad_setlayer_independent"))), p.default.createElement("div", {

className: this.state.showHoverTip ? "hoverTip" : "hoverTip hide"
}, p.default.createElement("div", {

className: "ht-content"
}, ResourceManager.getString("plugin_cad_layer_setlayer_please")), p.default.createElement("div", {

className: "ht-triangle"
}))) : p.default.createElement("div", {

className: n,
onClick: this.addLayer
}, p.default.createElement("div", {

className: "c-s-t-i-txt"
}, p.default.createElement("div", {

className: "txt"
}, p.default.createElement(f.IconfontView, {

customClass: "icon-add",
showType: "hs_xian_tianjia",
customStyle: {

    color: "inherit",
    fontSize: "14px"
}
}), ResourceManager.getString("plugin_cad_setlayer_independent")))))
}
}])
}(p.default.Component),
M = function(e) {

    function t(e) {

        var n;
        return (0, l.default)(this, t),
        (n = A(this, t, [e])).onChange = function(e) {

            n.props.setCurrentLayerLevel(e)
        },
    n
}
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "render",
        value: function() {

            var e = this;
            if (this.props.current.name   == =  ResourceManager.getString("setting_nav_preferences")) return p.default.createElement(p.default.Fragment, null);
            var t = this.props.recognizeLayers.map((function(e) {

                return {

                    floorLayer: e.floorLayer
                }
        }));
    t.sort((function(e, t) {

        return t.floorLayer - e.floorLayer
    }));
var n = t.reduce((function(t, n) {

    var i = y.Util.floorNumberToName(n.floorLayer),
    a = e.props.layers.find((function(e) {

        return e.name   == =  i
    }));
return a  &&  a.name  ! ==   e.props.current.name  ||  t.push(p.default.createElement(f.Option, {

    key: n.floorLayer,
    value: n.floorLayer,
    title: i
}, i)), t
}), []),
i = this.props.current.name   == =  ResourceManager.getString("plugin_cad_layer_nosetting") ? void 0 : y.Util.floorNameToNumber(this.props.current.name);
return p.default.createElement("div", {

    className: "cad-setting-content-preview"
}, p.default.createElement("div", {

className: "cscp-select"
}, p.default.createElement(f.Select, {

className: "select",
dropdownClassName: "select-dropdown",
bindSelf: !0,
key: this.props.current.name,
defaultValue: i,
validOptions: {

    valid: !0
},
onChange: this.onChange,
placeholder: ResourceManager.getString("plugin_cad_layer_nosetting"),
onClose: function(e) {

    return console.log(e)
}
}, n)), this.props.current.imgMini  &&  this.props.current.img  &&  p.default.createElement(v.default, {

src: this.props.current.imgMini,
alt: "thumbnail of parsed floor-plan in uploaded CAD files",
preview: {

    src: this.props.current.img,
    getContainer: function() {

        return document.getElementById("match-layer-image-preview-container")
    }
},
wrapperClassName: "img_preview"
}))
}
}])
}(p.default.Component),
b = function(e) {

    function t(e) {

        var n;
        return (0, l.default)(this, t),
        (n = A(this, t, [e]))._unit = "m",
        n._unitParam = 1,
        n._unit = HSApp.App.getApp().floorplan.displayLengthUnit,
        n._unitParam = (0, m.getUnitParam)(),
        n
    }
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "_getSetting",
        value: function() {

            var e = this;
            return [{

                    title: ResourceManager.getString("setting_cad_height_layer"),
                    value: this.props.current.layerSetting.layerHeight,
                    max: HSConstants.Constants.MAX_WALL_3D_HEIGHT,
                    min: HSConstants.Constants.MIN_WALL_3D_HEIGHT,
                    onValueChange: function(t) {

                        return e.props.setLayerSettingValue("layerHeight", t)
                    }
            }, {

            title: ResourceManager.getString("setting_cad_height_door"),
            value: this.props.current.layerSetting.doorHeight,
            max: 6.5,
            min: 1,
            outOfWallTips: ResourceManager.getString("setting_cad_height_door_tips"),
            onValueChange: function(t) {

                return e.props.setLayerSettingValue("doorHeight", t)
            }
    }, {

    title: ResourceManager.getString("setting_cad_height_window"),
    value: this.props.current.layerSetting.windowHeight,
    relatedValue: this.props.current.layerSetting.windowfloorHeight,
    max: 2.8,
    min: .2,
    outOfWallTips: ResourceManager.getString("setting_cad_height_window_tips"),
    onValueChange: function(t) {

        return e.props.setLayerSettingValue("windowHeight", t)
    }
}, {

title: ResourceManager.getString("setting_cad_height_window_floor"),
value: this.props.current.layerSetting.windowfloorHeight,
relatedValue: this.props.current.layerSetting.windowHeight,
max: this.props.current.layerSetting.layerHeight,
min: 0,
outOfWallTips: ResourceManager.getString("setting_cad_height_window_tips"),
onValueChange: function(t) {

    return e.props.setLayerSettingValue("windowfloorHeight", t)
}
}, {

title: ResourceManager.getString("setting_cad_height_baywindow"),
value: this.props.current.layerSetting.bayWindowHeight,
relatedValue: this.props.current.layerSetting.bayWindowfloorHeight,
max: 2.8,
min: .1,
outOfWallTips: ResourceManager.getString("setting_cad_height_baywindow_tips"),
onValueChange: function(t) {

    return e.props.setLayerSettingValue("bayWindowHeight", t)
}
}, {

title: ResourceManager.getString("setting_cad_height_baywindow_floor"),
value: this.props.current.layerSetting.bayWindowfloorHeight,
relatedValue: this.props.current.layerSetting.bayWindowHeight,
max: this.props.current.layerSetting.layerHeight,
min: 0,
outOfWallTips: ResourceManager.getString("setting_cad_height_baywindow_tips"),
onValueChange: function(t) {

    return e.props.setLayerSettingValue("bayWindowfloorHeight", t)
}
}].map((function(t, n) {

return p.default.createElement(h.default, {

    key: n,
    title: t.title,
    value: t.value,
    max: t.max,
    min: t.min,
    focus: !1,
    relatedValue: t.relatedValue,
    layerHeight: e.props.current.layerSetting.layerHeight,
    unit: e._unit,
    unitParam: e._unitParam,
    outOfWallTips: t.outOfWallTips  ||  void 0,
    onValueChange: t.onValueChange,
    onEnter: function(i, a) {

        var o = n + (a ? 1 : 0);
        o < 6 ? e.setState({

            focusKey: o
        }) : e.setState({

        focusKey: -1
    }), a  &&  t.onValueChange(i)
}
})
}))
}
}, {

key: "render",
value: function() {

    var e = this._getSetting();
    return p.default.createElement("div", {

        className: "cad-setting-content-detailarea"
    }, this.props.current.name   == =  ResourceManager.getString("setting_nav_preferences")  &&  p.default.createElement("div", {

    className: "cad-setting-content-commonnotice"
}, ResourceManager.getString("setting_nav_preferences_tips")), p.default.createElement(f.Scroll, {

options: {

    suppressScrollX: !0
},
className: this.props.current.name   == =  ResourceManager.getString("plugin_cad_layer_nosetting") ? "cad-setting-content-detail noclick" : "cad-setting-content-detail"
}, e))
}
}])
}(p.default.Component),
P = function(e) {

    function t(e) {

        return (0, l.default)(this, t),
        A(this, t, [e])
    }
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "render",
        value: function() {

            return p.default.createElement("div", {

                className: "cad-setting-content"
            }, p.default.createElement(M, this.props), p.default.createElement(b, this.props))
    }
}])
}(p.default.Component);
t.default = function(e) {

    function t(e) {

        var n;
        (0, l.default)(this, t),
        (n = A(this, t, [e])).addLayer = function(e) {

            n.state.layers.length  >=  n.props.recognizeLayers.length  ||  n.setState({

                current: e,
                layers: [].concat((0, r.default)(n.state.layers), [e])
            })
    },
n.removeLayer = function(e) {

    n.state.layers.splice(n.state.layers.indexOf(e), 1),
    n.setState({

        current: n.state.current   == =  e ? n.state.commonSetting : n.state.current,
        layers: n.state.layers.filter((function(t) {

            return t.uuid  ! ==   e.uuid
        }))
})
},
n.setCurrentLayer = function(e) {

    var t = Object.assign({
    }, n.state),
i = e.name   == =  ResourceManager.getString("setting_nav_preferences") ? t.commonSetting : t.layers.find((function(t) {

    return t.uuid   == =  e.uuid
}));
i  &&  (t.current = i, n.setState(t))
},
n.setCurrentLayerLevel = function(e) {

    if (n.state.current  ! ==   n.state.commonSetting) {

        var t = n.props.recognizeLayers.find((function(t) {

            return t.floorLayer   == =  e
        }));
    if (t) {

        var i = Object.assign({
        }, n.state.current),
    a = y.Util.floorNumberToName(t.floorLayer);
    i.name = a,
    i.imgMini = t.imgMiniURL,
    i.img = t.imgNormalURL,
    n.setState({

        layers: n.state.layers.map((function(e) {

            return e   == =  n.state.current ? i : e
        })),
    current: i
})
}
}
},
n.setLayerSettingValue = function(e, t) {

    var i = Object.assign({
    }, n.state.current);
i.layerSetting[e] = t,
n.state.current   == =  n.state.commonSetting ? n.setState({

    current: i,
    commonSetting: i
}) : n.setState({

layers: n.state.layers.map((function(e) {

    return e   == =  n.state.current ? i : e
})),
current: i
})
},
n._onClose = function() {

    n.closeModal(),
    n._updatePluginStatus("cancelBuildFloorplan")
},
n.closeModal = function() {

    document.getElementsByClassName("layersettingdialog")[0].remove()
},
n.generateLayouts = (0, o.default)(a.default.mark((function e() {

    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (n.closeModal(), !n.props.checkCall) {

                e.next = 2;
                break
            }
        return e.next = 1, n.props.checkCall();
        case 1:
        if (e.sent.continue) {

            e.next = 2;
            break
        }
    return n._updatePluginStatus("cancelBuildFloorplan"), e.abrupt("return");
    case 2:
    return HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.TaskCenter).importFloorplanSignal.dispatch({

        type: "dwg"
    }), e.next = 3, HSApp.UI.FullScreenLoading.show(ResourceManager.getString("load_wait_a_minute"));
case 3:
setTimeout((0, o.default)(a.default.mark((function e() {

    var t, i, o, r, l, s, c, u, d;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            t = a.default.mark((function e() {

                var t, o;
                return a.default.wrap((function(e) {

                    for (;;) switch (e.prev = e.next) {

                        case 0:
                        t = n.props.recognizeLayers[i], o = n.state.layers.find((function(e) {

                            return e.name   == =  y.Util.floorNumberToName(t.floorLayer)
                        })), n.props.recognizeLayers[i].layerSetting = o ? o.layerSetting : n.state.commonSetting.layerSetting;
                    case 1:
                    case "end":
                    return e.stop()
                }
        }), e)
})), i = 0;
case 1:
if (!(i < n.props.recognizeLayers.length)) {

    e.next = 3;
    break
}
return e.delegateYield(t(), "t0", 2);
case 2:
++i, e.next = 1;
break;
case 3:
if (n.props.recognizeLayers.sort((function(e, t) {

    return e.floorLayer - t.floorLayer
})), o = n.props.recognizeLayers.indexOf(n.props.recognizeLayers.find((function(e) {

return 1   == =  e.floorLayer
}))), r = HSApp.App.getApp(), l = r.floorplan.scene.activeLayer, !(o > 0)) {

e.next = 6;
break
}
s = o;
case 4:
if (!(s  >=  0)) {

    e.next = 6;
    break
}
return c = n.props.recognizeLayers[s], e.next = 5, n.props.autoBuildLayer(c);
case 5:
--s, e.next = 4;
break;
case 6:
u = o;
case 7:
if (!(u < n.props.recognizeLayers.length)) {

    e.next = 10;
    break
}
if (!(o > 0  &&  u   == =  o)) {

    e.next = 8;
    break
}
return e.abrupt("continue", 9);
case 8:
return d = n.props.recognizeLayers[u], e.next = 9, n.props.autoBuildLayer(d);
case 9:
++u, e.next = 7;
break;
case 10:
1   == =  n.props.recognizeLayers[n.props.recognizeLayers.length - 1].floorLayer  &&  (r.floorplan.scene.activeLayer = l), r.appSettings.displayMode = HSApp.App.DisplayModeEnum.AllLayer, r.switchTo3DView(), n.setUnderlayData(), HSApp.UI.FullScreenLoading.hide(), HSApp.App.getApp().transManager.clear(), n._updatePluginStatus("buildFloorplanByCadMultiLayer");
case 11:
case "end":
return e.stop()
}
}), e)
}))), 1e3);
case 4:
case "end":
return e.stop()
}
}), e)
}))),
n.importUnderlayImgs = function() {

    n.closeModal();
    for (var e = function() {

        var e = n.props.recognizeLayers[t],
        i = n.state.layers.find((function(t) {

            return t.name   == =  y.Util.floorNumberToName(e.floorLayer)
        }));
    n.props.recognizeLayers[t].layerSetting = i ? Object.assign({
    }, i.layerSetting, {

    floorLayer: e.floorLayer
}) : Object.assign({
}, n.state.commonSetting.layerSetting, {

floorLayer: e.floorLayer
})
}, t = 0; t < n.props.recognizeLayers.length; ++t) e();
n.props.recognizeLayers.sort((function(e, t) {

    return e.floorLayer - t.floorLayer
}));
var i = n.props.recognizeLayers.indexOf(n.props.recognizeLayers.find((function(e) {

    return 1   == =  e.floorLayer
})));
if (i > 0)
for (var a = i; a  >=  0; --a) {

    var o = n.props.recognizeLayers[a];
    n.generateLayer(o.layerSetting)
}
for (var r = i; r < n.props.recognizeLayers.length; ++r)
if (!(i > 0  &&  r   == =  i)) {

    var l = n.props.recognizeLayers[r];
    n.generateLayer(l.layerSetting)
}
n.setUnderlayData()
},
n.generateLayer = function(e) {

    var t = HSApp.App.getApp(),
    n = t.floorplan,
    i = n.scene.activeLayer;
    if (e.floorLayer < 1) {

        var a = g.HSCore.Model.Layer.create();
        n.scene.addLayer(a, !0),
        a.height = e.layerHeight,
        a.roomBuilder.build(),
        n.scene.activeLayer = a,
        n.scene.ceilingLayer.dirtyPosition(),
        g.HSCore.Util.Layer.refreshFaceMixpaint(a),
        g.HSCore.Util.Layer.refreshFaceMixpaint(a.next)
    } else if (e.floorLayer > 1) {

    var o = n.scene.ceilingLayer;
    n.scene.addLayer(o, !1),
    o.height = e.layerHeight,
    o.forEachSlab((function(e) {

        e.forEachFace((function(e) {

            e.setFlagOff(g.HSCore.Model.EntityFlagEnum.hidden)
        }))
})),
o.setFlagOff(g.HSCore.Model.EntityFlagEnum.hidden, !1),
n.scene.ceilingLayer = g.HSCore.Model.Layer.create(),
o.roomBuilder.build(),
n.scene.activeLayer = o,
n.scene.ceilingLayer.dirtyPosition(),
g.HSCore.Util.Layer.refreshFaceMixpaint(o)
}
if (1  ! ==   e.floorLayer) {

    g.HSCore.Util.Layer.extendsCrossLayerOpenings(i.prev, i),
    g.HSCore.Util.Layer.dirtyLayerInfo(i),
    t.cmdManager.cancel();
    var r = t.cmdManager.createCommand(HSFPConstants.CommandType.ToggleLayerVisibility, [n.scene.ceilingLayer, !0]);
    t.cmdManager.execute(r),
    t.cmdManager.complete(),
    HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.LayerEdit).show()
}
},
n.gotoPreStep = function() {

    n.closeModal(),
    n.props.showSelectPngDialog()
};
var i = {

    uuid: 1,
    name: ResourceManager.getString("setting_nav_preferences"),
    img: "",
    imgMini: "",
    layerSetting: Object.assign({
    }, S)
};
return n.state = {

    show: !0,
    commonSetting: i,
    layers: [],
    current: i
},
n
}
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "_updatePluginStatus",
        value: function(e) {

            var t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.UnderlayImg);
            null  ==  t  ||  t.updateStatus(e)
        }
}, {

key: "setUnderlayData",
value: function() {

    var e = this,
    t = new Map;
    this.props.recognizeLayers.forEach((function(n) {

        var i = e.props.extractDrawData(n);
        t.set(i.floorLayer, i)
    })), this._traverseLayers((function(e, n) {

    var i = t.get(n);
    e.underlay = i ? g.HSCore.Model.Underlay.create(i) : void 0
}));
var n = HSApp.App.getApp().floorplan;
n.signalUnderlayChanged.dispatch(n.scene.activeLayer.underlay)
}
}, {

key: "_traverseLayers",
value: function(e) {

    for (var t = HSApp.App.getApp().floorplan, n = t.scene.rootLayer, i = 1; n;) e(n, i), i++, n = n.next;
    for (n = t.scene.rootLayer.prev, i = -1; n;) e(n, i), i--, n = n.prev
}
}, {

key: "render",
value: function() {

    return this.state, p.default.createElement("div", {

        className: this.state.show ? "layersettingdialog" : "layersettingdialog hide"
    }, p.default.createElement("div", {

    className: "modal"
}, p.default.createElement("div", {

className: "cad-setting-dialog-head"
}, p.default.createElement("span", {

className: "cad-setting-dialog-title"
}, ResourceManager.getString("cad_height_setting")), p.default.createElement("span", null, p.default.createElement("div", {

className: "hs-iconfont-view cad-setting-dialog-close-btn",
onClick: this._onClose
}, p.default.createElement(f.IconfontView, {

customClass: "match-layer-dialog-close-btn",
showType: "hs_xian_guanbi",
clickColor: "#396EFE",
hoverBgColor: "#f5f5f5",
bgExtendSize: 10
})))), p.default.createElement("div", {

className: "cad-setting-dialog-content"
}, p.default.createElement(_, {

commonSetting: this.state.commonSetting,
layers: this.state.layers,
current: this.state.current,
addLayer: this.addLayer,
setCurrentLayer: this.setCurrentLayer,
removeLayer: this.removeLayer,
recognizeLayers: this.props.recognizeLayers
}), p.default.createElement(P, {

commonSetting: this.state.commonSetting,
layers: this.state.layers,
current: this.state.current,
setCurrentLayerLevel: this.setCurrentLayerLevel,
setLayerSettingValue: this.setLayerSettingValue,
recognizeLayers: this.props.recognizeLayers
})), p.default.createElement("div", {

className: "cad-setting-dialog-bottom"
}, p.default.createElement("button", {

className: "btn-cad-setting-cancel",
onClick: this.gotoPreStep
}, ResourceManager.getString("plugin_cad_step_pre")), p.default.createElement("button", {

className: "btn-cad-setting-create",
onClick: this.generateLayouts
}, ResourceManager.getString("setting_generate_floorplan")))), p.default.createElement("div", {

id: "match-layer-image-preview-container"
}))
}
}])
}(p.default.Component)
}
