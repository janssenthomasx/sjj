/**
 * Module: module_533754
 * Original ID: 533754
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = a(n(796219)),
    i = a(n(416996)),
    r = a(n(751224)),
    l = a(n(684190)),
    s = a(n(999944)),
    c = a(n(126007)),
    d = a(n(474653)),
    u = a(n(690294)),
    p = a(n(73911)),
    g = a(n(70081));
    n(140417);
    var f = n(918448),
    h = n(651131);

    function m(e, t) {

        var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
        if (!n) {

            if (Array.isArray(e)  ||  (n = function(e, t) {

                if (e) {

                    if ("string"  ==  typeof e) return y(e, t);
                    var n = {
                    }.toString.call(e).slice(8, -1);
                return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? y(e, t) : void 0
            }
    }(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

    n  &&  (e = n);
    var a = 0,
    o = function() {
    };
return {

    s: o,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function y(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function _(e, t, n) {

    return t = (0, d.default)(t),
    (0, c.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, d.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
var C = function(e) {

    function t() {

        var e;
        return (0, l.default)(this, t),
        (e = _(this, t, [{

                name: "ExportSVG plugin",
                description: "allows export svg for floorplan",
                dependencies: ["hsw.brand.ezhome.customization.Plugin", "hsw.plugin.persistence.Plugin", HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.CommonUI]
            }]))._handler = new p.default,
    e
}
return (0, u.default)(t, e),
(0, s.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this._persistPlugin = t["hsw.plugin.persistence.Plugin"], this._app = e.app, this._handler.init({

                app: e.app,
                dependencies: t
            });
        var n = t[HSFPConstants.PluginType.Toolbar];
        this._replaceToolbarClick(n), this.commonUI = t[HSFPConstants.PluginType.CommonUI]
    }
}, {

key: "onDeactive",
value: function() {

    this._handler.uninit()
}
}, {

key: "exportSVGRaw",
value: function() {

    this._handler.executeLocalRaw({

        output: "svg",
        externalImg: !1,
        thumbnail2D: !0,
        clearDoc: !1
    })
}
}, {

key: "exportSVGMobile",
value: function() {

    this._handler.executeLocalMobile({

        output: "svg",
        externalImg: !1,
        thumbnail2D: !0,
        style: "black",
        clearDoc: !1
    })
}
}, {

key: "exportTMailSquareSVG",
value: function() {

    this._handler.executeLocal({

        output: "png",
        externalImg: !1,
        thumbnail2D: !1,
        clearDoc: !1,
        template: {

            fullWidth: 4200,
            fullHeight: 4200,
            floorplanSpan: {

                left: 200,
                right: 200,
                top: 200,
                bottom: 300
            },
        logo: {

            visible: !0
        },
    compass: {

        visible: !0
    }
}
})
}
}, {

key: "exportDmyNormalSVG",
value: function() {

    this._handler.executeLocal({

        output: "png",
        externalImg: !1,
        thumbnail2D: !1,
        clearDoc: !1,
        template: {

            fullWidth: 2970,
            fullHeight: 4200,
            floorplanSpan: {

                left: 200,
                right: 200,
                top: 200,
                bottom: 300
            },
        logo: {

            visible: !0
        },
    compass: {

        visible: !0
    }
}
})
}
}, {

key: "exportDmyMinimapSVG",
value: function() {

    this._handler.executeLocal({

        output: "svg",
        thumbnail2D: !1,
        clearDoc: !1,
        template: {

            fullWidth: 2970,
            fullHeight: 4200,
            backgroundColor: "transparent",
            floorplanSpan: {

                left: 200,
                right: 200,
                top: 200,
                bottom: 300
            },
        logo: {

            visible: !1
        },
    compass: {

        visible: !0
    },
room: {

    style: null,
    fontColor: "white",
    fontOutlineColor: "white",
    drawGroundImg: !1,
    edgeColor: "transparent"
},
wall: {

    normalColor: "transparent",
    loadBearingColor: "white"
},
door: {

    lineColor: "white"
},
window: {

    lineColor: "white",
    strokeColor: "transparent",
    glassColor: "white",
    glassStrokeColor: "transparent",
    wallsMaskStrokeWidth: 2,
    wallColor: "white"
},
entry: {

    visible: !0
},
dimension: {

    lineColor: "white",
    textColor: "white"
}
}
})
}
}, {

key: "exportTmallHousingFloorplan",
value: function() {

    this._handler.executeLocal({

        output: "svg",
        thumbnail2D: !1,
        clearDoc: !1,
        template: {

            fullWidth: 3060,
            fullHeight: 3060,
            backgroundColor: "transparent",
            floorplanSpan: {

                left: 100,
                right: 100,
                top: 100,
                bottom: 100
            },
        logo: {

            visible: !1
        },
    compass: {

        visible: !1
    },
room: {

    style: null,
    fontColor: "white",
    fontOutlineColor: "white",
    drawGroundImg: !1,
    edgeColor: "transparent"
},
wall: {

    normalColor: "transparent",
    loadBearingColor: "white"
},
door: {

    lineColor: "white"
},
window: {

    lineColor: "transparent",
    strokeColor: "transparent",
    glassColor: "transparent",
    glassStrokeColor: "#ffffffcc",
    wallsMaskStrokeWidth: 2,
    wallColor: "white"
},
openingStyleOverrides: {

    "single_window.svg": {

        base: {

            fill: "transparent",
            stroke: "#ffffffcc",
            strokeWidth: "1"
        },
    background: {

        fill: "transparent"
    }
},
"swinging_door.svg": {

    base: {

        stroke: "#ffffffcc"
    },
background: {

    fill: "transparent",
    stroke: "#ffffff4d",
    strokeWidth: "2"
}
},
"sliding_double_door.svg": {

    base: {

        stroke: "#ffffff",
        fill: "none"
    },
background: {

    fill: "#ffffff4d"
}
},
"double_swinging_door2.svg": {

    base: {

        stroke: "#ffffffcc"
    },
background: {

    fill: "transparent",
    stroke: "#ffffff4d",
    strokeWidth: "2"
}
},
"double_swinging_door1.svg": {

    base: {

        stroke: "#ffffffcc"
    },
background: {

    fill: "transparent",
    stroke: "#ffffff4d",
    strokeWidth: "2"
}
}
},
entry: {

    visible: !0
},
dimension: {

    showLevels: {

        first: !0,
        second: !0,
        third: !1
    },
lineColor: "white",
textColor: "white",
threshold: {

    first: 400,
    second: 119
},
showTextThreshold: 240
}
}
})
}
}, {

key: "exportTmalHousingMiniMap",
value: function() {

    this._handler.executeLocal({

        output: "svg",
        thumbnail2D: !1,
        clearDoc: !1,
        template: {

            fullWidth: 600,
            fullHeight: 600,
            isOmitSize: !0,
            backgroundColor: "transparent",
            floorplanSpan: {

                left: 60,
                right: 60,
                top: 60,
                bottom: 60
            },
        logo: {

            visible: !1
        },
    compass: {

        visible: !1
    },
room: {

    style: null,
    areaVisible: !1,
    isHideRoomName: !1,
    fontColor: "white",
    fontOutlineColor: "white",
    drawGroundImg: !1,
    edgeColor: "transparent",
    typeTextSize: {

        size: 36
    }
},
wall: {

    normalColor: "transparent",
    loadBearingColor: "white"
},
door: {

    visible: !0,
    lineColor: "rgba(0, 0, 0, 0.8)"
},
window: {

    lineColor: "rgba(0, 0, 0, 0.8)",
    strokeColor: "transparent",
    glassColor: "white",
    glassStrokeColor: "rgba(0, 0, 0, 0.8)",
    wallsMaskStrokeWidth: "2",
    wallColor: "white"
},
openingStyleOverrides: {

    "single_window.svg": {

        base: {

            fill: "transparent",
            stroke: "rgba(0, 0, 0, 0.8)",
            strokeWidth: "2"
        },
    background: {

        fill: "#ffffff",
        stroke: "rgba(0, 0, 0, 0.8)",
        strokeWidth: "2"
    }
},
"swinging_door.svg": {

    base: {

        stroke: "rgba(255, 255, 255, 0.3)",
        fill: "rgba(255, 255, 255, 0.3)"
    },
background: {

    fill: "rgba(255, 255, 255, 0.3)",
    stroke: "none",
    strokeWidth: "2"
},
swing: {

    stroke: "rgba(0, 0, 0, 0.8)",
    strokeWidth: "2",
    fillOpacity: .3
},
swingPath: {

    stroke: "none"
}
},
"sliding_double_door.svg": {

    base: {

        stroke: "rgba(0, 0, 0, 0.8)",
        fill: "white"
    },
background: {

    fill: "rgba(255, 255, 255, 0.3)"
}
},
"double_swinging_door2.svg": {

    base: {

        stroke: "rgba(255, 255, 255, 0.3)"
    },
background: {

    fill: "rgba(255, 255, 255, 0.3)",
    stroke: "none",
    strokeWidth: "0"
},
swing: {

    stroke: "rgba(0, 0, 0, 0.8)"
},
swingPath: {

    stroke: "none"
}
},
"double_swinging_door1.svg": {

    base: {

        stroke: "rgba(0, 0, 0, 0.8)"
    },
background: {

    fill: "rgba(255, 255, 255, 0.3)",
    stroke: "none",
    strokeWidth: "2"
},
swing: {

    stroke: "rgba(0, 0, 0, 0.8)"
},
swingPath: {

    stroke: "none"
}
}
},
entry: {

    visible: !1
},
dimension: {

    showLevels: {

        first: !1,
        second: !1,
        third: !1
    },
isIgnoreDimensionOffset: !0
}
}
})
}
}, {

key: "_replaceToolbarClick",
value: function(e) {

    var t = this,
    n = e.getItem("toolBar_export/toolBar_export_pic");
    if (n) {

        var a = {

            onclick: function() {

                t._showPopup()
            }
    };
n.setData(a)
}
}
}, {

key: "_showPopup",
value: function() {

    var e = {

        title: ResourceManager.getString("toolBar_export_room_layout_pic_event"),
        contents: React.createElement(g.default, {

            onSelected: this.generate2DImg.bind(this),
            close: this.close.bind(this)
        }),
    width: 400,
    height: 300,
    submitcall: function() {
    }
},
t = this.commonUI.createPopupwindow(e);
this.activeWindow = ReactDOM.render(t, document.querySelector(".popupcontainer"))
}
}, {

key: "showProgressHint",
value: function() {

    $("#cust-loading").hide();
    var e = ResourceManager.getString("plugin_exportdwg_progress_hint");
    LiveHint.show(e, 6e4, void 0, {

        canclose: !0
    })
}
}, {

key: "checkSaveBeforeRender",
value: function() {

    return this._persistPlugin.ensureSaved()
}
}, {

key: "close",
value: function() {

    try {

        ReactDOM.unmountComponentAtNode(document.querySelector(".popupcontainer"))
    } catch (e) {
}
this.activeWindow  &&  (this.activeWindow = null)
}
}, {

key: "generate2DImg",
value: function(e, t) {

    var n = this,
    a = {

        description: t ? "导出:铺贴彩图" : e ? "导出:不带家具户型图" : "导出:带家具户型图",
        group: HSFPConstants.LogGroupTypes.ExportOperation,
        type: "designPng"
    };
return t ? a.withPaint = t : a.hasFurniture = !e, this._app.userTrackLogger.push("exportDesignPicture", a, {

    triggerType: "start"
}), this.checkSaveBeforeRender().then((function(a) {

if (!a) return Promise.reject("Need to save before render");
var o = HSApp.Util.EventTrack.instance();
if (t) o.track(HSApp.Util.EventGroupEnum.Toolbar, "toolBar_export_tile_layout_pic_event", {

    result: "1"
});
else {

    var i = e ? "0" : "1";
    o.track(HSApp.Util.EventGroupEnum.Toolbar, "toolBar_export_room_layout_pic_event", {

        sWithFurniture: i
    })
}
return n._app.isFloorplanDirty ? n._persistPlugin.save().then((function() {

    return n._generate2DThumbnail(e, t)
})) : n._generate2DThumbnail(e, t)
})).catch((function(e) {

t  &&  HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "toolBar_export_tile_layout_pic_event", {

    result: "0"
});
a.validOperation = !1, n._app.userTrackLogger.push("exportDesignPicture", a, {

    sendNow: !0,
    triggerType: "end"
})
}))
}
}, {

key: "generate2DThumbnailURL",
value: function() {

    return this._handler.executeNoWatch({

        output: "png",
        externalImg: !1,
        thumbnail2D: !0,
        clearDoc: !1
    })
}
}, {

key: "_generate2DThumbnail",
value: function(e, t) {

    var n = this._handler,
    a = this._app.appParams.tenant;
    "ezhome"  ! ==   a  &&  (a = "fp");
    var o = {

        isNoContent: e,
        output: "png",
        externalImg: !0,
        thumbnail2D: !1,
        clearDoc: !1,
        withPaint: t
    };
return !t  &&  this.showProgressHint(), n.executeLocal(o).then((function() {

    var a = {

        externalImg: !1,
        output: "png",
        thumbnail2D: !0,
        isNoContent: e,
        withPaint: t
    };
return n.execute(a)
}))
}
}, {

key: "generatePaveCapture",
value: function() {

    var e = this,
    t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "png",
    n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 1024,
    a = HSApp.App.getApp(),
    o = a.floorplan.scene.rootLayer.underlay;
    null  !=  o  &&  o.show  &&  (o.show = !1), a.switchPrimaryViewMode(HSApp.View.ViewModeEnum.Plane), a.getActive2DView().pixiContext.dirty = !0;
    var i = HSApp.View.SVG.MixpaintProgressManager;
    i.setEnabled(!0);
    var r = HSApp.View.SVG.MixpaintProgressManager.ins();
    r.increment();
    var l = new Promise((function(a, o) {

        r.signalDone.listen((function() {

            i.setEnabled(!1);
            var r = {

                isNoContent: !0,
                output: t,
                thumbnail2D: !1,
                clearDoc: !1,
                withPaint: !0
            };
        e._handler.executePaveCapture(r, n).then((function(e) {

            a(e)
        })).catch((function(e) {

        o(e)
    }))
}), e)
}));
return setTimeout((function() {

    r.updateElapsed()
}), 100), l
}
}, {

key: "handleExportDesignInfo",
value: (n = (0, r.default)(o.default.mark((function e() {

    var t, n, a, r, l, s, c, d, u, p, g, y, _, v = arguments;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (t = v.length > 0  &&  void 0  ! ==   v[0] ? v[0] : {
            }, n = HSApp.App.getApp(), !t.data) {

            e.next = 1;
            break
        }
    return e.next = 1, n.openDocument(t.data, t.meta);
    case 1:
    if (console.info("handleExportDesignInfo start!"), a = n.floorplan.scene, !(r = t.renderInfo)) {

        e.next = 11;
        break
    }
e.prev = 2, l = m(r.snapshots), e.prev = 3, c = o.default.mark((function e() {

    var t, n, r, l, c, d, u, p, g, f;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            for (n = s.value, r = n.camera.split(", ").map((function(e) {

                return Number(e)
            })), l = (0, i.default)(r, 3), c = l[0], d = l[1], u = l[2], p = a.lastLayer; p  &&  a.getLayerAltitude(p) > u;) p = p.prev;
        g = null, f = o.default.mark((function e() {

            var t;
            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    t = [], p.forEachFloor((function(e) {

                        t.push(e)
                    })), g = t.find((function(e) {

                    var t, n = null   == =  (t = e.getOuterLoop())  ||  void 0   == =  t ? void 0 : t.toDiscretePolygon();
                    if (!n) return !1;
                    var a = {

                        x: c,
                        y: d
                    };
                return HSCore.Util.Math.isValidPoint(a)  &&  HSCore.Util.Math.isPointInPolygon(a, n, !0)
            })), p = p.prev;
        case 1:
        case "end":
        return e.stop()
    }
}), e)
}));
case 1:
if (!p  ||  g) {

    e.next = 3;
    break
}
return e.delegateYield(f(), "t0", 2);
case 2:
e.next = 1;
break;
case 3:
n.newRoomId = null   == =  (t = g)  ||  void 0   == =  t ? void 0 : t.id;
case 4:
case "end":
return e.stop()
}
}), e)
})), l.s();
case 4:
if ((s = l.n()).done) {

    e.next = 6;
    break
}
return e.delegateYield(c(), "t0", 5);
case 5:
e.next = 4;
break;
case 6:
e.next = 8;
break;
case 7:
e.prev = 7, y = e.catch(3), l.e(y);
case 8:
return e.prev = 8, l.f(), e.finish(8);
case 9:
e.next = 11;
break;
case 10:
e.prev = 10, _ = e.catch(2), console.error("Update renderInfo failed."), console.error(_);
case 11:
return e.next = 12, new f.DesignInfoExtractor(t);
case 12:
return d = e.sent, e.next = 13, d.extractMetaFromBom();
case 13:
return u = e.sent, p = u.designMeta, u.designInfo.room.forEach((function(e) {

    delete e.face_info, delete e.pave_info, delete e.ceiling_info, delete e.struct_info, delete e.diy_info
})), g = (0, h.convertDesignMeta)(p), e.abrupt("return", {

designMeta: p,
renderInfo: r,
convertedDesignMeta: g
});
case 14:
case "end":
return e.stop()
}
}), e, null, [
[2, 10],
[3, 7, 8, 9]
])
}))), function() {

return n.apply(this, arguments)
})
}]);
var n
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.ExportSVG, C)
}
