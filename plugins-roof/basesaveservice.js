/**
 * Module: BaseSaveService
 * Original ID: 675047
 * Exports: BaseSaveService
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BaseSaveService = void 0;
var r = a(n(796219)),
o = a(n(797560)),
i = a(n(416996)),
s = a(n(751224)),
l = a(n(684190)),
u = a(n(999944)),
c = n(90850),
d = n(989252),
p = n(601801),
f = a(n(664072)),
g = a(n(967752)),
h = a(n(193971)),
v = n(518193);

function m(e, t) {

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

function y(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? m(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : m(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function S(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return b(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? b(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
r = function() {
};
return {

    s: r,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return i = e.done,
    e
},
e: function(e) {

    s = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw o
}
}
}
}

function b(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
t.BaseSaveService = function() {

    return (0, u.default)((function e(t) {

        (0, l.default)(this, e), this.signalSaveStart = void 0, this.signalSaveSucceeded = void 0, this.signalSaveCancel = void 0, this.signalSaveFailed = void 0, this.signalSaveProcess = void 0, this.saving = !1, this.currentSaveParams = void 0, this.saveCheckStage = void 0, this.saveGetDataStage = void 0, this.savePostDataStage = void 0, this.saveSubsequentStage = void 0, this.stageMap = void 0, this.API = f.default, this.globalAPI = g.default, this.app = void 0, this.taskSignalMap = new Map, this.getDumpServices = t.getDumpServices, this.app = t.app, this.signalSaveStart = t.signalSaveStart  ||  new c.SaveSignal(this), this.signalSaveSucceeded = t.signalSaveSucceeded  ||  new c.SaveSignal(this), this.signalSaveCancel = t.signalSaveCancel  ||  new c.SaveSignal(this), this.signalSaveFailed = t.signalSaveFailed  ||  new c.SaveSignal(this), this.signalSaveProcess = t.signalSaveProcess  ||  new c.SaveSignal(this), this.stageMap = new Map, this.stageMap.set(c.SaveStageEnum.Check, {

            execute: this.saveCheck.bind(this)
        }), this.stageMap.set(c.SaveStageEnum.GetData, {

        execute: this.saveGetData.bind(this)
    }), this.stageMap.set(c.SaveStageEnum.PostDate, {

    execute: this.savePostDate.bind(this)
}), this.stageMap.set(c.SaveStageEnum.Subsequent, {

execute: this.saveSubsequent.bind(this)
}), this.saveCheckStage = new p.SaveHasTaskStage({

saveService: this
}), this.saveGetDataStage = new d.SaveGetDataStage({

saveService: this
}), this.savePostDataStage = new p.SaveStage({

saveService: this
}), this.saveSubsequentStage = new p.SaveHasTaskStage({

saveService: this
})
}), [{

    key: "setAttribute",
    value: function(e) {
    }
}, {

key: "isSaving",
value: function() {

    return this.saving
}
}, {

key: "save",
value: function(e) {

    var t = this;
    return this.saving = !0, this.currentSaveParams = e, new Promise((function(n, a) {

        t.forEachStage(t.stageMap, e).catch((function(e) {

            return v.HSApp.Logger.userTrackLogger.push("save.process.error", {

                originData: e
            }, {
        }), e ? (e.status  ||  (e.status = "error"), e) : {

        status: "error"
    }
})).then((function(r) {

if (r  &&  "cancel"   == =  r.status) t.signalSaveCancel.dispatch({

    saveReturnData: r,
    saveParams: e
});
else {

    if (t.onSaveEnd(e, r), r  &&  "success"   == =  r.status) return v.HSApp.Logger.userTrackLogger.push("save.process.success", {
    }, {
}), n(r);
a(r)
}
})).finally((function() {

t.currentSaveParams = void 0, t.saving = !1
}))
}))
}
}, {

key: "forEachStage",
value: (e = (0, s.default)(r.default.mark((function e(t, n) {

    var a, o, s, l, u, c, d, p, f, g, h, v, m, b, _;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            a = {
            }, o = void 0, s = void 0, l = S(t), e.prev = 1, l.s();
        case 2:
        if ((u = l.n()).done) {

            e.next = 8;
            break
        }
    return c = (0, i.default)(u.value, 2), d = c[0], p = c[1], e.prev = 3, s = d, this.startStage(d, n), g = performance.now(), h = p.execute.bind(this), e.next = 4, h(n, o);
    case 4:
    if (v = y(y({
    }, v = e.sent), {
}, {

time: performance.now() - g,
stage: d
}), this.endStage(d, n, v), "success"   == =  v.status) {

e.next = 5;
break
}
return e.abrupt("return", Promise.reject(v));
case 5:
o = null   == =  (f = v)  ||  void 0   == =  f ? void 0 : f.data, a[s] = o, e.next = 7;
break;
case 6:
return e.prev = 6, b = e.catch(3), m = this.API.transformError(b), this.endStage(d, n, m), e.abrupt("return", Promise.reject(y(y({
}, m), {
}, {

stage: s
})));
case 7:
e.next = 2;
break;
case 8:
e.next = 10;
break;
case 9:
e.prev = 9, _ = e.catch(1), l.e(_);
case 10:
return e.prev = 10, l.f(), e.finish(10);
case 11:
return e.abrupt("return", {

    status: "success",
    data: a
});
case 12:
case "end":
return e.stop()
}
}), e, this, [
[1, 9, 10, 11],
[3, 6]
])
}))), function(t, n) {

return e.apply(this, arguments)
})
}, {

key: "showSaveDialog",
value: function(e) {

    return Promise.resolve({

        status: "success"
    })
}
}, {

key: "getData",
value: function(e) {

    return {
    }
}
}, {

key: "getSignalData",
value: function(e, t) {

    return {
    }
}
}, {

key: "startStage",
value: function(e, t) {

    var n = this.getSignalData(t);
    e   == =  c.SaveStageEnum.GetData  &&  this.signalSaveStart.dispatch(y(y({
    }, n), {
}, {

saveParams: t
})), this.signalSaveProcess.dispatch(y(y({
}, n), {
}, {

saveParams: t,
stageName: e,
processType: "start"
}))
}
}, {

key: "endStage",
value: function(e, t, n) {

    var a = this.getSignalData(t, n);
    this.signalSaveProcess.dispatch(y(y({
    }, a), {
}, {

saveParams: t,
saveReturnData: n,
stageName: e,
processType: "end"
}))
}
}, {

key: "registerService",
value: function(e, t, n) {

    if (t   == =  c.SaveStageEnum.Check  &&  this.saveCheckStage.registerTaskService(e, n), t   == =  c.SaveStageEnum.Subsequent  &&  this.saveSubsequentStage.registerTaskService(e, n), n.signal) {

        var a = this.getrTaskSignalListen(e, t);
        this.taskSignalMap.set(n, a), n.signal.listen(a, this)
    }
}
}, {

key: "getrTaskSignalListen",
value: function(e, t) {

    var n = this;
    return function(a) {

        var r = a.data;
        n.signalSaveProcess.dispatch(y({

            stageName: t,
            saveParams: r.saveParams,
            taskName: e
        }, r))
}
}
}, {

key: "unregisterService",
value: function(e, t) {

    var n;
    if (t   == =  c.SaveStageEnum.Check  &&  (n = this.saveCheckStage.getTask(e), this.saveCheckStage.unregisterTaskService(e)), t   == =  c.SaveStageEnum.Subsequent  &&  (n = this.saveSubsequentStage.getTask(e), this.saveSubsequentStage.unregisterTaskService(e)), n  &&  n.signal) {

        var a = this.taskSignalMap.get(n);
        a  &&  n.signal.unlisten(a, this)
    }
}
}, {

key: "getDumpServices",
value: function() {

    return new Map
}
}, {

key: "saveCheck",
value: function(e, t) {

    return this.saveCheckStage.execute(e, t)
}
}, {

key: "saveGetData",
value: function(e, t) {

    return this.saveGetDataStage.execute(e, t)
}
}, {

key: "savePostDate",
value: function(e, t) {

    return this.savePostDataStage.execute(e, t)
}
}, {

key: "saveSubsequent",
value: function(e, t) {

    return this.saveSubsequentStage.execute(e, t)
}
}, {

key: "onSaveSucceeded",
value: function(e, t) {

    return Promise.resolve({

        status: "success"
    })
}
}, {

key: "onSaveFailed",
value: function(e, t) {

    return Promise.resolve({

        status: "success"
    })
}
}, {

key: "transformRequest",
value: function(e) {

    return f.default.transformResultData(e)
}
}, {

key: "onSaveEnd",
value: function(e, t) {

    t  ||  (t = {

        status: "error"
    }), t.status  ||  (t.status = "error");
var n = this.getSignalData(e, t);
"success"   == =  t.status ? (this.onSaveSucceeded(e, t), this.signalSaveSucceeded.dispatch(y(y({
}, n), {
}, {

saveParams: e,
saveReturnData: t
}))) : "error"   == =  t.status  &&  (this.onSaveFailed(e, t), this.signalSaveFailed.dispatch(y(y({
}, n), {
}, {

saveParams: e,
saveReturnData: t,
saveInfo: t.info,
error: t.error
})))
}
}, {

key: "updateDesignMeta",
value: function() {

    var e = this;
    return new Promise((function(t, n) {

        var a = e.app.designMetadata.get("designId");
        a  ||  n();
        var r = e.API.getMetaRequestData(e.app.floorplan);
        e.API.populateSaveDesignData(e.app.floorplan, r), t(e.API.transformResult(e.API.updateDesignMeta(a, r)))
    })).then((function() {

    return !0
})).catch((function() {

return !1
}))
}
}, {

key: "refreshDesignMeta",
value: function(e) {

    var t = this,
    n = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    return this.API.refreshDesignMeta(this.app, e, n).then((function(e) {

        return f.default.populateRefreshMetaResult(t.app, e), e
    }))
}
}, {

key: "executeFloorplanSave",
value: function(e, t, n) {

    var a = this;
    if (!t) return Promise.reject("floorplan null");
    e.showLiveHint  &&  this.API.showLiveHint(h.default.LOADING);
    var r = t.designMetadata;
    if (!(r.get("attributes")  ||  {
    })) return Promise.reject("no attributes data");
r.get("meta")  ||  r.set("meta", {
});
var o = this.API.getSaveRequestData(t, {

    needUnderlay: e.needUnderlay,
    isSaveas: !1
});
this.API.populateSaveDesignData(t, o, undefined), null  !=  n  &&  n.ext  &&  (o.ext = JSON.stringify(y({
}, n.ext)));
var i = this.API.postSaveDesignRequest(o, !1);
return this.API.transformResult(i).then((function(t) {

    return e.showLiveHint  &&  a.API.showLiveHint(h.default.COMPLETE), Promise.resolve(t)
})).catch((function(t) {

return e.showLiveHint  &&  a.API.showLiveHint(h.default.WARNING), Promise.reject(t)
}))
}
}]);
var e
}()
}
