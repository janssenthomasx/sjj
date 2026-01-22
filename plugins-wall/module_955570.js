/**
 * Module: module_955570
 * Original ID: 955570
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(796219)),
o = i(n(751224)),
r = i(n(684190)),
l = i(n(999944)),
s = i(n(425418)),
c = n(499231),
u = s.default.enc.Utf8.parse("KGjnxaXNuU1BLElj");
t.default = function() {

    return (0, l.default)((function e() {

        (0, r.default)(this, e)
    }), [{

        key: "load",
        value: (e = (0, o.default)(a.default.mark((function e(t) {

            var n;
            return a.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return e.next = 1, this.isIntranet();
                    case 1:
                    if (e.sent) {

                        e.next = 2;
                        break
                    }
                return LiveHint.show("请在内网中加载JSON", 4e3, void 0, {

                    canclose: !0,
                    status: LiveHint.statusEnum.canops
                }), e.abrupt("return");
            case 2:
            if (!(n = JSON.parse((i = window.decodeURIComponent(t), s.default.AES.decrypt(i, "SHEJIJIAZHIJIuCavYRfRPXArQRrg", {

                iv: u,
                mode: s.default.mode.CBC,
                padding: s.default.pad.Pkcs7
            }).toString(s.default.enc.Utf8).toString()))).ext) {

            e.next = 3;
            break
        }
    return this.loadDesignData(n.data, n.ext), e.abrupt("return");
    case 3:
    this.loadJSONUrl(n.data, n.furnishingData);
    case 4:
    case "end":
    return e.stop()
}
var i
}), e, this)
}))), function(t) {

return e.apply(this, arguments)
})
}, {

key: "isIntranet",
value: function() {

    return Promise.race([new Promise((function(e) {

            return setTimeout((function() {

                return e(0)
            }), 3e3)
    })), fetch("https://dev.g.alicdn.com/flabfe/foo/0.0.1/a.js", {

    method: "HEAD"
})]).then((function() {

return !0
})).catch((function() {

return !1
}))
}
}, {

key: "loadDesignData",
value: function(e, t) {

    LiveHint.show("正在加载JSON", void 0, void 0, {

        status: LiveHint.statusEnum.loading
    }), NWTK.ajax.get(e, {

    dataType: "text"
}).then((function(e) {

var n = JSON.parse(e);
return (0, c.loadDesignData)(n, t)
})).then((function() {

LiveHint.show("加载JSON成功", 4e3, void 0, {

    canclose: !0,
    status: LiveHint.statusEnum.completed
})
})).catch((function() {

LiveHint.show("加载JSON失败", void 0, void 0, {

    canclose: !0,
    status: LiveHint.statusEnum.canops
})
}))
}
}, {

key: "loadJSONUrl",
value: function(e, t) {

    LiveHint.show("正在加载JSON", void 0, void 0, {

        status: LiveHint.statusEnum.loading
    }), NWTK.ajax.get(e, {

    dataType: "text"
}).then((function(e) {

var n = JSON.parse(e);
return (0, c.loadJSON)(n, t)
})).then((function() {

LiveHint.show("加载JSON成功", 4e3, void 0, {

    canclose: !0,
    status: LiveHint.statusEnum.completed
})
})).catch((function() {

LiveHint.show("加载JSON失败", void 0, void 0, {

    canclose: !0,
    status: LiveHint.statusEnum.canops
})
}))
}
}]);
var e
}()
}
