/**
 * Module: module_9872
 * Original ID: 9872
 */

(t, r, e) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.DisplacementFilter = void 0;
var n = e(2549),
i = e(2645),
o = function(t) {

    function r(r, e) {

        var n = new i.Matrix;
        r.renderable = !1,
        t.call(this, "attribute vec2 aVertexPosition;
        \n\nuniform mat3 projectionMatrix;\nuniform mat3 filterMatrix;\n\nvarying vec2 vTextureCoord;\nvarying vec2 vFilterCoord;\n\nuniform vec4 inputSize;\nuniform vec4 outputFrame;\n\nvec4 filterVertexPosition( void )\n{
            \n vec2 position = aVertexPosition * max(outputFrame.zw, vec2(0.)) + outputFrame.xy;
            \n\n return vec4((projectionMatrix * vec3(position, 1.0)).xy, 0.0, 1.0);
            \n
        }\n\nvec2 filterTextureCoord( void )\n{
        \n return aVertexPosition * (outputFrame.zw * inputSize.zw);
        \n
    }\n\nvoid main(void)\n{
    \n\tgl_Position = filterVertexPosition();
    \n\tvTextureCoord = filterTextureCoord();
    \n\tvFilterCoord = ( filterMatrix * vec3( vTextureCoord, 1.0) ).xy;
    \n
}\n", "varying vec2 vFilterCoord;
\nvarying vec2 vTextureCoord;
\n\nuniform vec2 scale;\nuniform mat2 rotation;\nuniform sampler2D uSampler;\nuniform sampler2D mapSampler;\n\nuniform highp vec4 inputSize;\nuniform vec4 inputClamp;\n\nvoid main(void)\n{
    \n vec4 map = texture2D(mapSampler, vFilterCoord);
    \n\n map  -=  0.5;
    \n map.xy = scale * inputSize.zw * (rotation * map.xy);
    \n\n gl_FragColor = texture2D(uSampler, clamp(vec2(vTextureCoord.x + map.x, vTextureCoord.y + map.y), inputClamp.xy, inputClamp.zw));
    \n
}\n", {

mapSampler: r._texture,
filterMatrix: n,
scale: {

    x: 1,
    y: 1
},
rotation: new Float32Array([1, 0, 0, 1])
}),
this.maskSprite = r,
this.maskMatrix = n,
null  ==  e  &&  (e = 20),
this.scale = new i.Point(e, e)
}
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    map: {

        configurable: !0
    }
};
return r.prototype.apply = function(t, r, e, n) {

    this.uniforms.filterMatrix = t.calculateSpriteMatrix(this.maskMatrix, this.maskSprite),
    this.uniforms.scale.x = this.scale.x,
    this.uniforms.scale.y = this.scale.y;
    var i = this.maskSprite.transform.worldTransform,
    o = Math.sqrt(i.a * i.a + i.b * i.b),
    a = Math.sqrt(i.c * i.c + i.d * i.d);
    0  ! ==   o  &&  0  ! ==   a  &&  (this.uniforms.rotation[0] = i.a / o, this.uniforms.rotation[1] = i.b / o, this.uniforms.rotation[2] = i.c / a, this.uniforms.rotation[3] = i.d / a),
    t.applyFilter(this, r, e, n)
},
e.map.get = function() {

    return this.uniforms.mapSampler
},
e.map.set = function(t) {

    this.uniforms.mapSampler = t
},
Object.defineProperties(r.prototype, e),
r
}(n.Filter);
r.DisplacementFilter = o
}
