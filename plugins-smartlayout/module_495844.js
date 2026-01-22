/**
 * Module: module_495844
 * Original ID: 495844
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getDomain = function() {

    var e,
    t = HSApp.App.getApp();
    return (null   == =  (e = t.appParams)  ||  void 0   == =  e ? void 0 : e.env)  ||  "default"
},
t.getMagic = function() {

    return o.HSCore.Doc.FloorplanMeta.magic
},
t.getVersion = function() {

    return window.publishVersion
};
var o = n(635589)
}
