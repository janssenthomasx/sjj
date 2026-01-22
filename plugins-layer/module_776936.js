/**
 * Module: module_776936
 * Original ID: 776936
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

    return (0, r.default)((function e(t) {

        (0, a.default)(this, e), this._svgView = void 0, this._webGLView = void 0, this._svgView = t.getActive2DView(), this._webGLView = t.getActive3DView()
    }), [{

        key: "memory",
        value: function() {

            return performance  &&  performance.memory ? {

                used: Math.round(performance.memory.usedJSHeapSize / 1048576),
                limit: Math.round(performance.memory.jsHeapSizeLimit / 1048576)
            } : {
        }
}
}, {

key: "graphics",
value: function() {

    return {

        memory: NaN,
        render: NaN
    }
}
}])
}()
}
