/**
 * Module: CollaborateEditHandle
 * Original ID: 403893
 * Exports: CollaborateEditHandle
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CollaborateEditHandle = void 0;
var o = a(n(796219)),
i = a(n(797560)),
r = a(n(751224)),
l = a(n(684190)),
s = a(n(999944)),
c = n(362494),
u = n(295544),
p = n(518193),
d = n(635589);

function g(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function f(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? g(Object(n), !0).forEach((function(t) {

        (0, i.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : g(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
t.CollaborateEditHandle = function() {

    return (0, s.default)((function e() {

        (0, l.default)(this, e), this.timeInterval = 3e4, this.timer = void 0, this.isCollaborate = !1, this.designCanModel = void 0, this.persistence = void 0, this.currentDesignId = void 0, this.isInHeartbeat = void 0, this.preLoadDesign = this.preLoadDesign.bind(this), this.heartbeat = this.heartbeat.bind(this), this.reloadDesign = this.reloadDesign.bind(this), this.onDesignClose = this.onDesignClose.bind(this), this.onUserChange = this.onUserChange.bind(this), this.isInHeartbeat = !1
    }), [{

        key: "designModel",
        get: function() {

            return p.HSApp.EditStatus.EditStatusManager.getInstance().status
        }
}, {

key: "init",
value: function(e) {

    this.persistence = e, this.persistence.registerOpenPreTask("CollaborateEdit", this.preLoadDesign), this.persistence.signalSaveSucceeded.listen(this.onDesignSaved, this), p.HSApp.App.getApp().signalDocumentClosed.listen(this.onDesignClose)
}
}, {

key: "uninit",
value: function() {

    p.HSApp.App.getApp().signalDocumentClosed.unlisten(this.onDesignClose), this.persistence.signalSaveSucceeded.unlisten(this.onDesignSaved, this)
}
}, {

key: "doHeartbeat",
value: (n = (0, r.default)(o.default.mark((function e() {

    var t, n, a, i, r, l;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (this.currentDesignId  &&  this.designModel  &&  this.designCanModel) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        if (null  ==  (a = c.config[this.designModel])  ||  !a.ignoreHeartbeat) {

            e.next = 2;
            break
        }
    return e.abrupt("return");
    case 2:
    return e.next = 3, (0, u.lockState)({

        designId: this.currentDesignId,
        lock: null  ! ==   (t = null  ==  a ? void 0 : a.lock)  &&  void 0  ! ==   t  &&  t
    }).catch((function(e) {

    p.HSApp.App.getApp().userTrackLogger.push("collaborate.edit.heartbeat.error ", {

        description: "协同方案权限心跳出错",
        params: e
    }, {
})
}));
case 3:
if (i = e.sent) {

    e.next = 4;
    break
}
return e.abrupt("return");
case 4:
if ((null  ==  i ? void 0 : i.designId)   == =  this.currentDesignId  &&  ![this.designCanModel, this.designModel].includes(null  ==  i ? void 0 : i.state)) {

    e.next = 5;
    break
}
return e.abrupt("return");
case 5:
return r = {

    designId: i.designId,
    operator: i.operator,
    management: i.management,
    from: this.designCanModel,
    to: i.state
}, p.HSApp.App.getApp().userTrackLogger.push("collaborate.edit.state.need.change", {

description: "协同方案权限需要变更",
params: {

    data: r
}
}, {
}), e.next = 6, null  ==  a  ||  null   == =  (n = a.changeTo)  ||  void 0   == =  n ? void 0 : n.call(a, r).catch((function(e) {
}));
case 6:
l = e.sent, p.HSApp.App.getApp().userTrackLogger.push("collaborate.edit.state.changed", {

    description: "协同方案权限变更",
    params: {

        data: r,
        useSelect: l
    }
}, {
}), "change"   == =  (null  ==  l ? void 0 : l.state) ? (this.designCanModel = i.state, this.reloadDesign()) : "close"   == =  (null  ==  l ? void 0 : l.state) ? this.closeDesign() : "keep"   == =  (null  ==  l ? void 0 : l.state) ? this.designCanModel = i.state : "newDesign"   == =  (null  ==  l ? void 0 : l.state)  &&  this.newDesign();
case 7:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "heartbeat",
value: (t = (0, r.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (!this.isInHeartbeat) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        return this.isInHeartbeat = !0, e.next = 2, this.doHeartbeat().catch((function() {
        }));
    case 2:
    this.isInHeartbeat = !1;
    case 3:
    case "end":
    return e.stop()
}
}), e, this)
}))), function() {

return t.apply(this, arguments)
})
}, {

key: "reloadDesign",
value: function() {

    this.persistence.setBeforeunloadIgnoreFloorplanDirty(!0), window.location.reload()
}
}, {

key: "closeDesign",
value: function() {

    this.persistence.setBeforeunloadIgnoreFloorplanDirty(!0), window.location.replace("about:blank")
}
}, {

key: "newDesign",
value: function() {

    this.persistence.setBeforeunloadIgnoreFloorplanDirty(!0);
    var e = p.HSApp.Util.Url.getQueryStrings();
    e.assetId = void 0;
    var t = p.HSApp.Util.Url.replaceParamsInUrl(e);
    window.location.replace(t)
}
}, {

key: "setDesignModel",
value: function(e, t) {

    var n = (null  ==  t ? void 0 : t.onPageHeaderClick)  ||  function() {
    };
p.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.EditStatus).setModelStatus(e, {

    pageHeaderOptions: {

        readonlyFn: n,
        text: null  ==  t ? void 0 : t.text
    }
})
}
}, {

key: "startTimer",
value: function() {

    this.timer  ||  (this.timer = window.setInterval(this.heartbeat, this.timeInterval))
}
}, {

key: "clearTimer",
value: function() {

    this.timer  &&  (window.clearInterval(this.timer), this.timer = void 0)
}
}, {

key: "preLoadDesign",
value: (e = (0, r.default)(o.default.mark((function e(t) {

    var n, a, i, r, l, s, g, m, h, y, v = this;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (this.clearTimer(), !t.isFpcollection) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        return this.currentDesignId = t.designId, e.next = 2, (0, u.isCollaborateEditDesign)(t.designId);
        case 2:
        if ((a = e.sent).designId, i = a.collaborate, this.isCollaborate = i, this.currentDesignId   == =  t.designId) {

            e.next = 3;
            break
        }
    return e.abrupt("return");
    case 3:
    if (i) {

        e.next = 4;
        break
    }
return this.setDesignModel(p.HSApp.EditStatus.ENUM_EDIT_MODEL.EDIT, {
}), e.abrupt("return");
case 4:
return e.next = 5, (0, u.lockState)({

    designId: t.designId,
    lock: !0
});
case 5:
if (r = e.sent, l = c.config[r.state], p.HSApp.App.getApp().userTrackLogger.push("collaborate.edit.init", {

    description: "协同方案权限获取",
    params: r
}, {
}), !l) {

e.next = 7;
break
}
return e.next = 6, null  ==  l  ||  null   == =  (g = l.init)  ||  void 0   == =  g ? void 0 : g.call(l, f(f({
}, r), {
}, {

designId: t.designId
}), {

reloadDesign: this.reloadDesign,
closeDesign: this.closeDesign
});
case 6:
if (s = e.sent, null   == =  (m = s)  ||  void 0   == =  m  ||  !m.cancel) {

    e.next = 7;
    break
}
return e.abrupt("return", Promise.reject({

    cancel: !0
}));
case 7:
this.setDesignModel(r.state, {

    text: null   == =  (n = s)  ||  void 0   == =  n ? void 0 : n.pageHeaderText,
    onPageHeaderClick: this.onUserChange
}), this.designCanModel = r.state, null  !=  l  &&  l.isHeartbeat  &&  (t.isLoad ? this.startTimer() : (h = new d.HSCore.Util.SignalHook, y = function() {

v.startTimer(), h.unlistenAll()
}, h.listen(p.HSApp.App.getApp().signalDocumentOpened, y)));
case 8:
case "end":
return e.stop()
}
}), e, this)
}))), function(t) {

return e.apply(this, arguments)
})
}, {

key: "onUserChange",
value: function() {

    var e;
    if (this.currentDesignId) {

        var t = c.config[this.designModel];
        null  ==  t  ||  null   == =  (e = t.onUserChange)  ||  void 0   == =  e  ||  e.call(t, {

            designId: this.currentDesignId
        })
}
}
}, {

key: "onDesignSaved",
value: function(e) {

    var t;
    ["save", "saveas"].includes(null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t  ||  null   == =  (t = t.saveParams)  ||  void 0   == =  t ? void 0 : t.saveType)  &&  this.preLoadDesign({

        designId: this.getDesignId(),
        isFpcollection: !1,
        isLoad: !0
    })
}
}, {

key: "getDesignId",
value: function() {

    return p.HSApp.App.getApp().designMetadata.get("designId")
}
}, {

key: "onDesignClose",
value: function(e) {

    this.clearTimer()
}
}]);
var e,
t,
n
}()
}
