/**
 * Module: module_965723
 * Original ID: 965723
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
r = i(n(999944));
t.default = function() {

    return (0, r.default)((function e() {

        (0, a.default)(this, e)
    }), [{

        key: "init",
        value: function(e) {

            this._app = e.app, this._app.materialManager.registerSeamedImageProcess(HSFPConstants.PluginType.MaterialImage, {

                check: this.isSeamSupportedMaterial.bind(this),
                do: this.generateSeamedImage.bind(this)
            }), this._materialUrlCache = new Map
    }
}, {

key: "getMaterialUrlWithSeamFiller",
value: function(e, t, n, i) {

    for (var a = this, r = encodeURIComponent(e), o = "".concat(HSApp.Config.INTERFACE_API, "/image/api/v1/borderline"), s = HSCore.Material.Util.convertColorToString(n), l = [], u = 0; u < 6; u  +=  2) l.push(parseInt("0x" + s.slice(u, u + 2)));
    var c = l[0],
    d = l[1],
    p = l[2],
    f = t,
    h = i ? HSApp.Util.Url.addParams(o, {

        r: c,
        t: f,
        url: r,
        g: d,
        b: p,
        ratio: i
    }) : HSApp.Util.Url.addParams(o, {

    r: c,
    t: f,
    url: r,
    g: d,
    b: p
}),
g = this._materialUrlCache.get(h);
if (g) return g;
var y = NWTK.ajax.get(h).then((function(e) {

    return e  &&  e.data  &&  e.data.url ? e.data.url : Promise.reject()
})).then((function(e) {

return a._materialUrlCache.set(h, y), e
}));
return y
}
}, {

key: "resetMaterialUrlCache",
value: function() {

    this._materialUrlCache.clear()
}
}, {

key: "getSeamImageUrl",
value: function(e, t, n) {

    var i = HSCore.Util.ObjectPool.getInstance().get("Canvas"),
    a = i.getContext("2d");
    i.width = e, i.height = t, a.fillStyle = n, a.fillRect(0, 0, e, t);
    var r = i.toDataURL("image/png");
    return i.xRelease(), r
}
}, {

key: "isSeamSupportedMaterial",
value: function(e) {

    return !!e  &&  (e.seamFillerSupported  ||  e.seamWidth)
}
}, {

key: "generateSeamedImage",
value: function(e) {

    var t = e.textureURI,
    n = void 0  ! ==   e.seamWidth ? e.seamWidth : 2,
    i = void 0  ! ==   e.seamColor ? e.seamColor : "FFFFFF",
    a = e.tileSize_x / e.tileSize_y;
    return this.getMaterialUrlWithSeamFiller(t, n, i, a)
}
}, {

key: "addPreZero",
value: function(e) {

    return ("000000" + e).slice(-6)
}
}])
}()
}
