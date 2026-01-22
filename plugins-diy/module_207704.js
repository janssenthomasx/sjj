/**
 * Module: module_207704
 * Original ID: 207704
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(526209)),
i = a(n(186503)),
r = a(n(641922));
n(208744);
var l = "na",
s = "start",
c = "loading",
d = "cancel",
u = "Success",
p = "fail",
g = (0, i.default)({

    propTypes: {

        onLoadSuccess: o.default.func,
        updateForm: o.default.func,
        onLoadFail: o.default.func,
        multiple: o.default.bool,
        accept: o.default.string,
        show: o.default.bool,
        onHandleFile: o.default.func,
        url: o.default.string.isRequired,
        uploadType: o.default.string
    },
getDefaultProps: function() {

    return {

        multiple: !1,
        accept: "*/*"
    }
},
getInitialState: function() {

    return {

        progress: "0%",
        loadingState: l
    }
},
componentDidMount: function() {
},
onLoadError: function(e) {

    this.setState({

        loadingState: p
    }), this.props.onLoadFail(e)
},
onLoadCancel: function() {

    this.setState({

        loadingState: d
    })
},
onLoadStart: function() {

    this.setState({

        loadingState: s
    }), void 0  ! ==   this.props.updateForm  &&  this.props.updateForm(!0)
},
onProgress: function(e) {

    if (e.lengthComputable) {

        var t = Math.round(e.loaded / e.total * 100);
        this.setState({

            progress: t + "%"
        })
}
},
onLoadSuccess: function(e) {

    this.setState({

        loadingState: u
    }), this.props.onLoadSuccess(e)
},
onHandleFile: function(e) {

    var t = this;
    if (this.props.onHandleFile) this.onLoadStart(), this.props.onHandleFile(e, this.onProgress, this.onLoadSuccess, this.onLoadError);
    else {

        var n = new FormData,
        a = e.name;
        n.append("upload", e), this.onLoadStart(), this.resetInput();
        var o = {

            contentType: !1,
            processData: !1,
            uploadProgress: this.onProgress
        };
    this.promise = NWTK.ajax.post(this.props.url, n, o), this.promise.then((function(e) {

        e.uploadFileName = a, t.onLoadSuccess(e)
    })).catch((function(e) {

    t.onLoadError(e)
}))
}
},
handleFile: function() {

    this.refs.fileElem.files.length < 1  ||  this.onHandleFile(this.refs.fileElem.files[0])
},
resetInput: function() {

    $(this.refs.fileElem).val("")
},
chooseFile: function() {

    $(this.refs.fileElem).val(""), this.setState({

        loadingState: l,
        progress: "0%"
    }), this.refs.fileElem.click()
},
cancelLoading: function() {

    this.promise  &&  (this.promise.abort(), this.promise = null)
},
renderProgressBar: function() {

    var e = !1,
    t = ResourceManager.getString("uploading_file");
    switch (this.state.loadingState) {

        case l:
        e = !1;
        break;
        case s:
        case c:
        e = !0;
        break;
        case u:
        case p:
        e = !1
    }
return React.createElement(r.default, {

    className: (this.props.uploadType, "changeloaderProcess"),
    show: e,
    hint: t,
    progress: this.state.progress
})
},
render: function() {

    var e, t, n = ["btn btn-primary uploadbtntext"],
    a = ["diyFileUploader"];
    return this.props.show  ||  a.push("hidden"), this.state.loadingState   == =  c  ||  this.state.loadingState   == =  s ? (e = "cancel", t = this.cancelLoading, "picture"   == =  this.props.uploadType  &&  (n.push("hidden"), a.push("fileUploaderPicture"))) : (e = "choose_a_file", t = this.chooseFile, n.push("upload")), React.createElement("div", {

        className: a.join(" ")
    }, React.createElement("form", {

    ref: "form",
    method: "post",
    encType: "multipart/form-data"
}, React.createElement("input", {

ref: "fileElem",
type: "file",
name: "upload",
id: "upload",
style: {

    display: "none"
},
accept: this.props.accept,
multiple: this.props.multiple,
onChange: this.handleFile
}), React.createElement("input", {

ref: "fileSubmit",
id: "upload",
type: "submit",
name: "upload",
value: "Submit",
style: {

    display: "none"
}
})), React.createElement("button", {

type: "button",
onClick: t,
className: n.join(" ")
}, ResourceManager.getString(e)))
}
});
t.default = g
}
