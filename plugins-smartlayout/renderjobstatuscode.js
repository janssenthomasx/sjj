/**
 * Module: RenderJobStatusCode
 * Original ID: 634988
 * Exports: WEIBO_APPKEY, TaskBizStatusCode, SHARE_URL, RenderJobStatusCode
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.userTrackId = t.rootDivId = t.WEIBO_APPKEY = t.TaskBizStatusCode = t.SHARE_URL = t.RenderJobStatusCode = void 0;
t.rootDivId = "spark_pic_image_root",
t.userTrackId = "album.SparkPic",
t.RenderJobStatusCode = function(e) {

    return e[e.PENDING = 0] = "PENDING",
    e[e.DISPATCHED = 1] = "DISPATCHED",
    e[e.SUCCESS = 2] = "SUCCESS",
    e[e.FAILED = 3] = "FAILED",
    e[e.NOPERMISSION = 4] = "NOPERMISSION",
    e[e.SUBMITING = -1] = "SUBMITING",
    e[e.SUBMITFAILURE = 500] = "SUBMITFAILURE",
    e[e.SUBMITNETWORKFAIL = 501] = "SUBMITNETWORKFAIL",
    e
}({
}),
t.TaskBizStatusCode = function(e) {

    return e[e.PENDING = 0] = "PENDING",
    e[e.DISPATCHED = 1] = "DISPATCHED",
    e[e.SUCCESS = 2] = "SUCCESS",
    e[e.SUBFAILED = 9] = "SUBFAILED",
    e[e.FAILED = 10] = "FAILED",
    e
}({
}),
t.SHARE_URL = {

    qzone: {

        url: "https://sns.qzone.qq.com/cgi-bin/qzshare/cgi_qzshare_onekey",
        params: {

            url: "url",
            title: "title",
            summary: "summary",
            image: "pics",
            description: "desc"
        }
},
qq: {

    url: "https://connect.qq.com/widget/shareqq/index.html",
    params: {

        url: "url",
        title: "title",
        summary: "summary",
        image: "pics"
    }
},
weibo: {

    url: "https://service.weibo.com/share/share.php",
    params: {

        url: "url",
        title: "title",
        summary: "summary",
        image: "pic"
    }
}
},
t.WEIBO_APPKEY = 1980978009
}
