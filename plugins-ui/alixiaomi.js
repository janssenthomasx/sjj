/**
 * Module: AliXiaoMi
 * Original ID: 251837
 * Exports: AliXiaoMi
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AliXiaoMi = void 0;
var o = i(n(684190)),
a = i(n(999944));
t.AliXiaoMi = function() {

    return (0, a.default)((function e() {

        (0, o.default)(this, e)
    }), [{

        key: "start",
        value: function() {

            var e = "DL5pXcyGOW";
            "ihomeDecoration"   == =  HSApp.Util.Url.getQueryStrings().env ? e = "vPxKAf6VPf" : "tpzz"   == =  HSApp.App.getApp().appParams.biz  &&  (e = "Gp0wI2gyk1"),
            function(e, t) {

                function n(e) {

                    NWTK.mtop.User.getAlimeToken().then((function(n) {

                        if (n  &&  n.ret[0].includes("SUCCESS")  &&  n.data  &&  "SUCCESS"   == =  n.data.code  &&  n.data.data) {

                            var i = new e({

                                from: t,
                                accessToken: n.data.data.token,
                                position: {

                                    bottom: 60,
                                    right: 64
                                },
                            tpl: '<div class="alicare-dialog-customized"></div>',
                            "z-index": 10510
                        });
                    i.onRendered((function(e) {

                        var t = e.layout;
                        "customized"   == =  e.config.type  &&  t.addEventListener("click", (function(e) {

                            i.ui.emit("toggleDialog");
                            var t = e.target;
                            "LI"   == =  t.nodeName  &&  i.ui.emit("message", t.innerText)
                        }), !1)
                }))
        }
}))
}
if (window.AlicareDialog) {

    var i = document.getElementById("J_xiaomi_dialog");
    i ? (i.parentNode.removeChild(i), n(window.AlicareDialog)) : n(window.AlicareDialog)
} else {

window.alicareDialogAsyncInit = n;
var o = e.createElement("script");
o.src = "//g.alicdn.com/alime/dialog/alicare-dialog.js", o.charset = "utf-8", e.body.append(o)
}
}(document, e)
}
}])
}()
}
