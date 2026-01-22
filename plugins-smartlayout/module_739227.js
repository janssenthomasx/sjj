/**
 * Module: module_739227
 * Original ID: 739227
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(796219)),
i = o(n(751224)),
r = o(n(684190)),
l = o(n(999944)),
s = function() {

    return (0, l.default)((function e() {

        (0, r.default)(this, e), this._app = HSApp.App.getApp()
    }), [{

        key: "_dumpCurrentDesign",
        value: function() {

            var e = void 0;
            try {

                e = this._app.floorplan.saveToJSON({

                    ignoreMixPaintTextureURI: !0,
                    ignoreUnderlay: !0,
                    encrypt: !1
                })
        } catch (e) {

        console.error(e);
        var t = "[Plugin spacerebuild] - floorplan: save to json error ";
        HSApp.App.getApp().errorLogger.push(t, {

            errorStack: new Error(t),
            description: t,
            errorInfo: {

                info: e,
                path: {

                    file: "homestyler-tools-web/web/plugin/spacerebuild/core/save.origin.js",
                    functionName: "_dumpCurrentDesign()"
                }
        }
})
}
return e
}
}, {

key: "save",
value: (e = (0, i.default)(a.default.mark((function e(t) {

    var n, o, r = this;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (n = this._dumpCurrentDesign()) {

                e.next = 1;
                break
            }
        return e.abrupt("return", Promise.resolve());
        case 1:
        return o = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.SpaceRebuild).signalSaveOriginDesign, e.abrupt("return", new Promise(function() {

            var e = (0, i.default)(a.default.mark((function e(i, l) {

                var s, c, u, d, p, g;
                return a.default.wrap((function(e) {

                    for (;;) switch (e.prev = e.next) {

                        case 0:
                        return s = r._app.floorplan, c = s.designMetadata, u = {

                            designId: t,
                            mainAssetId: c.get("designId"),
                            assetType: 7,
                            userId: c.get("userId"),
                            designName: c.get("designName")
                        }, e.next = 1, r._app.docManager.newDocument(n, u, t, !1);
                    case 1:
                    d = e.sent, p = d.floorplan, (g = c.get("threeDThumbnail"))  ||  (g = c.get("image3d")), p.designMetadata.set("threeDThumbnail", g), r._app.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).saveFloorplan(p, !1).then((function(e) {

                        if (e = !!e) {

                            var t = p.designMetadata.get("designId");
                            return s.designMetadata.setValue("originalAccessoryAssetId", t), s.designMetadata.flush(), i({

                                isSave: e
                            })
                    }
                o  &&  o.dispatch({

                    isSave: e
                }), l({

                isSave: e
            })
    })).catch((function(e) {

    console.error(e), o  &&  o.dispatch({

        isSave: !1
    }), l({

    error: e
})
}));
case 2:
case "end":
return e.stop()
}
}), e)
})));
return function(t, n) {

    return e.apply(this, arguments)
}
}()));
case 2:
case "end":
return e.stop()
}
}), e, this)
}))), function(t) {

return e.apply(this, arguments)
})
}]);
var e
}();
t.default = new s
}
