/**
 * Module: FeedbackUploaderBlock
 * Original ID: 432128
 * Exports: FeedbackUploaderBlock
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FeedbackUploaderBlock = void 0;
var o = i(n(420799)),
a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(690294)),
u = i(n(304883)),
d = n(359464),
p = n(746531),
h = n(500992),
f = i(n(325289));
n(127938);
var g = n(422422),
m = n(941681);

function v(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
t.FeedbackUploaderBlock = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = v(this, t, [e])).attachmentInputRef = null,
        n.defaultFileMaxSize = 20971520,
        n.onFileChange = n.onFileChange.bind(n),
        n.onChooseFile = n.onChooseFile.bind(n),
        n.removeFile = n.removeFile.bind(n),
        n.state = {

            fileList: []
        },
    n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "getValue",
        value: function() {

            return this.state.fileList.map((function(e) {

                return e.url
            }))
    }
}, {

key: "isEmpty",
value: function() {

    return !!this.props.required  &&  0   == =  this.getValue().length
}
}, {

key: "toSize",
value: function(e) {

    var t = Math.floor(e / 1024 / 1024 / 1024),
    n = Math.floor((e - 1024 * t * 1024 * 1024) / 1024 / 1024),
    i = Math.floor((e - 1024 * t * 1024 * 1024 - 1024 * n * 1024) / 1024 / 1024 / 1024),
    o = e - 1024 * t * 1024 * 1024 - 1024 * n * 1024 - 1024 * i;
    return "".concat(t ? t + "GB" : "").concat(n ? n + "MB" : "").concat(i ? i + "KB" : "").concat(o ? o + "byte" : "")
}
}, {

key: "onFileChange",
value: function() {

    var e, t, n = this;
    if (!((null   == =  (e = this.attachmentInputRef)  ||  void 0   == =  e  ||  null   == =  (e = e.files)  ||  void 0   == =  e ? void 0 : e.length) < 1)) {

        var i = null   == =  (t = this.attachmentInputRef)  ||  void 0   == =  t  ||  null   == =  (t = t.files)  ||  void 0   == =  t ? void 0 : t[0];
        if (i) {

            var a = this.props.fileMaxSize  ||  this.defaultFileMaxSize;
            if (i.size > a) {

                var r, s, l = null   == =  (r = ResourceManager.getString("plugin_feedback_upload_max_file_size"))  ||  void 0   == =  r ? void 0 : r.replace("%max%", null   == =  (s = this.toSize(a))  ||  void 0   == =  s ? void 0 : s.toString());
                LiveHint.show(l, 3e3, null, {

                    status: LiveHint.statusEnum.warning
                })
        } else(0, g.uploadFileToS3)(i).then((function(e) {

        var t = (0, o.default)(n.state.fileList);
        t.push({

            id: f.default.uuid(),
            url: e
        }), n.setState({

        fileList: t
    })
})).catch((function() {

LiveHint.show("图片上传失败", 3e3)
})).finally((function() {

n.attachmentInputRef.value = ""
}))
}
}
}
}, {

key: "onChooseFile",
value: function() {

    var e;
    null   == =  (e = this.attachmentInputRef)  ||  void 0   == =  e  ||  e.click()
}
}, {

key: "removeFile",
value: function(e) {

    var t = (0, o.default)(this.state.fileList);
    this.setState({

        fileList: t.filter((function(t) {

            return t.id  ! ==   e
        }))
})
}
}, {

key: "render",
value: function() {

    var e, t = this,
    n = this.props,
    i = n.label,
    o = n.required,
    a = this.props.maxLen,
    r = this.state.fileList,
    s = a  &&  (null   == =  (e = ResourceManager.getString("plugin_feedback_max_upload"))  ||  void 0   == =  e ? void 0 : e.replace("%max%", null  ==  a ? void 0 : a.toString()));
    return u.default.createElement(p.FeedbackBlockWrapper, null, u.default.createElement("div", {

        className: "feedback-uploader-block ".concat(this.context)
    }, u.default.createElement(d.FeedbackBlockLabel, {

    label: i,
    required: o
}, a  &&  u.default.createElement("span", null, s)), u.default.createElement("div", {

className: "feedback-uploader-block-uploader"
}, u.default.createElement("input", {

ref: function(e) {

    t.attachmentInputRef = e
},
type: "file",
name: "upload",
id: "upload",
style: {

    display: "none"
},
accept: "image/png, image/jpeg",
multiple: !1,
onChange: this.onFileChange
}), u.default.createElement("div", {

className: "feedback-uploader-block-uploader-list"
}, r.map((function(e) {

return u.default.createElement("div", {

    key: e.id,
    className: "feedback-uploader-block-uploader-item"
}, e.url  &&  u.default.createElement("img", {

src: e.url
}), u.default.createElement("span", {

className: "feedback-uploader-block-uploader-item-close",
onClick: function() {

    return t.removeFile(e.id)
}
}, u.default.createElement(h.IconfontView, {

showType: "hs_xian_guanbi",
customStyle: {

    fontSize: "16px"
},
hoverBgColor: "#E1E1E6",
hoverColor: "#1C1C1C",
clickColor: "#396EFE"
})))
})), (!a  ||  r.length < a)  &&  u.default.createElement("div", {

className: "feedback-uploader-block-uploader-area",
onClick: this.onChooseFile
}, u.default.createElement(h.Icons, {

type: "hs_line_shangchuan"
}), u.default.createElement("span", {

className: "feedback-uploader-block-uploader-area-tip"
}, ResourceManager.getString("plugin_feedback_upload")))))))
}
}])
}(m.FeedbackBlock)
}
