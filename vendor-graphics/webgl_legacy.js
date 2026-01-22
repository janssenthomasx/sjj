/**
 * Module: WEBGL_LEGACY
 * Original ID: 2581
 * Exports: WEBGL_LEGACY, WEBGL, WEBGL2, UNKNOWN, CANVAS, NORMAL, ADD, MULTIPLY, SCREEN, OVERLAY, DARKEN, LIGHTEN, COLOR_DODGE, COLOR_BURN, HARD_LIGHT, SOFT_LIGHT, DIFFERENCE, EXCLUSION, HUE, SATURATION, COLOR, LUMINOSITY, NORMAL_NPM, ADD_NPM, SCREEN_NPM, NONE, SRC_OVER, SRC_IN, SRC_OUT, SRC_ATOP, DST_OVER, DST_IN, DST_OUT, DST_ATOP, ERASE, SUBTRACT, XOR, POINTS, LINES, LINE_LOOP, LINE_STRIP, TRIANGLES, TRIANGLE_STRIP, TRIANGLE_FAN, RGBA, RGB, ALPHA, LUMINANCE, LUMINANCE_ALPHA, DEPTH_COMPONENT, DEPTH_STENCIL, TEXTURE_2D, TEXTURE_CUBE_MAP, TEXTURE_2D_ARRAY, TEXTURE_CUBE_MAP_POSITIVE_X, TEXTURE_CUBE_MAP_NEGATIVE_X, TEXTURE_CUBE_MAP_POSITIVE_Y, TEXTURE_CUBE_MAP_NEGATIVE_Y, TEXTURE_CUBE_MAP_POSITIVE_Z, TEXTURE_CUBE_MAP_NEGATIVE_Z, UNSIGNED_BYTE, UNSIGNED_SHORT, UNSIGNED_SHORT_5_6_5, UNSIGNED_SHORT_4_4_4_4, UNSIGNED_SHORT_5_5_5_1, FLOAT, HALF_FLOAT, NEAREST, LINEAR, CLAMP, REPEAT, MIRRORED_REPEAT, OFF, POW2, ON, NPM, UNPACK, PMA, NO_PREMULTIPLIED_ALPHA, PREMULTIPLY_ON_UPLOAD, PREMULTIPLY_ALPHA, AUTO, MANUAL, LOW, MEDIUM, HIGH, SCISSOR, STENCIL, SPRITE
 */

