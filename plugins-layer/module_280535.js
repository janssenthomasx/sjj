/**
 * Module: module_280535
 * Original ID: 280535
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(684190)),
    r = i(n(999944)),
    o = i(n(126007)),
    s = i(n(474653)),
    l = i(n(713688)),
    u = i(n(690294)),
    c = i(n(797560)),
    d = i(n(554430)),
    p = i(n(883311)),
    f = i(n(127207)),
    h = n(839520),
    g = n(365379);

    function y(e, t, n) {

        return t = (0, s.default)(t),
        (0, o.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
    }

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}

function m(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function S(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? m(Object(n), !0).forEach((function(t) {

        (0, c.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : m(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var C = log.logger("HSApp.Plugin.Metrics.Performance");

function _() {

    if (!HSApp.App.getApp().designMetadata.get("designId")) return {
    };
var e = HSApp.Util.EventTrack.instance(),
t = e.getTag(HSApp.Util.EventGroupEnum.OpenDesign, "begin"),
n = e.getTag(HSApp.Util.EventGroupEnum.OpenDesign, "ready"),
i = 0,
a = 0,
r = Date.now(),
o = performance.timeOrigin;
return t  &&  t.time  &&  (i = t.time),
n  &&  n.time  &&  (a = n.time),
{

    timePageStartup: o,
    timeAppReady: a,
    timeOpenDesign: i,
    timeResoureLoaded: r,
    loadingApp: a - o,
    openDesign: r - i,
    publishVersion: window.publishVersion,
    publishVersionByType: window.publishVersionByType
}
}
C.silence = !0;
var M = "LoadingApp",
P = "OpenDesign",
k = {
},
b = 0;

function H(e) {

    ! function() {

        if (!(b > 0)) {

            var e = HSApp.Util.EventTrack.instance().getTag(HSApp.Util.EventGroupEnum.OpenDesign, "ready");
            e  &&  e.time  &&  (b = e.time - performance.timeOrigin)
        }
}();
var t = M;
e  &&  e.forEach((function(e) {

    t = b > 0  &&  e.startTime  &&  e.startTime > b ? P : M, k[t]  ||  (k[t] = []), k[t].push({

        name: e.name,
        startTime: e.startTime,
        duration: e.duration,
        transferSize: e.transferSize,
        responseEnd: e.responseEnd
    })
}))
}
var w = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = y(this, t, [{

                name: "Metrics Plugin",
                description: "Metrics tracking",
                dependencies: ["hsw.plugin.loadingfeedback.Plugin", HSFPConstants.PluginType.Persistence]
            }])).signalMouseEvent = void 0,
    e.perfObserver = void 0,
    e.ticker = void 0,
    e.command = void 0,
    e.networkDetect = void 0,
    e.signalMouseEvent = new HSCore.Util.Signal(e),
    e
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "startPerformanceObserver",
        value: function(e) {

            H(e.getEntriesByType("resource"))
        }
}, {

key: "onActive",
value: function(e) {

    var n, i, a, r, o, u = this;
    (n = t, i = "onActive", a = this, r = 3, o = (0, l.default)((0, s.default)(1 & r ? n.prototype : n), i, a), 2 & r  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(a, e)
    } : o)([e]);
var c = e.app;
h.OpenUtil.active(c), this.perfObserver  ||  (this.perfObserver = new PerformanceObserver(this.startPerformanceObserver));
var y = performance.getEntriesByType("resource");
this.perfObserver.observe({

    entryTypes: ["resource"]
}), H(y), this.ticker = new d.default(c), this.command = new p.default(c), this.networkDetect = new f.default(c), c.signalOpenDocumentResourceLoaded.listen((function() {

u.ticker.documentReady(),
function() {

    var e = C.silence;
    C.silence = !1;
    var t = _();
    C.info(JSON.stringify(S({
    }, t)), !0), C.silence = e
}()
}), this), c.signalDocumentOpening.listen((function() {

C.debug("signalDocumentOpening received"), u.perfObserver  ||  (u.perfObserver = new PerformanceObserver(u.startPerformanceObserver)), u.perfObserver.observe({

    entryTypes: ["resource"]
}), setTimeout((function() {

var e = _();
k.timeData = S({
}, e), C.info(JSON.stringify(k), !0), u.perfObserver.disconnect(), k = {
}
}), 9e4)
}), this), window.addEventListener("mousedown", this._dispatchMouseEnvent.bind(this), !0), HSApp.Config.FPS_LOG_TICKER  &&  this.ticker.start(), this.command.init(), g.Operation.active(c)
}
}, {

key: "_dispatchMouseEnvent",
value: function(e) {

    this.signalMouseEvent.dispatch(e)
}
}, {

key: "detectToolNetwork",
value: function() {

    return this.networkDetect.detectToolNetworkByRes()
}
}, {

key: "onDeactive",
value: function() {

    this.command.clear(), h.OpenUtil.clear(), g.Operation.clear()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.metrics.Plugin", w)
}
