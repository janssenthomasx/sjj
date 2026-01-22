/**
 * Module: UploadThumbTask
 * Original ID: 119462
 * Exports: UploadThumbTask
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UploadThumbTask = void 0;
var r = a(n(796219)),
o = a(n(751224)),
i = a(n(684190)),
s = a(n(999944)),
l = a(n(664072));
t.UploadThumbTask = function() {

    return (0, s.default)((function e() {

        (0, i.default)(this, e)
    }), [{

        key: "execute",
        value: (e = (0, o.default)(r.default.mark((function e(t, n) {

            var a;
            return r.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    if (t.updateThumbnail) {

                        e.next = 1;
                        break
                    }
                return e.abrupt("return", {

                    status: "success"
                });
            case 1:
            return a = HSApp.App.getApp(), e.abrupt("return", l.default.exportImgFromCanvas(a, "thumbnail 3d", {

                width: 960,
                height: 540,
                forground: !1
            }).then((function(e) {

            return a.designMetadata.set("threeDThumbnail", e), {

                status: "success"
            }
    })));
case 2:
case "end":
return e.stop()
}
}), e)
}))), function(t, n) {

return e.apply(this, arguments)
})
}]);
var e
}()
}
