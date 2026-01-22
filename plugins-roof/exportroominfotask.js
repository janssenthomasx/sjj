/**
 * Module: ExportRoominfoTask
 * Original ID: 507622
 * Exports: ExportRoominfoTask
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExportRoominfoTask = void 0;
var r = a(n(796219)),
o = a(n(751224)),
i = a(n(684190)),
s = a(n(999944)),
l = n(580752),
u = a(n(138357)),
c = a(n(28086)),
d = a(n(701174)),
p = n(196341),
f = t.ExportRoominfoTask = function() {

    function e() {

        var t = this;
        (0, i.default)(this, e),
        this.hasPermission = void 0,
        this.hasPermission = !1,
        adskUser.signalLoginCompleted.listen((function(e) {

            var n;
            if (null  !=  e  &&  null  ! ==   (n = e.data)  &&  void 0  ! ==   n  &&  n.isLogin) {

                var a = ["DistributionStore", "CooperationChannel", "VisualOrderFunction"];
                NWTK.mtop.User.checkIhomePermission({

                    data: {

                        permissionNames: a.join(", "),
                        appCode: "EA_VISUALIZATION_ORDER"
                    }
            }).then((function(e) {

            var n, r, o;
            null  !=  e  &&  null  ! ==   (n = e.data)  &&  void 0  ! ==   n  &&  n.result ? t.hasPermission = null  ==  e  ||  null   == =  (r = e.data)  ||  void 0   == =  r  ||  null   == =  (r = r.result)  ||  void 0   == =  r  ||  null   == =  (o = r.some)  ||  void 0   == =  o ? void 0 : o.call(r, (function(e) {

                return a.includes(e.permissionName)  &&  e.accessible
            })) : t.hasPermission = !1
    }))
} else t.hasPermission = !1
}))
}
return (0, s.default)(e, [{

        key: "execute",
        value: (t = (0, o.default)(r.default.mark((function e(t, n) {

            var a, o, i, s, u;
            return r.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    if (this.hasPermission) {

                        e.next = 1;
                        break
                    }
                return e.abrupt("return", {

                    status: "success"
                });
            case 1:
            if (e.prev = 1, a = HSApp.App.getApp(), o = a.designMetadata.get("designId")) {

                e.next = 2;
                break
            }
        return e.abrupt("return", {

            status: "success"
        });
    case 2:
    i = l.ExportHandler.exportRoomDetailInfo(), s = JSON.stringify(i), this.uploadAsync(s).then((function(e) {

        NWTK.mtop.Design.exportRoominfo({

            data: {

                designId: o,
                fileType: "inventoryData",
                url: e
            }
    })
})).catch((function(e) {

HSApp.App.getApp().errorLogger.push("export.Roominfo.error", {

    description: "保存导出房间信息出错",
    errorStack: e,
    errorInfo: e
})
})), e.next = 4;
break;
case 3:
e.prev = 3, u = e.catch(1), HSApp.App.getApp().errorLogger.push("export.Roominfo.error", {

    description: "保存导出房间信息出错",
    errorStack: u,
    errorInfo: u
});
case 4:
return e.abrupt("return", {

    status: "success"
});
case 5:
case "end":
return e.stop()
}
}), e, this, [
[1, 3]
])
}))), function(e, n) {

return t.apply(this, arguments)
})
}, {

key: "uploadAsync",
value: function(e) {

    var t = this,
    n = {

        fileType: "json",
        tenant: u.default.tenant
    };
return NWTK.mtop.Design.getDesignUploadUrl({

    data: n,
    options: {

        timeout: 6e4
    }
}).then((function(n) {

var a = n.data;
return n  &&  n.ret[0].includes("SUCCESS")  &&  a  &&  a.url ? t.uploadJsonFileToOssUrl(a.url, e, {
}, !0) : Promise.reject(n)
}))
}
}, {

key: "uploadJsonFileToOssUrl",
value: function(e, t, n) {

    var a = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3];
    a  &&  (t = p.gzip(t), t = new Blob([t], {

        type: "application/json;
        charset=x-user-defined"
    }));
var r = n  ||  {
};
return Object.assign(r, a ? {

    dataType: void 0,
    processData: !1,
    contentType: "application/octet-stream",
    headers: {

        "x-oss-object-acl": "public-read",
        "Content-Type": "application/json;
        charset=UTF-8",
        "Content-Encoding": "gzip"
    }
} : {

dataType: void 0,
headers: {

    "x-oss-object-acl": "public-read",
    "Content-Type": "application/json;
    charset=UTF-8"
}
}), c.default.put(e, t, r).then((function() {

return d.default.clearParams(e)
}))
}
}], [{

key: "getExportRoominfoTask",
value: function() {

    if (!e.exportRoominfoTask) {

        var t = new e;
        e.exportRoominfoTask = t
    }
return e.exportRoominfoTask
}
}]);
var t
}();
f.exportRoominfoTask = void 0
}
