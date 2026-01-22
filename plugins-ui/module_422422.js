/**
 * Module: module_422422
 * Original ID: 422422
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.createFeedback = function(e) {

    return s(NWTK.mtop.NewFeedback.create({

        data: e
    }))
},
t.getEnvironmentConfig = function(e) {

    return s(NWTK.mtop.NewFeedback.getEnvironmentConfig({

        data: e
    })).then((function(e) {

    var t, n;
    return null  ==  e  ||  null   == =  (t = e.selectionGroups)  ||  void 0   == =  t  ||  null   == =  (n = t.sort)  ||  void 0   == =  n  ||  n.call(t, (function(e, t) {

        return e.sort - t.sort
    })), e
}))
},
t.getFeedbackStatistics = function() {

    return s(NWTK.mtop.NewFeedback.getFeedbackStatistics())
},
t.getMyFeedbackList = function(e) {

    return s(NWTK.mtop.NewFeedback.getMyFeedbackList({

        data: e
    })).then((function(e) {

    return r(r({
    }, e), {
}, {

items: e.items.map((function(e) {

    return r(r({
    }, e), {
}, {

hasUnreadReply: "UNREAD"   == =  e.replyState  ||  "UNANSWERED"   == =  e.replyState,
extraData: JSON.parse(e.extraData),
type: e.type.map((function(e) {

    return e.name
}))
})
}))
})
}))
},
t.getMyFeedbackReportCount = function() {

    return s(NWTK.mtop.NewFeedback.getMyFeedbackReportCount()).then((function(e) {

        return e.count
    }))
},
t.getWebsocketToken = function() {

    return s(NWTK.mtop.NewFeedback.getWebsocketToken())
},
t.readReport = function(e) {

    return s(NWTK.mtop.NewFeedback.readReport({

        data: e
    })).then((function(e) {

    var t;
    return null  ==  e  ||  null   == =  (t = e.reply)  ||  void 0   == =  t  ||  t.sort((function(e, t) {

        return t.replyDate - e.replyDate
    })), e
}))
},
t.uploadFileToS3 = function(e) {

    return HSApp.Io.Request.Design.uploadFile(e)
};
var o = i(n(797560));

function a(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function r(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? a(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : a(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function s(e) {

    return e.then((function(e) {

        return e  &&  e.ret  &&  e.ret[0].includes("SUCCESS") ? Promise.resolve(null  ==  e ? void 0 : e.data) : Promise.reject(e)
    }))
}
}
