/**
 * Module: module_735
 * Original ID: 735
 */

function(t, e) {

    "use strict";
    Object.defineProperty(e, "__esModule", {

        value: !0
    }),
e.getMemory = e.getGraphicsCard = void 0,
e.getGraphicsCard = function() {

    try {

        var t = document.createElement("canvas"),
        e = "",
        n = "",
        o = ["webgl2",
            "experimental-webgl2",
            "webgl",
            "experimental-webgl"].find((function(o) {

            var r, i, a = t.getContext(o, {

                stencil: !0
            });
        if (!a) return !1;
        var s = a.getExtension("WEBGL_debug_renderer_info");
        return e = s  &&  a.getParameter(s.UNMASKED_RENDERER_WEBGL), n = a.getParameter(a.VERSION), null   == =  (i = null   == =  (r = a.getExtension("WEBGL_lose_context"))  ||  void 0   == =  r ? void 0 : r.loseContext)  ||  void 0   == =  i  ||  i.call(r), !!a
    }));
return t.remove(),
{

    graphicsCard: e,
    webglName: o,
    webglVersion: n
}
} catch (t) {

return null
}
},
e.getMemory = function() {

    return performance  &&  performance.memory ? ["jsHeapSizeLimit",
        "totalJSHeapSize",
        "usedJSHeapSize"].reduce((function(t, e) {

        return t[e] = performance.memory[e], t
    }), {
}) : null
}
}
