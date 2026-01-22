/**
 * Module: module_806450
 * Original ID: 806450
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.tesselator = t.polygon = void 0;
var r = i(n(417100)),
a = i(n(416152));

function i(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e,
t
}
t.polygon = a,
t.tesselator = r;
"undefined"  !=  typeof window  &&  (window.PolygonTools = {

    polygon: a,
    tesselator: r,
    version: window.polygon_tools_version  ||  "",
    build: window.polygon_tools_rev  ||  ""
})
}
