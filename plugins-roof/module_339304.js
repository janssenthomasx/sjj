/**
 * Module: module_339304
 * Original ID: 339304
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(796219)),
o = a(n(751224)),
i = a(n(684190)),
s = a(n(999944)),
l = a(n(396458)),
u = a(n(325289));

function c(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return d(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
r = function() {
};
return {

    s: r,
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
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return i = e.done,
    e
},
e: function(e) {

    s = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw o
}
}
}
}

function d(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
var p = {

    version: "0.1",
    origin: "Floorplan web editor",
    magic: "171bd2f43d70",
    unit: "cm"
};
t.default = function() {

    return (0, s.default)((function e() {

        (0, i.default)(this, e)
    }), [{

        key: "addToMyGroup",
        value: (e = (0, o.default)(r.default.mark((function e(t) {

            var n, a, o, i, s, l, u, c, d, p;
            return r.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return HSApp.App.getApp(), n = t instanceof HSCore.Model.Group ? t.toFlatMemberList(!0) : [t], a = n.some((function(e) {

                        return !!e.getProxyObject()
                    })), o = a ? this._uploadGroupImage(n) : Promise.resolve({
                }), i = this.exportAssemblyAndScene(t, n), s = i.assemblyContent, l = i.sceneDataContent, u = this._uploadJson(s), c = this._uploadJson(l), e.next = 1, Promise.all([o, u, c]);
            case 1:
            return d = e.sent, e.next = 2, this._createProduct(d, this._isSearchableEnable(t));
            case 2:
            return p = e.sent, e.abrupt("return", p);
            case 3:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function(t) {

return e.apply(this, arguments)
})
}, {

key: "_uploadGroupImage",
value: function(e) {

    var t = this;
    return l.default.takeModelCapture(e).then(function() {

        var e = (0, o.default)(r.default.mark((function e(n) {

            var a, o, i, s, u;
            return r.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return a = "assembly-Tue, ".concat((new Date).toUTCString(), ".jpg"), e.next = 1, t.uploadFile(a, "image/jpeg");
                    case 1:
                    return o = e.sent, i = l.default.dataURItoBlob(n), s = {

                        dataType: void 0,
                        processData: !1,
                        contentType: "image/jpeg",
                        headers: {

                            "x-oss-object-acl": "public-read",
                            "Content-Type": "image/jpeg"
                        }
                }, e.next = 2, t.putFile(o, i, s);
            case 2:
            return u = e.sent, e.abrupt("return", u);
            case 3:
            case "end":
            return e.stop()
        }
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}()).catch((function(e) {

return console.log(e)
}))
}
}, {

key: "_blobToDataURI",
value: function(e, t) {

    var n = this;
    return new Promise((function(e, n) {

        var a = new Blob([t], {

            type: "application/json;
            charset=".concat(document.characterSet)
        }),
    r = new FileReader;
    r.onload = function(t) {

        var n = "assembly-".concat((new Date).toUTCString(), ".json"),
        a = l.default.dataURLtoFile(t.target.result, n);
        e({

            file: a,
            option: {

                contentType: !1,
                processData: !1,
                dataType: void 0,
                headers: {

                    "x-oss-object-acl": "public-read"
                }
        }
})
}, r.readAsDataURL(a)
})).then((function(t) {

var a = t.file,
r = t.option;
return n.putFile(e, a, r, "application/json")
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

key: "uploadPicture",
value: function(e) {

    return l.default.loadPictureFile({

        beforeSendingToServerCallback: e
    }).then((function(e) {

    return HSApp.Io.Request.Design.uploadFile(e, {

        resType: "model"
    })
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
return e  &&  e.ret[0].includes("SUCCESS")  &&  t  &&  t.result ? t.result : Promise.reject(t)
})).catch((function(e) {

return Promise.reject(e)
}))
}
}, {

key: "updateMyGroup",
value: function(e) {

    return NWTK.mtop.Catalog.updateProductName({

        data: {

            productId: e.id,
            name: e.name,
            thumbnail: e.thumbnail
        }
}).then((function(e) {

var t = e.data;
return e  &&  t  &&  t.code.includes("SUCCESS") ? (setTimeout((function() {

    HSApp.Catalog.Manager.signalToCatalog(HSCatalogLib.EventBusType.refreshMaterialProductPage)
}), 500), t) : Promise.reject()
})).catch((function(e) {

return Promise.reject(e)
}))
}
}, {

key: "_isSearchableEnable",
value: function(e) {

    if (e instanceof HSCore.Model.Group) {

        var t, n = c(e.toFlatMemberList(!0));
        try {

            for (n.s(); !(t = n.n()).done;) {

                if (!t.value.metadata.isSearchable) return !1
            }
    } catch (e) {

    n.e(e)
} finally {

n.f()
}
}
return !0
}
}, {

key: "_exportScene",
value: function(e, t) {

    var n = this,
    a = (HSApp.App.getApp(), {
    });
return t.forEach((function(e) {

    a[e.seekId] = n.exportEntitySceneData(e)
})), JSON.stringify(a, (function(e, t) {

return t  &&  t.toFixed ? Number(t.toFixed(6)) : t
}))
}
}, {

key: "exportEntitySceneData",
value: function(e) {

    var t = HSApp.App.getApp(),
    n = {

        materialMap: {
        },
    material: {
    },
materialList: [],
sceneRoom: []
},
a = e.materialsMap;
(null  ==  a ? void 0 : a.size) > 0  &&  a.forEach((function(e, t) {

    var a = e.dump()[0],
    r = a.seekId,
    o = a.name,
    i = a.categoryId,
    s = a.textureURI,
    l = a.textureURIDefault,
    u = a.iconSmallURI,
    c = a.iconLargeURI,
    d = a.colorMode,
    p = a.tileSize_x,
    f = a.tileSize_y,
    g = a.initTileSize_x,
    h = a.initTileSize_y,
    v = a.rotation,
    m = a.offsetX,
    y = a.offsetY,
    S = a.seamColor,
    b = a.blendColor;
    n.materialMap[t] = {

        seekId: r,
        name: o,
        categoryId: i,
        textureURI: s,
        textureURIDefault: l,
        iconSmallURI: u,
        iconLargeURI: c,
        colorMode: d,
        tileSize_x: p,
        tileSize_y: f,
        initTileSize_x: g,
        initTileSize_y: h,
        rotation: v,
        offsetX: m,
        offsetY: y,
        seamColor: S,
        blendColor: b
    }
}));
var r = t.geometryManager.getGraphicsData(e.id),
o = HSRender.FgiParser.parseFgiData(r, !0),
i = o.material,
s = o.materialList,
l = o.sceneRoom;
return Object.assign(n, {

    material: i,
    materialList: s,
    sceneRoom: l
}), n
}
}, {

key: "exportAssemblyAndScene",
value: function(e, t) {

    var n = this,
    a = e instanceof HSCore.Model.Group,
    r = {
    },
o = new HSCore.Util.BrepBound;
o.reset();
var i = 1 / 0,
s = -1 / 0;
t.forEach((function(e) {

    if (!e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) {

        o.appendBound(e.bound);
        var t = e.z;
        t < i  &&  (i = t);
        var n = t + e.ZSize;
        s < n  &&  (s = n)
    }
}));
var l = {

    x: o.width,
    y: o.height,
    z: s - i
},
c = o.center(),
d = c.x,
f = c.y,
g = i,
h = function(e) {

    return 100 * e
},
v = {

    meta: p,
    boundingBox: {
    },
Products: []
};
v.boundingBox.xLen = h(l.x), v.boundingBox.yLen = h(l.y), v.boundingBox.zLen = h(l.z), t.forEach((function(e) {

    var t, a = e.getProxyObject();
    if (a) {

        var o = (t = a.dumpForDuplicate(e))  &&  t.data  &&  t.data.position;
        Array.isArray(o)  &&  (t.data.posZ = o[2], o[0] = o[0] - d, o[1] = o[1] - f, o[2] = o[2] - g)
    } else t = {

    id: e.seekId,
    position: {

        x: h(e.x - d),
        y: h(e.y - f),
        z: h(e.z - g)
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
}, e.variationId  ! ==   e.seekId  &&  (t.variation = e.variationId);
if (t) {

    var i = u.default.uuid();
    t.uniqueId = i, v.Products.push(t), r[i] = n.exportEntitySceneData(e)
}
}));
var m, y = function(e, t) {

    for (var n = 0; n < t.length; n++)
    if (e   == =  t[n]) return n;
    return -1
},
S = a ? e.toFlatGroupList() : [];
S.length > 1  &&  (v.groups = [], S.forEach((function(e) {

    var n = {

        subContent: [],
        subGroup: []
    };
e.metadata  &&  e.metadata.contentType  &&  (n.metadata = {

    id: e.metadata.id,
    name: e.metadata.name,
    v: e.metadata.v,
    contentType: e.metadata.contentType.getTypeString(),
    XLength: e.metadata.XLength,
    YLength: e.metadata.YLength,
    ZLength: e.metadata.ZLength,
    ungroupable: e.metadata.ungroupable
}), e.members.forEach((function(e) {

if (!e.isFlagOn(HSCore.Model.EntityFlagEnum.removed))
if (e.Class   == =  HSConstants.ModelClass.NgGroup) - 1  ! ==   (m = y(e, S))  &&  n.subGroup.push(m);
else -1  ! ==   (m = y(e, t))  &&  n.subContent.push(m)
})), v.groups.push(n)
})));
return {

    assemblyContent: JSON.stringify(v, (function(e, t) {

        return t  &&  t.toFixed ? Number(t.toFixed(6)) : t
    })),
sceneDataContent: JSON.stringify(r, (function(e, t) {

    return t  &&  t.toFixed ? Number(t.toFixed(6)) : t
}))
}
}
}, {

key: "_uploadJson",
value: function(e) {

    var t = this,
    n = "assembly-".concat((new Date).toUTCString(), ".json");
    new Blob([e], {

        type: "application/json;
        charset=".concat(document.characterSet)
    });
return this.uploadFile(n, "application/json").then((function(n) {

    return t._blobToDataURI(n, e)
}))
}
}, {

key: "_getProductData",
value: function(e, t) {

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
        }],
files: [{

        metaData: "iso",
        url: e[0].storageUrl
    }, {

    metaData: "scene",
    url: e[1].storageUrl
}, {

metaData: "isoAssemblyRenderScene",
url: e[2].storageUrl
}],
contentTypeName: HSCatalog.ContentTypeEnum.GeneralOnTheFloor,
productTypeName: HSCatalog.ProductTypeEnum.Assembly
}
}
}, {

key: "_createProduct",
value: function(e, t) {

    var n = {

        envType: HSApp.App.getApp().defaultEnvironmentId,
        saveProductRequest: this._getProductData(e, t)
    };
return NWTK.mtop.Catalog.saveProduct({

    data: n
}).then((function(e) {

var t = e.data;
return e  &&  e.ret[0].includes("SUCCESS")  &&  t  &&  t.result ? t.result : Promise.reject(t)
})).catch((function(e) {

return Promise.reject(e)
}))
}
}]);
var e
}()
}
