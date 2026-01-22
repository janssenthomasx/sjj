/**
 * Module: module_616590
 * Original ID: 616590
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(796219)),
a = i(n(420799)),
r = i(n(751224)),
s = i(n(684190)),
l = i(n(999944)),
c = i(n(304883)),
u = n(46951),
d = n(500992),
p = n(734918),
h = n(422422),
f = n(769980),
g = n(439679),
m = n(606555),
v = i(n(263486)),
y = i(n(957716));
n(772752);
var b = n(59063),
_ = i(n(661355));

function C(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return k(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? k(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var a,
r = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    s = !0,
    a = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw a
}
}
}
}

function k(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}
var x = {

    isBlack: !1,
    type: "normal"
};
t.default = function() {

    return (0, l.default)((function e(t) {

        (0, s.default)(this, e), this.pageHeaderPlugin = void 0, this.metricsPlugin = void 0, this.feedbackEntryModalVisible = !1, this._notificationHandler = void 0, this.module = "", this.webSite = "3d", this.style = Object.assign({
        }, x), this.app = void 0, this.enableIncludeVideoCheckbox = !1, this._signalFeedbackRecordCountNumber = void 0, this._countNumber = void 0, this._queryFeedbackDataHandler = void 0, this._submitFeedbackDataHandler = void 0, this.languageMap = null, this._countNumber = 0
}), [{

    key: "init",
    value: function(e) {

        var t = this;
        this.app = e.app, this._signalFeedbackRecordCountNumber = e.signalFeedbackRecordCountNumber;
        var n = e.dependencies;
        this.pageHeaderPlugin = n[HSFPConstants.PluginType.PageHeader], this.metricsPlugin = n["hsw.plugin.metrics.Plugin"], this.injectToolbar(), this.updateFeedbackRecordCountNumber(), this._notificationHandler = new _.default, this.setFeedbackRecordCountNumber = this.setFeedbackRecordCountNumber.bind(this), "fp"  ! ==   HSApp.Config.TENANT  &&  f.messageCenter.listen("feedback", (function(e) {

            t._notificationHandler.handle(e.state, e.replyContent, t.showFeedbackList.bind(t)), t.setFeedbackRecordCountNumber(e.replyCount)
        })), this.initIpcEvents(), this.submitFeedback = this.submitFeedback.bind(this), this._queryFeedbackDataHandler = new v.default, this._submitFeedbackDataHandler = new y.default, this.initLanguage()
}
}, {

key: "initLanguage",
value: (t = (0, r.default)(o.default.mark((function e() {

    var t;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if ("fp"  ! ==   this.app.appParams.tenant) {

                e.next = 2;
                break
            }
        return t = "".concat(HSApp.Config.RES_BASEPATH, "v2/languages/feedback/").concat(this.app.appParams.locale, ".json"), e.next = 1, NWTK.ajax.get(t, {

            dataType: "json",
            crossDomain: !0
        });
    case 1:
    this.languageMap = e.sent;
    case 2:
    case "end":
    return e.stop()
}
}), e, this)
}))), function() {

return t.apply(this, arguments)
})
}, {

key: "initIpcEvents",
value: function() {

    var e = this;
    window.electron  &&  window.electron.ipcRenderer.on("showCheckbox", (function(t, n) {

        "true"   == =  n  &&  (e.enableIncludeVideoCheckbox = !0), "false"   == =  n  &&  (e.enableIncludeVideoCheckbox = !1)
    }))
}
}, {

key: "entryDataAdapter",
value: function(e, t) {

    var n = this,
    i = t.tpzzModel;
    return e.filter((function(e) {

        return !!e.show
    })).map((function(e) {

    var t = p.feedbackEntryDataTypeMap[e.type],
    o = {

        type: t,
        name: e.name,
        label: e.displayName,
        required: e.required
    };
if ("content"   == =  e.name  &&  Object.assign(o, {

    type: p.BlockTypeEnum.textareaeditBlock,
    maxLen: 300
}), i.tpzzModelNeedUpdate) {

var a = i.name,
r = i.id;
"content"   == =  e.name  &&  Object.assign(o, {

    data: {

        content: "组合模型更新问题，".concat(a, "+").concat(r, "更新未更新，不能用")
    }
}), "extraData.expectedResult"   == =  e.name  &&  a  &&  r  &&  Object.assign(o, {

data: {

    content: "".concat(a, "+").concat(r, "更新后可用")
}
})
}
return t  ! ==   p.BlockTypeEnum.checkboxBlock  &&  t  ! ==   p.BlockTypeEnum.radioBlock  ||  Object.assign(o, {

    maxLen: 3,
    data: e.options  &&  e.options.map((function(e) {

        return {

            value: e.optionCode,
            label: e.optionName
        }
}))  ||  []
}), t   == =  p.BlockTypeEnum.uploadBlock  &&  Object.assign(o, {

maxLen: 3
}), t   == =  p.BlockTypeEnum.multipleCategoryOptions  &&  Object.assign(o, {

data: {

    options: e.options  ||  [],
    type: n.style.type
}
}), o
}))
}
}, {

key: "translateLanguage",
value: function(e) {

    var t = this;
    if (this.languageMap) {

        var n, i = C(e);
        try {

            var o = function() {

                var e, i, o = n.value;
                if (o)
                if (["issueType", "priority"].includes(o.name)) o.label = null   == =  (e = t.languageMap[o.name])  ||  void 0   == =  e ? void 0 : e.displayName, o.data = null  ==  o  ||  null   == =  (i = o.data)  ||  void 0   == =  i ? void 0 : i.map((function(e) {

                    var n;
                    return e.label = (null   == =  (n = t.languageMap)  ||  void 0   == =  n  ||  null   == =  (n = n[o.name])  ||  void 0   == =  n  ||  null   == =  (n = n.options)  ||  void 0   == =  n ? void 0 : n[e.value])  ||  e.label, e
                }));
            else if ("type"   == =  o.name) {

                var a;
                o.label = t.languageMap[o.name], o.data = null  ==  o  ||  null   == =  (a = o.data)  ||  void 0   == =  a ? void 0 : a.map((function(e) {

                    var n;
                    return e.label = (null   == =  (n = t.languageMap)  ||  void 0   == =  n ? void 0 : n[e.value])  ||  e.label, e
                }))
        } else o.label = t.languageMap[o.name]  ||  o.label
};
for (i.s(); !(n = i.n()).done;) o()
} catch (e) {

i.e(e)
} finally {

i.f()
}
}
}
}, {

key: "showFeedbackEntry",
value: function(e) {

    var t = this;
    this.style = null  !=  e  &&  e.style ? Object.assign({
    }, x, e.style) : x, this.module = (null  ==  e ? void 0 : e.module)  ||  "", this.webSite = (null  ==  e ? void 0 : e.webSite)  ||  this.webSite;
var n = e  ||  {
},
i = n.model,
o = n.productType,
r = n.tpzzModelNeedUpdate,
s = void 0  ! ==   r  &&  r,
l = this._queryFeedbackDataHandler.getQueryParamsData({

    module: this.module,
    productType: o,
    model: i
}),
f = l.module,
m = l.env,
v = l.modelObj;
this.module = f, (0, h.getEnvironmentConfig)({

    env: m,
    local: "fp"   == =  HSApp.Config.TENANT ? "en" : "zh"
}).then((function(n) {

var o, r, l;
l = n ? t.entryDataAdapter(n.selectionGroups, {

    tpzzModel: {

        tpzzModelNeedUpdate: s,
        name: null  ==  i ? void 0 : i.name,
        id: null  ==  i ? void 0 : i.id
    }
}) : (0, a.default)(p.feedbackEntryModalData), v.value  &&  l.unshift({

type: p.BlockTypeEnum.textBlock,
name: "extraData.model",
label: ResourceManager.getString("plugin_feedback_model_name"),
data: v
}), l.unshift({

label: ResourceManager.getString("network_detect_network"),
name: "extraData.networkDetectRes",
required: !0,
type: p.BlockTypeEnum.buttonItemBlock,
data: {

    className: (0, g.getModalClass)("feedback-entry-modal", t.style),
    detectToolNetwork: function() {

        return t.metricsPlugin.detectToolNetwork()
    },
languageMap: t.languageMap
}
}), window.electron  &&  l.push({

type: p.BlockTypeEnum.uploadVideoBlock,
name: "extraData.videoUrl",
label: ResourceManager.getString("plugin_feedback_video_attachment"),
data: {

    text: ResourceManager.getString("plugin_feedback_video_hint"),
    disabled: !t.enableIncludeVideoCheckbox
}
}), (null  ==  e  ||  null   == =  (o = e.valueList)  ||  void 0   == =  o ? void 0 : o.length) > 0  &&  (null  ==  e  ||  e.valueList.forEach((function(e) {

l.push({

    type: p.BlockTypeEnum.valueBlock,
    name: e.name,
    data: e.data
})
}))), (null  ==  e  ||  null   == =  (r = e.defaultValueList)  ||  void 0   == =  r ? void 0 : r.length) > 0  &&  (null  ==  e  ||  e.defaultValueList.forEach((function(e) {

l.forEach((function(t) {

    t.name   == =  e.type  &&  (t.defaultValue = e.value)
}))
}))), t.feedbackEntryModalVisible = !0, t.translateLanguage(l), d.Modal.simple({

key: p.feedbackEntryModalName,
title: ResourceManager.getString("plugin_feedback_modal_title"),
className: (0, g.getModalClass)("feedback-entry-modal", t.style),
content: c.default.createElement(b.ThemeContext.Provider, {

    value: t.style.isBlack ? "feedback-black" : "feedback-light"
}, c.default.createElement(u.FeedbackEntry, {

data: l,
onSubmit: t.submitFeedback,
enableNavtoFeedbackList: "normal"   == =  t.style.type,
onNavtoFeedbackList: t.handleNavtoFeedbackList.bind(t),
onClose: t.closeFeedbackEntry.bind(t)
})),
onClose: t.closeFeedbackEntry.bind(t),
enableCheckbox: !1,
showFooter: !1
})
})).catch((function() {

LiveHint.show(ResourceManager.getString("plugin_feedback_config_error"), 3e3, null, {

    status: LiveHint.statusEnum.warning
})
})), (null  ==  e ? void 0 : e.isLog)  &&  this.app.userTrackLogger.push("help.feedbackV2", {

description: "问题反馈",
activeSectionName: "工具栏",
activeSection: HSApp.Util.EventGroupEnum.Toolbar,
clicksRatio: {

    id: "toolbar_help_feedbackV2",
    name: ResourceManager.getString("plugin_feedback_name")
}
})
}
}, {

key: "showFeedbackList",
value: function(e) {

    var t = this;
    this.style = e ? Object.assign({
    }, x, e) : x, Promise.all([this.getStatistics(), this.getFeedbackList(1)]).then((function(e) {

    var n = e[0],
    i = e[1];
    d.Modal.simple({

        key: p.feedbackListModalName,
        title: ResourceManager.getString("plugin_feedback_list_modal_title"),
        className: (0, g.getModalClass)("feedback-list-modal", t.style),
        content: c.default.createElement(b.ThemeContext.Provider, {

            value: t.style.isBlack ? "feedback-black" : "feedback-light"
        }, c.default.createElement(u.FeedbackList, {

        dataSource: i.dataSource,
        total: i.total,
        statistics: n,
        onReadReply: t.onReadReply.bind(t),
        onNavToFeedbackEntry: t.handleNavToFeedbackEntry.bind(t),
        onGetFeedbackList: t.getFeedbackList.bind(t),
        onShowCarousel: t.showCarousel.bind(t)
    })),
onClose: t.closeFeedbackList.bind(t),
enableCheckbox: !1,
showFooter: !1
})
})).catch((function() {

LiveHint.show(ResourceManager.getString("plugin_feedback_list_error"), 3e3, null, {

    status: LiveHint.statusEnum.warning
})
}))
}
}, {

key: "resizeImage",
value: function(e, t, n) {

    return "".concat(e, "?x-oss-process=image/resize, w_").concat(t, ", h_").concat(n, ", m_lfit/quality, Q_100")
}
}, {

key: "showCarousel",
value: function(e) {

    var t = this,
    n = e.map((function(e) {

        return t.resizeImage(e, 860, 442)
    }));
d.Modal.simple({

    key: "feedback-carousel-modal",
    title: "",
    className: (0, g.getModalClass)("feedback-carousel-modal", this.style),
    content: c.default.createElement("div", {

        className: "feedback-carousel-wrapper"
    }, c.default.createElement(m.Carousel, {

    images: n
})),
enableCheckbox: !1,
showFooter: !1
})
}
}, {

key: "handleNavToFeedbackEntry",
value: function() {

    this.closeFeedbackList(), this.feedbackEntryModalVisible  ||  this.showFeedbackEntry()
}
}, {

key: "handleNavtoFeedbackList",
value: function() {

    this.showFeedbackList(this.style)
}
}, {

key: "closeFeedbackEntry",
value: function() {

    d.Modal.close(p.feedbackEntryModalName), this.feedbackEntryModalVisible = !1, this.updateFeedbackRecordCountNumber()
}
}, {

key: "closeFeedbackList",
value: function() {

    d.Modal.close(p.feedbackListModalName), this.updateFeedbackRecordCountNumber()
}
}, {

key: "submitFeedback",
value: (e = (0, r.default)(o.default.mark((function e(t) {

    var n, i = this;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, this._submitFeedbackDataHandler.formDataAdapter({

                formData: t,
                webSite: this.webSite,
                module: this.module
            });
        case 1:
        return n = e.sent, e.abrupt("return", (0, h.createFeedback)(n).then((function() {

            return LiveHint.show(ResourceManager.getString("plugin_feedback_submit_success"), 3e3), i.closeFeedbackEntry(), !0
        })).catch((function() {

        return LiveHint.show(ResourceManager.getString("plugin_feedback_submit_error"), 3e3, null, {

            status: LiveHint.statusEnum.warning
        }), !1
})));
case 2:
case "end":
return e.stop()
}
}), e, this)
}))), function(t) {

return e.apply(this, arguments)
})
}, {

key: "getStatistics",
value: function() {

    return (0, h.getFeedbackStatistics)().then((function(e) {

        if (e) {

            var t = {

                countTotal: ResourceManager.getString("plugin_feedback_count_total"),
                countComplete: ResourceManager.getString("plugin_feedback_count_complete"),
                countSubmit: ResourceManager.getString("plugin_feedback_count_submit"),
                countProcessing: ResourceManager.getString("plugin_feedback_count_processing"),
                countClose: ResourceManager.getString("plugin_feedback_count_close")
            };
        return Object.keys(e).map((function(n) {

            return {

                name: t[n],
                count: e[n]
            }
    }))
}
return []
}))
}
}, {

key: "getFeedbackList",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : p.feedbackListLimit;
    return (0, h.getMyFeedbackList)({

        offset: e,
        limit: t,
        local: "fp"   == =  HSApp.Config.TENANT ? "en" : "zh"
    }).then((function(e) {

    return e  &&  e.items  &&  e.items.length ? {

        dataSource: e.items,
        total: e.total
    } : {

    dataSource: [],
    total: 0
}
}))
}
}, {

key: "onReadReply",
value: function(e) {

    return (0, h.readReport)({

        id: e
    })
}
}, {

key: "injectToolbar",
value: function() {

    var e = this,
    t = this.pageHeaderPlugin.getHelpItem("toolBar_help");
    if ("ezhome"   == =  HSApp.Config.TENANT  ||  "fp"   == =  HSApp.Config.TENANT) {

        t  &&  t.add({

            label: ResourceManager.getString("plugin_feedback_modal_title"),
            name: "toolBar_feedbackv2",
            type: "button",
            order: 500,
            onclick: function() {

                e.showFeedbackEntry({

                    isLog: !0
                })
        }
}), t  &&  t.add({

label: ResourceManager.getString("plugin_feedback_record"),
name: "toolBar_feedback_record",
type: "button",
order: 500,
showNumber: !0,
onclick: function() {

    e.showFeedbackList()
}
});
var n = window.publishVersion ? window.publishVersion : "";
t  &&  t.add({

    label: ResourceManager.getString("toolbar_help_version") + n,
    name: "toolBar_help_version",
    type: "button",
    order: 600,
    enable: !1
})
}
}
}, {

key: "updateFeedbackRecordCountNumber",
value: function() {

    var e = this;
    (0, h.getMyFeedbackReportCount)().then((function(t) {

        e.setFeedbackRecordCountNumber(t)
    }))
}
}, {

key: "setHelpCenterFeedbackRecordData",
value: function(e) {

    var t, n, i = null   == =  (t = (n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.PageHeader)).getHelpItem)  ||  void 0   == =  t ? void 0 : t.call(n, "toolBar_help"),
    o = null  ==  i ? void 0 : i.getChild("toolBar_feedback_record");
    null  ==  o  ||  o.setData(e, !0)
}
}, {

key: "setFeedbackRecordCountNumber",
value: function(e) {

    var t;
    this.setHelpCenterFeedbackRecordData({

        countNumber: e
    }), this._setCountNumber(e), null   == =  (t = this._signalFeedbackRecordCountNumber)  ||  void 0   == =  t  ||  t.dispatch({

    countNumber: e
})
}
}, {

key: "_setCountNumber",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 0;
    this._countNumber = e
}
}, {

key: "getCountNumber",
value: function() {

    return this._countNumber
}
}, {

key: "addHandlingFeedbackEntryDataItem",
value: function(e) {

    var t;
    null   == =  (t = this._queryFeedbackDataHandler)  ||  void 0   == =  t  ||  t.addHandlingFeedbackEntryDataItem(e)
}
}, {

key: "deleteFeedbackEntryDataItem",
value: function(e) {

    var t;
    null   == =  (t = this._queryFeedbackDataHandler)  ||  void 0   == =  t  ||  t.deleteFeedbackEntryDataItem(e)
}
}, {

key: "getHandlingFeedbackEntryDataItem",
value: function() {

    var e;
    return null   == =  (e = this._queryFeedbackDataHandler)  ||  void 0   == =  e ? void 0 : e.getHandlingFeedbackEntryDataItem()
}
}, {

key: "addSubmitDataHandleItem",
value: function(e) {

    var t;
    null   == =  (t = this._submitFeedbackDataHandler)  ||  void 0   == =  t  ||  t.addSubmitDataHandleItem(e)
}
}, {

key: "deleteSubmitDataHandleItem",
value: function(e) {

    var t;
    null   == =  (t = this._submitFeedbackDataHandler)  ||  void 0   == =  t  ||  t.deleteSubmitDataHandleItem(e)
}
}, {

key: "getSubmitDataHandleItem",
value: function() {

    var e;
    return null   == =  (e = this._submitFeedbackDataHandler)  ||  void 0   == =  e ? void 0 : e.getSubmitDataHandleItem()
}
}]);
var e,
t
}()
}
