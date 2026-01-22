/**
 * Module: module_94440
 * Original ID: 94440
 */

(e, t, r) => {

    "use strict";
    var n = r(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.addComment = function(e) {

    return i.default.sendMtop({

        url: o.mtopConfig.addComment.url,
        method: "post",
        data: e,
        requestOptions: {

            processEmoji: !0
        },
    opts: {

        needLogin: !0
    }
})
},
t.getCommentInfo = function(e) {

    return i.default.sendMtop({

        url: o.mtopConfig.queryComment.url,
        data: e
    })
},
t.getCommentList = function(e) {

    return i.default.sendMtop({

        url: o.mtopConfig.queryCommentList.url,
        data: e
    })
},
t.getReplyByComment = function(e) {

    return i.default.sendMtop({

        url: o.mtopConfig.queryCommentReplyList.url,
        data: e
    })
},
t.getSystemConfig = function(e) {

    return i.default.sendMtop({

        url: o.mtopConfig.querySystemConfig.url,
        data: e
    })
},
t.likeClick = function(e) {

    return i.default.sendMtop({

        url: o.mtopConfig.likeClick.url,
        data: e,
        opts: {

            needLogin: !0
        }
})
},
t.modifiedComment = function(e) {

    return i.default.sendMtop({

        url: o.mtopConfig.modifiedComment.url,
        data: e,
        opts: {

            needLogin: !0
        }
})
},
t.queryHomeSeekComment = function(e) {

    return i.default.sendMtop({

        url: "mtop.homestyler.global.mobile.homeseek.batchgetreply",
        data: {

            query: JSON.stringify(e)
        }
})
},
t.reportComment = function(e) {

    return i.default.sendMtop({

        url: "mtop.homestyler.global.mobile.app.report",
        method: "post",
        data: e,
        opts: {

            needLogin: !0
        }
})
},
t.submitContentCheck = function(e) {

    return i.default.sendMtop({

        url: o.mtopConfig.submitContentCheck.url,
        data: {

            url: e
        },
    opts: {

        needLogin: !0
    }
})
},
t.translateComment = function(e) {

    return i.default.sendMtop({

        url: "mtop.homestyler.global.mobile.app.content.translate",
        data: e
    })
},
t.translateCommentBatch = function(e) {

    return i.default.sendMtop({

        url: "mtop.homestyler.global.mobile.app.content.translate.batch",
        data: e
    })
};
var i = n(r(141285)),
o = r(810710)
}
