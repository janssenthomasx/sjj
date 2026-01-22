/**
 * Module: module_379354
 * Original ID: 379354
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(690294)),
    c = n(488045),
    u = n(57618),
    d = n(100);

    function p(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
var m = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = p(this, t, [{

                name: "Task Center Plugin",
                description: "task center plugin",
                dependencies: ["hsw.brand.ezhome.firstlogin.Plugin"]
            }])).importFloorplanSignal = new HSCore.Util.Signal,
    e.panoramarenderSignal = new HSCore.Util.Signal,
    e.inspirationLibrarySignal = new HSCore.Util.Signal,
    e._handler = void 0,
    e._dependencies = {

        permission: !1,
        documentOpened: !1,
        configReady: !1
    },
e._handler = new c.TaskHander,
e._init(),
e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_init",
        value: function() {

            this.handler.init()
        }
}, {

key: "onActive",
value: function(e, t) {

    var n = this,
    o = t["hsw.brand.ezhome.firstlogin.Plugin"];
    o  &&  o.signalCheckPermissionsCompleted.listen((function() {

        n._dependencies.permission = !0, n.start()
    })), HSApp.App.getApp().signalDocumentOpened.listen((function(e) {

    HSApp.App.getApp().appParams.assetId  &&  e.data.isNewDocument  ||  (n._dependencies.documentOpened = !0), n.start()
})), this.handler.configReadySignal.listen((function() {

n._dependencies.configReady = !0, n.start()
}))
}
}, {

key: "start",
value: function() {

    var e = this,
    t = !0;
    Object.keys(this._dependencies).forEach((function(n) {

        e._dependencies[n]  ||  (t = !1)
    })), t  &&  (u.TaskTemplate.forEach((function(e) {

    var t;
    null   == =  (t = e.listen)  ||  void 0   == =  t  ||  t.call(e)
})), this.handler.loadTaskCenter())
}
}, {

key: "showHint",
value: function(e) {

    var t, n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 0,
    o = this.handler.getDefaultTaskConfig();
    o  &&  null  ! ==   (t = o.tips)  &&  void 0  ! ==   t  &&  t.length  &&  Object.assign(e, o.tips[n]), e.contentMdsKeyValue  &&  (0, d.showTips)(e)
}
}, {

key: "nextStep",
value: function(e) {

    this.handler.nextStep(e)
}
}, {

key: "hideHint",
value: function() {

    (0, d.closeTips)()
}
}, {

key: "registerTask",
value: function(e, t) {

    var n = u.TaskTemplate.find((function(t) {

        return t.taskCode   == =  e
    }));
n  &&  t  &&  Object.keys(t).forEach((function(e) {

    n[e] = t[e]
}))
}
}, {

key: "handler",
get: function() {

    return this._handler
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.TaskCenter, m)
}
