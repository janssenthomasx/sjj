/**
 * Module: Action
 * Original ID: 88305
 * Exports: ENUM_CODE, Action
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ENUM_CODE = t.Action = void 0;
var a,
i = o(n(797560)),
r = o(n(684190)),
l = o(n(999944)),
s = n(538639),
c = n(500992),
u = n(634988),
d = n(869979),
p = n(951679),
g = n(175784),
m = o(n(208799));

function h(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var o = Object.getOwnPropertySymbols(e);
        t  &&  (o = o.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, o)
}
return n
}
n(660982);
var f = t.ENUM_CODE = function(e) {

    return e.Success = "1000",
    e.PartSuccess = "1001",
    e.Failed = "1002",
    e
}({
}),
v = t.Action = function() {

    function e() {

        (0, r.default)(this, e)
    }
return (0, l.default)(e, null, [{

        key: "refreshTasks",
        value: function(t) {

            var n = t.filter((function(e) {

                var t = e.bizStatus;
                return t   == =  u.TaskBizStatusCode.PENDING  ||  t   == =  u.TaskBizStatusCode.DISPATCHED
            })).map((function(e) {

            return e.taskId
        }));
    if (0  ! ==   n.length) {

        var o = new Map;
        return t.forEach((function(e) {

            return o.set(e.taskId, e)
        })), e.fetchAllTaskImage({

        taskIdList: n.join(", "),
        offset: 0,
        limit: n.length
    }).then((function(e) {

    var t;
    return null   == =  (t = e.taskList)  ||  void 0   == =  t  ||  t.forEach((function(e) {

        var t = e.taskId,
        n = e.bizStatus;
        o.set(t, Object.assign(o.get(t), e)), n   == =  u.TaskBizStatusCode.SUBFAILED  &&  LiveHint.show(ResourceManager.getString("plugin_spark_pic_sub_failure"), 3e3, null, {

            status: LiveHint.statusEnum.warning,
            canclose: !0
        })
})), Array.from(o.values())
}))
}
return Promise.resolve([])
}
}, {

key: "refreshJobs",
value: function(t) {

    var n = t.filter((function(e) {

        var t = e.processStatus;
        return t  ! ==   u.RenderJobStatusCode.SUCCESS  &&  t  ! ==   u.RenderJobStatusCode.FAILED  &&  t  ! ==   u.RenderJobStatusCode.NOPERMISSION
    })).map((function(e) {

    return e.subTaskId
}));
if (0  ! ==   n.length) {

    var o = new Map;
    return t.forEach((function(e) {

        return o.set(e.subTaskId, e)
    })), e.fetchAllImage({

    subTaskIdList: n.join(", "),
    offset: 0,
    limit: n.length
}).then((function(e) {

return e.forEach((function(e) {

    var t = e.subTaskId;
    o.set(t, Object.assign(o.get(t), e))
})), Array.from(o.values())
}))
}
return Promise.resolve([])
}
}, {

key: "batchDownload",
value: function(e, t, n, o) {

    var a = this;
    return 1   == =  e.length ? this.downloadImage(e[0]) : e.length > 50 ? this.showDownloadLimit() : (0, d.batchDownloadSubmit)({

        mode: o,
        targetIds: t,
        designName: n
    }).then((function(e) {

    return a.refreshBatchDownload(e.processId)
})).catch((function(e) {

return e
}))
}
}, {

key: "downloadImage",
value: function(e) {

    HSApp.App.getApp().userTrackLogger.push(u.userTrackId, {

        description: "下载图册",
        group: HSFPConstants.LogGroupTypes.SparkPicAlbum,
        param: {

            subTaskId: e.subTaskId
        }
}, {
});
var t = e.imageUrl,
n = -1   == =  t.indexOf("http") ? "https:".concat(t) : t;
return n = HSApp.Util.Url.addParam(n, "temp", Math.random()), window.fetch(n).then((function(e) {

    return e.blob()
})).then((function(t) {

var n = HSApp.App.getApp().designMetadata.get("designName"),
o = "".concat(n, "_").concat(e.imageName);
return saveAs(t, "".concat(o, ".jpeg")), !0
}))
}
}, {

key: "downloadZip",
value: function(e) {

    var t = -1   == =  e.indexOf("http") ? "https:".concat(e) : e;
    t = HSApp.Util.Url.addParam(t, "temp", Math.random());
    var n = "spark-pic-image-batch-download",
    o = document.querySelector("#".concat(n));
    return o ? o.src = t : ((o = document.createElement("iframe")).id = n, o.style.display = "none", o.src = t, document.body.appendChild(o)), !0
}
}, {

key: "markImage",
value: function(e) {

    var t = e.marker ? 0 : 1;
    (0, d.markImage)({

        marker: t,
        subTaskId: e.subTaskId
    })
}
}, {

key: "showShareModal",
value: function(e) {

    var t = this.getShareData(e);
    s.Modal.confirm({

        title: ResourceManager.getString("plugin_pano_editor_share"),
        className: "spark-pic-modal spark-pic-share",
        okText: ResourceManager.getString("project_dnstool_delete"),
        cancelText: ResourceManager.getString("cancel"),
        content: React.createElement(p.ShareRenderImagePopup, {

            bindedShareImageInfo: t
        }),
    closeIcon: React.createElement(c.IconfontView, {

        showType: "hs_xian_guanbi",
        customStyle: {

            fontSize: "20px"
        }
}),
centered: !0,
zIndex: 1005,
icon: null,
closable: !0
})
}
}, {

key: "isMemberGrade",
value: function() {

    var e, t;
    return [HSFPConstants.GlobalMemberType.Pro, HSFPConstants.GlobalMemberType.Master].includes(adskUser.memberInfo.memberType)  ||  !(null   == =  (e = adskUser)  ||  void 0   == =  e  ||  !e.isEnterprise  ||  null   == =  (t = adskUser)  ||  void 0   == =  t  ||  null   == =  (t = t.memberInfo)  ||  void 0   == =  t  ||  !t.validMember)  ||  adskUser.memberInfo.stylerMember
}
}, {

key: "getShareData",
value: function(e) {

    var t = HSApp.App.getApp().designMetadata.get("designName"),
    n = adskUser.name,
    o = e.imageUrl,
    a = {

        title: "3D全屋漫游图_%title",
        descriptionPano: "设计家，设计改变生活。www.shejijia.com",
        weiboDescriptionPano: "我在#居然设计家#发现一个设计，这样的设计你肯定没见过。《%title》来自：%author，点击查看更多：@居然设计家",
        shareImageTitle: "我在#居然设计家#发现一个设计，你肯定没见过。《%title》来自：%author"
    },
i = a.descriptionPano,
r = i,
l = a.shareImageTitle.replace("%author", n).replace("%title", t);
return {

    url: o,
    shareData: {

        qzone: this.getShareUrl({

            url: o,
            title: l,
            description: i,
            summary: r,
            image: o,
            site: "qzone"
        }),
    qq: this.getShareUrl({

        url: o,
        title: l,
        description: i,
        summary: r,
        image: o,
        site: "qq"
    }),
weibo: this.getShareUrl({

    url: o,
    title: l,
    description: i,
    summary: r,
    image: o,
    site: "weibo"
})
}
}
}
}, {

key: "getShareUrl",
value: function(e) {

    var t = u.SHARE_URL[e.site].params,
    n = {
    };
return Object.keys(e).forEach((function(o) {

    o  &&  "site"  ! ==   o  &&  t[o]  &&  (n[t[o]] = e[o])
})), "weibo"   == =  t.site  &&  (n.appkey = u.WEIBO_APPKEY), "".concat(u.SHARE_URL[e.site].url, "?").concat(m.default.stringify(n))
}
}])
}();
a = v,
v.fetchLastTaskImage = function() {

    var e = HSApp.App.getApp().designMetadata.get("designId");
    return e ? (0, d.fetchImageByTask)({

        latestOneFlag: !0,
        designId: e
    }).then((function(e) {

    return e  &&  e.taskList  &&  Array.isArray(e.taskList) ? e.taskList : []
})) : Promise.resolve([])
},
v.fetchAllTaskImage = function(e) {

    var t = e.taskIdList,
    n = e.offset,
    o = e.limit,
    a = HSApp.App.getApp().designMetadata.get("designId");
    return a ? (0, d.fetchImageByTask)({

        designId: a,
        taskIdList: t,
        offset: n,
        limit: o
    }) : Promise.resolve({

    taskList: [],
    total: 0
})
},
v.fetchAllImage = function(e, t) {

    var n = HSApp.App.getApp().designMetadata.get("designId");
    return n ? (Object.assign(e, {

        designId: n
    }), (0, d.fetchAllImage)(e).then((function(e) {

    return t ? e : e  &&  e.items  &&  Array.isArray(e.items) ? e.items : []
})).catch((function(e) {

return console.error(e), []
}))) : Promise.resolve([])
},
v.updateTaskInfo = function(e) {

    return (0, d.updateTaskInfo)(e)
},
v.getTotal = function() {

    var e = HSApp.App.getApp().designMetadata.get("designId");
    return (0, d.getTotal)({

        designId: e
    })
},
v.getCouponNum = function() {

    return (0, d.getCouponNum)().then((function(e) {

        var t;
        return {

            totalNum: e.proportionList[0].resolutionRatioList[0].privilegeCount,
            imgCountList: e.imageCountList  ||  [],
            imgCountAuthList: (null   == =  (t = e.optionAuth)  ||  void 0   == =  t ? void 0 : t.imageCount)  ||  []
        }
})).catch((function(e) {

return console.error(e), {

    totalNum: 0,
    imgCountList: [],
    imgCountAuthList: []
}
}))
},
v.viewBrowser = function() {

    HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.SparkPicImage).openImageList()
},
v.viewedImage = function(e, t) {

    var n = {
    };
void 0  ! ==   e  &&  (n.subTaskId = e),
void 0  ! ==   t  &&  (n.taskId = t),
(0, d.viewImage)(n)
},
v.deleteFailedRender = function(e) {

    (0, d.deleteImage)(e)
},
v.deleteRender = function(e, t) {

    var n = ResourceManager.getString("plugin_spark_pic_delete_image");
    s.Modal.confirm({

        title: ResourceManager.getString("project_dnstool_delete"),
        className: "spark-pic-modal",
        okText: ResourceManager.getString("project_dnstool_delete"),
        cancelText: ResourceManager.getString("cancel"),
        centered: !0,
        zIndex: 1005,
        content: n,
        icon: null,
        closable: !0,
        closeIcon: React.createElement(c.IconfontView, {

            showType: "hs_xian_guanbi"
        }),
    onOk: function() {

        (0, d.deleteImage)({

            subTaskIds: e.subTaskId
        }).then((function() {

        t(e)
    }))
}
})
},
v.deleteTask = function(e, t) {

    var n = ResourceManager.getString("plugin_spark_pic_delete_task");
    s.Modal.confirm({

        title: ResourceManager.getString("project_dnstool_delete"),
        className: "spark-pic-modal",
        okText: ResourceManager.getString("project_dnstool_delete"),
        cancelText: ResourceManager.getString("cancel"),
        centered: !0,
        zIndex: 1005,
        content: n,
        icon: null,
        closable: !0,
        closeIcon: React.createElement(c.IconfontView, {

            showType: "hs_xian_guanbi"
        }),
    onOk: function() {

        (0, d.deleteImage)({

            taskIds: e.taskId
        }).then((function() {

        t(e)
    }))
}
})
},
v.batchDownloadSubTasks = function(e) {

    var t = e.map((function(e) {

        return e.subTaskId
    })).join(", ");
HSApp.App.getApp().userTrackLogger.push(u.userTrackId, {

    description: "下载图册",
    group: HSFPConstants.LogGroupTypes.SparkPicAlbum,
    param: {

        subTaskIds: t
    }
}, {
});
var n = HSApp.App.getApp().designMetadata.get("designName");
return a.batchDownload(e, t, n, 2)
},
v.batchDownloadTask = function(e) {

    HSApp.App.getApp().userTrackLogger.push(u.userTrackId, {

        description: "下载图册",
        group: HSFPConstants.LogGroupTypes.SparkPicAlbum,
        param: {

            taskId: e.taskId
        }
}, {
});
var t = HSApp.App.getApp().designMetadata.get("designName");
return a.batchDownload(e.imageResultList, "".concat(e.taskId), t, 1)
},
v.showDownloadLimit = function() {

    return LiveHint.show(ResourceManager.getString("plugin_spark_pic_download_limit"), 2e3, (function() {

        LiveHint.hide()
    }), {

    canclose: !0
}),
Promise.resolve(!0)
},
v.timeId = 0,
v.refreshBatchDownload = function(e) {

    return new Promise((function(t, n) {

        a.timeId = setInterval((function() {

            (0, d.batchDownloadRequest)({

                processId: e
            }).then((function(e) {

            var n = e.model,
            o = n.taskStatus,
            i = n.resultUrl;
            0  ! ==   o  &&  (clearInterval(a.timeId), 1   == =  o  &&  t(a.downloadZip(i)))
        })).catch((function(e) {

        return n(e)
    }))
}), 1e3)
}))
},
v.showFeedBackEntry = function(e) {

    HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Feedback).showFeedbackEntry({

        style: {

            isBlack: !0,
            type: "small"
        },
    module: "spark-pic-image",
    valueList: [{

            name: "extraData.extensionField",
            data: function() {

                return e
            }
    }],
isLog: !0
})
},
v.deleteRenders = function(e, t) {

    var n = ResourceManager.getString("plugin_spark_pic_delete_images");
    s.Modal.confirm({

        title: ResourceManager.getString("project_dnstool_delete"),
        className: "antd-modal-api-overwrap-dark image-browser-lite-popup-wrap-dark",
        okText: ResourceManager.getString("project_dnstool_delete"),
        cancelText: ResourceManager.getString("cancel"),
        centered: !0,
        zIndex: 1005,
        content: n,
        icon: null,
        closable: !0,
        closeIcon: React.createElement(c.IconfontView, {

            showType: "hs_xian_guanbi"
        }),
    onOk: function() {

        var n = e.map((function(e) {

            return (0, d.deleteImage)({

                subTaskIds: "".concat(e.subTaskId)
            })
    }));
Promise.all(n).then((function() {

    t  &&  t()
}))
}
})
},
v.submitByImage = function(e, t, n) {

    var o = (null  ==  t ? void 0 : t.imageResultList.length)  ||  1;
    return s.Modal.confirm({

        title: ResourceManager.getString("plugin_spark_pic_select_num"),
        className: "antd-modal-api-overwrap-dark image-browser-lite-popup-wrap-dark",
        okText: ResourceManager.getString("confirm"),
        cancelText: ResourceManager.getString("cancel"),
        centered: !0,
        zIndex: 1005,
        content: React.createElement(g.SelectImageNumContent, {

            defaultNum: o,
            onClick: function(e) {

                o = e
            },
        getCouponNum: a.getCouponNum
    }),
icon: null,
closable: !0,
closeIcon: React.createElement(c.IconfontView, {

    showType: "hs_xian_guanbi"
}),
onOk: function() {

    (0, d.submitBySubTask)({

        subTaskId: "".concat(e.subTaskId),
        imageCount: o
    }).then((function(e) {

    null  ==  n  ||  n(e)
})).catch((function(e) {

var t;
"FAIL_BIZ_NO_BENEFIT"   == =  ((null   == =  (t = e[0])  ||  void 0   == =  t ? void 0 : t.split("::"))  ||  ["UNKNOWN_ERROR", "unknown_error"])[0]  &&  LiveHint.show(ResourceManager.getString("plugin_spark_pic_image_no_coupon"), 3e3, null, {

    status: LiveHint.statusEnum.warning,
    canclose: !0
})
}))
}
})
},
v.reSubmitTask = function(e, t) {

    var n = e.imageResultList.length;
    return s.Modal.confirm({

        title: ResourceManager.getString("plugin_spark_pic_select_num"),
        className: "antd-modal-api-overwrap-dark image-browser-lite-popup-wrap-dark",
        okText: ResourceManager.getString("confirm"),
        cancelText: ResourceManager.getString("cancel"),
        centered: !0,
        zIndex: 1005,
        content: React.createElement(g.SelectImageNumContent, {

            defaultNum: n,
            onClick: function(e) {

                n = e
            },
        getCouponNum: a.getCouponNum
    }),
icon: null,
closable: !0,
closeIcon: React.createElement(c.IconfontView, {

    showType: "hs_xian_guanbi"
}),
onOk: function() {

    (0, d.reSubmit)({

        taskId: "".concat(e.taskId),
        imageCount: n
    }).then((function() {

    null  ==  t  ||  t()
})).catch((function(e) {

var t;
"FAIL_BIZ_NO_BENEFIT"   == =  ((null   == =  (t = e[0])  ||  void 0   == =  t ? void 0 : t.split("::"))  ||  ["UNKNOWN_ERROR", "unknown_error"])[0]  &&  LiveHint.show(ResourceManager.getString("plugin_spark_pic_image_no_coupon"), 3e3, null, {

    status: LiveHint.statusEnum.warning,
    canclose: !0
})
}))
}
})
},
v.upgradeResolution = function(e) {

    return HSApp.App.getApp().userTrackLogger.push(u.userTrackId, {

        description: "升级分辨率",
        group: HSFPConstants.LogGroupTypes.SparkPicAlbum,
        param: {

            subTaskId: e.subTaskId
        }
}, {
}),
(0, d.upgradeResolution)({

    subTaskIdsStr: e.subTaskId
}).catch((function(e) {

var t;
"FAIL_BIZ_NO_BENEFIT"   == =  ((null   == =  (t = e.ret[0])  ||  void 0   == =  t ? void 0 : t.split("::"))  ||  ["UNKNOWN_ERROR", "unknown_error"])[0]  &&  LiveHint.show(ResourceManager.getString("plugin_spark_pic_image_no_coupon"), 3e3, null, {

    status: LiveHint.statusEnum.warning,
    canclose: !0
})
}))
},
v.removeWatermark = function(e, t) {

    var n = [],
    o = 0,
    a = 0;
    return e.forEach((function(e) {

        e.allowRemoveWatermark  &&  e.includeWatermark  &&  n.push(e.subTaskId), e.includeWatermark  ||  o++, e.allowRemoveWatermark  ||  a++
    })),
o   == =  e.length ? Promise.resolve({

    code: f.Failed,
    msg: "plugin_spark_pic_img_no_watermark"
}) : a   == =  e.length ? Promise.resolve({

code: f.Failed,
msg: "plugin_spark_pic_remove_watermark_not_support"
}) : (HSApp.App.getApp().userTrackLogger.push(u.userTrackId, {

description: "去水印",
group: HSFPConstants.LogGroupTypes.SparkPicAlbum,
param: {

    subTaskIds: n,
    source: t
}
}, {
}), (0, d.removeWatermark)({

subTaskIds: n
}).then((function(t) {

var n = t.sucNum,
o = function(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? h(Object(n), !0).forEach((function(t) {

        (0, i.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : h(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}({

code: f.Success,
msg: "plugin_spark_pic_remove_watermark_success"
}, t);
return e.length > n  &&  a > 0  &&  (o.code = f.PartSuccess, o.msg = "plugin_spark_pic_remove_watermark_support_success"), o
})).catch((function(e) {

return {

    code: f.Failed,
    msg: "plugin_spark_pic_remove_watermark_failed"
}
})))
}
}
