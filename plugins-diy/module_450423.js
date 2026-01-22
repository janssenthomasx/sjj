/**
 * Module: module_450423
 * Original ID: 450423
 */

(e, t, n) => {

    var a = n(684190),
    o = n(999944),
    i = n(126007),
    r = n(474653),
    l = n(690294);

    function s(e, t, n) {

        return t = r(t),
        i(e, c() ? Reflect.construct(t, n  ||  [], r(e).constructor) : t.apply(e, n))
    }

function c() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (c = function() {

    return !!e
})()
}
n(439034);
var d = n(600025),
u = n(168564),
p = "hsw.plugin.export2d",
g = HSApp.Util.Core.define(p),
f = function(e, t) {

    for (var n in t) t[n]  &&  t[n].constructor  &&  t[n].constructor   == =  Object ? (e[n] = e[n]  ||  {
    }, f(e[n], t[n])) : e[n] = t[n];
return e
},
h = function(e) {

    "use strict";

    function t() {

        var e;
        return a(this, t),
        (e = s(this, t, [{

                name: "Export 2D floorplan",
                description: "export 2D floorplan",
                dependencies: [HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.ResizeWidget, HSFPConstants.PluginType.Catalog]
            }])).config = {

        format: "image/png",
        width: 3307,
        height: 2339,
        backgroundColor: "#ffffff",
        cameraVisible: !1,
        gridVisible: !1,
        backgroundVisible: !1,
        dimensionVisible: !0,
        roomAreaVisible: !0,
        roomTypeVisible: !0,
        furnitureVisible: !1,
        customizedFurnitureVisible: !1,
        customizedAccessoryVisible: !1,
        metadata: {

            left: 0,
            top: 0,
            width: void 0,
            height: 126,
            backgroundColor: "#ffffff",
            font: "46px Arial",
            fontColor: "#5f5f5f",
            lineWidth: 4,
            lineColor: "#CCCCCC",
            logo: {

                src: u,
                width: 599,
                height: 63,
                margin: 44
            },
        title: {

            margin: 44,
            text: ""
        },
    unit: {

        right: 0,
        margin: 44,
        text: ""
    }
},
gizmo: {

    compass: {
    },
entranceIndictor: {
}
}
},
e
}
return l(t, e),
o(t, [{

        key: "onActive",
        value: function(e, t) {

            var n = e.app;
            g.Handler.init(n, this, t)
        }
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "resourceUrl",
value: function(e) {

    return toVersionedUrl("plugin/export2d/res/ImgExport2D/" + e)
}
}])
}(HSApp.Plugin.IPlugin);
g.Handler = {

    app: null,
    params: void 0,
    init: function(e, t, n) {

        this.app = e,
        this.params = t.config;
        var a = e.appSettings.getViewSetting(),
        o = {

            dimensionVisible: a.dimensionVisiable,
            roomAreaVisible: a.roomAreaVisible,
            roomTypeVisible: a.roomTypeVisible,
            furnitureVisible: a.furnitureVisible,
            customizedFurnitureVisible: a.customizedFurnitureVisible,
            customizedAccessoryVisible: a.customizedAccessoryVisible
        };
    f(this.params, o),
    g.UI.init(n)
},
updateParams: function() {

    var e = {

        metadata: {

            top: this.params.height - this.params.metadata.height,
            width: this.params.width,
            title: {

                text: this.getTitleText()
            },
        unit: {

            text: this.getUnitText()
        }
}
};
f(this.params, e)
},
getTitleText: function() {

    return this.app.designMetadata.get("designName")  ||  ""
},
getUnitText: function() {

    var e = this.app.floorplan.displayLengthUnit;
    return HSApp.Io.ResourceManager.getInstance().getString("plugin_export2d_unit") + ": " + e.toString()
},
onCancelBtnClk: function() {

    g.Handler.end()
},
onDownloadBtnClk: function() {

    this.updateParams();
    var e = f({
    }, this.params);
this.doExport(e, (function(e) {

    var t = e.split(";
    base64, "),
    n = t[0].replace("data:", ""),
    a = new Uint8Array(HSApp.Util.Base64.decodeStringToByteArray(t[1], !1)),
    o = new Blob([a], {

        type: n
    }),
i = HSApp.Io.ResourceManager.getInstance().getString("plugin_render_snapshot") + "-" + (new Date).toUTCString();
saveAs(o, i + ".png")
}))
},
onParametersChanged: function(e) {

    f(this.params, e  ||  {
    }),
this.app.cmdManager.receive("parametersChanged", this.params)
},
start: function() {

    g.UI.start(),
    this.updateParams();
    var e = this.app.cmdManager,
    t = e.createCommand(HSFPConstants.CommandType.ExportImage, [this.params]);
    e.execute(t)
},
end: function() {

    g.UI.end();
    var e = this.app.cmdManager;
    this.isExport2DCmd(e.current)  &&  e.complete()
},
isExport2DCmd: function(e) {

    return e  &&  e.type   == =  HSFPConstants.CommandType.ExportImage
},
doExport: function(e, t) {

    var n = {

        format: e.format,
        width: e.width,
        height: e.height - e.metadata.height,
        center: !0
    },
a = this;
this.app.cmdManager.receive("export", {

    params: n,
    callback: function(n) {

        a._addMetadata(e, n, t)
    }
})
},
_addMetadata: function(e, t, n) {

    var a = e.metadata;
    this._generateMetadataImage(a, (function(o) {

        ResourceManager.load(t, HSApp.Io.Load.LoadTypeEnum.PluginImage).then((function(t) {

            var i = HSCore.Util.ObjectPool.getInstance().get("Canvas");
            i.xAppendDbgInfo("Image.addMetadata;
            "), i.width = e.width, i.height = e.height;
            var r = i.getContext("2d");
            r.fillStyle = e.backgroundColor, r.fillRect(0, 0, i.width, i.height), r.drawImage(t, 0, 0), r.putImageData(o, a.left, a.top);
            var l = i.toDataURL(e.format);
            i.xRelease(), n(l)
        }))
}))
},
_generateMetadataImage: function(e, t) {

    ResourceManager.load(e.logo.src, HSApp.Io.Load.LoadTypeEnum.PluginImage).then((function(n) {

        e.logo.image = n;
        var a = function(e) {

            var t = HSCore.Util.ObjectPool.getInstance().get("Canvas");
            t.xAppendDbgInfo("Image.enerateMetadataImage; "), t.width = e.width, t.height = e.height;
            var n = t.getContext("2d");
            n.clearRect(0, 0, t.width, t.height), n.fillStyle = e.backgroundColor, n.fillRect(0, 0, t.width, t.height), n.strokeStyle = e.lineColor, n.fillStyle = e.fontColor, n.lineWidth = e.lineWidth, n.font = e.font, n.textAlign = "left", n.textBaseline = "middle";
            var a = function(e, t, a) {

                a  &&  a.strokeStyle  &&  (n.strokeStyle = a.strokeStyle), a  &&  a.lineWidth  &&  (n.lineWidth = a.lineWidth), n.beginPath(), n.moveTo(e.x, e.y), n.lineTo(t.x, t.y), n.stroke()
            },
        o = function(e, n) {

            a({

                x: 0,
                y: e
            }, {

            x: t.width,
            y: e
        }, n)
},
i = function(e, n) {

    a({

        x: e,
        y: 0
    }, {

    x: e,
    y: t.height
}, n)
},
r = function(e, t, a) {

    return a  &&  a.font  &&  (n.font = a.font), a  &&  a.textAlign  &&  (n.textAlign = a.textAlign), a  &&  a.textBaseline  &&  (n.textBaseline = a.textBaseline), n.fillText(t, e.x, e.y), n.measureText(t).width
},
l = e.width,
s = e.height,
c = t.width,
d = t.height;
o(0 + n.lineWidth / 2), i(c - n.lineWidth / 2), o(d - n.lineWidth / 2), i(0 + n.lineWidth / 2);
var u, p, g = e.logo.image;
if (g) {

    u = {

        x: 0 + e.logo.margin,
        y: 0 + (s - g.height) / 2
    }, p = g, n.drawImage(p, u.x, u.y)
}
var f = 0 + g.width + 2 * e.logo.margin;
i(f);
var h = e.title.text;
r({

    x: f + e.title.margin,
    y: 0 + s / 2
}, h, {

textAlign: "left"
});
var m = e.unit.text,
y = {

    x: c - e.unit.right - e.unit.margin,
    y: 0 + s / 2
},
_ = r(y, m, {

    textAlign: "right"
});
i(f = y.x - e.unit.margin - _);
var v = n.getImageData(0, 0, l, s);
return t.xRelease(), v
}(e);
e.logo.image = void 0, t(a)
}))
}
},
g.UI = {

    rootId: "#export2d",
    toolbarPlugin: void 0,
    catalogPlugin: void 0,
    contextualToolPlugin: void 0,
    init: function(e) {

        this._signalHook = new HSCore.Util.SignalHook(this),
        this.toolbarPlugin = e[HSFPConstants.PluginType.Toolbar],
        this.resizeWidgetPlugin = e[HSFPConstants.PluginType.ResizeWidget],
        this.catalogPlugin = e[HSFPConstants.PluginType.Catalog],
        this.contextualToolPlugin = e["hsw.plugin.contextualtools.Plugin"],
        this.initToolbarMenuItem(),
        this.initPropertyBar();
        var t = this.rootId;
        getXMLResource(d, (function(e) {

            if (0  ==  $(t).length) {

                $("body").append(e), $(t).find(".closeBtn").click((function() {

                    g.Handler.end()
                })), $(t).hide();
            var n = document.createElement("img");
            n.src = g.Handler.params.metadata.logo.src, $(t + " .brand").append(n)
        }
}), t)
},
keydownHandler: function(e) {

    switch (e.keyCode) {

        case 27:
        g.Handler.end();
        break;
        case 13:
        g.Handler.onDownloadBtnClk()
    }
},
onSwitchView: function() {

    var e = HSApp.App.getApp();
    this.lastView = e.primaryViewMode,
    e.switchPrimaryViewMode(HSApp.View.ViewModeEnum.Plane);
    var t = $(".editor2dContainer").width(),
    n = $(".editor2dContainer").height();
    $(".editor2dContainer").removeAttr("style").css({

        width: t,
        height: n,
        zIndex: "50",
        position: "absolute"
    })
},
onResetView: function() {

    var e = HSApp.App.getApp();
    this.lastView  &&  e.switchPrimaryViewMode(this.lastView);
    var t = $(".editor2dContainer").width(),
    n = $(".editor2dContainer").height();
    $(".editor2dContainer").removeAttr("style").css({

        width: t,
        height: n
    })
},
start: function() {

    this.onSwitchView(),
    $(this.rootId).show(),
    $(this.rootId + " .footer").css({

        bottom: $(".propertybar").height() + "px"
    }),
$(this.rootId + " .title").html(g.Handler.getTitleText()),
$(this.rootId + " .unit").html(g.Handler.getUnitText()),
$("#header").hide(),
$(".usersurveyicon").hide(),
this.toolbarPlugin.hide(!0),
this.resizeWidgetPlugin.animateHide(!1),
this.catalogPlugin.toggleCatalog(!1);
var e = HSApp.App.getApp().floorplan;
this._signalHook.listen(e.signalFieldChanged, this.onFloorplanSettingsChanged),
$(document).bind("keydown", this.keydownHandler)
},
end: function() {

    this.onResetView(),
    $(this.rootId).hide(),
    $(".usersurveyicon").show(),
    g.Handler.app.appParams.mode  !=  HSApp.App.ModeTypeEnum.iframe  &&  $("#header").show(),
    this.toolbarPlugin.show(!0),
    this.resizeWidgetPlugin.animateShow(!1),
    this.catalogPlugin.toggleCatalog(!0);
    HSApp.App.getApp().floorplan;
    this._signalHook.unlistenAll(),
    $(document).unbind("keydown", this.keydownHandler)
},
initToolbarMenuItem: function() {

    var e = this.toolbarPlugin;
    if (e) {

        var t = e.getItem("toolBar_export/toolBar_export_pic");
        if (t) {

            var n = {

                onclick: function() {

                    g.Handler.start()
                }
        };
    t.setData(n)
}
}
},
initPropertyBar: function() {

    var e = this.contextualToolPlugin;
    e  &&  e  &&  e.signalPopulateCommandStatusBar.listen(this.onPopulateStatusBarByCmd, this)
},
onPopulateStatusBarByCmd: function(e) {

    var t = e.data;
    t.cmd  &&  g.Handler.isExport2DCmd(t.cmd)  &&  (t.menuItems.xPushCollection(this._initStatusBarItems()), t.rightItems.xInsertCollection(0, this._initStatusBarRightItems()))
},
onFloorplanSettingsChanged: function(e) {

    "displayLengthUnit"   == =  e.target.fieldName  &&  $(this.rootId + " .unit").html(g.Handler.getUnitText())
},
_initStatusBarItems: function() {

    return [{

            id: "wallDimensionCheckbox",
            type: PropertyBarControlTypeEnum.checkbox,
            data: {

                tooltip: ResourceManager.getString("plugin_export2d_wallDimension_tooltip"),
                text: ResourceManager.getString("plugin_export2d_wallDimension_title"),
                status: g.Handler.params.dimensionVisible ? CCheckBox.StatusEnum.checked : CCheckBox.StatusEnum.unchecked,
                disabled: !1,
                onclick: function(e) {

                    var t = e.target.checked;
                    g.Handler.onParametersChanged({

                        dimensionVisible: t
                    })
            }
    }
},
{

    id: "roomAreaCheckbox",
    type: PropertyBarControlTypeEnum.checkbox,
    data: {

        tooltip: ResourceManager.getString("plugin_export2d_roomArea_tooltip"),
        text: ResourceManager.getString("plugin_export2d_roomArea_title"),
        status: g.Handler.params.roomAreaVisible ? CCheckBox.StatusEnum.checked : CCheckBox.StatusEnum.unchecked,
        disabled: !1,
        onclick: function(e) {

            var t = e.target.checked;
            g.Handler.onParametersChanged({

                roomAreaVisible: t
            })
    }
}
},
{

    id: "roomTypeCheckbox",
    type: PropertyBarControlTypeEnum.checkbox,
    data: {

        tooltip: ResourceManager.getString("plugin_export2d_roomType_tooltip"),
        text: ResourceManager.getString("plugin_export2d_roomType_title"),
        status: g.Handler.params.roomTypeVisible ? CCheckBox.StatusEnum.checked : CCheckBox.StatusEnum.unchecked,
        disabled: !1,
        onclick: function(e) {

            var t = e.target.checked;
            g.Handler.onParametersChanged({

                roomTypeVisible: t
            })
    }
}
},
{

    id: "furnitueCheckbox",
    type: PropertyBarControlTypeEnum.checkbox,
    data: {

        tooltip: ResourceManager.getString("plugin_export2d_furnitue_tooltip"),
        text: ResourceManager.getString("plugin_export2d_furnitue_title"),
        status: g.Handler.params.furnitureVisible ? CCheckBox.StatusEnum.checked : CCheckBox.StatusEnum.unchecked,
        disabled: !1,
        onclick: function(e) {

            var t = e.target.checked;
            g.Handler.onParametersChanged({

                furnitureVisible: t
            })
    }
}
}]
},
_initStatusBarRightItems: function() {

    return [{

            id: "downloadButton",
            type: PropertyBarControlTypeEnum.button,
            data: {

                text: ResourceManager.getString("plugin_export2d_download_title"),
                tooltip: ResourceManager.getString("plugin_export2d_download_tooltip"),
                disabled: !1,
                primary: !0,
                onclick: function(e) {

                    g.Handler.onDownloadBtnClk()
                }
        }
}]
}
},
HSApp.Plugin.registerPlugin("".concat(p, ".Plugin"), h)
}
