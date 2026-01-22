/**
 * Module: module_173122
 * Original ID: 173122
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
p = a(n(637642)),
d = a(n(226040)),
g = a(n(300253)),
f = n(500992);

function m(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
var y = "DwgUploading",
v = "Translating",
C = "SvgDownloading",
_ = "StartEdit",
S = "GotError",
b = "Cancel";
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = m(this, t, [e])).jobId = void 0,
        n.fileName = void 0,
        n.error = void 0,
        n.svg = void 0,
        n.onHandleFile = function(e, t, a, o, i) {

            var r = {

                contentType: "application/octet-stream",
                processData: !1,
                uploadProgress: t
            };
        i  &&  Object.assign(r, i);
        var l = e.name,
        s = n;
        HSApp.Io.Request.Design.uploadFile(e, r).then((function(e) {

            s._createJob(e).then((function(e) {

                e.uploadFileName = l, a(e)
            })).catch((function(e) {

            o(e)
        }))
})).catch((function(e) {

o(e)
}))
},
n.onLoadSuccess = function(e) {

    n.jobId = e.id,
    n.fileName = e.uploadFileName,
    n.fileName.length > 4  &&  (n.fileName = n.fileName.slice(0, n.fileName.length - 4)),
    n.setState({

        jobState: v,
        progress: 10
    })
},
n.onLoadFail = function(e) {

    n.error = e,
    n.setState({

        jobState: S
    })
},
n.onCancel = function() {

    n.setState({

        jobState: b
    })
},
n.loadAgain = function() {

    n.setState({

        jobState: y
    })
},
n.needGuide = function() {

    n.setState({

        jobState: y
    }),
n.props.needGuide()
},
n.state = {

    progress: 0,
    jobState: y,
    errMsg: ""
},
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidUpdate",
        value: function(e, t) {

            if (t.jobState  ! ==   this.state.jobState) switch (this.state.jobState) {

                case y:
                break;
                case v:
                this.translateDwgToSvg();
                break;
                case C:
                this.downloadSvg();
                break;
                case _:
                this.startEdit()
            }
    }
}, {

key: "_createJob",
value: function(e) {

    var t = {

        url: e
    };
return NWTK.mtop.DwgImport.createImportJob({

    data: t
}).then((function(e) {

if (e  &&  e.ret[0].includes("SUCCESS")) return e.data;
throw new Error("createImportJob not expected return value!")
}))
}
}, {

key: "startEdit",
value: function() {

    this.props.onLoad(), HSApp.PaintPluginHelper.Kernel.CustomizedTilesPluginHandler.onStart(this.svg, this.fileName, "fromDwg")
}
}, {

key: "catchError",
value: function(e, t, n) {

    this.error = e, HSApp.App.getApp().errorLogger.push(t, {

        errorStack: new Error(t),
        description: t,
        errorInfo: {

            info: e,
            path: {

                file: "homestyler-tools-web/web/plugin/catalogpopup/pinhuaupload/tilesuploader.tsx",
                functionName: n
            }
    }
}), this.setState({

jobState: S,
errMsg: ""
})
}
}, {

key: "downloadSvg",
value: function() {

    var e = this,
    t = {

        jobId: this.jobId,
        data: "svg"
    };
return NWTK.mtop.DwgImport.getImportData({

    data: t
}).then((function(t) {

if (t  &&  t.ret[0].includes("SUCCESS")  &&  t.data.url) NWTK.ajax.get(t.data.url).then((function(t) {

    e.svg = t;
    var n = HSApp.PaintPluginHelper.Kernel.CustomizedTilesPluginHandler.verifySvgObject(t);
    if (n.status) e.setState({

        jobState: _,
        progress: 100
    });
else {

    var a = n.msg ? n.msg : "";
    e.setState({

        jobState: S,
        errMsg: a
    })
}
})).catch((function(t) {

e.catchError(t, "Catalog plugin: get svg by url failed", "downloadSvg()")
}));
else {

    e.catchError("getImportData not expected return value!", "Catalog plugin: getImportData not expected return value!", "downloadSvg()")
}
})).catch((function(t) {

e.catchError(t, "Catalog plugin: download svg failed", "downloadSvg()")
}))
}
}, {

key: "translateDwgToSvg",
value: function() {

    var e = this,
    t = function() {

        var n = {

            jobId: e.jobId
        };
    return NWTK.mtop.DwgImport.getImportJobStatus({

        data: n
    }).then((function(n) {

    if (n  &&  n.ret[0].includes("SUCCESS")) {

        if (e.state.jobState   == =  b) return;
        "finish"   == =  n.data.status ? e.setState({

            jobState: C,
            progress: 70
        }) : n  &&  "fail"   == =  n.status ? e.setState({

        jobState: S,
        errMsg: ""
    }) : (e.state.progress < 70  &&  e.setState({

    progress: e.state.progress + 10
}), setTimeout(t, 1e3))
} else {

e.catchError("getImportJobStatus not expected return value!", "Catalog plugin: getImportJobStatus not expected return value!", "translateDwgToSvg()")
}
})).catch((function(t) {

e.catchError(t, "Catalog plugin: getImportJobStatus return error!", "translateDwgToSvg()")
}))
};
t()
}
}, {

key: "isProcessing",
value: function() {

    return this.state.jobState   == =  v  ||  this.state.jobState   == =  C  ||  this.state.jobState   == =  _
}
}, {

key: "render",
value: function() {

    var e = this.state.jobState   == =  y  ||  this.state.jobState   == =  b,
    t = this.state.jobState   == =  S,
    n = this.state.jobState   == =  S ? this.state.errMsg : "",
    a = this.isProcessing();
    return c.default.createElement("div", {

        className: "tilesUploaderContainer"
    }, c.default.createElement("div", {

    className: "fileProcesser " + (a ? "" : "hidden")
}, c.default.createElement(u.default, {

className: "loaderProgress",
show: a,
hint: ResourceManager.getString("processing_file"),
progress: this.state.progress + "%"
}), c.default.createElement(f.Button, {

type: "default",
onClick: this.onCancel,
className: "file-processer-action-btn"
}, ResourceManager.getString("cancel"))), c.default.createElement(p.default, {

show: e,
onHandleFile: this.onHandleFile,
onLoadSuccess: this.onLoadSuccess,
onLoadFail: this.onLoadFail,
accept: ".dwg",
className: "upload-cloud",
icon: g.default,
text: ResourceManager.getString("choose_a_file"),
desc: ResourceManager.getString("upload_dwg_des")
}), c.default.createElement(d.default, {

show: t,
loadAgain: this.loadAgain,
question: this.needGuide,
errMsg: n
}))
}
}])
}(c.default.Component)
}
