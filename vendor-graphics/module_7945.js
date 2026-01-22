/**
 * Module: module_7945
 * Original ID: 7945
 */

(t, r, e) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.SimpleRope = r.SimplePlane = r.SimpleMesh = r.RopeGeometry = r.PlaneGeometry = r.NineSlicePlane = void 0;
var n = e(3891),
i = e(2581),
o = e(2549),
a = function(t) {

    function r(r, e, n, i) {

        void 0   == =  r  &&  (r = 100),
        void 0   == =  e  &&  (e = 100),
        void 0   == =  n  &&  (n = 10),
        void 0   == =  i  &&  (i = 10),
        t.call(this),
        this.segWidth = n,
        this.segHeight = i,
        this.width = r,
        this.height = e,
        this.build()
    }
return t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r,
r.prototype.build = function() {

    for (var t = this.segWidth * this.segHeight, r = [], e = [], n = [], i = this.segWidth - 1, o = this.segHeight - 1, a = this.width / i, s = this.height / o, u = 0; u < t; u++) {

        var l = u % this.segWidth,
        c = u / this.segWidth | 0;
        r.push(l * a, c * s),
        e.push(l / i, c / o)
    }
for (var h = i * o, d = 0; d < h; d++) {

    var v = d % i,
    p = d / i | 0,
    f = p * this.segWidth + v,
    m = p * this.segWidth + v + 1,
    g = (p + 1) * this.segWidth + v,
    x = (p + 1) * this.segWidth + v + 1;
    n.push(f, m, g, m, x, g)
}
this.buffers[0].data = new Float32Array(r),
this.buffers[1].data = new Float32Array(e),
this.indexBuffer.data = new Uint16Array(n),
this.buffers[0].update(),
this.buffers[1].update(),
this.indexBuffer.update()
},
r
}(n.MeshGeometry);
r.PlaneGeometry = a;
var s = function(t) {

    function r(r, e, n) {

        void 0   == =  r  &&  (r = 200),
        void 0   == =  n  &&  (n = 0),
        t.call(this, new Float32Array(4 * e.length), new Float32Array(4 * e.length), new Uint16Array(6 * (e.length - 1))),
        this.points = e,
        this.width = r,
        this.textureScale = n,
        this.build()
    }
return t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r,
r.prototype.build = function() {

    var t = this.points;
    if (t) {

        var r = this.getBuffer("aVertexPosition"),
        e = this.getBuffer("aTextureCoord"),
        n = this.getIndex();
        if (!(t.length < 1)) {

            r.data.length / 4  ! ==   t.length  &&  (r.data = new Float32Array(4 * t.length), e.data = new Float32Array(4 * t.length), n.data = new Uint16Array(6 * (t.length - 1)));
            var i = e.data,
            o = n.data;
            i[0] = 0,
            i[1] = 0,
            i[2] = 0,
            i[3] = 1;
            for (var a = 0, s = t[0], u = this.width * this.textureScale, l = t.length, c = 0; c < l; c++) {

                var h = 4 * c;
                if (this.textureScale > 0) {

                    var d = s.x - t[c].x,
                    v = s.y - t[c].y,
                    p = Math.sqrt(d * d + v * v);
                    s = t[c],
                    a  +=  p / u
                } else a = c / (l - 1);
            i[h] = a,
            i[h + 1] = 0,
            i[h + 2] = a,
            i[h + 3] = 1
        }
    for (var f = 0, m = 0; m < l - 1; m++) {

        var g = 2 * m;
        o[f++] = g,
        o[f++] = g + 1,
        o[f++] = g + 2,
        o[f++] = g + 2,
        o[f++] = g + 1,
        o[f++] = g + 3
    }
e.update(),
n.update(),
this.updateVertices()
}
}
},
r.prototype.updateVertices = function() {

    var t = this.points;
    if (!(t.length < 1)) {

        for (var r, e = t[0], n = 0, i = 0, o = this.buffers[0].data, a = t.length, s = 0; s < a; s++) {

            var u = t[s],
            l = 4 * s;
            i = -((r = s < t.length - 1 ? t[s + 1] : u).x - e.x),
            n = r.y - e.y;
            var c = Math.sqrt(n * n + i * i),
            h = this.textureScale > 0 ? this.textureScale * this.width / 2 : this.width / 2;
            n  /=  c,
            i  /=  c,
            n  *=  h,
            i  *=  h,
            o[l] = u.x + n,
            o[l + 1] = u.y + i,
            o[l + 2] = u.x - n,
            o[l + 3] = u.y - i,
            e = u
        }
    this.buffers[0].update()
}
},
r.prototype.update = function() {

    this.textureScale > 0 ? this.build() : this.updateVertices()
},
r
}(n.MeshGeometry);
r.RopeGeometry = s;
var u = function(t) {

    function r(r, e, o) {

        void 0   == =  o  &&  (o = 0);
        var a = new s(r.height, e, o),
        u = new n.MeshMaterial(r);
        o > 0  &&  (r.baseTexture.wrapMode = i.WRAP_MODES.REPEAT),
        t.call(this, a, u),
        this.autoUpdate = !0
    }
return t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r,
r.prototype._render = function(r) {

    (this.autoUpdate  ||  this.geometry.width  ! ==   this.shader.texture.height)  &&  (this.geometry.width = this.shader.texture.height, this.geometry.update()),
    t.prototype._render.call(this, r)
},
r
}(n.Mesh);
r.SimpleRope = u;
var l = function(t) {

    function r(r, e, i) {

        var s = new a(r.width, r.height, e, i),
        u = new n.MeshMaterial(o.Texture.WHITE);
        t.call(this, s, u),
        this.texture = r
    }
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    texture: {

        configurable: !0
    }
};
return r.prototype.textureUpdated = function() {

    this._textureID = this.shader.texture._updateID,
    this.geometry.width = this.shader.texture.width,
    this.geometry.height = this.shader.texture.height,
    this.geometry.build()
},
e.texture.set = function(t) {

    this.shader.texture  ! ==   t  &&  (this.shader.texture = t, this._textureID = -1, t.baseTexture.valid ? this.textureUpdated() : t.once("update", this.textureUpdated, this))
},
e.texture.get = function() {

    return this.shader.texture
},
r.prototype._render = function(r) {

    this._textureID  ! ==   this.shader.texture._updateID  &&  this.textureUpdated(),
    t.prototype._render.call(this, r)
},
Object.defineProperties(r.prototype, e),
r
}(n.Mesh);
r.SimplePlane = l;
var c = function(t) {

    function r(r, e, i, a, s) {

        void 0   == =  r  &&  (r = o.Texture.EMPTY);
        var u = new n.MeshGeometry(e, i, a);
        u.getBuffer("aVertexPosition").static = !1;
        var l = new n.MeshMaterial(r);
        t.call(this, u, l, null, s),
        this.autoUpdate = !0
    }
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    vertices: {

        configurable: !0
    }
};
return e.vertices.get = function() {

    return this.geometry.getBuffer("aVertexPosition").data
},
e.vertices.set = function(t) {

    this.geometry.getBuffer("aVertexPosition").data = t
},
r.prototype._render = function(r) {

    this.autoUpdate  &&  this.geometry.getBuffer("aVertexPosition").update(),
    t.prototype._render.call(this, r)
},
Object.defineProperties(r.prototype, e),
r
}(n.Mesh);
r.SimpleMesh = c;
var h = function(t) {

    function r(r, e, n, i, a) {

        t.call(this, o.Texture.WHITE, 4, 4),
        this._origWidth = r.orig.width,
        this._origHeight = r.orig.height,
        this._width = this._origWidth,
        this._height = this._origHeight,
        this._leftWidth = void 0  ! ==   e ? e : 10,
        this._rightWidth = void 0  ! ==   i ? i : 10,
        this._topHeight = void 0  ! ==   n ? n : 10,
        this._bottomHeight = void 0  ! ==   a ? a : 10,
        this.texture = r
    }
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    vertices: {

        configurable: !0
    },
width: {

    configurable: !0
},
height: {

    configurable: !0
},
leftWidth: {

    configurable: !0
},
rightWidth: {

    configurable: !0
},
topHeight: {

    configurable: !0
},
bottomHeight: {

    configurable: !0
}
};
return r.prototype.textureUpdated = function() {

    this._textureID = this.shader.texture._updateID,
    this._refresh()
},
e.vertices.get = function() {

    return this.geometry.getBuffer("aVertexPosition").data
},
e.vertices.set = function(t) {

    this.geometry.getBuffer("aVertexPosition").data = t
},
r.prototype.updateHorizontalVertices = function() {

    var t = this.vertices,
    r = this._getMinScale();
    t[9] = t[11] = t[13] = t[15] = this._topHeight * r,
    t[17] = t[19] = t[21] = t[23] = this._height - this._bottomHeight * r,
    t[25] = t[27] = t[29] = t[31] = this._height
},
r.prototype.updateVerticalVertices = function() {

    var t = this.vertices,
    r = this._getMinScale();
    t[2] = t[10] = t[18] = t[26] = this._leftWidth * r,
    t[4] = t[12] = t[20] = t[28] = this._width - this._rightWidth * r,
    t[6] = t[14] = t[22] = t[30] = this._width
},
r.prototype._getMinScale = function() {

    var t = this._leftWidth + this._rightWidth,
    r = this._width > t ? 1 : this._width / t,
    e = this._topHeight + this._bottomHeight,
    n = this._height > e ? 1 : this._height / e;
    return Math.min(r, n)
},
e.width.get = function() {

    return this._width
},
e.width.set = function(t) {

    this._width = t,
    this._refresh()
},
e.height.get = function() {

    return this._height
},
e.height.set = function(t) {

    this._height = t,
    this._refresh()
},
e.leftWidth.get = function() {

    return this._leftWidth
},
e.leftWidth.set = function(t) {

    this._leftWidth = t,
    this._refresh()
},
e.rightWidth.get = function() {

    return this._rightWidth
},
e.rightWidth.set = function(t) {

    this._rightWidth = t,
    this._refresh()
},
e.topHeight.get = function() {

    return this._topHeight
},
e.topHeight.set = function(t) {

    this._topHeight = t,
    this._refresh()
},
e.bottomHeight.get = function() {

    return this._bottomHeight
},
e.bottomHeight.set = function(t) {

    this._bottomHeight = t,
    this._refresh()
},
r.prototype._refresh = function() {

    var t = this.texture,
    r = this.geometry.buffers[1].data;
    this._origWidth = t.orig.width,
    this._origHeight = t.orig.height;
    var e = 1 / this._origWidth,
    n = 1 / this._origHeight;
    r[0] = r[8] = r[16] = r[24] = 0,
    r[1] = r[3] = r[5] = r[7] = 0,
    r[6] = r[14] = r[22] = r[30] = 1,
    r[25] = r[27] = r[29] = r[31] = 1,
    r[2] = r[10] = r[18] = r[26] = e * this._leftWidth,
    r[4] = r[12] = r[20] = r[28] = 1 - e * this._rightWidth,
    r[9] = r[11] = r[13] = r[15] = n * this._topHeight,
    r[17] = r[19] = r[21] = r[23] = 1 - n * this._bottomHeight,
    this.updateHorizontalVertices(),
    this.updateVerticalVertices(),
    this.geometry.buffers[0].update(),
    this.geometry.buffers[1].update()
},
Object.defineProperties(r.prototype, e),
r
}(l);
r.NineSlicePlane = h
}
