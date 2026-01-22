/**
 * Module: ColorManager
 * Original ID: 458
 * Exports: ColorManager
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ColorManager = void 0;
var r = n(2);
Object.defineProperty(i.prototype, "barShadow", {

    get: function() {

        return this.barNormal instanceof HTMLImageElement ? "#DDD" : this.lightenDarkenColor(this.barNormal, -50)
    },
enumerable: !1,
configurable: !0
}),
i.prototype.toJSON = function() {

    return {

        bn: this.textureToStr(this.barNormal),
        ben: this.textureToStr(this.beadNormal),
        g: this.glass,
        hd: this.hardware
    }
}
,
i.prototype.deserialize = function(e, t, n) {

    void 0  ! ==   e  &&  (this.barNormal = this.strToTexture(e.bn, (function() {

        n  &&  n(t)
    }
)),
e.ben ? this.beadNormal = this.strToTexture(e.ben, (function() {

    n  &&  n(t)
}
)) : this.beadNormal = r.ShapeColor.beadNormal,
this.glass = e.g  ||  r.ShapeColor.glass,
this.hardware = e.hd)
}
,
i.prototype.strToTexture = function(e, t) {

    if (e.startsWith("http")) {

        var n = e.replace(/\?time=.+/, "?time=" + (new Date).valueOf());
        -1   == =  n.indexOf("?time=")  &&  (n  +=  "?time=" + (new Date).valueOf());
        var r = new Image;
        return r.crossOrigin = "Anonymous",
        r.onload = function() {

            return t()
        }
    ,
    r.src = n,
    r
}
return e
}
,
i.prototype.textureToStr = function(e) {

    return e instanceof HTMLImageElement ? e.src.replace(/\?time=.+/, "") : e
}
,
i.prototype.lightenDarkenColor = function(e, t) {

    var n = !1;
    "#"   == =  e[0]  &&  (e = e.slice(1),
    n = !0);
    var r = parseInt(e, 16)
    ,
    i = (r >> 16) + t;
    return 255 < i ? i = 255 : i < 0  &&  (i = 0),
    e = (r >> 8 & 255) + t,
    255 < e ? e = 255 : e < 0  &&  (e = 0),
    t = (255 & r) + t,
    255 < t ? t = 255 : t < 0  &&  (t = 0),
    (n ? "#" : "") + (t | e << 8 | i << 16).toString(16)
}
,
n = i;
function i() {

    this.barNormal = r.ShapeColor.barNormal,
    this.beadNormal = r.ShapeColor.beadNormal,
    this.glass = r.ShapeColor.glass,
    this.hardware = r.ShapeColor.handle
}
t.ColorManager = n
}
