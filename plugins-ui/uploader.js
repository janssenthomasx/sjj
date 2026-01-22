/**
 * Module: Uploader
 * Original ID: 643775
 * Exports: Uploader
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Uploader = void 0;
var o = i(n(796219)),
a = i(n(751224)),
r = i(n(684190)),
s = i(n(999944)),
l = n(635589),
c = n(753130),
u = {

    version: "0.1",
    origin: "Floorplan web editor",
    magic: "171bd2f43d70",
    unit: "cm"
};
t.Uploader = function() {

    return (0, s.default)((function e() {

        (0, r.default)(this, e)
    }), [{

        key: "createModel",
        value: (e = (0, a.default)(o.default.mark((function e(t) {

            var n, i, a, r, s, l;
            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return n = this.exportContentData(t), i = this.uploadJson(n, "assembly"), a = this.exportMaterialData(t), r = this.uploadJson(a, "material"), e.next = 1, Promise.all([i, r]).catch((function(e) {
                    }));
                case 1:
                return s = e.sent, e.next = 2, this.createProduct(s, t);
                case 2:
                return l = e.sent, e.abrupt("return", l);
                case 3:
                case "end":
                return e.stop()
            }
    }), e, this)
}))), function(t) {

return e.apply(this, arguments)
})
}, {

key: "exportContentData",
value: function(e) {

    if (!e.isFlagOn(l.HSCore.Model.EntityFlagEnum.removed)) {

        var t = new l.HSCore.Util.BrepBound;
        t.reset(), t.appendBound(e.bound);
        var n = {

            x: t.width,
            y: t.height,
            z: e.ZSize
        },
    i = function(e) {

        return 100 * e
    },
o = {

    meta: u,
    boundingBox: {

        xLen: i(n.x),
        yLen: i(n.y),
        zLen: i(n.z)
    },
Products: []
},
a = {

    id: e.seekId,
    position: {

        x: 0,
        y: 0,
        z: 0
    },
posZ: e.z,
rotation: e.rotation,
t3dRotation: {

    x: e.XRotation,
    y: e.YRotation,
    z: e.ZRotation
},
scale: {

    XScale: e.XScale,
    YScale: e.YScale,
    ZScale: e.ZScale
},
flip: e.flip
};
return e.variationId  ! ==   e.seekId  &&  (a.variation = e.variationId), o.Products.push(a), JSON.stringify(o, (function(e, t) {

    return null  !=  t  &&  t.toFixed ? Number(t.toFixed(6)) : t
}))
}
}
}, {

key: "exportMaterialData",
value: function(e) {

    var t = HSApp.App.getApp(),
    n = {

        materialMap: {
        },
    material: {
    },
materialList: [],
sceneRoom: []
};
e.materialsMap.forEach((function(e, t) {

    var i = e.dump()[0],
    o = i.seekId,
    a = i.name,
    r = i.categoryId,
    s = i.textureURI,
    l = i.textureURIDefault,
    c = i.iconSmallURI,
    u = i.iconLargeURI,
    d = i.colorMode,
    p = i.tileSize_x,
    h = i.tileSize_y,
    f = i.initTileSize_x,
    g = i.initTileSize_y,
    m = i.rotation,
    v = i.offsetX,
    y = i.offsetY,
    b = i.seamColor,
    _ = i.blendColor;
    n.materialMap[t] = {

        seekId: o,
        name: a,
        categoryId: r,
        textureURI: s,
        textureURIDefault: l,
        iconSmallURI: c,
        iconLargeURI: u,
        colorMode: d,
        tileSize_x: p,
        tileSize_y: h,
        initTileSize_x: f,
        initTileSize_y: g,
        rotation: m,
        offsetX: v,
        offsetY: y,
        seamColor: b,
        blendColor: _
    }
}));
var i = t.geometryManager.getGraphicsData(e.id),
o = HSRender.FgiParser.parseFgiData(i, !0),
a = o.material,
r = o.materialList,
s = o.sceneRoom;
return Object.assign(n, {

    material: a,
    materialList: r,
    sceneRoom: s
}), JSON.stringify(n, (function(e, t) {

return null  !=  t  &&  t.toFixed ? Number(t.toFixed(6)) : t
}))
}
}, {

key: "uploadJson",
value: function(e, t) {

    var n = this,
    i = "".concat(t, "-").concat((new Date).toUTCString(), ".json");
    return this.uploadFile(i, "application/json").then((function(i) {

        return n.blobToDataURI(i, e, t)
    }))
}
}, {

key: "uploadFile",
value: function(e, t) {

    var n = {

        contentType: t,
        tenant: HSApp.Config.PIM_TENANT,
        fileName: e,
        acl: "public-read"
    };
return NWTK.mtop.Catalog.getUploadFileUrl({

    data: n
}).then((function(e) {

var t = e.data;
return null  !=  e  &&  e.ret[0].includes("SUCCESS")  &&  null  !=  t  &&  t.result ? t.result : Promise.reject(t)
})).catch((function(e) {

return Promise.reject(e)
}))
}
}, {

key: "blobToDataURI",
value: function(e, t, n) {

    var i = this;
    return new Promise((function(e, i) {

        var o = new Blob([t], {

            type: "application/json;
            charset=".concat(document.characterSet)
        }),
    a = new FileReader;
    a.onload = function(t) {

        var i = "".concat(n, "-").concat((new Date).toUTCString(), ".json"),
        o = (0, c.dataURLtoFile)(t.target.result, i);
        e({

            file: o,
            option: {

                contentType: !1,
                processData: !1,
                dataType: void 0,
                headers: {

                    "x-oss-object-acl": "public-read"
                }
        }
})
}, a.readAsDataURL(o)
})).then((function(t) {

var n = t.file,
o = t.option;
return i.putFile(e, n, o)
})).catch((function(e) {

return console.log(e)
}))
}
}, {

key: "putFile",
value: function(e, t, n) {

    return NWTK.ajax.put(e.uploadFileUrl, t, n).then((function(t) {

        return e
    })).catch((function(e) {

    return console.log(e)
}))
}
}, {

key: "createProduct",
value: function(e, t) {

    var n = HSApp.App.getApp(),
    i = !!t.metadata.isSearchable,
    o = {

        envType: n.defaultEnvironmentId,
        saveProductRequest: this.getProductData(e, i, t.seekId)
    };
return NWTK.mtop.Catalog.saveProduct({

    data: o
}).then((function(e) {

var t = e.data;
return null  !=  e  &&  e.ret[0].includes("SUCCESS")  &&  null  !=  t  &&  t.result ? t.result : Promise.reject(t)
})).catch((function(e) {

return Promise.reject(e)
}))
}
}, {

key: "getProductData",
value: function(e, t, n) {

    return {

        attributes: [{

                id: "attr-containsPublicModelOnly",
                name: "isSearch",
                valuesIds: [t ? "attr-containsPublicModelOnly-true" : "attr-containsPublicModelOnly-false"],
                free: []
            }, {

            id: "dbd9b78c-fbae-4931-ac30-ff218059b3c6",
            name: "ContentType",
            valuesIds: ["a31bf19a-023c-4313-8946-dba3b1a5963b"],
            free: []
        }, {

        id: "attr-replace-material-original-jid",
        name: "replaceMaterialOriginalJid",
        valuesIds: [],
        free: [n]
    }],
files: [{

        metaData: "scene",
        url: e[0].storageUrl
    }, {

    metaData: "replacedMaterial",
    url: e[1].storageUrl
}],
productTypeName: HSCatalog.ProductTypeEnum.Assembly
}
}
}]);
var e
}()
}
