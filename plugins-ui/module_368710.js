/**
 * Module: module_368710
 * Original ID: 368710
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.uploadFileToS3 = t.showLiveHint = t.sendFeedback = t.parseURL = t.getFileUrl = void 0;
t.sendFeedback = function(e) {

    return NWTK.mtop.Feedback.submitFeedback({

        data: e
    }).then((function(e) {

    var t = e.data;
    return e  &&  e.ret[0].includes("SUCCESS")  &&  t ? t  ||  {
    } : Promise.reject(t)
})).catch((function(e) {

return Promise.reject(e)
}))
},
t.getFileUrl = function(e) {

    return new Promise((function(t, n) {

        var i = new FileReader;
        i.onload = function(e) {

            var n = e.target.result;
            t(n)
        }, i.onerror = function() {

        n()
    }, i.readAsDataURL(e)
}))
},
t.uploadFileToS3 = function(e) {

    return HSApp.Io.Request.Design.uploadFile(e)
},
t.parseURL = function(e) {

    var t = "";
    return /\.(gif|jpg|jpeg|png|svg|SVG|GIF|JPG|PNG)$/.test(e)  &&  (t = "./plugin/feedback/res/ImgFeedBack/" + e),
    t
},
t.showLiveHint = function(e, t, n) {

    n = "undefined"  !=  n ? n : "completed canops",
    LiveHint.show(e, t, void 0, {

        status: n,
        canclose: !0
    })
}
}
