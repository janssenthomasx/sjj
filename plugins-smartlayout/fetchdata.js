/**
 * Module: FetchData
 * Original ID: 308562
 * Exports: TMtopCode, FetchData
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TMtopCode = t.FetchData = void 0;
var a,
i = o(n(684190)),
r = o(n(999944)),
l = o(n(196341)),
s = n(554926),
c = (t.TMtopCode = {

    SUCCESS: "SUCCESS",
    FAIL_BIZ_PARAM_INVALID: "FAIL_BIZ_PARAM_INVALID",
    FAIL_BIZ_NO_BENEFIT: "FAIL_BIZ_NO_BENEFIT",
    FAIL_BIZ_QUEUE_IS_FULL: "FAIL_BIZ_QUEUE_IS_FULL",
    FAIL_BIZ_GREATER_QUEUEABLE_QUANTITY: "FAIL_BIZ_GREATER_QUEUEABLE_QUANTITY",
    FAIL_SYS_HSF_INVOKE_ERROR: "FAIL_SYS_HSF_INVOKE_ERROR",
    FAIL_BIZ_SAVE_AIGC_TASK_FAIL: "FAIL_BIZ_SAVE_AIGC_TASK_FAIL"
}, t.FetchData = function() {

function e() {

    (0, i.default)(this, e)
}
return (0, r.default)(e, null, [{

        key: "renderAIImage",
        value: function(t) {

            return e.handlePromise(NWTK.mtop.SparkPic.submit, t)
        }
}, {

key: "putHouseDataToOss",
value: function(t) {

    var n = HSApp.App.getApp(),
    o = n.designMetadata.get("designId"),
    a = n.designMetadata.get("designVersion");
    return NWTK.mtop.Render.getHouseDataLink({

        data: {

            designId: o,
            designVersion: a
        }
}).then((function(n) {

var o;
if (null  !=  n  &&  null  ! ==   (o = n.data)  &&  void 0  ! ==   o  &&  o.data) {

    var a = n.data.data,
    i = a.exist,
    r = a.houseDataUrl;
    if (!i) {

        var l = r.replace("http://", "https://");
        return e.putDataToOssWithAuthorizedUrl(l, JSON.stringify(t)).then((function() {

            return l
        }))
}
return r
}
}))
}
}, {

key: "putDataToOssWithAuthorizedUrl",
value: function(e, t) {

    if (-1  ! ==   e.indexOf(".json.gzip")) {

        var n = l.default.gzip(t),
        o = new Blob([n], {

            type: "application/json;
            "
        });
    return NWTK.ajax.put(e, o, {

        dataType: void 0,
        processData: !1,
        contentType: "application/octet-stream",
        headers: {

            "Content-Type": "application/octet-stream"
        }
})
}
return NWTK.ajax.put(e, t, {

    dataType: "text"
})
}
}, {

key: "getJSONFromOss",
value: function(e) {

    return fetch(e).then((function(e) {

        return Promise.resolve(e.json())
    })).catch((function() {

    return {
    }
}))
}
}, {

key: "getRoomTypeMappingUrl",
value: function() {

    return "fp"   == =  HSApp.Config.TENANT ? s.roomTypeRelationFPUrl : s.roomTypeRelationUrl
}
}, {

key: "handlePromise",
value: function(e, t) {

    return e({

        data: t
    }).then((function(e) {

    var t = e.data,
    n = void 0   == =  t ? {
    } : t,
o = e.ret,
a = String(null  ==  o ? void 0 : o[0]).toString().split("::");
return "SUCCESS"   == =  a[0] ? n : Promise.reject({

    code: a[0],
    msg: a[1]
})
})).catch((function(e) {

return e  &&  e.code  &&  e.msg ? e : {

    code: "err",
    msg: e
}
}))
}
}])
}());
a = c,
c.getPageInfo = function(e) {

    return a.handlePromise(NWTK.mtop.SparkPic.getPageInfo, e)
},
c.uploadImgToUrl = function(e) {

    return a.handlePromise(NWTK.mtop.SparkPic.getUploadUrl).then((function(t) {

        return NWTK.api.design.uploadImageFileToOssUrl(t.url, NWTK.api.design.dataURItoBlob(e)).then((function() {

            return t.objUrl
        }))
}))
}
}
