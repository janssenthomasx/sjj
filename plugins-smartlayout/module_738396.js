/**
 * Module: module_738396
 * Original ID: 738396
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(796219)),
i = o(n(797560)),
r = o(n(751224)),
l = o(n(684190)),
s = o(n(999944)),
c = n(739696),
u = n(573714),
d = n(94184),
p = n(635589),
g = n(208991),
m = n(685904),
h = o(n(612839)),
f = n(873185),
v = n(466280),
y = n(495844);

function b(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var o = Object.getOwnPropertySymbols(e);
        t  &&  (o = o.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, o)
}
return n
}

function _(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? b(Object(n), !0).forEach((function(t) {

        (0, i.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : b(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
t.default = function() {

    return (0, s.default)((function e() {

        var t = this;
        (0, l.default)(this, e), this.ui = void 0, this.remindFunctions = [], this.envConfig = void 0, this.defaultEnvConfig = {

            getTargetRect: function() {

                var e = document.querySelector(".teaching-ability-button-wrapper"),
                n = null  ==  e ? void 0 : e.getBoundingClientRect();
                return n  &&  n.width  &&  n.height  ||  (n = t.getRightPosition()), n
            },
        getTheme: function() {

            return "teaching-light"
        }
}, this.closeFunctions = void 0, this.intoNowFunction = "", this.remindKey = "", this.signalHook = void 0, this.remindOptions = void 0, this.isNewUser = void 0, this.ui = new c.UI, this.envConfig = {
}, this.signalHook = new p.HSCore.Util.SignalHook(this), this.closeFunctions = {
}, this.windowResize = (0, f.debounce)(this.windowResize.bind(this), 200), this.checkTeaching = this.checkTeaching.bind(this)
}), [{

    key: "getRightPosition",
    value: function() {

        return {

            x: document.body.clientWidth - 100,
            y: 0,
            width: 40,
            height: 40
        }
}
}, {

key: "init",
value: (i = (0, r.default)(a.default.mark((function e() {

    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            this.uninit(), this.ui.init(), this.fetchRemindFunctions(), this.initSignal(), h.default.init();
            case 1:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function() {

return i.apply(this, arguments)
})
}, {

key: "uninit",
value: function() {

    this.signalHook.unlistenAll(), h.default.uninit()
}
}, {

key: "onDeactive",
value: function() {

    this.uninit()
}
}, {

key: "initSignal",
value: function() {

    var e = HSApp.App.getApp();
    this.signalHook.listen(e.environmentManager.signalEnvironmentActivated, this.environmentActivated, this), this.signalHook.listen(e.cmdManager.signalCommandStarted, this.commandStarted, this), this.signalHook.listen(e.cmdManager.signalCommandTerminated, this.commandTerminated, this), this.signalHook.listen(e.signalCustomFunctionStart, this.customFunctionStart), this.signalHook.listen(e.signalCustomFunctionTerminated, this.customFunctionTerminated), window.addEventListener("resize", this.windowResize)
}
}, {

key: "windowResize",
value: function() {

    this.remindKey  &&  this.remindOptions  &&  this.showRemind(this.remindOptions)
}
}, {

key: "removeSignal",
value: function() {

    this.signalHook.unlistenAll(), window.removeEventListener("resize", this.windowResize)
}
}, {

key: "customFunctionStart",
value: function(e) {

    var t, n = null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.key;
    n  &&  this.intoFunction({

        key: n,
        type: u.ConfigTypeEnum.functions
    })
}
}, {

key: "customFunctionTerminated",
value: function(e) {

    var t, n = null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t  ||  null   == =  (t = t.cmd)  ||  void 0   == =  t ? void 0 : t.key;
    n  &&  this.outFunction({

        key: n,
        type: u.ConfigTypeEnum.functions
    })
}
}, {

key: "commandTerminated",
value: function(e) {

    var t, n = null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t  ||  null   == =  (t = t.cmd)  ||  void 0   == =  t ? void 0 : t.type;
    n  &&  this.outFunction({

        key: n,
        type: u.ConfigTypeEnum.functions
    })
}
}, {

key: "commandStarted",
value: function(e) {

    var t, n, o, a = null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t  ||  null   == =  (t = t.cmd)  ||  void 0   == =  t ? void 0 : t.type;
    if (a) {

        var i = null  ==  e  ||  null   == =  (n = e.data)  ||  void 0   == =  n  ||  null   == =  (n = n.cmd)  ||  void 0   == =  n  ||  null   == =  (o = n.getMode)  ||  void 0   == =  o ? void 0 : o.call(n);
        i  &&  (a = "".concat(a, ".").concat(i)), a  &&  this.intoFunction({

            key: a,
            type: u.ConfigTypeEnum.functions
        })
}
}
}, {

key: "environmentActivated",
value: function(e) {

    var t = e.data.newEnvironmentId;
    "empty"  ! ==   t  &&  t  ! ==   this.remindKey  &&  (t = this.moduleHandle(t), this.closeRemind({

        key: this.remindKey
    }), this.intoFunction({

    key: t,
    type: u.ConfigTypeEnum.labels
}))
}
}, {

key: "fetchRemindFunctions",
value: (o = (0, r.default)(a.default.mark((function e() {

    var t;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, (0, g.queryRemindFunctionList)({

                domain: this.getDomain(),
                magic: this.getMagic()
            });
        case 1:
        if (t = e.sent) {

            e.next = 2;
            break
        }
    t = [];
    case 2:
    return this.remindFunctions = t, e.next = 3, (0, g.queryRemindNewUser)();
    case 3:
    this.isNewUser = e.sent;
    case 4:
    case "end":
    return e.stop()
}
}), e, this)
}))), function() {

return o.apply(this, arguments)
})
}, {

key: "getTeachingAbilityButton",
value: function(e) {

    var t = this,
    n = e.buttonTheme,
    o = e.theme,
    a = e.module,
    i = e.className;
    return this.ui.getTeachingAbilityButton({

        buttonTheme: n  ||  o  ||  "teaching-light",
        showModel: function(e) {

            var n = e.button;
            t.showModel({

                module: a,
                theme: o  ||  "teaching-light",
                button: n
            })
    },
className: i
})
}
}, {

key: "isShowGuide",
value: function() {

    var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Guide);
    return !(!e  ||  !e.showGuide())
}
}, {

key: "showModel",
value: function(e) {

    var t, n, o, a, i, r;
    if (!this.isShowGuide()) {

        "function"  ==  typeof e.module ? r = e.module() : "string"  ==  typeof e.module  &&  (r = e.module), r = this.getModule(r);
        var l = _(_({
        }, this.defaultEnvConfig), this.getEnvConfig()),
    s = e.theme  ||  (null  ==  l  ||  null   == =  (t = l.getTheme)  ||  void 0   == =  t ? void 0 : t.call(l)),
    c = e.button  ||  (null  ==  l  ||  null   == =  (n = l.getTargetRect)  ||  void 0   == =  n ? void 0 : n.call(l))  ||  (null   == =  (o = this.defaultEnvConfig)  ||  void 0   == =  o  ||  null   == =  (a = o.getTargetRect)  ||  void 0   == =  a ? void 0 : a.call(o));
    c  &&  0  ! ==   c.width  ||  (c = this.getRightPosition());
    var u = {

        name: "HomePage",
        data: {

            module: r,
            userGuide: null  ==  e  ||  null   == =  (i = e.data)  ||  void 0   == =  i ? void 0 : i.userGuide
        }
},
d = (null  ==  e ? void 0 : e.showPage)  ||  u;
this.ui.showModel({

    data: {

        showPage: d
    },
button: c,
theme: s
})
}
}
}, {

key: "closeModel",
value: function() {

    this.ui.closeModel()
}
}, {

key: "getRemindConfig",
value: (n = (0, r.default)(a.default.mark((function e(t) {

    var n;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, (0, g.queryFunctionConfig)({

                type: t.type,
                keyWord: t.key,
                magic: this.getMagic(),
                domain: this.getDomain()
            }).catch((function() {
        }));
    case 1:
    return n = e.sent, e.abrupt("return", n);
    case 2:
    case "end":
    return e.stop()
}
}), e, this)
}))), function(e) {

return n.apply(this, arguments)
})
}, {

key: "intoFunction",
value: (t = (0, r.default)(a.default.mark((function e(t) {

    var n, o, i, r;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (o = t.type, i = t.key, o  ! ==   u.ConfigTypeEnum.functions  ||  this.remindFunctions.some((function(e) {

                return e.functionKey   == =  i
            }))) {

            e.next = 1;
            break
        }
    return e.abrupt("return");
    case 1:
    if (!this.closeFunctions[i]) {

        e.next = 2;
        break
    }
return e.abrupt("return");
case 2:
if (this.remindKey  ! ==   i) {

    e.next = 3;
    break
}
return e.abrupt("return");
case 3:
return this.intoNowFunction = i, e.next = 4, this.getRemindConfig(t);
case 4:
if ((r = e.sent)  &&  r.ruleId  &&  null  ! ==   (n = r.contents)  &&  void 0  ! ==   n  &&  n.length  &&  this.intoNowFunction   == =  i) {

    e.next = 5;
    break
}
return e.abrupt("return");
case 5:
this.showRemind({

    key: i,
    type: o,
    config: r
});
case 6:
case "end":
return e.stop()
}
}), e, this)
}))), function(e) {

return t.apply(this, arguments)
})
}, {

key: "outFunction",
value: function(e) {
}
}, {

key: "showRemind",
value: (e = (0, r.default)(a.default.mark((function e(t) {

    var n, o, i, l, s, c, d, p, h, f, v, y, b = this;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (s = t.key, c = t.type, d = t.config, p = HSApp.Util.Url.getQueryStrings(), !this.isShowGuide()  &&  "true"  ! ==   p.hxrr) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        if (null  !=  d  &&  d.ruleId) {

            e.next = 2;
            break
        }
    return e.abrupt("return");
    case 2:
    if (this.remindKey  ! ==   s  &&  this.logRemind({

        actionType: "teaching.remind",
        description: "教程唤醒",
        id: "整体曝光",
        name: "整体曝光",
        config: d
    }), null   == =  (n = m.contentConfig[d.awakeType])  ||  void 0   == =  n  ||  !n.checkTeaching) {

    e.next = 3;
    break
}
return this.checkTeaching(d.contents[0]), e.abrupt("return");
case 3:
this.remindOptions = t, h = _(_({
}, this.defaultEnvConfig), this.getEnvConfig()), f = (null  ==  h  ||  null   == =  (o = h.getTheme)  ||  void 0   == =  o ? void 0 : o.call(h))  ||  "teaching-light", v = (null  ==  h  ||  null   == =  (i = h.getTargetRect)  ||  void 0   == =  i ? void 0 : i.call(h))  ||  this.getRightPosition(), y = !1, null  ! ==   (l = v)  &&  void 0  ! ==   l  &&  l.width  &&  v.height  ||  (v = this.getRightPosition(), y = !0), this.remindKey = s, this.ui.showRemind({

key: s,
type: d.awakeType,
theme: f  ||  "teaching-light",
targetRect: v,
data: d.contents,
hideArrow: y,
close: function() {

    var e, t;
    b.closeRemind({

        key: s
    }), c   == =  u.ConfigTypeEnum.labels ? (0, g.noRemind)({

    ruleId: d.ruleId
}) : c   == =  u.ConfigTypeEnum.functions  &&  (b.closeFunctions[s] = !0), null   == =  (e = m.contentConfig[d.awakeType])  ||  void 0   == =  e  ||  null   == =  (t = e.closed)  ||  void 0   == =  t  ||  t.call(e, {

theme: f,
targetRect: v,
key: s,
type: c,
config: d
}), b.logRemind({

actionType: "teaching.remind.close",
description: "教程唤醒-关闭",
id: "close",
name: "关闭",
config: d
})
},
noRemind: function() {

    var e = (0, r.default)(a.default.mark((function e() {

        var t, n;
        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, (0, g.noRemind)({

                    ruleId: d.ruleId
                });
            case 1:
            b.fetchRemindFunctions().catch(), b.closeRemind({

                key: s
            }), null   == =  (t = m.contentConfig[d.awakeType])  ||  void 0   == =  t  ||  null   == =  (n = t.noRemind)  ||  void 0   == =  n  ||  n.call(t, {

            theme: f,
            targetRect: v,
            key: s,
            type: c,
            config: d
        }), b.logRemind({

        actionType: "teaching.remind.not.remind",
        description: "教程唤醒-不再提醒",
        id: "not.remind",
        name: "不再提醒",
        config: d
    });
case 2:
case "end":
return e.stop()
}
}), e)
})));
return function() {

    return e.apply(this, arguments)
}
}(),
checkTeaching: function(e) {

    b.checkTeaching(e), c   == =  u.ConfigTypeEnum.functions  &&  (b.closeRemind({

        key: s
    }), b.closeFunctions[s] = !0), b.logRemind({

    actionType: "teaching.remind.check",
    description: "教程唤醒-查看详情",
    id: "check",
    name: "查看详情",
    config: d
})
}
});
case 4:
case "end":
return e.stop()
}
}), e, this)
}))), function(t) {

return e.apply(this, arguments)
})
}, {

key: "logRemind",
value: function(e) {

    var t, n = e.actionType,
    o = e.description,
    a = e.id,
    i = e.name,
    r = e.config,
    l = this.getDomain(),
    s = (null   == =  (t = d.domainList.find((function(e) {

        return e.key   == =  l
    })))  ||  void 0   == =  t ? void 0 : t.name)  ||  l;
(0, v.logRemind)({

    actionType: n,
    description: o,
    clicksRatio: {

        id: a,
        name: i,
        subItem: {

            id: r.awakeType.toString(),
            name: m.contentConfig[r.awakeType].name,
            subItem: {

                id: this.isNewUser ? "new-user" : "old-user",
                name: this.isNewUser ? "新用户" : "老用户",
                subItem: {

                    id: l,
                    name: s,
                    subItem: {

                        id: r.functionKey  ||  r.labelCode  ||  "",
                        name: r.function  ||  r.label  ||  ""
                    }
            }
    }
}
}
})
}
}, {

key: "checkTeaching",
value: function(e) {

    if (null  !=  e  &&  e.articleUrl  &&  null  !=  e  &&  e.articleTitle) return this.showModel({

        showPage: {

            name: "ArticlePage",
            data: {

                url: e.articleUrl,
                title: e.articleTitle
            }
    }
});
null  !=  e  &&  e.marketUrl  &&  window.open(e.marketUrl)
}
}, {

key: "closeRemind",
value: function(e) {

    this.ui.closeRemind(), this.remindKey = "", this.remindOptions = void 0
}
}, {

key: "getModule",
value: function(e) {

    var t = e  ||  "";
    if (!t) {

        var n, o = this.getEnvConfig();
        t = (null  ==  o  ||  null   == =  (n = o.getModule)  ||  void 0   == =  n ? void 0 : n.call(o))  ||  ""
    }
return t = t  ||  HSApp.App.getApp().activeEnvironmentId, t = this.moduleHandle(t)
}
}, {

key: "getEnvConfig",
value: function() {

    return Object.values(this.envConfig).find((function(e) {

        var t;
        return null   == =  (t = e.getModule)  ||  void 0   == =  t ? void 0 : t.call(e)
    }))
}
}, {

key: "moduleHandle",
value: function(e) {

    var t = {

        "ncustomizedfeaturemodel.ncustomizedbackgroundwall": function() {

            return "customizedfeaturemodel.customizedbackgroundwall"
        },
    "ncustomizedfeaturemodel.ncustomizedceilingmodel": function() {

        return "customizedfeaturemodel.customizedceilingmodel"
    },
"ncustomizedfeaturemodel.ncustomizedplatform": function() {

    return "customizedfeaturemodel.customizedplatform"
}
};
return t[e] ? t[e](e) : e
}
}, {

key: "getMagic",
value: function() {

    return (0, y.getMagic)()
}
}, {

key: "getDomain",
value: function() {

    return (0, y.getDomain)()
}
}, {

key: "registerEnvConfig",
value: function(e, t) {

    this.envConfig[e] = t
}
}]);
var e,
t,
n,
o,
i
}()
}
