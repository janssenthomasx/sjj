/**
 * Module: module_681905
 * Original ID: 681905
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(304883)),
u = a(n(685570)),
p = a(n(125935)),
d = a(n(434014)),
g = (a(n(946011)), a(n(251813))),
f = (a(n(124679)), a(n(851521))),
m = a(n(808083));
n(727296);
var h = a(n(307994)),
y = a(n(604234)),
v = a(n(796709));

function C(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, _() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function _() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (_ = function() {

    return !!e
})()
}
var S = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = C(this, t, [e])).state = {

            pictures: [],
            form_name: "",
            form_describe: "",
            form_connect: "",
            upload_picture_fail_size_large: !1,
            upload_picture_fail_type_error: !1
        },
    n.count = 0,
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "closePanel",
        value: function() {

            var e = document.querySelector("#catalog_popup_panel_collection");
            ReactDOM.unmountComponentAtNode(e), $("#catalog_popup_panel_collection").addClass("hide")
        }
}, {

key: "addPicture",
value: function() {

    var e = this,
    t = this.state.pictures;
    h.default.openFile().then((function(n) {

        for (var a, o, i, r = function() {

            if (t.length  >=  6) return {

                v: void 0
            };
        if ((a = n[l])  &&  a.size / 1048576 > 5) return {

            v: Promise.reject({

                errMsg: "upload_picture_fail_size_large",
                isInValid: !0
            })
    };
if (o = /jpeg|jpg|png/, a  &&  !o.test(a.type)) return {

    v: Promise.reject({

        errMsg: "upload_picture_fail_type_error",
        isInValid: !0
    })
};
var i = {

    loading: !0,
    url: v.default,
    id: e.count++
};
t.push(i), e.setState({

    pictures: t,
    upload_picture_fail_size_large: !1,
    upload_picture_fail_type_error: !1
}), e.loadPicture(a).then((function(n) {

i.loading = !1, i.url = n, e.setState({

    pictures: t
})
}))
}, l = 0; l < n.length; l++)
if (i = r()) return i.v
})).catch((function() {

"upload_picture_fail_size_large"  ! ==   msg.errMsg ? "upload_picture_fail_type_error"  ! ==   msg.errMsg  ||  e.setState({

    pictures: t,
    upload_picture_fail_type_error: !0
}) : e.setState({

pictures: t,
upload_picture_fail_size_large: !0
})
}))
}
}, {

key: "loadPicture",
value: function(e) {

    return NWTK.api.design.uploadReportFile(e, {

        headers: {

            acl: "public-read",
            "content-type": e.type
        },
    contentType: e.type
}).then((function(e) {

return e.split("?")[0]
}))
}
}, {

key: "deletePicture",
value: function(e, t) {

    var n = this.state.pictures;
    n = n.filter((function(t) {

        return t.id  ! ==   e
    })), this.setState({

    pictures: n
})
}
}, {

key: "onSubmit",
value: function() {

    var e = this;
    HSApp.Util.Feedback.collectFeedbackInfo().then((function(t) {

        var n = e.state.pictures.filter((function(e) {

            return !e.error  &&  !e.loading
        })).reduce((function(e, t) {

        return e.push(t.url), e
    }), []);
return {

    clientInfo: t,
    source: HSApp.Util.Url.getQueryStrings().env  ||  "sjj",
    description: e.state.form_describe,
    imageUrls: n,
    modelName: e.state.form_name
}
})).then((function(t) {

h.default.addApplyData(t).then((function() {

    var e = ResourceManager.getString("model_apply_submit_success");
    LiveHint.show(e, 5e3, void 0, {

        status: LiveHint.statusEnum.completed
    })
})).catch((function(e) {

console.error(e);
var t = ResourceManager.getString("model_apply_submit_fail");
LiveHint.show(t, 3e3, null, {

    status: LiveHint.statusEnum.warning,
    canclose: !0
});
var n = "Category plugin: model apply submit fail";
HSApp.App.getApp().errorLogger.push(n, {

    errorStack: new Error(n),
    description: n,
    errorInfo: {

        info: e,
        path: {

            file: "homestyler-tools-web/web/plugin/catalogpopup/modelapply/modelapplypanel.js",
            functionName: "onSubmit()"
        }
}
})
})).finally((function() {

e.closePanel()
}))
}))
}
}, {

key: "addName",
value: function(e) {

    this.setState({

        form_name: e.target.value
    })
}
}, {

key: "addDescribe",
value: function(e) {

    this.setState({

        form_describe: e.target.value
    })
}
}, {

key: "addConnect",
value: function(e) {

    this.setState({

        form_connect: e.target.value
    })
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state.pictures,
    n = t.length,
    a = [],
    o = "",
    i = "disabled";
    return n > 0  &&  this.state.form_name.length > 0  &&  (i = ""), t.length  >=  6  &&  (o = " hideUpload"), t.forEach((function(t, n) {

        a.push(c.default.createElement("div", {

            className: "thumbnail-item"
        }, c.default.createElement("div", {

        className: "picture_wrapper"
    }, c.default.createElement(y.default, {

    picture: t
}), c.default.createElement("div", {

className: "delete_wrapper",
onClick: e.deletePicture.bind(e, t.id)
}, c.default.createElement("div", {

className: "delete_wrapper_span"
}, c.default.createElement(m.default, {

src: h.default.parseURL("delete_picture.svg")
}), c.default.createElement("div", {

className: "clear"
}))))))
})), c.default.createElement("div", {

id: "model_apply_mask",
className: "common_mask"
}, c.default.createElement("div", {

className: "catalog_popup_panel_collection_body"
}, c.default.createElement("div", {

className: "header"
}, c.default.createElement("label", null, ResourceManager.getString("model_apply_title")), c.default.createElement("span", {

className: "closeBtn",
onClick: this.closePanel.bind(this)
}, c.default.createElement("img", {

src: u.default,
alt: "closeButton"
}))), c.default.createElement("div", {

className: "subtitle"
}, c.default.createElement("img", {

src: g.default
}), c.default.createElement("label", null, ResourceManager.getString("model_apply_subtitle"))), c.default.createElement("ul", {

className: "model_apply_content"
}, c.default.createElement("li", {

className: "wrapper name"
}, c.default.createElement("img", {

src: p.default
}), c.default.createElement("label", null, ResourceManager.getString("model_apply_content_name")), c.default.createElement("input", {

onChange: this.addName.bind(this),
className: "userinput",
maxLength: "50",
type: "text",
value: this.state.form_name,
placeholder: ResourceManager.getString("model_apply_content_name_tips")
})), c.default.createElement("li", {

className: "wrapper describe"
}, c.default.createElement("img", null), c.default.createElement("label", null, ResourceManager.getString("model_apply_content_describe")), c.default.createElement("textarea", {

maxLength: "50",
onChange: this.addDescribe.bind(this),
className: "userinput",
value: this.state.form_describe,
placeholder: ResourceManager.getString("model_apply_content_describe_tips")
})), c.default.createElement("li", {

className: "wrapper picture"
}, c.default.createElement("img", {

src: p.default
}), c.default.createElement("label", null, ResourceManager.getString("model_apply_content_picture"), c.default.createElement("span", {

className: "picture_upload_tips"
}, c.default.createElement("img", {

src: d.default
}), c.default.createElement("label", null, ResourceManager.getString("model_apply_content_picture_tips")))), c.default.createElement("div", {

className: "picture_upload_wrapper"
}, c.default.createElement("div", {

className: "picture_list_wrapper".concat(o)
}, c.default.createElement("div", {

className: "picture_list"
}, a, c.default.createElement("div", {

className: "picture_upload",
onClick: this.addPicture.bind(this)
}, c.default.createElement("div", {

className: "picture_upload_span"
}, c.default.createElement(m.default, {

src: h.default.parseURL("model_apply_upload.svg")
}), c.default.createElement("div", {

className: "clear"
}))))), c.default.createElement("div", {

className: "clear"
})), c.default.createElement("label", {

className: "error_tips ".concat(this.state.upload_picture_fail_size_large  ||  this.state.upload_picture_fail_type_error ? "show" : "hide")
}, c.default.createElement("img", {

src: f.default
}), c.default.createElement("span", null, this.state.upload_picture_fail_size_large ? ResourceManager.getString("model_apply_content_picture_error") : ResourceManager.getString("model_apply_content_picture_type_error")))), c.default.createElement("li", {

className: "wrapper connect"
}, c.default.createElement("img", null), c.default.createElement("label", null, ResourceManager.getString("model_apply_content_connect")), c.default.createElement("input", {

className: "userinput",
type: "text",
value: this.state.form_connect,
onChange: this.addConnect.bind(this),
placeholder: ResourceManager.getString("model_apply_content_connect_tips")
}))), c.default.createElement("div", {

className: "footer"
}, c.default.createElement("input", {

type: "submit",
disabled: i,
onClick: this.onSubmit.bind(this),
value: ResourceManager.getString("report_panel_reportpanel_report_submit")
}))))
}
}])
}(c.default.Component);
t.default = S
}
