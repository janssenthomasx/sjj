/**
 * Module: FeedbackForm
 * Original ID: 353695
 * Exports: FeedbackForm
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FeedbackForm = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = i(n(376316)),
u = n(538639),
d = n(368710),
p = n(34581);
n(612286);
var h = n(384111),
f = i(n(782725));

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
var v = ["APARTMENT_DRAW",
    "MODEL_MATERIAL",
    "WHOLE_HOUSE_HARD_OUTFIT",
    "WHOLE_HOUSE_CUSTOM",
    "FREE_STYLE",
    "RENDER_EFFECT",
    "OTHER"],
y = ["APARTMENT_DRAW",
    "MODEL_MATERIAL",
    "RENDER_EFFECT",
    "FREE_STYLE",
    "SUBSCRIPTION",
    "OTHER"],
b = !1,
_ = t.FeedbackForm = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = g(this, t, [e])).checked = void 0,
        n.feedbackType = void 0,
        n.feedbackModule = void 0,
        n.feedbackMessage = void 0,
        n.videoUrl = void 0,
        n.feedbackModuleEnum = void 0,
        n._attachment = void 0,
        n.state = {

            isBtnDisable: !0
        },
    n.checked = !1,
    n.feedbackType = "BUG",
    n.feedbackModule = "",
    n.feedbackMessage = "",
    n.videoUrl = "",
    n.feedbackModuleEnum = {

        APARTMENT_DRAW: [ResourceManager.getString("plugin_feedback_tag_apartment_drawing")],
        MODEL_MATERIAL: [ResourceManager.getString("plugin_feedback_tag_model_material")],
        WHOLE_HOUSE_HARD_OUTFIT: [ResourceManager.getString("plugin_feedback_tag_hard")],
        WHOLE_HOUSE_CUSTOM: [ResourceManager.getString("plugin_feedback_tag_custom")],
        FREE_STYLE: [ResourceManager.getString("plugin_feedback_tag_diy")],
        RENDER_EFFECT: [ResourceManager.getString("plugin_feedback_tag_render")],
        CLIENT_SIDE_PROBLEM: [ResourceManager.getString("plugin_feedback_tag_client")],
        SUBSCRIPTION: [ResourceManager.getString("plugin_feedback_tag_subscription")],
        OTHER: [ResourceManager.getString("plugin_feedback_tag_others")]
    },
n.handleKeyupFeedback = n.handleKeyupFeedback.bind(n),
n.handleSendFeedback = n.handleSendFeedback.bind(n),
n.handleModuleChange = n.handleModuleChange.bind(n),
n.onCheckboxChange = n.onCheckboxChange.bind(n),
n.createCheckbox = n.createCheckbox.bind(n),
n._attachment = null,
n
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "getAttachment",
        value: function() {

            var e, t;
            return this.refs.attachment ? null   == =  (e = this.refs.attachment)  ||  void 0   == =  e  ||  null   == =  (t = e.getFile)  ||  void 0   == =  t ? void 0 : t.call(e) : void 0
        }
}, {

key: "handleSendFeedback",
value: function() {

    var e = this;
    if (this._attachment = this.getAttachment(), window.electron  &&  !0   == =  this.checked) {

        var t = "ClientRecording",
        n = window.electron.ipcRenderer;
        (0, d.showLiveHint)(ResourceManager.getString("plugin_feedback_send_success"), 5e3), n.send(t), n.once(t, (function(t, n) {

            n  &&  (e.videoUrl = n), e.sendFeedback()
        }))
} else(0, d.showLiveHint)(ResourceManager.getString("plugin_feedback_sending"), 5e3, LiveHint.statusEnum.loading), this.sendFeedback();
HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Feedback, "submit_event", {

    sUploadingClipTicked: this.checked
}), this.props.close  &&  this.props.close()
}
}, {

key: "sendFeedback",
value: function() {

    var e = this,
    t = "";
    HSApp.Util.Feedback.collectFeedbackInfo().then((function(n) {

        var i = function() {

            var i = {

                feedbackObject: 10,
                feedbackType: e.feedbackType,
                feedbackModule: e.feedbackModule,
                source: HSApp.Util.Url.getQueryStrings().env  ||  "sjj",
                clientInfo: n,
                problemDescription: e.feedbackMessage.length  >=  1e3 ? e.feedbackMessage.slice(0, 1e3) : e.feedbackMessage,
                imageUrls: [t],
                assetId: (0, h.getAssetId)(),
                replayLink: e.videoUrl
            };
        (0, d.sendFeedback)(i).then((function() {

            e.checked  &&  e.videoUrl  &&  (0, d.showLiveHint)(ResourceManager.getString("plugin_feedback_video_send_success"), 5e3), !e.checked  &&  (0, d.showLiveHint)(ResourceManager.getString("plugin_feedback_send_success"), 5e3)
        })).catch((function() {

        (0, d.showLiveHint)(ResourceManager.getString("plugin_feedback_send_failed"), 5e3)
    }))
};
e._attachment ? (0, d.uploadFileToS3)(e._attachment.dataUrl).then((function(e) {

    t = e, i()
})) : i()
}))
}
}, {

key: "verify",
value: function() {

    ""   == =  this.feedbackModule  ||  ""   == =  this.feedbackMessage ? this.setState({

        isBtnDisable: !0
    }) : this.setState({

    isBtnDisable: !1
})
}
}, {

key: "handleKeyupFeedback",
value: function() {

    this.feedbackMessage = ReactDOM.findDOMNode(this.refs.bodymsg).value, this.verify()
}
}, {

key: "handleModuleChange",
value: function(e) {

    this.feedbackModule = e.target.value, this.verify()
}
}, {

key: "onCheckboxChange",
value: function(e) {

    this.checked = e.target.checked
}
}, {

key: "createCheckbox",
value: function() {

    try {

        if (!window.electron  ||  "fp"   == =  HSApp.Config.TENANT) return null;
        var e = HSApp.Util.Url.getQueryStrings().clientVersion;
        if (!e) return null;
        var t = e.replace(/\./g, ""),
        n = parseInt(t);
        if (n  <=  401  ||  isNaN(n)) return null
    } catch (e) {

    return null
}
return React.createElement("div", {

    className: "form-title form-row"
}, React.createElement("label", {

className: "form-label form-labal-feedback"
}, React.createElement("span", {

className: "label-required"
}), ResourceManager.getString("plugin_feedback_video_attachment")), React.createElement("div", {

className: "form-row-content"
}, React.createElement(u.Checkbox, {

onChange: this.onCheckboxChange,
className: "include-video",
disabled: !b
}, ResourceManager.getString("plugin_feedback_video_hint")), b ? null : React.createElement("div", {

className: "include-video-tips-row-disabled"
}, React.createElement("span", {

className: "include-video-tips-content"
}, "您尚未支持录屏功能，可在客户端右上角"), React.createElement("img", {

className: "include-video-tips-image",
src: f.default
}), React.createElement("span", {

className: "include-video-tips-content"
}, "中开启"))))
}
}, {

key: "render",
value: function() {

    var e = this,
    t = {

        buttonArr: [{

                isChecked: "BUG"   == =  this.feedbackType,
                txt: ResourceManager.getString("plugin_feedback_selector_bug")
            }, {

            isChecked: "SUGGESTION"   == =  this.feedbackType,
            txt: ResourceManager.getString("plugin_feedback_selector_advice")
        }],
onCheck: function(t) {

    e.feedbackType = 0   == =  t ? "BUG" : "SUGGESTION"
}
};
return React.createElement("div", {

    className: "feedbackform noselect"
}, React.createElement("div", {

className: "mainfields"
}, React.createElement("div", {

className: "form-title form-row"
}, React.createElement("label", {

className: "form-label form-labal-feedback"
}, React.createElement("span", {

className: "label-required"
}, "*"), ResourceManager.getString("plugin_feedback_type")), React.createElement("div", {

className: "form-row-content"
}, React.createElement(c.default, {

className: "radio-button-card-wrapper-feedback",
data: t
}))), React.createElement("div", {

className: "form-title form-row"
}, React.createElement("label", {

className: "form-label form-labal-feedback"
}, React.createElement("span", {

className: "label-required"
}, "*"), ResourceManager.getString("plugin_feedback_module")), React.createElement("div", {

className: "form-row-content"
}, React.createElement(u.Radio.Group, {

onChange: this.handleModuleChange,
ref: "usertag"
}, ("fp"   == =  HSApp.Config.TENANT ? y : v).map((function(t) {

return React.createElement(u.Radio.Button, {

    value: t
}, e.feedbackModuleEnum[t])
}))))), React.createElement("div", {

className: "form-title form-row"
}, React.createElement("label", {

className: "form-label form-labal-feedback"
}, React.createElement("span", {

className: "label-required"
}, "*"), ResourceManager.getString("plugin_feedback_describe")), React.createElement("div", {

className: "form-row-content"
}, React.createElement("textarea", {

ref: "bodymsg",
onKeyUp: this.handleKeyupFeedback,
style: {

    width: 316,
    height: 80,
    padding: "12px 18px"
},
placeholder: ResourceManager.getString("plugin_feedback_text_placeholder")
}))), React.createElement("div", {

className: "form-title form-row"
}, React.createElement("label", {

className: "form-label form-labal-feedback"
}, React.createElement("span", {

className: "label-required"
}), ResourceManager.getString("plugin_feedback_attachment")), React.createElement("div", {

className: "form-row-content"
}, React.createElement(p.AttachmentForm, {

ref: "attachment"
})))), "fp"  ! ==   HSApp.Config.TENANT ? React.createElement("div", {

className: "join"
}, React.createElement("i", {

className: "dingding"
}), React.createElement("div", {

style: {

    "line-height": "14px"
}
}, ResourceManager.getString("plugin_feedback_join_communication_group"))) : React.createElement("div", {

className: "feedback-form-link-wrapper"
}, React.createElement("a", {

className: "feedback-form-link",
href: "".concat(HSApp.PartnerConfig.USERCENTER_URL, "/learn-help"),
target: "_blank"
}, "Find an answer or start a discussion in Homestyler community.")), this.createCheckbox(), React.createElement("div", {

className: "actionbuttons"
}, React.createElement("button", {

type: "button",
onClick: this.handleSendFeedback,
className: "btn btn-primary sendfeedback",
disabled: this.state.isBtnDisable ? "disabled" : ""
}, ResourceManager.getString("plugin_feedback_send"))))
}
}])
}(React.Component);
(_.propTypes = void 0, window.electron)  &&  window.electron.ipcRenderer.on("showCheckbox", (function(e, t) {

    "true"   == =  t  &&  (b = !0), "false"   == =  t  &&  (b = !1)
}))
}
