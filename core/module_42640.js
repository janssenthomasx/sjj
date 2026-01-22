/**
 * Module: module_42640
 * Original ID: 42640
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.tesselator = t.polygon = void 0;
var i = r(o(64082)),
n = r(o(32482));

function r(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var o in e) Object.prototype.hasOwnProperty.call(e, o)  &&  (t[o] = e[o]);
return t.default = e,
t
}
t.polygon = n,
t.tesselator = i,
"undefined"  !=  typeof window  &&  (window.PolygonTools = {

    polygon: n,
    tesselator: i,
    version: window.polygon_tools_version  ||  "",
    build: window.polygon_tools_rev  ||  ""
})
}
