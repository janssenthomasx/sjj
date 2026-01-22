/**
 * Module: module_73911
 * Original ID: 73911
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(797560)),
i = a(n(684190)),
r = a(n(999944)),
l = n(635589),
s = n(857121),
c = n(917412),
d = n(706354),
u = n(157475),
p = a(n(345532));

function g(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}
t.default = function() {

    return (0, r.default)((function e() {

        (0, i.default)(this, e), this._app = void 0
    }), [{

        key: "init",
        value: function(e) {

            this._app = e.app
        }
}, {

key: "uninit",
value: function() {
}
}, {

key: "executeLocal",
value: function(e) {

    return this._executeLocal(e, c.SvgBuilder)
}
}, {

key: "executeLocalMobile",
value: function(e) {

    return this._executeLocal(e, c.SvgMinimapBuilder)
}
}, {

key: "executeLocalRaw",
value: function(e) {

    return this._executeLocal(e, c.SvgRawBuilder)
}
}, {

key: "_executeLocal",
value: function(e, t) {

    var n = this;
    return new Promise((function(e, t) {

        p.default.get().load(e, p.default.toDataURL)
    })).then((function() {

    if (e.withPaint) {

        p.default.get().clearTilesAndStones();
        var t = n._getMaterialsTable().map((function(e) {

            return new Promise((function(t, n) {

                e  &&  p.default.get().loadBrickMaterialByUrl(t, e)
            }))
    })),
a = new Promise((function(e, t) {

    setTimeout((function() {

        e(void 0)
    }), 2e4)
}));
return Promise.race([Promise.all(t), a])
}
})).then((function() {

return new t(HSApp.App.getApp()).build(e, e.template)
})).then((function(t) {

e.withPaint  &&  p.default.get().clearTilesAndStones(), u.Util.logger.debug("begin save to file");
var a = e.output  ||  "svg";
if ("svg"   == =  a) {

    u.Util.logger.debug("save data to svg");
    var o = new Blob([t], {

        type: "text/xml"
    });
n._saveToLocalFile(o, "svg")
} else {

u.Util.logger.debug("save data to ".concat(a));
var i = "data:image/svg+xml;
base64, " + btoa(unescape(encodeURIComponent(t)));
n._downloadAndSave(i, a)
}
})).catch((function(t) {

e.withPaint  &&  p.default.get().clearTilesAndStones()
}))
}
}, {

key: "executePaveCapture",
value: function(e, t) {

    return new Promise((function(n, a) {

        new d.SvgBuilderPave(HSApp.App.getApp()).build(e).then((function(o) {

            var i = "data:image/svg+xml;
            base64, " + btoa(unescape(encodeURIComponent(o)));
            ResourceManager.load(i, HSApp.Io.Load.LoadTypeEnum.PluginImage).then((function(a) {

                var o = a,
                i = o.width,
                r = o.height,
                l = t / i;
                if (1  ! ==   l) {

                    var s = HSApp.Util.Image.resize(a, t, Math.round(r * l));
                    s  ! ==   a  &&  a.xRelease(), a = s
                }
            var c = HSApp.Util.Image.toDataURL(a, "image/" + e.output);
            a.xRelease(), n(c)
        })).catch((function(e) {

        a(e)
    }))
})).catch((function(e) {

a(e)
}))
}))
}
}, {

key: "_getMaterialsTable",
value: function() {

    var e = u.Util.getFloorMaterialTextureUrls(this._app.floorplan),
    t = e.materials,
    n = e.seams,
    a = [];
    return this._getMaterials(t, a), this._getSeams(n, a), a
}
}, {

key: "_getMaterials",
value: function(e, t) {

    e.forEach((function(e) {

        var n = e.textureUrl  ||  e.textureURI;
        if (e.seekId) {

            var a = l.HSCatalog.MetaManager.instance().getBuildingProductMeta(e.seekId),
            o = new l.HSPaveSDK.MetaDecorator(a),
            i = o.isWaterJetTileMeta(),
            r = {

                x: (null  ==  a ? void 0 : a.tileSize_x)  ||  1,
                y: (null  ==  a ? void 0 : a.tileSize_y)  ||  1
            };
        if (i) {

            var c = e.scaleX  ||  1,
            d = e.scaleY  ||  1;
            r.x  *=  c, r.y  *=  d
        }
    var u = null  !=  a  &&  a.name ? a.name : "",
    g = void 0;
    if (e.colorMode   == =  s.ColorMode.Color ? g = e.color : e.colorMode   == =  s.ColorMode.Blend ? (g = e.blendColor, u = ResourceManager.getString("plugin_right_propertybar_paint_color")) : e.colorMode   == =  s.ColorMode.Texture  &&  n  &&  t.push(n), p.default.get().addTileAndStone({

        seekId: e.seekId,
        name: u,
        size: r,
        imageUrl: n,
        color: g,
        count: 0,
        unit: ResourceManager.getString(i ? "unitType_ge" : "plugin_exportdwg_detailist_cutomized_tile_unit")
    }), o.isOneStoneMultiFace()) o.getOneStoneMultiFace().forEach((function(n) {

    e.colorMode   == =  s.ColorMode.Texture  &&  n.textureUrl  &&  t.push(n.textureUrl), p.default.get().addTileAndStone({

        seekId: n.seekId,
        name: u,
        size: r,
        imageUrl: n.textureUrl,
        color: g,
        count: 0,
        unit: ResourceManager.getString("plugin_exportdwg_detailist_cutomized_tile_unit")
    })
}))
}
}))
}
}, {

key: "_getSeams",
value: function(e, t) {

    e.forEach((function(e) {

        if (e.seekId) {

            var n = l.HSCatalog.MetaManager.instance().getBuildingProductMeta(e.seekId),
            a = void 0;
            e.colorMode   == =  s.ColorMode.Color ? a = e.color : e.colorMode   == =  s.ColorMode.Blend ? a = e.blendColor : e.colorMode   == =  s.ColorMode.Texture  &&  e.textureUrl  &&  t.push(e.textureUrl);
            var o = e.colorMode   == =  s.ColorMode.Texture ? null  !=  n  &&  n.name ? n.name : "" : ResourceManager.getString("plugin_right_propertybar_paint_color");
            p.default.get().addTileAndStone({

                seekId: e.seekId,
                name: ResourceManager.getString("plugin_style_seam_material") + " " + o,
                size: {

                    x: (null  ==  n ? void 0 : n.tileSize_x)  ||  1,
                    y: (null  ==  n ? void 0 : n.tileSize_y)  ||  1
                },
            imageUrl: e.textureUrl,
            color: a,
            count: 0,
            unit: ""
        })
}
}))
}
}, {

key: "_downloadAndSave",
value: function(e, t) {

    var n = this;
    ResourceManager.load(e, HSApp.Io.Load.LoadTypeEnum.PluginImage).then((function(e) {

        var n = e.width,
        a = e.height,
        o = HSApp.Util.Image.resize(e, n, a);
        o  ! ==   e  &&  e.xRelease();
        var i = HSApp.Util.Image.toDataURL(o, "image/".concat(t));
        o.xRelease();
        var r = i.split(";
        base64, "),
        l = r[0].replace("data:", ""),
        s = new Uint8Array(HSApp.Util.Base64.decodeStringToByteArray(r[1], !1)),
        c = new Blob([s], {

            type: l
        });
    return u.Util.logger.debug("return blob data"), c
})).then((function(e) {

n._saveToLocalFile(e, t)
}))
}
}, {

key: "_saveToLocalFile",
value: function(e, t) {

    u.Util.logger.debug("save to file");
    var n = (this._app.designMetadata.get("designName")  ||  ResourceManager.getString("plugin_exportdwg_design_name")) + "-" + (new Date).toUTCString() + "." + t;
    saveAs(e, n);
    var a = ResourceManager.getString("plugin_exportdwgpng_done_hint");
    LiveHint.show(a, 5e3)
}
}, {

key: "executeNoWatch",
value: function(e) {

    return this.export(e).then((function(e) {

        if (e  &&  e.value) return e.value;
        throw e.erMessage
    }), (function(e) {

    throw new Error("Error while send the request job for png." + e)
}))
}
}, {

key: "export",
value: function(e) {

    return function(e, t) {

        var n = function(e) {

            for (var t = 1; t < arguments.length; t++) {

                var n = null  !=  arguments[t] ? arguments[t] : {
                };
            t % 2 ? g(Object(n), !0).forEach((function(t) {

                (0, o.default)(e, t, n[t])
            })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : g(Object(n)).forEach((function(t) {

            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
        }))
}
return e
}({

id: e
}, t);
return NWTK.mtop.Design.exportDesignDWG({

    data: n
}).then((function(e) {

var t = e.data;
return e  &&  e.ret[0].includes("SUCCESS") ? t : Promise.reject(t)
})).catch((function(e) {

return Promise.reject(e)
}))
}(this._app.designMetadata.get("designId"), e)
}
}, {

key: "execute",
value: function(e) {

    var t = this,
    n = {

        description: e.withPaint ? "导出:铺贴彩图" : e.isNoContent ? "导出:不带家具户型图" : "导出:带家具户型图",
        group: HSFPConstants.LogGroupTypes.ExportOperation,
        type: "designPng",
        withPaint: e.withPaint,
        hasFurniture: !e.withPaint  &&  !e.isNoContent,
        validOperation: !1
    },
a = function(e) {

    (function(e) {

        return ResourceManager.load(e, HSApp.Io.Load.LoadTypeEnum.PluginImage).then((function(e) {

            var t = e.width,
            n = e.height,
            a = HSApp.Util.Image.resize(e, t, n);
            a  ! ==   e  &&  e.xRelease();
            var o = HSApp.Util.Image.toDataURL(a, "image/png");
            a.xRelease();
            var i = o.split(";
            base64, "),
            r = i[0].replace("data:", ""),
            l = new Uint8Array(HSApp.Util.Base64.decodeStringToByteArray(i[1], !1));
            return new Blob([l], {

                type: r
            })
    }))
})(e).then((function(e) {

t._saveToLocalFile(e, "png")
}), (function(e) {

u.Util.logger.error("[exportDWG] DWG Error - Failed to download dwg: " + e), HSApp.App.getApp().errorLogger.push("[exportDWG] DWG Error - Failed to download dwg", {

    errorStack: new Error(e),
    description: "[exportDWG] DWG Error - Failed to download dwg",
    type: "HSFPConstants.PluginType.ExportSVG",
    errorInfo: {

        info: e,
        path: {

            file: "homestyler-tools-web/web/plugin/lite/LiteRender/handler4vs.js",
            functionName: "handleRender()"
        }
}
}, {
})
}))
},
o = e.thumbnail2D;
return t.export(e).then((function(e) {

    o ? function(e) {

        if (e) {

            var t = HSApp.App.getApp().designMetadata;
            t  &&  t.set("image2d", e)
        }
}(e.value) : a(e.value), n.validOperation = !0, t._app.userTrackLogger.push("exportDesignPicture", n, {

sendNow: !0,
triggerType: "end"
})
})).catch((function(e) {

o  ||  (LiveHint.hide(), MessageBox.create(ResourceManager.getString("plugin_exportdwg_error_hint"), [ResourceManager.getString("plugin_exportdwg_error_ok")], 0).show());
var a = "generate thumbnail2d or user download image";
u.Util.logger.error("[exportSVG] Export Error - " + e), HSApp.App.getApp().errorLogger.push(a, {

    errorStack: new Error(a),
    description: a,
    errorInfo: {

        info: e,
        path: {

            file: "homestyler-tools-web/web/plugin/lite/LiteRender/handler4vs.js",
            functionName: "handleRender()"
        }
}
}, {
}), n.validOperation = !1, t._app.userTrackLogger.push("exportDesignPicture", n, {

sendNow: !0,
triggerType: "end"
})
}))
}
}])
}()
}