(t, r) => {

    "use strict";
    /*!
    * @pixi/constants - v5.2.4
    * Compiled Sun,
    03 May 2020 22:38:52 UTC
    *
    * @pixi/constants is licensed under the MIT License.
    * http://www.opensource.org/licenses/mit-license
    */
    var e,
    n,
    i,
    o,
    a,
    s,
    u,
    l,
    c,
    h,
    d,
    v,
    p,
    f;
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.WRAP_MODES = r.TYPES = r.TARGETS = r.SCALE_MODES = r.RENDERER_TYPE = r.PRECISION = r.MIPMAP_MODES = r.MASK_TYPES = r.GC_MODES = r.FORMATS = r.ENV = r.DRAW_MODES = r.BLEND_MODES = r.ALPHA_MODES = void 0,
r.ENV = e,
function(t) {

    t[t.WEBGL_LEGACY = 0] = "WEBGL_LEGACY",
    t[t.WEBGL = 1] = "WEBGL",
    t[t.WEBGL2 = 2] = "WEBGL2"
}(e  ||  (r.ENV = e = {
})),
r.RENDERER_TYPE = n,
function(t) {

    t[t.UNKNOWN = 0] = "UNKNOWN",
    t[t.WEBGL = 1] = "WEBGL",
    t[t.CANVAS = 2] = "CANVAS"
}(n  ||  (r.RENDERER_TYPE = n = {
})),
r.BLEND_MODES = i,
function(t) {

    t[t.NORMAL = 0] = "NORMAL",
    t[t.ADD = 1] = "ADD",
    t[t.MULTIPLY = 2] = "MULTIPLY",
    t[t.SCREEN = 3] = "SCREEN",
    t[t.OVERLAY = 4] = "OVERLAY",
    t[t.DARKEN = 5] = "DARKEN",
    t[t.LIGHTEN = 6] = "LIGHTEN",
    t[t.COLOR_DODGE = 7] = "COLOR_DODGE",
    t[t.COLOR_BURN = 8] = "COLOR_BURN",
    t[t.HARD_LIGHT = 9] = "HARD_LIGHT",
    t[t.SOFT_LIGHT = 10] = "SOFT_LIGHT",
    t[t.DIFFERENCE = 11] = "DIFFERENCE",
    t[t.EXCLUSION = 12] = "EXCLUSION",
    t[t.HUE = 13] = "HUE",
    t[t.SATURATION = 14] = "SATURATION",
    t[t.COLOR = 15] = "COLOR",
    t[t.LUMINOSITY = 16] = "LUMINOSITY",
    t[t.NORMAL_NPM = 17] = "NORMAL_NPM",
    t[t.ADD_NPM = 18] = "ADD_NPM",
    t[t.SCREEN_NPM = 19] = "SCREEN_NPM",
    t[t.NONE = 20] = "NONE",
    t[t.SRC_OVER = 0] = "SRC_OVER",
    t[t.SRC_IN = 21] = "SRC_IN",
    t[t.SRC_OUT = 22] = "SRC_OUT",
    t[t.SRC_ATOP = 23] = "SRC_ATOP",
    t[t.DST_OVER = 24] = "DST_OVER",
    t[t.DST_IN = 25] = "DST_IN",
    t[t.DST_OUT = 26] = "DST_OUT",
    t[t.DST_ATOP = 27] = "DST_ATOP",
    t[t.ERASE = 26] = "ERASE",
    t[t.SUBTRACT = 28] = "SUBTRACT",
    t[t.XOR = 29] = "XOR"
}(i  ||  (r.BLEND_MODES = i = {
})),
r.DRAW_MODES = o,
function(t) {

    t[t.POINTS = 0] = "POINTS",
    t[t.LINES = 1] = "LINES",
    t[t.LINE_LOOP = 2] = "LINE_LOOP",
    t[t.LINE_STRIP = 3] = "LINE_STRIP",
    t[t.TRIANGLES = 4] = "TRIANGLES",
    t[t.TRIANGLE_STRIP = 5] = "TRIANGLE_STRIP",
    t[t.TRIANGLE_FAN = 6] = "TRIANGLE_FAN"
}(o  ||  (r.DRAW_MODES = o = {
})),
r.FORMATS = a,
function(t) {

    t[t.RGBA = 6408] = "RGBA",
    t[t.RGB = 6407] = "RGB",
    t[t.ALPHA = 6406] = "ALPHA",
    t[t.LUMINANCE = 6409] = "LUMINANCE",
    t[t.LUMINANCE_ALPHA = 6410] = "LUMINANCE_ALPHA",
    t[t.DEPTH_COMPONENT = 6402] = "DEPTH_COMPONENT",
    t[t.DEPTH_STENCIL = 34041] = "DEPTH_STENCIL"
}(a  ||  (r.FORMATS = a = {
})),
r.TARGETS = s,
function(t) {

    t[t.TEXTURE_2D = 3553] = "TEXTURE_2D",
    t[t.TEXTURE_CUBE_MAP = 34067] = "TEXTURE_CUBE_MAP",
    t[t.TEXTURE_2D_ARRAY = 35866] = "TEXTURE_2D_ARRAY",
    t[t.TEXTURE_CUBE_MAP_POSITIVE_X = 34069] = "TEXTURE_CUBE_MAP_POSITIVE_X",
    t[t.TEXTURE_CUBE_MAP_NEGATIVE_X = 34070] = "TEXTURE_CUBE_MAP_NEGATIVE_X",
    t[t.TEXTURE_CUBE_MAP_POSITIVE_Y = 34071] = "TEXTURE_CUBE_MAP_POSITIVE_Y",
    t[t.TEXTURE_CUBE_MAP_NEGATIVE_Y = 34072] = "TEXTURE_CUBE_MAP_NEGATIVE_Y",
    t[t.TEXTURE_CUBE_MAP_POSITIVE_Z = 34073] = "TEXTURE_CUBE_MAP_POSITIVE_Z",
    t[t.TEXTURE_CUBE_MAP_NEGATIVE_Z = 34074] = "TEXTURE_CUBE_MAP_NEGATIVE_Z"
}(s  ||  (r.TARGETS = s = {
})),
r.TYPES = u,
function(t) {

    t[t.UNSIGNED_BYTE = 5121] = "UNSIGNED_BYTE",
    t[t.UNSIGNED_SHORT = 5123] = "UNSIGNED_SHORT",
    t[t.UNSIGNED_SHORT_5_6_5 = 33635] = "UNSIGNED_SHORT_5_6_5",
    t[t.UNSIGNED_SHORT_4_4_4_4 = 32819] = "UNSIGNED_SHORT_4_4_4_4",
    t[t.UNSIGNED_SHORT_5_5_5_1 = 32820] = "UNSIGNED_SHORT_5_5_5_1",
    t[t.FLOAT = 5126] = "FLOAT",
    t[t.HALF_FLOAT = 36193] = "HALF_FLOAT"
}(u  ||  (r.TYPES = u = {
})),
r.SCALE_MODES = l,
function(t) {

    t[t.NEAREST = 0] = "NEAREST",
    t[t.LINEAR = 1] = "LINEAR"
}(l  ||  (r.SCALE_MODES = l = {
})),
r.WRAP_MODES = c,
function(t) {

    t[t.CLAMP = 33071] = "CLAMP",
    t[t.REPEAT = 10497] = "REPEAT",
    t[t.MIRRORED_REPEAT = 33648] = "MIRRORED_REPEAT"
}(c  ||  (r.WRAP_MODES = c = {
})),
r.MIPMAP_MODES = h,
function(t) {

    t[t.OFF = 0] = "OFF",
    t[t.POW2 = 1] = "POW2",
    t[t.ON = 2] = "ON"
}(h  ||  (r.MIPMAP_MODES = h = {
})),
r.ALPHA_MODES = d,
function(t) {

    t[t.NPM = 0] = "NPM",
    t[t.UNPACK = 1] = "UNPACK",
    t[t.PMA = 2] = "PMA",
    t[t.NO_PREMULTIPLIED_ALPHA = 0] = "NO_PREMULTIPLIED_ALPHA",
    t[t.PREMULTIPLY_ON_UPLOAD = 1] = "PREMULTIPLY_ON_UPLOAD",
    t[t.PREMULTIPLY_ALPHA = 2] = "PREMULTIPLY_ALPHA"
}(d  ||  (r.ALPHA_MODES = d = {
})),
r.GC_MODES = v,
function(t) {

    t[t.AUTO = 0] = "AUTO",
    t[t.MANUAL = 1] = "MANUAL"
}(v  ||  (r.GC_MODES = v = {
})),
r.PRECISION = p,
function(t) {

    t.LOW = "lowp",
    t.MEDIUM = "mediump",
    t.HIGH = "highp"
}(p  ||  (r.PRECISION = p = {
})),
r.MASK_TYPES = f,
function(t) {

    t[t.NONE = 0] = "NONE",
    t[t.SCISSOR = 1] = "SCISSOR",
    t[t.STENCIL = 2] = "STENCIL",
    t[t.SPRITE = 3] = "SPRITE"
}(f  ||  (r.MASK_TYPES = f = {
}))
}
