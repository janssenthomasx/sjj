/**
 * Module: module_282730
 * Original ID: 282730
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
r = a(n(641922)),
l = a(n(207704)),
s = a(n(135841)),
c = a(n(163078)),
d = "DwgUploading",
u = "Translating",
p = "SvgDownloading",
g = "GotError",
f = "Cancel",
h = "DownloadSvgFinished",
m = (0, i.default)({

    propTypes: {

        onLoad: o.default.func,
        needGuide: o.default.func
    },
getInitialState: function() {

    return {

        progress: 0,
        jobState: d,
        callback: this.props.callback
    }
},
componentDidUpdate: function(e, t) {

    if (t.jobState  ! ==   this.state.jobState) switch (this.state.jobState) {

        case d:
        break;
        case u:
        this.translateDwgToSvg();
        break;
        case p:
        this.downloadSvg();
        break;
        case h:
        this.downloadSvgFinished();
        break;
        case g:
        this.gotError()
    }
},
_createJob: function(e) {

    var t = {

        url: e
    };
return NWTK.mtop.DwgImport.createImportJob({

    data: t
}).then((function(e) {

if (e  &&  e.ret[0].includes("SUCCESS")) return e.data;
throw new Error("createImportJob not expected return value!")
}))
},
onHandleFile: function(e, t, n, a) {

    var o = {

        contentType: "application/octet-stream",
        processData: !1,
        uploadProgress: t
    };
"fp"   == =  HSApp.Config.TENANT  &&  Object.assign(o, {

    resType: "model"
});
var i = e.name,
r = this;
HSApp.Io.Request.Design.uploadFile(e, o).then((function(e) {

    r._createJob(e).then((function(e) {

        e.uploadFileName = i, n(e)
    })).catch((function(e) {

    a(e)
}))
})).catch((function(e) {

a(e)
}))
},
onLoadSuccess: function(e) {

    this.jobId = e.id, this.fileName = e.uploadFileName, this.fileName.length > 4  &&  (this.fileName = this.fileName.slice(0, this.fileName.length - 4)), this.setState({

        jobState: u,
        progress: 10
    })
},
onLoadFail: function(e) {

    this.error = e, this.setState({

        jobState: g
    })
},
onCancel: function() {

    this.setState({

        jobState: f
    })
},
downloadSvgFinished: function() {

    var e = document.getElementsByClassName("diy-files-uploader-container-mask");
    e  &&  e[0]  &&  (e[0].style.zIndex = 1001), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "customized_cad_event")
},
gotError: function() {

    ReactDOM.unmountComponentAtNode(document.querySelector(".popupcontainer"));
    var e = ResourceManager.getString("plugin_customizedModeling_cad_import_faild"),
    t = "".concat(this.state.errMsg  &&  ""  !=  this.state.errMsg ? this.state.errMsg : ResourceManager.getString("plugin_customizedModeling_cad_import_faild_msg"), "\n <br>").concat(ResourceManager.getString("plugin_customizedModeling_cad_import_faild_try_again")),
    n = ResourceManager.getString("plugin_customizedModeling_cad_import_faild_tip"),
    a = [ResourceManager.getString("plugin_customizedModeling_cad_import_faild_known")];
    "ezhome"   == =  HSApp.Config.TENANT  &&  a.unshift(n);
    window.MessageBox.create(t, a, a.length - 1, {

        title: e
    }).show((function(e) {

    1   == =  e  &&  window.open("https://bbs.homestyler.com/cn/post/view/1534", "_blank", "noopener=yes, noreferrer=yes")
}))
},
downloadSvg: function() {

    var e = this,
    t = {

        jobId: this.jobId,
        data: "svg"
    },
n = this;
return NWTK.mtop.DwgImport.getImportData({

    data: t
}).then((function(t) {

t  &&  t.ret[0].includes("SUCCESS")  &&  t.data.url ? NWTK.ajax.get(t.data.url).then((function(t) {

    e.svg = t;
    var a = HSApp.PaintPluginHelper.Kernel.CustomizedTilesPluginHandler.verifySvgObject(t);
    if (a.status) {

        var o = c.default.getBoundingBox(e.svg),
        i = c.default.getInstanceModel(e.svg, o);
        e.setState({

            jobState: h,
            progress: 100
        }), n.state.callback({

        name: "command.cad",
        action: "start",
        data: i
    })
} else {

var r = a.msg ? a.msg : "";
e.setState({

    jobState: g,
    errMsg: r
})
}
})) : (e.error = "getImportData not expected return value!", e.setState({

jobState: g,
errMsg: ""
}))
})).catch((function(t) {

e.error = t, e.setState({

    jobState: g,
    errMsg: ""
})
}))
},
translateDwgToSvg: function() {

    var e = this,
    t = function() {

        var n = {

            jobId: e.jobId
        };
    return NWTK.mtop.DwgImport.getImportJobStatus({

        data: n
    }).then((function(n) {

    if (n  &&  n.ret[0].includes("SUCCESS")) {

        if (e.state.jobState   == =  f) return;
        "finish"   == =  n.data.status ? e.setState({

            jobState: p,
            progress: 70
        }) : n  &&  "fail"   == =  n.status ? e.setState({

        jobState: g,
        errMsg: ""
    }) : (e.state.progress < 70  &&  e.setState({

    progress: e.state.progress + 10
}), setTimeout(t, 1e3))
} else e.error = "getImportJobStatus not expected return value!", e.setState({

jobState: g,
errMsg: ""
})
})).catch((function(t) {

e.error = t, e.setState({

    jobState: g,
    errMsg: ""
})
}))
};
t()
},
loadAgain: function() {

    this.setState({

        jobState: d
    })
},
needGuide: function() {

    this.setState({

        jobState: d
    }), this.props.needGuide()
},
isProcessing: function() {

    return this.state.jobState   == =  u  ||  this.state.jobState   == =  p  ||  this.state.jobState   == =  h
},
render: function() {

    var e = this.state.jobState   == =  d  ||  this.state.jobState   == =  f,
    t = this.state.jobState   == =  h ? "msg-dialog-cancel-btn" : "";
    return React.createElement("div", {

        className: "diyFilesUploaderContainer"
    }, React.createElement("div", {

    className: "fileProcesser " + (this.isProcessing() ? "" : "hidden")
}, React.createElement(r.default, {

className: "loaderProgress",
show: this.isProcessing(),
hint: ResourceManager.getString("processing_file"),
progress: this.state.progress + "%"
}), React.createElement("button", {

type: "button",
onClick: this.onCancel,
id: t,
className: "btn btn-primary actionButton"
}, ResourceManager.getString("cancel"))), React.createElement("div", {

className: "diyUserguideWrap " + (this.isProcessing() ? "hidden" : "")
}, React.createElement(s.default, null)), React.createElement(l.default, {

show: e,
onHandleFile: this.onHandleFile,
onLoadSuccess: this.onLoadSuccess,
onLoadFail: this.onLoadFail,
accept: ".dwg"
}))
}
});
t.default = m
}
