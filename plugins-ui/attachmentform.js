/**
 * Module: AttachmentForm
 * Original ID: 34581
 * Exports: AttachmentForm
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AttachmentForm = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = n(368710),
u = n(384111);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
n(612286);
var h = n(637568),
f = n(982316),
g = n(655257),
m = "add",
v = "loading",
y = "loaded",
b = "fail";
t.AttachmentForm = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = d(this, t, [e])).refs = void 0,
        n.state = void 0,
        n.state = {

            dataUrl: "",
            formState: m
        },
    n.addFile = n.addFile.bind(n),
    n.handleFile = n.handleFile.bind(n),
    n.renderRemoveFileIcon = n.renderRemoveFileIcon.bind(n),
    n.resetState = n.resetState.bind(n),
    n.renderAddFileIcon = n.renderAddFileIcon.bind(n),
    n
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "componentDidMount",
        value: function() {

            for (var e in this.refs)(0, u.stringStartsWith)(e, "svgIcon-")  &&  ResourceManager.injectSVGImage(this.refs[e])
        }
}, {

key: "handleFile",
value: function() {

    var e = this;
    if (!(this.refs.fileElem.files.length < 1)) {

        var t = this.refs.fileElem.files[0];
        t  &&  (this.setState({

            formState: v
        }), (0, c.getFileUrl)(t).then((function(t) {

        e.setState({

            dataUrl: t,
            formState: y
        })
})).catch((function() {

e.setState({

    formState: b
})
})))
}
}
}, {

key: "resetFileInput",
value: function() {

    $(this.refs.fileElem).val("")
}
}, {

key: "resetState",
value: function() {

    this.resetFileInput(), this.setState({

        dataUrl: void 0,
        formState: m
    })
}
}, {

key: "addFile",
value: function() {

    this.refs.fileElem.click()
}
}, {

key: "getFile",
value: function() {

    if (this.refs.fileElem  &&  this.refs.fileElem.files[0]  &&  this.state.dataUrl) return {

        name: this.refs.fileElem.files[0].name,
        dataUrl: this.state.dataUrl
    }
}
}, {

key: "renderAddFileIcon",
value: function() {

    return React.createElement("div", {

        className: "feedback-circle",
        onClick: this.addFile
    }, React.createElement("div", {

    className: "feedback-camera"
}))
}
}, {

key: "renderRemoveFileIcon",
value: function() {

    return React.createElement("div", {

        className: "remove",
        onClick: this.resetState
    }, React.createElement("img", {

    className: "svgicon iconRemove",
    ref: "svgIcon-removeFile",
    src: h
}))
}
}, {

key: "render",
value: function() {

    var e = this.refs.fileElem  &&  this.refs.fileElem.files[0] ? this.refs.fileElem.files[0].name : "",
    t = f,
    n = this.state.formState  ! ==   m;
    return React.createElement("div", {

        className: "form-group form-group-feedback addFileForm"
    }, React.createElement("input", {

    ref: "fileElem",
    type: "file",
    name: "upload",
    id: "upload",
    style: {

        display: "none"
    },
accept: "image/png, image/jpeg",
multiple: !1,
onChange: this.handleFile
}), React.createElement("div", {

className: "files"
}, React.createElement("div", {

className: "fileBlock " + (n ? "" : "hidden")
}, this.renderRemoveFileIcon(), React.createElement("img", {

className: this.state.formState   == =  y ? "" : "hidden",
src: this.state.dataUrl,
alt: e
}), React.createElement("img", {

className: "loadingIcon " + (this.state.formState   == =  v ? "" : "hidden"),
src: t,
alt: e
}), React.createElement("div", {

className: "errorHint " + (this.state.formState   == =  b ? "" : "hidden")
}, React.createElement("img", {

className: "svgicon",
ref: "svgIcon-error",
src: g
}), React.createElement("span", null, React.createElement("a", {

href: "#",
onClick: this.resetState
}, ResourceManager.getString("plugin_feedback_read_file_error"))))), React.createElement("div", {

className: "feedback-camera-btn " + (this.state.formState   == =  m ? "" : "hidden")
}, this.renderAddFileIcon())))
}
}])
}(React.Component)
}
