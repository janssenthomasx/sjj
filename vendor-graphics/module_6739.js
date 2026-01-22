/**
 * Module: module_6739
 * Original ID: 6739
 */

(t, r, e) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.BlurFilterPass = r.BlurFilter = void 0;
var n = e(2549),
i = e(3722),
o = {

    5: [.153388,
        .221461,
        .250301],
    7: [.071303,
        .131514,
        .189879,
        .214607],
    9: [.028532,
        .067234,
        .124009,
        .179044,
        .20236],
    11: [.0093,
        .028002,
        .065984,
        .121703,
        .175713,
        .198596],
    13: [.002406,
        .009255,
        .027867,
        .065666,
        .121117,
        .174868,
        .197641],
    15: [489e-6,
        .002403,
        .009246,
        .02784,
        .065602,
        .120999,
        .174697,
        .197448]
},
a = ["varying vec2 vBlurTexCoords[%size%];
    ",
    "uniform sampler2D uSampler;",
    "void main(void)",
    "{
        ",
        " gl_FragColor = vec4(0.0);
        ",
        " %blur%",
        "
    }"].join("\n"),
s = function(t) {

    function r(r, e, n, s, u) {

        var l = function(t, r) {

            var e,
            n = Math.ceil(t / 2),
            i = "\n attribute vec2 aVertexPosition;
            \n\n uniform mat3 projectionMatrix;\n\n uniform float strength;\n\n varying vec2 vBlurTexCoords[%size%];\n\n uniform vec4 inputSize;\n uniform vec4 outputFrame;\n\n vec4 filterVertexPosition( void )\n {
                \n vec2 position = aVertexPosition * max(outputFrame.zw, vec2(0.)) + outputFrame.xy;
                \n\n return vec4((projectionMatrix * vec3(position, 1.0)).xy, 0.0, 1.0);
                \n
            }\n\n vec2 filterTextureCoord( void )\n {
            \n return aVertexPosition * (outputFrame.zw * inputSize.zw);
            \n
        }\n\n void main(void)\n {
        \n gl_Position = filterVertexPosition();
        \n\n vec2 textureCoord = filterTextureCoord();
        \n %blur%\n
    }",
o = "";
e = r ? "vBlurTexCoords[%index%] = textureCoord + vec2(%sampleIndex% * strength, 0.0);
" : "vBlurTexCoords[%index%] = textureCoord + vec2(0.0, %sampleIndex% * strength);
";
for (var a = 0; a < t; a++) {

    var s = e.replace("%index%", a);
    o  +=  s = s.replace("%sampleIndex%", a - (n - 1) + ".0"),
    o  +=  "\n"
}
return (i = i.replace("%blur%", o)).replace("%size%", t)
}(u = u  ||  5, r),
c = function(t) {

    for (var r, e = o[t], n = e.length, i = a, s = "", u = 0; u < t; u++) {

        var l = "gl_FragColor  +=  texture2D(uSampler, vBlurTexCoords[%index%]) * %value%;
        ".replace("%index%", u);
        r = u,
        u  >=  n  &&  (r = t - u - 1),
        s  +=  l = l.replace("%value%", e[r]),
        s  +=  "\n"
    }
return (i = i.replace("%blur%", s)).replace("%size%", t)
}(u);
t.call(this, l, c),
this.horizontal = r,
this.resolution = s  ||  i.settings.RESOLUTION,
this._quality = 0,
this.quality = n  ||  4,
this.blur = e  ||  8
}
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    blur: {

        configurable: !0
    },
quality: {

    configurable: !0
}
};
return r.prototype.apply = function(t, r, e, n) {

    if (e ? this.horizontal ? this.uniforms.strength = 1 / e.width * (e.width / r.width) : this.uniforms.strength = 1 / e.height * (e.height / r.height) : this.horizontal ? this.uniforms.strength = 1 / t.renderer.width * (t.renderer.width / r.width) : this.uniforms.strength = 1 / t.renderer.height * (t.renderer.height / r.height), this.uniforms.strength  *=  this.strength, this.uniforms.strength  /=  this.passes, 1   == =  this.passes) t.applyFilter(this, r, e, n);
    else {

        var i = t.getFilterTexture(),
        o = t.renderer,
        a = r,
        s = i;
        this.state.blend = !1,
        t.applyFilter(this, a, s, !0);
        for (var u = 1; u < this.passes - 1; u++) {

            o.renderTexture.bind(a, a.filterFrame),
            this.uniforms.uSampler = s;
            var l = s;
            s = a,
            a = l,
            o.shader.bind(this),
            o.geometry.draw(5)
        }
    this.state.blend = !0,
    t.applyFilter(this, s, e, n),
    t.returnFilterTexture(i)
}
},
e.blur.get = function() {

    return this.strength
},
e.blur.set = function(t) {

    this.padding = 1 + 2 * Math.abs(t),
    this.strength = t
},
e.quality.get = function() {

    return this._quality
},
e.quality.set = function(t) {

    this._quality = t,
    this.passes = t
},
Object.defineProperties(r.prototype, e),
r
}(n.Filter);
r.BlurFilterPass = s;
var u = function(t) {

    function r(r, e, n, o) {

        t.call(this),
        this.blurXFilter = new s(!0, r, e, n, o),
        this.blurYFilter = new s(!1, r, e, n, o),
        this.resolution = n  ||  i.settings.RESOLUTION,
        this.quality = e  ||  4,
        this.blur = r  ||  8,
        this.repeatEdgePixels = !1
    }
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    blur: {

        configurable: !0
    },
quality: {

    configurable: !0
},
blurX: {

    configurable: !0
},
blurY: {

    configurable: !0
},
blendMode: {

    configurable: !0
},
repeatEdgePixels: {

    configurable: !0
}
};
return r.prototype.apply = function(t, r, e, n) {

    var i = Math.abs(this.blurXFilter.strength),
    o = Math.abs(this.blurYFilter.strength);
    if (i  &&  o) {

        var a = t.getFilterTexture();
        this.blurXFilter.apply(t, r, a, !0),
        this.blurYFilter.apply(t, a, e, n),
        t.returnFilterTexture(a)
    } else o ? this.blurYFilter.apply(t, r, e, n) : this.blurXFilter.apply(t, r, e, n)
},
r.prototype.updatePadding = function() {

    this._repeatEdgePixels ? this.padding = 0 : this.padding = 2 * Math.max(Math.abs(this.blurXFilter.strength), Math.abs(this.blurYFilter.strength))
},
e.blur.get = function() {

    return this.blurXFilter.blur
},
e.blur.set = function(t) {

    this.blurXFilter.blur = this.blurYFilter.blur = t,
    this.updatePadding()
},
e.quality.get = function() {

    return this.blurXFilter.quality
},
e.quality.set = function(t) {

    this.blurXFilter.quality = this.blurYFilter.quality = t
},
e.blurX.get = function() {

    return this.blurXFilter.blur
},
e.blurX.set = function(t) {

    this.blurXFilter.blur = t,
    this.updatePadding()
},
e.blurY.get = function() {

    return this.blurYFilter.blur
},
e.blurY.set = function(t) {

    this.blurYFilter.blur = t,
    this.updatePadding()
},
e.blendMode.get = function() {

    return this.blurYFilter.blendMode
},
e.blendMode.set = function(t) {

    this.blurYFilter.blendMode = t
},
e.repeatEdgePixels.get = function() {

    return this._repeatEdgePixels
},
e.repeatEdgePixels.set = function(t) {

    this._repeatEdgePixels = t,
    this.updatePadding()
},
Object.defineProperties(r.prototype, e),
r
}(n.Filter);
r.BlurFilter = u
}
