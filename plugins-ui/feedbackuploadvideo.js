/**
 * Module: FeedbackUploadVideo
 * Original ID: 882371
 * Exports: FeedbackUploadVideo
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FeedbackUploadVideo = void 0;
var o = i(n(796219)),
a = i(n(751224)),
r = i(n(684190)),
s = i(n(999944)),
l = i(n(126007)),
c = i(n(474653)),
u = i(n(690294)),
d = n(97502),
p = n(734918);

function h(e, t, n) {

    return t = (0, c.default)(t),
    (0, l.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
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
t.FeedbackUploadVideo = function(e) {

    function t() {

        return (0, r.default)(this, t),
        h(this, t, arguments)
    }
return (0, u.default)(t, e),
(0, s.default)(t, [{

        key: "getValue",
        value: (n = (0, a.default)(o.default.mark((function e() {

            var t, n;
            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    if (t = function() {

                        return new Promise((function(e, t) {

                            var n = window.electron.ipcRenderer;
                            n.send(p.clientRecordingChannel), n.once(p.clientRecordingChannel, (function(n, i) {

                                i ? e(i) : t()
                            }))
                    }))
            }, this.state.checked) {

            e.next = 1;
            break
        }
    return e.abrupt("return");
    case 1:
    return e.next = 2, t();
    case 2:
    return n = e.sent, e.abrupt("return", n);
    case 3:
    case "end":
    return e.stop()
}
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}]);
var n
}(d.FeedbackSwitchBlock)
}
