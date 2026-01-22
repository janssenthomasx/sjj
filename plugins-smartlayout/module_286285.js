/**
 * Module: module_286285
 * Original ID: 286285
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getConfig = function() {

    var e;
    return null   == =  (e = NWTK.mtop.TaskCenter)  ||  void 0   == =  e ? void 0 : e.getConfig({
    }).then((function(e) {

    return "OK"   == =  e.data.msg  &&  e.data.data ? e.data.data : null
}))
},
t.isTaskLegal = function() {

    var e = HSApp.Util.Url.getQueryStrings().taskcode;
    if (-1  ! ==   Array.from(Object.values(o.TaskCode)).indexOf(e)) return !0;
    return console.error("Task illegal:", e),
    !1
},
t.uploadTask = function(e) {

    NWTK.mtop.TaskCenter.updatetaskstatus({

        data: {

            taskCode: e
        }
})
};
var o = n(372714)
}
