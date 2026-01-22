/**
 * Module: WFAUploadUtil
 * Original ID: 798404
 * Exports: WFAUploadUtil
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WFAUploadUtil = void 0;
var a = i(n(796219)),
o = i(n(751224)),
r = i(n(684190)),
l = i(n(999944)),
s = n(815362),
c = n(518193),
u = n(367441),
d = n(635589),
p = n(74256);
t.WFAUploadUtil = function() {

    function e() {

        (0, r.default)(this, e)
    }
return (0, l.default)(e, null, [{

        key: "captureInOrthCamera",
        value: (i = (0, o.default)(a.default.mark((function e(t) {

            var n, i, o, r, l, s, d, p, g, h, f, m, v, y, A, C, S, w, _, M, b, P, x, E, k, H, T, I = arguments;
            return a.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return n = I.length > 1  &&  void 0  ! ==   I[1] ? I[1] : {

                        width: 1e3,
                        height: 1e3
                    }, i = c.HSApp.App.getApp().getActive3DView(), o = i.camera.entity, r = new u.Vector3(o.target_x, o.target_y, o.target_z), l = new u.Vector3(o.x, o.y, o.z), s = o.zoom, d = o.view_type, p = i.orthCamera, g = t.position, h = t.wallFace, f = t.xSize, m = t.ySize, v = t.zSize, y = h.surfaceObj.surface, A = y.getProjectedPtBy({

                    x: g.x,
                    y: g.y,
                    z: g.z + v / 2
                }), C = Math.sqrt(f * f + m * m), (S = v) > C  &&  (w = i.context.clientRect.width / i.context.clientRect.height, C = w * S), _ = h.surfaceObj.surface.getNorm(), M = new u.Vector3(_.x, _.y, _.z), b = new u.Vector3(A.x, A.y, A.z), P = c.HSApp.App.getApp().floorplan.scene, x = P.getLayerAltitude(P.activeLayer), b.z  +=  x, E = b.add(M), p.setCameraParam(b, E, C), k = null  !=  n ? n : i.context.clientRect, H = {

                format: "image/png",
                width: k.width,
                height: k.height,
                forground: !1
            }, e.next = 1, i.toImage(H);
        case 1:
        return T = e.sent, p.setCameraParam(r, l, s, d), e.abrupt("return", T);
        case 2:
        case "end":
        return e.stop()
    }
}), e)
}))), function(e) {

return i.apply(this, arguments)
})
}, {

key: "uploadWallFaceAssembly",
value: (n = (0, o.default)(a.default.mark((function t(n) {

    var i, o, r, l, u, g, h, f, m, v, y, A, C, S, w, _, M, b;
    return a.default.wrap((function(t) {

        for (;;) switch (t.prev = t.next) {

            case 0:
            return i = n.xSize, o = n.ySize, r = n.zSize, l = n.x, u = n.y, g = n.z, h = n.wallFace, f = n.associatedContents, m = d.HSCore.Util.SameLineFace.getSameLineConnectedFaces(h), v = new d.HSCore.Model.WallFaceAssemblyDecorator(n), y = v.getWFAProductData(m), A = JSON.stringify(y), C = [], m.forEach((function(e) {

                Object.values(e.contents).forEach((function(e) {

                    f.includes(e)  ||  (e.setFlagOn(d.HSCore.Model.EntityFlagEnum.hidden), C.push(e))
                }))
        })), S = new p.WFABgFace(h.getUniqueParent()), w = h.surfaceObj.surface.getNorm(), _ = new s.Vector3(l, u, g + r / 2).translate(w.reversed().normalized().multiplied(o / 2)), S.init(i, r, _, w), M = c.HSApp.Io.Request.Design.uploadFile(A, {

        resType: "model",
        contentType: "application/json"
    }), t.abrupt("return", M.then((function(t) {

    return b = t, e.captureInOrthCamera(n)
})).then((function(e) {

return C.forEach((function(e) {

    return e.setFlagOff(d.HSCore.Model.EntityFlagEnum.hidden)
})), S.destroy(), c.HSApp.Io.Request.Design.uploadFile(e, {

resType: "model"
})
})).then((function(e) {

var t = ResourceManager.getString("plugin_wallface_assembly_leftmenu_group_all"),
n = "".concat(HSCatalog.ContentTypeEnum.CustomizedContent, "/").concat(HSCatalog.ContentTypeEnum.WallFaceAssembly),
i = {

    description: t,
    thumb: e,
    name: t,
    categories: ["1d376529-e666-420f-a7f6-3259c752ca2b"],
    productType: HSCatalog.ProductTypeEnum.Model,
    contentType: n,
    attributes: [],
    free: JSON.stringify({

        dataUrl: b
    })
},
a = c.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog);
return a ? a.addCustomizedProduct(i, HSCatalog.CategoryTypeEnum.WallFaceAssembly, !0) : Promise.reject()
})).then((function(e) {

return e.productId
})));
case 1:
case "end":
return t.stop()
}
}), t)
}))), function(e) {

return n.apply(this, arguments)
})
}, {

key: "addToFavorite",
value: function(e, t) {

    var n = null  !=  t ? t : ResourceManager.getString("plugin_wallface_assembly_leftmenu_group_all");
    return c.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Favorite).showPopupGroupPanel(e, !0, n)
}
}, {

key: "isFavorited",
value: function(e) {

    return c.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Favorite).getFavoritesData().has(e)
}
}, {

key: "removeFavorite",
value: (t = (0, o.default)(a.default.mark((function e(t) {

    var n;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = c.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Favorite), e.next = 1, Promise.resolve(n.removeFavorite(t));
            case 1:
            return e.abrupt("return", !n.getFavoritesData().has(t));
            case 2:
            case "end":
            return e.stop()
        }
}), e)
}))), function(e) {

return t.apply(this, arguments)
})
}]);
var t,
n,
i
}()
}
