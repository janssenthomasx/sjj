/**
 * Module: module_307994
 * Original ID: 307994
 */

(e, t, n) => {

    var a = n(797560);

    function o(e, t) {

        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {

            var a = Object.getOwnPropertySymbols(e);
            t  &&  (a = a.filter((function(t) {

                return Object.getOwnPropertyDescriptor(e, t).enumerable
            }))),
        n.push.apply(n, a)
    }
return n
}
e.exports = {

    parseURL: function(e) {

        var t = "res/" + e;
        return /\.(gif|jpg|jpeg|png|svg|SVG|GIF|JPG|PNG)$/.test(e)  &&  (t = "res/img/" + e),
        ResourceManager.parseURL(t, "./plugin/catalogpopup/")
    },
openFile: function() {

    var e = document.createElement("input");
    return e.setAttribute("type", "file"),
    e.setAttribute("multiple", !0),
    e.setAttribute("accept", "image/*"),
    e.style.display = "none",
    document.body.appendChild(e),
    new Promise((function(t, n) {

        e.click(), e.onchange = function() {

            var a = e.files;
            if (a) {

                for (var o = [], i = 0; i < a.length; i++) o.push(a[i]);
                t(o)
            } else n(null)
    }
}))
},
uploadPictureToS3: function(e, t) {

    var n = this,
    a = {

        maxWidth: 600,
        maxHeight: 600
    };
Object.assign(a, t);
var o = "";
return this.openFile().then((function(e) {

    var t = e[0];
    if (t  &&  t.size / 1048576 > 5) return {

        errMsg: "upload_picture_fail_size_large",
        isInValid: !0
    };
if (t  &&  !/jpeg|jpg|png/.test(t.type)) return Promise.resolve("upload_picture_fail_type_error"), {

    errMsg: "upload_picture_fail_type_error",
    isInValid: !0
};
o = t.type;
var n = new FileReader;
return n.readAsDataURL(t), new Promise((function(e, t) {

    n.onload = function(t) {

        e(t.target.result)
    }
}))
})).then((function(e) {

if (e instanceof Object  &&  e.isInValid) return e;
var t = document.createElement("img"),
n = new Promise((function(e, n) {

    t.onload = function(t) {

        e(t.target.src)
    }
}));
return t.src = e, n
})).then((function(e) {

return e instanceof Object  &&  e.isInValid ? e : n.getCenteredResizedImageDataURL(e, a.maxWidth, a.maxHeight)
})).then((function(e) {

return e instanceof Object  &&  e.isInValid ? e : NWTK.api.design.uploadReportFile(e, {

    headers: {

        acl: "public-read",
        "content-type": o
    },
contentType: o
})
}))
},
getCenteredResizedImageDataURL: function(e, t, n) {

    return new Promise((function(a, o) {

        var i = new Image;
        i.onload = function() {

            var o = i.naturalWidth,
            r = i.naturalHeight;
            if (o > t  &&  r > n) {

                var l = o / t,
                s = r / n,
                c = l < s ? l : s,
                u = HSApp.Util.Image.resize(i, o / c, r / c),
                p = HSApp.Util.Image.toDataURL(u, "image/png");
                u.xRelease(), a(p)
            } else a(e)
    }, i.src = e
}))
},
addReportData: function(e, t) {

    HSApp.Util.Request.getAppParams();
    var n = function(e) {

        for (var t = 1; t < arguments.length; t++) {

            var n = null  !=  arguments[t] ? arguments[t] : {
            };
        t % 2 ? o(Object(n), !0).forEach((function(t) {

            a(e, t, n[t])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : o(Object(n)).forEach((function(t) {

        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
    }))
}
return e
}({

assetId: e
}, t);
return NWTK.mtop.Feedback.submitFeedback({

    data: n
}).then((function(e) {

var t = e.data;
return e  &&  e.ret[0].includes("SUCCESS")  &&  t ? t  ||  {
} : Promise.reject(t)
})).catch((function(e) {

return Promise.reject(e)
}))
},
addApplyData: function(e) {

    return NWTK.mtop.Feedback.submitModel({

        data: e
    }).then((function(e) {

    var t = e.data;
    return e  &&  e.ret[0].includes("SUCCESS")  &&  t ? t  ||  {
    } : Promise.reject(t)
})).catch((function(e) {

return Promise.reject(e)
}))
},
getReasonData: function(e) {

    var t = HSApp.Util.Request.getAppParams(),
    n = {

        tenant: t.t,
        lang: t.l,
        nameFilters: e
    };
return NWTK.mtop.Catalog.getAttributes({

    data: n
}).then((function(e) {

var t = e.data;
return e  &&  e.ret[0].includes("SUCCESS")  &&  t  &&  t.result ? t.result : Promise.reject(t)
})).catch((function(e) {

return Promise.reject(e)
}))
}
}
}
