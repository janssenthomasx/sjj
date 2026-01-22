/**
 * Module: module_593513
 * Original ID: 593513
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(797560)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(690294)),
c = n(635589),
d = a(n(696578)),
p = a(n(967752)),
f = n(479474);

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

function h(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? g(Object(n), !0).forEach((function(t) {

        (0, r.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : g(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function v(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        (0, o.default)(this, t),
        (n = v(this, t, [e])).saveInfo = void 0,
        n.logger = void 0;
        var a = e.saveHandler;
        return a.signalSaveStart.listen(n.startSave, n),
        a.signalSaveProcess.listen(n.saveProcess, n),
        a.signalSaveSucceeded.listen(n.saveSucceeded, n),
        a.signalSaveFailed.listen(n.saveFailed, n),
        a.signalAutoSaveStart.listen(n.startAutoSave, n),
        a.signalAutoSaveSucceeded.listen(n.autoSaveSucceeded, n),
        a.signalAutoSaveFailed.listen(n.autoSaveFailed, n),
        n.logger = d.default,
        n.saveInfo = {
        },
    n
}
return (0, u.default)(t, e),
(0, i.default)(t, [{

        key: "startSave",
        value: function(e) {

            var t = (e.data  ||  {
            }).saveParams,
        n = t.saveTraceId,
        a = void 0   == =  n ? "" : n;
        this.saveInfo[a] = {

            begin: Date.now()
        }, log.info("".concat(t.saveTraceId, "#Start to ").concat(t.isSaveas ? "save as" : "save", " design"), "HSApp.Io.Save", !0);
    var r = HSApp.App.getApp(),
    o = p.default.getDesignId(r),
    i = p.default.getLoginUserId(),
    s = HSApp.Config.SHARE_DESIGN_SITE;
    s = s.replace("#", o), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "toolbar_design_save_event", {

        userID: i,
        designID: o,
        designUrl: s
    })
}
}, {

key: "saveProcess",
value: function(e) {

    var t, n, a = e.data,
    r = HSApp.App.getApp(),
    o = p.default.getDesignId(r),
    i = p.default.getDesignVersion(r),
    s = a.saveReturnData  &&  a.saveReturnData.status  ||  a.data;
    this.logger.info("save process - id:".concat(o, ", version:").concat(i, ", stage:").concat(a.stageName, "-").concat(a.processType).concat(s ? "-" + s : "").concat(null  !=  a  &&  null  ! ==   (t = a.saveReturnData)  &&  void 0  ! ==   t  &&  t.time ? "-" + (null  ==  a  ||  null   == =  (n = a.saveReturnData)  ||  void 0   == =  n ? void 0 : n.time) : ""))
}
}, {

key: "saveSucceeded",
value: function(e) {

    var t = (e.data  ||  {
    }).saveParams.saveTraceId,
n = (this.saveInfo[t]  ||  {
}).begin,
a = void 0   == =  n ? Date.now() : n;
this.logger.debug("save succeed");
var r = HSApp.App.getApp(),
o = r.activeEnvironmentId;
o  &&  (o = "/" + o);
var i = p.default.getDesignId(r),
s = p.default.getDesignVersion(r);
this.logger.info("save floorplan - dump id:" + i + ", version:" + s + ", time:" + c.HSCore.Stat.FloorplanStat.instance().dumpTime, !0), this.logger.info("save floorplan - dumpStringify id:" + i + ", version:" + s + ", time:" + c.HSCore.Stat.FloorplanStat.instance().dumpStringifyTime, !0);
var l = p.default.getLoginUserId(),
u = HSApp.Util.EventTrack.instance();
u.track(HSApp.Util.EventGroupEnum.Toolbar, "design_save_successfully_event", {

    userID: l,
    designID: i
}), log.info("".concat(t, "#Save result code Success"), "HSApp.Io.Save", !0);
var d = Date.now() - a;
u.api("/action/SaveDesign" + o, {

    success: !0,
    time: d,
    code: "SUCCESS"
}), u.api("/network/SaveDesign", {

success: !0,
time: d,
code: "SUCCESS"
}), log.info("Success", "HSApp.Io.SaveDesign.Success", !0), delete this.saveInfo[t]
}
}, {

key: "saveFailed",
value: function(e) {

    var t = e.data,
    n = HSApp.App.getApp(),
    a = t  ||  {
    },
r = a.saveParams,
o = a.saveReturnData;
if ("prod"  ! ==   HSApp.Config.ENV  &&  console.error("save-error", o), o  &&  o.error) {

    "prod"  ! ==   HSApp.Config.ENV  &&  console.error(o.error);
    var i = {

        name: o.error.name,
        message: o.error.message,
        stack: o.error.stack
    };
o = h(h({
}, o), {
}, {

error: i
})
}
var s = r.saveTraceId,
l = (this.saveInfo[s]  ||  {
}).begin,
u = void 0   == =  l ? Date.now() : l,
c = p.default.getDesignId(n),
d = p.default.getLoginUserId(),
f = HSApp.Util.EventTrack.instance();
f.track(HSApp.Util.EventGroupEnum.Toolbar, "design_save_failure_event", {

    userID: d,
    designID: c
}), this.logger.info("".concat(s, "#Save result code Failed, error msg: "), !0);
for (var g = Date.now() - u, v = 0; v < y.length; v++) {

    var m = y[v];
    if (o  &&  m.test(o)) {

        var S = m.getInfo(o),
        b = S.id,
        _ = S.info;
        f.api(b, h(h({
        }, _), {
    }, {

    time: g
}));
break
}
}
delete this.saveInfo[s]
}
}, {

key: "startAutoSave",
value: function(e) {

    var t = e.data.saveParams.saveTraceId;
    this.saveInfo[t] = {

        begin: Date.now()
    }, this.logger.info("Auto Save Start")
}
}, {

key: "autoSaveSucceeded",
value: function(e) {

    var t = e.data,
    n = t.saveParams,
    a = (t.saveReturnData, n.saveTraceId),
    r = (this.saveInfo[a]  ||  {
    }).begin,
o = void 0   == =  r ? Date.now() : r,
i = HSApp.App.getApp().activeEnvironmentId;
HSApp.Util.EventTrack.instance().api("/action/AutoSaveDesign/".concat(i), {

    success: !0,
    time: Date.now() - o,
    code: "SUCCESS"
}), delete this.saveInfo[a], this.logger.info("Auto Save Succeeded")
}
}, {

key: "autoSaveFailed",
value: function(e) {

    var t = e.data,
    n = t.saveParams,
    a = t.saveReturnData;
    if ("prod"  ! ==   HSApp.Config.ENV  &&  console.error("auto-save-error", a), a  &&  a.error) {

        "prod"  ! ==   HSApp.Config.ENV  &&  console.error(a.error);
        var r = {

            name: a.error.name,
            message: a.error.message,
            stack: a.error.stack
        };
    a = h(h({
    }, a), {
}, {

error: r
})
}
var o = n.saveTraceId,
i = (this.saveInfo[o]  ||  {
}).begin,
s = void 0   == =  i ? Date.now() : i,
l = HSApp.App.getApp().activeEnvironmentId;
HSApp.Util.EventTrack.instance().api("/action/AutoSaveDesign/".concat(l), {

    success: !1,
    time: Date.now() - s,
    code: "ERROR",
    message: a  ||  {
    }
}), delete this.saveInfo[o]
}
}])
}(f.SaveProcessPlugin);
var y = [{

        name: "/network/SaveDesign",
        test: function(e) {

            var t = NWTK.mtop.ErrorStatusEnum,
            n = e.originalResult  ||  {
            };
        return [t.FAIL_SYS_HSF_INVOKE_ERROR,
            t.FAIL_SYS_HSF_TIMEOUT,
            t.NETWORK_ERR_FAILED,
            t.ABORT].includes(e.errorType)  ||  0   == =  n.status  &&  void 0  ! ==   n.readyState  &&  n.readyState < 4
    },
getInfo: function(e) {

    return {

        id: "/network/SaveDesign",
        info: {

            success: !1,
            code: "ERROR",
            message: e,
            unique: !0
        }
}
}
},
{

    name: "/action/SaveDesign/exclusionStatistics",
    test: function(e) {

        var t = NWTK.mtop.ErrorStatusEnum,
        n = e.originalResult  ||  {
        };
    return [t.TIMEOUT,
        t.FAIL_SYS_SESSION_EXPIRED,
        t.FAIL_SYS_TOKEN_EXOIRED,
        t.FAIL_SYS_ILLEGAL_ACCESS].includes(e.errorType)  ||  n.isTrusted
},
getInfo: function(e) {

    return {

        id: "/action/SaveDesign/exclusionStatistics",
        info: {

            success: !1,
            code: "ERROR",
            message: e,
            unique: !0
        }
}
}
},
{

    name: "/action/SaveDesign-envid",
    test: function(e) {

        var t = NWTK.mtop.ErrorStatusEnum;
        return ![t.FAIL_BIZ_RESOURCE_NOT_FOUND,
            t.FAIL_BIZ_HIGH_FREQUENCY,
            t.FAIL_BIZ_PERMISSION_DENIED].includes(e.errorType)
    },
getInfo: function(e) {

    var t = HSApp.App.getApp().activeEnvironmentId;
    return {

        id: "/action/SaveDesign/".concat(t),
        info: {

            success: !1,
            code: "ERROR",
            message: e,
            unique: !0
        }
}
}
}]
}
