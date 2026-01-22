/**
 * Module: ApplyAIMoodBoard
 * Original ID: 369614
 * Exports: ApplyAIMoodBoard
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ApplyAIMoodBoard = void 0;
var a = o(n(796219)),
i = o(n(751224)),
r = o(n(684190)),
l = o(n(999944)),
s = o(n(126007)),
c = o(n(474653)),
u = o(n(713688)),
d = o(n(690294)),
p = n(635589),
g = n(786073),
m = n(351698);

function h(e, t, n) {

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

function v(e, t, n, o) {

    var a = (0, u.default)((0, c.default)(1 & o ? e.prototype : e), t, n);
    return 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.ApplyAIMoodBoard = function(e) {

    function t() {

        var e;
        (0, r.default)(this, t);
        for (var n = arguments.length, o = new Array(n), l = 0; l < n; l++) o[l] = arguments[l];
        return (e = h(this, t, [].concat(o))).timerId = void 0,
        e.moodBoardData = void 0,
        e.templateId = void 0,
        e.executeCmd = function() {

            var t = (0, i.default)(a.default.mark((function t(n) {

                var o, i, r, l, s, c, u;
                return a.default.wrap((function(t) {

                    for (;;) switch (t.prev = t.next) {

                        case 0:
                        if (!((o = e._app.selectionManager.selected(!0)).length  &&  o[0] instanceof p.HSCore.Model.Face)) {

                            t.next = 4;
                            break
                        }
                    if (u = e.moodBoardData) {

                        t.next = 2;
                        break
                    }
                return t.next = 1, e.retryGetMoodBoardData(n  ||  e.templateId);
                case 1:
                u = t.sent;
                case 2:
                if (r = u) {

                    t.next = 3;
                    break
                }
            return t.abrupt("return", !1);
            case 3:
            if (l = null   == =  (i = o[0].roomInfos[0])  ||  void 0   == =  i ? void 0 : i.floors[0], !(s = l ? e._app.cmdManager.createCommand(HSFPConstants.CommandType.ApplyMoodBoardLayout, [l, r]) : void 0)) {

                t.next = 4;
                break
            }
        return (c = new p.HSCore.Util.SignalHook).listen(s.signalApplyStatusChanged, (function(t) {

            var n, o = t.data;
            "completed"   == =  o.status  &&  e.showPanel(o.unusedSeekIds, null   == =  (n = o.moodBoardData)  ||  void 0   == =  n ? void 0 : n.moodBoardImageUrl);
            c.dispose()
        })), e._app.selectionManager.unselectAll(), e._app.cmdManager.execute(s), t.abrupt("return", !0);
    case 4:
    return t.abrupt("return", !1);
    case 5:
    case "end":
    return t.stop()
}
}), t)
})));
return function(e) {

    return t.apply(this, arguments)
}
}(),
e
}
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "onExecute",
        value: function(e) {

            if (null  !=  e  &&  e.templateId) {

                this.templateId = e.templateId;
                var n = HSApp.Util.Face.detectSingleRoom();
                n  &&  !n.tagetRoom ? (LiveHint.show(ResourceManager.getString("plugin_cusomized_feature_modeling_draw_room"), 3e3, null, {

                    canclose: !0
                }), this._signalHook.listen(this._app.signalDocumentOpened, this._onDocumentOpened)) : v(t, "_showSelectRoom", this, 3)([])
        } else this._signalHook.listen(this._app.signalDocumentOpened, this._onDocumentOpened)
}
}, {

key: "_onDocumentOpened",
value: function() {

    v(t, "_onDocumentOpened", this, 3)([]), this.tryGetMoodBoardData()
}
}, {

key: "tryGetMoodBoardData",
value: (u = (0, i.default)(a.default.mark((function e() {

    var t, n, o;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return t = HSApp.Util.Url.getQueryStrings().templateId, e.next = 1, this.getJsonUrl(t);
            case 1:
            if (n = e.sent) {

                e.next = 2;
                break
            }
        return e.abrupt("return");
        case 2:
        return e.next = 3, this.fetchJsonData(n);
        case 3:
        (o = e.sent)  &&  (this.moodBoardData = o);
        case 4:
        case "end":
        return e.stop()
    }
}), e, this)
}))), function() {

return u.apply(this, arguments)
})
}, {

key: "retryGetMoodBoardData",
value: (c = (0, i.default)(a.default.mark((function e(t) {

    var n, o, i = this;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return (0, m.showLoading)({

                show: !0
            }), e.next = 1, this.retryPromise((function() {

            return i.getJsonUrl(t)
        }));
    case 1:
    if (n = e.sent, clearTimeout(this.timerId), (0, m.showLoading)({

        show: !1
    }), n) {

    e.next = 2;
    break
}
return LiveHint.show(ResourceManager.getString("apply_texture_error"), 3e3, (function() {

    LiveHint.hide()
}), {

canclose: !0
}), e.abrupt("return", void 0);
case 2:
return e.next = 3, this.fetchJsonData(n);
case 3:
if (!(o = e.sent)) {

    e.next = 4;
    break
}
return e.abrupt("return", o);
case 4:
return LiveHint.show(ResourceManager.getString("apply_texture_error"), 3e3, (function() {

    LiveHint.hide()
}), {

canclose: !0
}), e.abrupt("return", void 0);
case 5:
case "end":
return e.stop()
}
}), e, this)
}))), function(e) {

return c.apply(this, arguments)
})
}, {

key: "getJsonUrl",
value: (s = (0, i.default)(a.default.mark((function e(t) {

    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.abrupt("return", NWTK.mtop.designTemplates.aiMoodBoard({

                data: {

                    subTaskId: t
                }
        }).then((function(e) {

        return e  &&  e.ret  &&  e.ret[0].includes("SUCCESS")  &&  e.data  &&  e.data.hasData ? e.data.url : Promise.reject()
    })));
case 1:
case "end":
return e.stop()
}
}), e)
}))), function(e) {

return s.apply(this, arguments)
})
}, {

key: "fetchJsonData",
value: (o = (0, i.default)(a.default.mark((function e(t) {

    var n;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, fetch("".concat(t, "?t=").concat(Date.now()), {

                headers: {

                    "Cache-Control": "no-cache",
                    Pragma: "no-cache"
                }
        });
    case 1:
    if ((n = e.sent).ok) {

        e.next = 2;
        break
    }
return e.abrupt("return", Promise.reject());
case 2:
return e.abrupt("return", n.json());
case 3:
case "end":
return e.stop()
}
}), e)
}))), function(e) {

return o.apply(this, arguments)
})
}, {

key: "retryPromise",
value: (n = (0, i.default)(a.default.mark((function e(t) {

    var n, o, i = this,
    r = arguments;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = r.length > 1  &&  void 0  ! ==   r[1] ? r[1] : 12, o = r.length > 2  &&  void 0  ! ==   r[2] ? r[2] : 5e3, e.prev = 1, e.next = 2, t();
            case 2:
            return e.abrupt("return", e.sent);
            case 3:
            if (e.prev = 3, e.catch(1), 0  ! ==   n) {

                e.next = 4;
                break
            }
        return e.abrupt("return", Promise.resolve());
        case 4:
        return e.next = 5, new Promise((function(e) {

            i.timerId = setTimeout(e, o)
        }));
    case 5:
    return e.abrupt("return", this.retryPromise(t, n - 1, o));
    case 6:
    case "end":
    return e.stop()
}
}), e, this, [
[1, 3]
])
}))), function(e) {

return n.apply(this, arguments)
})
}, {

key: "showPanel",
value: function(e, t) {

    0  ! ==   e.length  &&  this._app.pluginManager.getPlugin(HSFPConstants.PluginType.Autostyler).showMaterialPickUpPage({

        data: [
            ["", e]
        ],
    showPanel: !0,
    classNames: "apply-ai-mood-board-pick-up-page",
    hideDesignInfo: !0,
    coverImage: t,
    title: "Apply AI Mood Board"
})
}
}]);
var n,
o,
s,
c,
u
}(g.CommunityInspirationAction)
}
