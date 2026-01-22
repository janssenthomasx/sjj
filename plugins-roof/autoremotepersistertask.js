/**
 * Module: AutoRemotePersisterTask
 * Original ID: 164659
 * Exports: AutoRemotePersisterTask
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AutoRemotePersisterTask = void 0;
var r = a(n(796219)),
o = a(n(751224)),
i = a(n(684190)),
s = a(n(999944)),
l = a(n(967752)),
u = a(n(664072)),
c = HSApp.Io.Request.Design;
t.AutoRemotePersisterTask = function() {

    return (0, s.default)((function e() {

        (0, i.default)(this, e)
    }), [{

        key: "execute",
        value: function(e, t) {

            var n, a = HSApp.App.getApp(),
            r = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.CollaborateEdit);
            return !(l.default.isOwner()  ||  (null  ==  r  ||  null   == =  (n = r.isCollaborate)  ||  void 0   == =  n ? void 0 : n.call(r)))  ||  a.designMetadata.get("versionId") ? Promise.resolve({

                status: "success"
            }) : this._doSave(e, t).then((function() {

            return Promise.resolve({

                status: "success"
            })
    }))
}
}, {

key: "_doSave",
value: (e = (0, o.default)(r.default.mark((function e(t, n) {

    var a, o, i, s, l, d;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (a = HSApp.App.getApp(), o = a.activeEnvironmentId, i = a.floorplan.jsonToString(n.data), s = void 0, ![HSFPConstants.Environment.ManualLighting, HSFPConstants.Environment.Render].includes(o)) {

                e.next = 1;
                break
            }(l = a.designMetadata.get("threeDThumbnail"))  &&  (s = l), e.next = 3;
        break;
        case 1:
        return e.next = 2, u.default.exportImgFromCanvas(a, "thumbnail 3d", {

            width: 1920,
            height: 1080,
            forground: !1
        }).catch((function() {

        return a.designMetadata.get("threeDThumbnail")
    }));
case 2:
s = e.sent;
case 3:
return e.next = 4, c.saveDesignJson(t.designId, i, n.ext, s);
case 4:
if (!(d = e.sent)  ||  !d.versionId) {

    e.next = 5;
    break
}
a.designMetadata.set("designVersion", d.versionId), e.next = 6;
break;
case 5:
if (a.designMetadata.get("designVersion")) {

    e.next = 6;
    break
}
return console.error("Save failed, no designVersion."), e.abrupt("return", Promise.reject({

    error: d
}));
case 6:
return d.data = HSApp.Util.Design.getRoomInfo(), e.next = 7, c.extractDesignExtraInfo(d);
case 7:
return e.abrupt("return", e.sent);
case 8:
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
