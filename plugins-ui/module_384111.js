/**
 * Module: module_384111
 * Original ID: 384111
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.stringStartsWith = t.getAssetId = void 0;
t.stringStartsWith = function(e, t) {

    return e.slice(0, t.length)   == =  t
},
t.getAssetId = function() {

    return HSApp.App.getApp().designMetadata.get("designId")
}
}
