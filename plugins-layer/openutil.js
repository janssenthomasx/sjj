/**
 * Module: OpenUtil
 * Original ID: 839520
 * Exports: OpenUtil
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpenUtil = void 0;
var a,
r = i(n(684190)),
o = i(n(999944)),
s = function(e) {

    return e.LoadDesign = "load_design",
    e.LoadEmpty = "load_empty",
    e.OpenDesign = "open_design",
    e
}(s  ||  {
}),
l = function(e) {

    return e.LoadingApp = "LoadingApp",
    e.OpenDesign = "OpenDesign",
    e
}(l  ||  {
}),
u = function(e) {

    return e.Opening = "opening",
    e.Opend = "opend",
    e.HideLoading = "hide_loading",
    e
}(u  ||  {
}),
c = log.logger("HSApp.Plugin.Metrics.Performance.OpenDesign");
c.silence = !0;
var d = t.OpenUtil = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e)
    }), null, [{

        key: "_logResourceList",
        value: function(e) {

            var t = this;
            if (0   == =  this._tempTagReady) {

                var n = HSApp.Util.EventTrack.instance().getTag(HSApp.Util.EventGroupEnum.OpenDesign, "ready");
                n  &&  n.performanceTime  &&  (this._tempTagReady = n.performanceTime)
            }
        var i = l.LoadingApp;
        e  &&  e.forEach((function(e) {

            i = t._tempTagReady > 0  &&  e.startTime  &&  e.startTime > t._tempTagReady ? l.OpenDesign : l.LoadingApp, t._resBuff[i]  ||  (t._resBuff[i] = []), t._resBuff[i].push({

                name: e.name,
                startTime: e.startTime,
                duration: e.duration,
                transferSize: e.transferSize,
                responseEnd: e.responseEnd
            })
    }))
}
}, {

key: "_getPerfObserver",
value: function() {

    return this._perfObserver  ||  (this._perfObserver = new PerformanceObserver(this._startPerformanceObserver)), this._perfObserver
}
}, {

key: "active",
value: function(e) {

    var t, n, i, a = this,
    r = this._getPerfObserver(),
    o = performance.getEntriesByType("resource");
    (r.observe({

        entryTypes: ["resource"]
    }), this._logResourceList(o), e.signalDocumentOpening.listen((function(e) {

    a._setOpenTime(u.Opening, null  ==  e ? void 0 : e.data)
}), this), e.signalDocumentOpened.listen((function(e) {

a._setOpenTime(u.Opend, null  ==  e ? void 0 : e.data)
}), this), null  ! ==   (t = e.transManager)  &&  void 0  ! ==   t  &&  t.signalCreated)  &&  this._signalHook.listen(null   == =  (i = e.transManager)  ||  void 0   == =  i ? void 0 : i.signalCreated, this._signalCreatedHandler);
null   == =  (n = hsw)  ||  void 0   == =  n  ||  null   == =  (n = n.plugin)  ||  void 0   == =  n  ||  null   == =  (n = n.loadingfeedback)  ||  void 0   == =  n  ||  null   == =  (n = n.Handler)  ||  void 0   == =  n  ||  null   == =  (n = n.signalHideLoading)  ||  void 0   == =  n  ||  n.listen((function(e) {

    var t, n = null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.type;
    "designerror"   == =  n  ||  "designerror_deleted"   == =  n ? (clearTimeout(a._timer), a._reset()) : a._setOpenTime(u.HideLoading)
}))
}
}, {

key: "clear",
value: function() {

    clearTimeout(this._timer), this._reset(), this._signalHook.unlistenAll()
}
}, {

key: "_observe",
value: function() {

    this._getPerfObserver().observe({

        entryTypes: ["resource"]
    })
}
}, {

key: "_disconnect",
value: function() {

    this._getPerfObserver().disconnect()
}
}, {

key: "_getNavigation",
value: function() {

    var e, t = null   == =  (e = performance)  ||  void 0   == =  e ? void 0 : e.getEntriesByType("navigation");
    if (null  !=  t  &&  t.length) return t[t.length - 1]
}
}, {

key: "_getResourcesEnd",
value: function(e) {

    var t = this,
    n = this._resBuff,
    i = n.LoadingApp,
    a = n.OpenDesign;
    if (i  ||  a) {

        var r, o = e  ||  performance.now(),
        s = [],
        l = 0;
        return (i  ||  []).concat(a  ||  []).sort((function(e, t) {

            return e.startTime - t.startTime
        })).forEach((function(e) {

        if (!(e.startTime < o  &&  e.responseEnd < o)) {

            var n = t.RESOURCE_REG.test(e.name),
            i = s[l];
            !i  &&  n ? s.push({

                names: [e.name],
                start: e.startTime,
                end: e.responseEnd
            }) : i  &&  (e.startTime < i.end + 5e3 ? (i.end = i.end > e.responseEnd ? i.end : e.responseEnd, i.names.push(e.name)) : n  &&  (l++, s.push({

            names: [e.name],
            start: e.startTime,
            end: e.responseEnd
        })))
}
})), null   == =  (r = s[0])  ||  void 0   == =  r ? void 0 : r.end
}
}
}, {

key: "_getOpenTimeData",
value: function(e) {

    var t = HSApp.Util.EventTrack.instance().getTag(HSApp.Util.EventGroupEnum.OpenDesign, "ready"),
    n = this._getNavigation(),
    i = n ? n.startTime : 0,
    a = n ? n.loadEventEnd : 0,
    r = t  &&  t.performanceTime ? t.performanceTime : a,
    o = e.opening,
    s = e.opend,
    l = this._getResourcesEnd(s)  ||  s;
    return {

        type: e.type,
        startTime: i,
        loadEventEnd: a,
        appReady: r,
        designOpening: o,
        designOpend: s,
        resourcesEnd: l,
        publishVersion: window.publishVersion,
        publishVersionByType: window.publishVersionByType
    }
}
}, {

key: "_getCurrentUrlAssetId",
value: function() {

    return HSApp.Util.Url.getQueryStrings().assetId
}
}, {

key: "_isHistoryVersionDesign",
value: function() {

    return !!HSApp.Util.Url.getQueryStrings().versionID
}
}, {

key: "_setOpenTime",
value: function(e, t) {

    var n = this._getCurrentUrlAssetId();
    e   == =  u.Opening ? (clearTimeout(this._timer), null  !=  t  &&  t.isNewDocument ? (this._openTimeInfo = {
    }, this._openTimeInfo.newOpening = {

    isEmpty: !n,
    time: performance.now()
}) : (!this._openTimeInfo.newOpening  ||  this._openTimeInfo.newOpening.isEmpty  ||  this._openTimeInfo.opening ? this._openTimeInfo = {
} : this._openTimeInfo.hideLoading = void 0, this._openTimeInfo.opening = {

isEmpty: !n,
time: performance.now()
}), this._observe()) : e   == =  u.Opend ? null  !=  t  &&  t.isNewDocument  &&  (this._docFirstInitialized ? this._reset() : (this._docFirstInitialized = !0, this._openTimeInfo.newOpend = {

isEmpty: !n,
time: performance.now()
}, this._tryReport())) : e   == =  u.HideLoading  &&  this._openTimeInfo.opening  &&  (this._openTimeInfo.hideLoading = {

isEmpty: !n,
time: performance.now()
}, this._tryReport())
}
}, {

key: "_calcOpenInfo",
value: function() {

    return this._openTimeInfo.newOpening  &&  this._openTimeInfo.newOpend  &&  !this._openTimeInfo.opening  &&  !this._openTimeInfo.hideLoading ? {

        type: s.LoadEmpty,
        opening: this._openTimeInfo.newOpening.time,
        opend: this._openTimeInfo.newOpend.time
    } : this._openTimeInfo.newOpening  &&  this._openTimeInfo.newOpend  &&  this._openTimeInfo.opening  &&  this._openTimeInfo.hideLoading ? {

    type: s.LoadDesign,
    opening: this._openTimeInfo.opening.time,
    opend: this._openTimeInfo.hideLoading.time
} : !this._openTimeInfo.newOpening  &&  !this._openTimeInfo.newOpend  &&  this._openTimeInfo.opening  &&  this._openTimeInfo.hideLoading ? {

type: s.OpenDesign,
opening: this._openTimeInfo.opening.time,
opend: this._openTimeInfo.hideLoading.time
} : void 0
}
}, {

key: "_reset",
value: function() {

    this._disconnect(), this._resBuff = {
    }, this._openTimeInfo = {
}
}
}, {

key: "_reportHandler",
value: function() {

    if (!this._isHistoryVersionDesign()) {

        var e = this._calcOpenInfo();
        if (e) {

            var t = this._getOpenTimeData(e);
            this._resBuff.timeData = t, c.info(JSON.stringify(this._resBuff), !0)
        }
}
this._reset()
}
}, {

key: "_tryReport",
value: function() {

    var e = this;
    clearTimeout(this._timer), this._timer = setTimeout((function() {

        e._reportHandler()
    }), this._defaultResDelay)
}
}])
}();
a = d,
d.RESOURCE_REG = /\.t3d/,
d._resBuff = {
},
d._perfObserver = void 0,
d._tempTagReady = 0,
d._openTimeInfo = {
},
d._timer = void 0,
d._defaultResDelay = 9e4,
d._docFirstInitialized = !1,
d._signalHook = new HSCore.Util.SignalHook(a),
d._startPerformanceObserver = function(e) {

    var t = e.getEntriesByType("resource");
    a._logResourceList(t)
},
d._signalCreatedHandler = function() {

    a._disconnect()
}
}
