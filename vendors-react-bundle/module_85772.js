/**
 * Module: module_85772
 * Original ID: 85772
 */

(e, t, r) => {

    "use strict";
    var n = r(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.aigcIdentify = function(e) {

    return i.default.sendMtop({

        url: "mtop.homestyler.global.mobile.app.aigc.upload.texture",
        data: e,
        method: "POST"
    })
},
t.fetchAigcCount = function(e) {

    return i.default.sendMtop({

        url: "mtop.homestyler.3d.aries.aigc.benefit.count",
        data: e
    })
},
t.updateTaskStatus = function(e) {

    return i.default.sendMtop({

        url: "mtop.homestyler.global.score.task.updatetaskstatus",
        data: e
    })
};
var i = n(r(141285))
}
