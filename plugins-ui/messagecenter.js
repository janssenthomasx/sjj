/**
 * Module: MessageCenter
 * Original ID: 769980
 * Exports: MessageCenter
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.messageCenter = t.MessageCenter = void 0;
var o = i(n(796219)),
a = i(n(751224)),
r = i(n(420799)),
s = i(n(684190)),
l = i(n(999944)),
c = n(422422),
u = n(518193),
d = t.MessageCenter = function() {

    return (0, l.default)((function e() {

        var t = this;
        (0, s.default)(this, e), this.socket = void 0, this.connectCount = 0, this.status = void 0, this.listenMap = void 0, this.heart = new p, this.status = "new", this.listenMap = {
        }, adskUser.signalLoginCompleted.listen((function(e) {

        var n;
        "fp"  ! ==   u.HSApp.Config.TENANT  &&  (null  ==  e  ||  null   == =  (n = e.data)  ||  void 0   == =  n ? void 0 : n.isLogin)  &&  t.open()
    })), window.addEventListener("unload", (function() {

    t.close()
}))
}), [{

    key: "close",
    value: function() {

        var e;
        this.socket  &&  (this.socket.onclose = null, this.socket.onerror = null, this.socket.onmessage = null, this.socket.onopen = null, null  ==  this  ||  null   == =  (e = this.socket)  ||  void 0   == =  e  ||  e.close(), this.heart.reset(), this.status = "closed")
    }
}, {

key: "listen",
value: function(e, t) {

    this.listenMap[e]  ||  (this.listenMap[e] = []), this.listenMap[e].push(t)
}
}, {

key: "emit",
value: function(e) {

    var t = e.type,
    n = e.data;
    this.listenMap[t]  &&  (0, r.default)(this.listenMap[t]).forEach((function(e) {

        e  &&  e(n, t)
    }))
}
}, {

key: "getToken",
value: (t = (0, a.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, (0, c.getWebsocketToken)().catch((function() {

                return {

                    token: null
                }
        }));
    case 1:
    return e.abrupt("return", e.sent);
    case 2:
    case "end":
    return e.stop()
}
}), e)
}))), function() {

return t.apply(this, arguments)
})
}, {

key: "connect",
value: function(e) {

    var t = this;
    this.close(), this.status = "opening";
    var n = u.HSApp.Config.WS_NOTIFICATION_3D,
    i = "";
    i = "ea"   == =  u.HSApp.Config.VERSION ? "".concat(n, "/websocket/ea/").concat(e) : "".concat(n, "/websocket/user/").concat(e);
    try {

        this.socket = new WebSocket(i)
    } catch (e) {

    return void this.reopen()
}
this.socket.onopen = function(e) {

    t.status = "opened"
}, this.socket.onclose = function(e) {

"closed"  ! ==   t.status  &&  t.reopen()
}, this.socket.onerror = function(e) {

t.reopen()
}, this.socket.onmessage = function(e) {

try {

    var n;
    if ("pang"   == =  e.data) return;
    var i = JSON.parse(e.data);
    "message"   == =  (null  ==  i ? void 0 : i.type)  &&  "连接成功"   == =  (null  ==  i  ||  null   == =  (n = i.data)  ||  void 0   == =  n ? void 0 : n.message)  &&  (t.connectCount = 0, t.heart.reset(t.socket).start()), t.emit(i)
} catch (e) {
}
}
}
}, {

key: "reopen",
value: function() {

    var e = this;
    this.close(), setTimeout((function() {

        e.connectCount++, e.connectCount > 5 ? u.HSApp.Logger.errorLogger.push("feedback-websockt-error", {

            description: "反馈websocket连接失败"
        }, {
    }) : e.open()
}), 2e4)
}
}, {

key: "open",
value: (e = (0, a.default)(o.default.mark((function e() {

    var t, n;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if ("opening"  ! ==   this.status  &&  "opened"  ! ==   this.status) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        return this.status = "opening", e.next = 2, this.getToken();
        case 2:
        if (t = e.sent, n = t.token) {

            e.next = 3;
            break
        }
    return this.reopen(), e.abrupt("return");
    case 3:
    this.connect(n);
    case 4:
    case "end":
    return e.stop()
}
}), e, this)
}))), function() {

return e.apply(this, arguments)
})
}]);
var e,
t
}(),
p = function() {

    return (0, l.default)((function e() {

        (0, s.default)(this, e), this.websocket = void 0, this.timeout = 48e4, this.serverTimeoutObj = void 0
    }), [{

        key: "reset",
        value: function(e) {

            return this.websocket = e, clearInterval(this.serverTimeoutObj), this
        }
}, {

key: "start",
value: function() {

    var e = this;
    this.serverTimeoutObj = window.setInterval((function() {

        var t = e.websocket;
        1  ==  (null  ==  t ? void 0 : t.readyState)  &&  (null  ==  t  ||  t.send("ping"))
    }), this.timeout)
}
}])
}();
t.messageCenter = new d
}
