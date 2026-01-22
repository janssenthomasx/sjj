/**
 * Module: module_396458
 * Original ID: 396458
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(796219)),
o = a(n(751224)),
i = a(n(684190)),
s = a(n(999944)),
l = n(319976);
t.default = function() {

    function e() {

        (0, i.default)(this, e)
    }
return (0, s.default)(e, null, [{

        key: "takeModelCapture",
        value: (t = (0, o.default)(r.default.mark((function e(t) {

            var n;
            return r.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return e.next = 1, (0, l.takeModelCapture)(t);
                    case 1:
                    return n = e.sent, e.abrupt("return", n);
                    case 2:
                    case "end":
                    return e.stop()
                }
        }), e)
}))), function(e) {

return t.apply(this, arguments)
})
}, {

key: "dataURItoBlob",
value: function(e) {

    for (var t = window.atob(e.split(", ")[1]), n = e.split(", ")[0].split(":")[1].split(";")[0], a = new ArrayBuffer(t.length), r = new Uint8Array(a), o = 0; o < t.length; o  +=  1) r[o] = t.charCodeAt(o);
    try {

        return new Blob([a], {

            type: n
        })
} catch (e) {

var i = new(window.WebKitBlobBuilder  ||  window.MozBlobBuilder);
return i.append(a), i.getBlob(n)
}
}
}, {

key: "dataURLtoFile",
value: function(e) {

    for (var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "file", n = e.split(", "), a = n[0].match(/:(.*?);/)[1], r = a.split("/")[1], o = atob(n[1]), i = o.length, s = new Uint8Array(i); i--;) s[i] = o.charCodeAt(i);
    return new File([s], "".concat(t, ".").concat(r), {

        type: a
    })
}
}, {

key: "loadPictureFile",
value: function(t) {

    var n = {

        maxWidth: 1e3,
        maxHeight: 1e3,
        beforeSendingToServerCallback: void 0
    };
return Object.assign(n, t), HSApp.Util.File.load("image/png, image/jpeg", "dataURL").then((function(t) {

    return n.beforeSendingToServerCallback  &&  n.beforeSendingToServerCallback(), e.getCenteredResizedImageDataURL_(t, n.maxWidth, n.maxHeight)
}))
}
}, {

key: "uploadPictureToS3_",
value: function(t, n) {

    return e.loadPictureFile(n).then((function(t) {

        return localOptions.beforeSendingToServerCallback  &&  localOptions.beforeSendingToServerCallback(), e.getCenteredResizedImageDataURL_(t, localOptions.maxWidth, localOptions.maxHeight)
    }))
}
}, {

key: "getCenteredResizedImageDataURL_",
value: function(e, t, n) {

    return new Promise((function(a, r) {

        var o = new Image;
        o.onload = function() {

            var r = o.naturalWidth,
            i = o.naturalHeight;
            if (r > t  &&  i > n) {

                var s = r / t,
                l = i / n,
                u = s < l ? s : l,
                c = HSApp.Util.Image.resize(o, r / u, i / u),
                d = HSApp.Util.Image.toDataURL(c, "image/png");
                c.xRelease(), a(d)
            } else a(e)
    }, o.src = e
}))
}
}]);
var t
}()
}
