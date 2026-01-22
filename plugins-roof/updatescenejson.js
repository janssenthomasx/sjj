/**
 * Module: UpdateSceneJson
 * Original ID: 92770
 * Exports: UpdateSceneJson
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UpdateSceneJson = void 0;
var r = a(n(796219)),
o = a(n(751224)),
i = a(n(684190)),
s = a(n(999944));
t.UpdateSceneJson = function() {

    return (0, s.default)((function e() {

        (0, i.default)(this, e)
    }), [{

        key: "execute",
        value: (t = (0, o.default)(r.default.mark((function e(t, n) {

            return r.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return e.prev = 0, e.next = 1, this.updateJson();
                    case 1:
                    e.next = 3;
                    break;
                    case 2:
                    e.prev = 2, e.catch(0);
                    case 3:
                    return e.abrupt("return", {

                        status: "success"
                    });
                case 4:
                case "end":
                return e.stop()
            }
    }), e, this, [
    [0, 2]
])
}))), function(e, n) {

return t.apply(this, arguments)
})
}, {

key: "updateJson",
value: (e = (0, o.default)(r.default.mark((function e() {

    var t, n, a, o, i;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = HSApp.App.getApp(), a = n.designMetadata.get("designId"), e.next = 1, NWTK.mtop.Design.sceneJsonUrl({

                data: {

                    designId: a
                }
        });
    case 1:
    if (o = e.sent, i = null  ==  o  ||  null   == =  (t = o.data)  ||  void 0   == =  t ? void 0 : t.aclUrl) {

        e.next = 2;
        break
    }
return e.abrupt("return", {

    status: "error",
    res: o
});
case 2:
return e.next = 3, n.pluginManager.getPlugin("hsw.plugin.render.Plugin").getHandler().uploadSceneData(i, {

    oss: {

        headers: {

            "x-oss-object-acl": "public-read",
            "Content-Type": "application/json;
            charset=UTF-8"
        }
}
});
case 3:
return e.abrupt("return", {

    status: "success"
});
case 4:
case "end":
return e.stop()
}
}), e)
}))), function() {

return e.apply(this, arguments)
})
}]);
var e,
t
}()
}
