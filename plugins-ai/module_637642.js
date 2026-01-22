/**
 * Module: module_637642
 * Original ID: 637642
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
u = a(n(740204)),
p = n(500992);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
n(989861),
n(802707);
var f = "na",
m = "start",
h = "loading",
y = "cancel",
v = "Success",
C = "fail";
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = d(this, t, [e])).fileElemRef = void 0,
        n.fileSubmitRef = void 0,
        n.promise = void 0,
        n.onLoadError = function(e) {

            n.setState({

                loadingState: C
            }),
        n.props.onLoadFail(e)
    },
n.onLoadCancel = function() {

    n.setState({

        loadingState: y
    })
},
n.onLoadStart = function() {

    n.setState({

        loadingState: m
    }),
void 0  ! ==   n.props.updateForm  &&  n.props.updateForm(!0)
},
n.onProgress = function(e) {

    if (e.lengthComputable) {

        var t = Math.round(e.loaded / e.total * 100);
        n.setState({

            progress: t + "%"
        })
}
},
n.onLoadSuccess = function(e) {

    n.setState({

        loadingState: v
    }),
n.props.onLoadSuccess(e)
},
n.handleFile = function() {

    if (!(n.fileElemRef.files.length < 1)) {

        var e = "fp"   == =  HSApp.Config.TENANT ? {

            resType: "model"
        } : {
    };
n.onHandleFile(n.fileElemRef.files[0], e)
}
},
n.chooseFile = function() {

    $(n.fileElemRef).val(""),
    n.setState({

        loadingState: f,
        progress: "0%"
    }),
n.fileElemRef.click()
},
n.cancelLoading = function() {

    n.promise  &&  (n.promise.abort(), n.promise = null)
},
n.state = {

    progress: "0%",
    loadingState: f
},
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onHandleFile",
        value: function(e, t) {

            var n = this;
            if (this.props.onHandleFile) this.onLoadStart(), this.props.onHandleFile(e, this.onProgress, this.onLoadSuccess, this.onLoadError, t);
            else {

                var a = new FormData,
                o = e.name;
                a.append("upload", e), this.onLoadStart(), this.resetInput();
                var i = {

                    contentType: !1,
                    processData: !1,
                    uploadProgress: this.onProgress
                };
            this.promise = NWTK.ajax.post(this.props.url, a, i), this.promise.then((function(e) {

                e.uploadFileName = o, n.onLoadSuccess(e)
            })).catch((function(e) {

            n.onLoadError(e)
        }))
}
}
}, {

key: "resetInput",
value: function() {

    $(this.fileElemRef).val("")
}
}, {

key: "_showProgressBar",
value: function() {

    var e = !1;
    switch (this.state.loadingState) {

        case f:
        e = !1;
        break;
        case m:
        case h:
        e = !0;
        break;
        case v:
        case C:
        e = !1
    }
return e
}
}, {

key: "renderProgressBar",
value: function() {

    var e = this._showProgressBar(),
    t = ResourceManager.getString("uploading_file");
    return [c.default.createElement(u.default, {

            className: (this.props.uploadType, "changeloaderProcess"),
            show: e,
            hint: t,
            progress: this.state.progress
        }), e  &&  c.default.createElement(p.Button, {

        type: "default",
        onClick: this.cancelLoading,
        className: "file-processer-action-btn"
    }, ResourceManager.getString("cancel"))]
}
}, {

key: "render",
value: function() {

    var e, t = this,
    n = this.props,
    a = n.icon,
    o = n.text,
    i = n.desc,
    r = {

        backgroundImage: "url(".concat(a, ")")
    },
l = ["btn btn-primary uploadbtntext"],
s = ["fileUploader"];
return this.props.show  ||  s.push("hidden"), this.state.loadingState   == =  h  ||  this.state.loadingState   == =  m ? ("cancel", e = this.cancelLoading, "picture"   == =  this.props.uploadType  &&  (l.push("hidden"), s.push("fileUploaderPicture"))) : ("choose_a_file", e = this.chooseFile, l.push("upload")), c.default.createElement("div", {

    className: s.join(" ")
}, this.renderProgressBar(), c.default.createElement("form", {

ref: "form",
method: "post",
encType: "multipart/form-data"
}, c.default.createElement("input", {

ref: function(e) {

    return t.fileElemRef = e
},
type: "file",
name: "upload",
id: "upload",
style: {

    display: "none"
},
accept: this.props.accept,
multiple: this.props.multiple,
onChange: this.handleFile
}), c.default.createElement("input", {

ref: function(e) {

    return t.fileSubmitRef = e
},
id: "upload",
type: "submit",
name: "upload",
value: "Submit",
style: {

    display: "none"
}
})), !this._showProgressBar()  &&  c.default.createElement("div", {

className: "upload-cloud",
onClick: e
}, c.default.createElement("div", {

style: r,
className: "icon"
}), c.default.createElement("span", {

className: "upload-file-type"
}, o), c.default.createElement("span", {

className: "upload-file-desc"
}, i)))
}
}])
}(c.default.Component)
}
