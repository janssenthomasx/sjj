/**
 * Module: module_160838
 * Original ID: 160838
 */

(e, t) => {

    function n(e) {

        var t = e.responseText  ||  e.response;
        if (!t) return t;
        try {

            return JSON.parse(t)
        } catch (e) {

        return t
    }
}
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.default = function(e) {

    var t = new XMLHttpRequest;
    e.onProgress  &&  t.upload  &&  (t.upload.onprogress = function(t) {

        t.total > 0  &&  (t.percent = t.loaded / t.total * 100), e.onProgress(t)
    });
var r = new FormData;
e.data  &&  Object.keys(e.data).forEach((function(t) {

    var n = e.data[t];
    Array.isArray(n) ? n.forEach((function(e) {

        r.append("".concat(t, "[]"), e)
    })) : r.append(t, e.data[t])
}));
e.file instanceof Blob ? r.append(e.filename, e.file, e.file.name) : r.append(e.filename, e.file);
t.onerror = function(t) {

    e.onError(t)
},
t.onload = function() {

    return t.status < 200  ||  t.status  >=  300 ? e.onError(function(e, t) {

        var n = "cannot ".concat(e.method, " ").concat(e.action, " ").concat(t.status, "'"),
        r = new Error(n);
        return r.status = t.status, r.method = e.method, r.url = e.action, r
    }(e, t), n(t)) : e.onSuccess(n(t), t)
},
t.open(e.method, e.action, !0),
e.withCredentials  &&  "withCredentials" in t  &&  (t.withCredentials = !0);
var a = e.headers  ||  {
};
null  ! ==   a["X-Requested-With"]  &&  t.setRequestHeader("X-Requested-With", "XMLHttpRequest");
return Object.keys(a).forEach((function(e) {

    null  ! ==   a[e]  &&  t.setRequestHeader(e, a[e])
})),
t.send(r),
{

    abort: function() {

        t.abort()
    }
}
}
}
