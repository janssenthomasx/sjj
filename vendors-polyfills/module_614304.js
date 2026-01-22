/**
 * Module: module_614304
 * Original ID: 614304
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.T = function() {

    return !0
},
n.fileToObject = function(e) {

    return (0, a.default)((0, a.default)({
    }, e), {

    lastModified: e.lastModified,
    lastModifiedDate: e.lastModifiedDate,
    name: e.name,
    size: e.size,
    type: e.type,
    uid: e.uid,
    percent: 0,
    originFileObj: e
})
},
n.getFileItem = function(e, n) {

    var t = void 0  ! ==   e.uid ? "uid" : "name";
    return n.filter((function(n) {

        return n[t]   == =  e[t]
    }))[0]
},
n.isImageUrl = void 0,
n.previewImage = function(e) {

    return new Promise((function(n) {

        if (e.type  &&  o(e.type)) {

            var t = document.createElement("canvas");
            t.width = i, t.height = i, t.style.cssText = "position: fixed;
            left: 0;
            top: 0;
            width: ".concat(i, "px;
            height: ").concat(i, "px;
            z-index: 9999;
            display: none;
            "), document.body.appendChild(t);
            var r = t.getContext("2d"),
            a = new Image;
            a.onload = function() {

                var e = a.width,
                o = a.height,
                l = i,
                c = i,
                s = 0,
                u = 0;
                e > o ? u = -((c = o * (i / e)) - l) / 2 : s = -((l = e * (i / o)) - c) / 2, r.drawImage(a, s, u, l, c);
                var d = t.toDataURL();
                document.body.removeChild(t), n(d)
            }, a.src = window.URL.createObjectURL(e)
    } else n("")
}))
},
n.removeFileItem = function(e, n) {

    var t = void 0  ! ==   e.uid ? "uid" : "name",
    r = n.filter((function(n) {

        return n[t]  ! ==   e[t]
    }));
if (r.length   == =  n.length) return null;
return r
};
var a = r(t(564919));
var o = function(e) {

    return 0   == =  e.indexOf("image/")
},
i = (n.isImageUrl = function(e) {

    if (e.type  &&  !e.thumbUrl) return o(e.type);
    var n = e.thumbUrl  ||  e.url,
    t = function() {

        var e = (arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "").split("/"),
        n = e[e.length - 1].split(/#|\?/)[0];
        return (/\.[^./\\]*$/.exec(n)  ||  [""])[0]
    }(n);
return !(!/^data:image\//.test(n)  &&  !/(webp|svg|png|gif|jpg|jpeg|jfif|bmp|dpg|ico)$/i.test(t))  ||  !/^data:/.test(n)  &&  !t
}, 200)
}
