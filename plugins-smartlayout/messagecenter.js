/**
 * Module: MessageCenter
 * Original ID: 827085
 * Exports: MessageCenter
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.messageCenter = t.MessageCenter = void 0;
var a = o(n(796219)),
i = o(n(751224)),
r = o(n(420799)),
l = o(n(684190)),
s = o(n(999944)),
c = n(779462),
u = n(635589),
d = n(518193),
p = t.MessageCenter = function() {

    return (0, s.default)((function e() {

        var t = this;
        (0, l.default)(this, e), this.socket = void 0, this.connectCount = 0, this.status = void 0, this.listenMap = void 0, this.heart = new g, this.connectSignal = void 0, this.status = "new", this.listenMap = {
        }, this.connectSignal = new u.HSCore.Util.Signal, adskUser.signalLoginCompleted.listen((function(e) {

        var n;
        "fp"  ! ==   d.HSApp.Config.TENANT  &&  (null  ==  e  ||  null   == =  (n = e.data)  ||  void 0   == =  n ? void 0 : n.isLogin)  &&  t.open()
    })), window.addEventListener("unload", (function() {

    t.close()
}))
}), [{

    key: "send",
    value: function(e) {

        var t = "";
        try {

            t = JSON.stringify(e)
        } catch (e) {
    }
this.socket.send(t)
}
}, {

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

key: "unlisten",
value: function(e, t) {

    if (this.listenMap[e]) {

        var n = this.listenMap[e].indexOf(t);
        - 1  ! ==   n  &&  this.listenMap[e].splice(n, 1)
    }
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
value: (t = (0, i.default)(a.default.mark((function e() {

    return a.default.wrap((function(e) {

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
    var n = d.HSApp.Config.WS_NOTIFICATION_3D,
    o = "".concat(n, "/websocket/common/").concat(e);
    try {

        this.socket = new WebSocket(o)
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
    var o = JSON.parse(e.data);
    "message"   == =  (null  ==  o ? void 0 : o.type)  &&  "连接成功"   == =  (null  ==  o  ||  null   == =  (n = o.data)  ||  void 0   == =  n ? void 0 : n.message)  &&  (t.connectCount = 0, t.heart.reset(t.socket).start(), t.connectSignal.dispatch({

        socket: t.socket,
        messageCenter: t
    })), t.emit(o)
} catch (e) {
}
}
}
}, {

key: "reopen",
value: function() {

    var e = this;
    this.close(), setTimeout((function() {

        e.connectCount++, e.connectCount > 5 ? d.HSApp.Logger.errorLogger.push("message-websockt-error", {

            description: "message中心websocket连接失败"
        }, {
    }) : e.open()
}), 2e4)
}
}, {

key: "open",
value: (e = (0, i.default)(a.default.mark((function e() {

    var t, n;
    return a.default.wrap((function(e) {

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
g = function() {

    return (0, s.default)((function e() {

        (0, l.default)(this, e), this.websocket = void 0, this.timeout = 48e4, this.serverTimeoutObj = void 0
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
t.messageCenter = new p
}
