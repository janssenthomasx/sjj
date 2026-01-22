/**
 * Module: NoPermissionModelHandle
 * Original ID: 93849
 * Exports: NoPermissionModelHandle
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NoPermissionModelHandle = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
u = a(n(690294)),
p = n(280387),
d = n(518193);

function g(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.NoPermissionModelHandle = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = g(this, t)).isHeartbeat = !1,
        e
    }
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "init",
        value: (n = (0, i.default)(o.default.mark((function e(t) {

            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return e.next = 1, this.jumpToDesignCaseDetail(t.designId);
                    case 1:
                    return e.abrupt("return", {

                        cancel: !0
                    });
                case 2:
                case "end":
                return e.stop()
            }
    }), e, this)
}))), function(e) {

return n.apply(this, arguments)
})
}, {

key: "jumpToDesignCaseDetail",
value: function(e) {

    var t = this,
    n = {

        designId: e
    };
return NWTK.mtop.Design.checkDesignDetailPage({

    data: n
}).then((function(e) {

var n = e.data;
if (e  &&  e.ret[0].includes("SUCCESS")  &&  n  &&  n.caseId) {

    var a = t.encode(n.caseId),
    o = "".concat(d.HSApp.PartnerConfig.EZHOME_DESIGN_CASE, "anlixiangqing/my/").concat(a).concat(n.caseId);
    "fp"   == =  d.HSApp.Config.TENANT  &&  (o = "".concat(d.HSApp.PartnerConfig.EZHOME_DESIGN_CASE, "projectDetail/").concat(n.caseId, "?permission=no")), window.location.replace(o)
}
})).catch((function(e) {
}))
}
}, {

key: "encode",
value: function(e) {

    var t = CryptoJS.enc.Base64.stringify(CryptoJS.enc.Utf8.parse(e + "mPrkjU^q6z3Md53wKfRTA4lQ#xUMieu@"));
    return CryptoJS.MD5(t).toString().substr(16)
}
}]);
var n
}(p.ModelHandle)
}
