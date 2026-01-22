/**
 * Module: module_3722
 * Original ID: 3722
 */

(t, r, e) => {

    "use strict";
    var n = e(8983);
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.settings = r.isMobile = void 0;
var i = (0, n(e(4162)).default)(window.navigator);
/*!
* @pixi/settings - v5.2.4
* Compiled Sun,
03 May 2020 22:38:52 UTC
*
* @pixi/settings is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
r.isMobile = i;
var o = {

    MIPMAP_TEXTURES: 1,
    ANISOTROPIC_LEVEL: 0,
    RESOLUTION: 1,
    FILTER_RESOLUTION: 1,
    SPRITE_MAX_TEXTURES: function(t) {

        var r = !0;
        if (i.tablet  ||  i.phone) {

            if (r = !1, i.apple.device) {

                var e = navigator.userAgent.match(/OS (\d+)_(\d+)?/);
                e  &&  parseInt(e[1], 10)  >=  11  &&  (r = !0)
            }
        if (i.android.device) {

            var n = navigator.userAgent.match(/Android\s([0-9.]*)/);
            n  &&  parseInt(n[1], 10)  >=  7  &&  (r = !0)
        }
}
return r ? 32 : 4
}(),
SPRITE_BATCH_SIZE: 4096,
RENDER_OPTIONS: {

    view: null,
    antialias: !1,
    forceFXAA: !1,
    autoDensity: !1,
    transparent: !1,
    backgroundColor: 0,
    clearBeforeRender: !0,
    preserveDrawingBuffer: !1,
    width: 800,
    height: 600,
    legacy: !1
},
GC_MODE: 0,
GC_MAX_IDLE: 3600,
GC_MAX_CHECK_COUNT: 600,
WRAP_MODE: 33071,
SCALE_MODE: 1,
PRECISION_VERTEX: "highp",
PRECISION_FRAGMENT: i.apple.device ? "highp" : "mediump",
CAN_UPLOAD_SAME_BUFFER: !i.apple.device,
CREATE_IMAGE_BITMAP: !1,
ROUND_PIXELS: !1
};
r.settings = o
}
