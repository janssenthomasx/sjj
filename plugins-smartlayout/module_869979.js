/**
 * Module: module_869979
 * Original ID: 869979
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.viewImage = t.upgradeResolution = t.updateTaskInfo = t.submitBySubTask = t.removeWatermark = t.reSubmit = t.markImage = t.handlePromise = t.getTotal = t.getCouponNum = t.fetchImageByTask = t.fetchAllImage = t.deleteImage = t.batchDownloadSubmit = t.batchDownloadRequest = void 0;
t.fetchImageByTask = function(e) {

    return n(NWTK.mtop.SparkPic.getImageByTask, e)
},
t.fetchAllImage = function(e) {

    return n(NWTK.mtop.SparkPic.getAllImageList, e)
},
t.deleteImage = function(e) {

    return n(NWTK.mtop.SparkPic.deleteImage, e)
},
t.markImage = function(e) {

    return n(NWTK.mtop.SparkPic.markImage, e)
},
t.viewImage = function(e) {

    return n(NWTK.mtop.SparkPic.viewImage, e)
},
t.updateTaskInfo = function(e) {

    return n(NWTK.mtop.SparkPic.updateTaskInfo, e)
},
t.getTotal = function(e) {

    return n(NWTK.mtop.SparkPic.getTotal, e)
},
t.getCouponNum = function() {

    return n(NWTK.mtop.SparkPic.getPageInfo, {
    })
},
t.submitBySubTask = function(e) {

    return n(NWTK.mtop.SparkPic.submitBySubTask, e)
},
t.reSubmit = function(e) {

    return n(NWTK.mtop.SparkPic.reSubmit, e)
},
t.batchDownloadSubmit = function(e) {

    return n(NWTK.mtop.SparkPic.batchDownloadSubmit, e)
},
t.batchDownloadRequest = function(e) {

    return n(NWTK.mtop.SparkPic.batchDownloadRequest, e)
},
t.upgradeResolution = function(e) {

    return n(NWTK.mtop.SparkPic.upgradeResolution, e)
},
t.removeWatermark = function(e) {

    return n(NWTK.mtop.SparkPic.removeWatermark, e)
};
var n = t.handlePromise = function(e, t) {

    return e({

        data: t
    }).then((function(e) {

    var t, n = e.data;
    return null  !=  e  &&  null  ! ==   (t = e.ret)  &&  void 0  ! ==   t  &&  null  ! ==   (t = t[0])  &&  void 0  ! ==   t  &&  t.includes("SUCCESS")  &&  n ? n : Promise.reject(e)
}))
}
}
