/**
 * Module: module_4459
 * Original ID: 4459
 */

(t, r, e) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.AlphaFilter = void 0;
var n = e(2549),
i = function(t) {

    function r(r) {

        void 0   == =  r  &&  (r = 1),
        t.call(this, n.defaultVertex, "varying vec2 vTextureCoord;
        \n\nuniform sampler2D uSampler;\nuniform float uAlpha;\n\nvoid main(void)\n{
            \n gl_FragColor = texture2D(uSampler, vTextureCoord) * uAlpha;
            \n
        }\n", {

        uAlpha: 1
    }),
this.alpha = r
}
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    alpha: {

        configurable: !0
    }
};
return e.alpha.get = function() {

    return this.uniforms.uAlpha
},
e.alpha.set = function(t) {

    this.uniforms.uAlpha = t
},
Object.defineProperties(r.prototype, e),
r
}(n.Filter);
/*!
* @pixi/filter-alpha - v5.2.4
* Compiled Sun,
03 May 2020 22:38:52 UTC
*
* @pixi/filter-alpha is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
r.AlphaFilter = i
}
