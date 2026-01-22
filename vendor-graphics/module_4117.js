/**
 * Module: module_4117
 * Original ID: 4117
 */

(t, r, e) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.Extract = void 0;
var n = e(2549),
i = e(4777),
o = new(e(2645).Rectangle),
a = function(t) {

    this.renderer = t,
    t.extract = this
};
r.Extract = a,
a.prototype.image = function(t, r, e) {

    var n = new Image;
    return n.src = this.base64(t, r, e),
    n
},
a.prototype.base64 = function(t, r, e) {

    return this.canvas(t).toDataURL(r, e)
},
a.prototype.canvas = function(t) {

    var r,
    e,
    s,
    u = this.renderer,
    l = !1,
    c = !1;
    t  &&  (t instanceof n.RenderTexture ? s = t : (s = this.renderer.generateTexture(t), c = !0)),
    s ? (r = s.baseTexture.resolution, e = s.frame, l = !1, u.renderTexture.bind(s)) : (r = this.renderer.resolution, l = !0, (e = o).width = this.renderer.width, e.height = this.renderer.height, u.renderTexture.bind(null));
    var h = Math.floor(e.width * r + 1e-4),
    d = Math.floor(e.height * r + 1e-4),
    v = new i.CanvasRenderTarget(h, d, 1),
    p = new Uint8Array(4 * h * d),
    f = u.gl;
    f.readPixels(e.x * r, e.y * r, h, d, f.RGBA, f.UNSIGNED_BYTE, p);
    var m = v.context.getImageData(0, 0, h, d);
    if (a.arrayPostDivide(p, m.data), v.context.putImageData(m, 0, 0), l) {

        var g = new i.CanvasRenderTarget(v.width, v.height, 1);
        g.context.scale(1, -1),
        g.context.drawImage(v.canvas, 0, -d),
        v.destroy(),
        v = g
    }
return c  &&  s.destroy(!0),
v.canvas
},
a.prototype.pixels = function(t) {

    var r,
    e,
    i,
    s = this.renderer,
    u = !1;
    t  &&  (t instanceof n.RenderTexture ? i = t : (i = this.renderer.generateTexture(t), u = !0)),
    i ? (r = i.baseTexture.resolution, e = i.frame, s.renderTexture.bind(i)) : (r = s.resolution, (e = o).width = s.width, e.height = s.height, s.renderTexture.bind(null));
    var l = e.width * r,
    c = e.height * r,
    h = new Uint8Array(4 * l * c),
    d = s.gl;
    return d.readPixels(e.x * r, e.y * r, l, c, d.RGBA, d.UNSIGNED_BYTE, h),
    u  &&  i.destroy(!0),
    a.arrayPostDivide(h, h),
    h
},
a.prototype.destroy = function() {

    this.renderer.extract = null,
    this.renderer = null
},
a.arrayPostDivide = function(t, r) {

    for (var e = 0; e < t.length; e  +=  4) {

        var n = r[e + 3] = t[e + 3];
        0  ! ==   n ? (r[e] = Math.round(Math.min(255 * t[e] / n, 255)), r[e + 1] = Math.round(Math.min(255 * t[e + 1] / n, 255)), r[e + 2] = Math.round(Math.min(255 * t[e + 2] / n, 255))) : (r[e] = t[e], r[e + 1] = t[e + 1], r[e + 2] = t[e + 2])
    }
}
}
