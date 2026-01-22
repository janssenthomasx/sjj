/**
 * Module: module_576827
 * Original ID: 576827
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = i(n(684190)),
    a = i(n(999944)),
    r = i(n(126007)),
    s = i(n(474653)),
    l = i(n(690294)),
    c = n(518193),
    u = i(n(616590)),
    d = n(635589);

    function p(e, t, n) {

        return t = (0, s.default)(t),
        (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
    }

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
var f = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = p(this, t, [{

                name: "ezhome feedback plugin v2",
                description: "ezhome feedback for floorplan",
                dependencies: [HSFPConstants.PluginType.CommonUI, HSFPConstants.PluginType.Persistence, HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.PageHeader, "hsw.plugin.metrics.Plugin"]
            }])).handler = void 0,
    e.signalFeedbackRecordCountNumber = void 0,
    e.signalFeedbackRecordCountNumber = new d.HSCore.Util.Signal(e),
    e
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this.handler = new u.default, this.handler.init({

                dependencies: t,
                app: e.app,
                signalFeedbackRecordCountNumber: this.signalFeedbackRecordCountNumber
            })
    }
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "showFeedbackEntry",
value: function(e) {

    var t, n = !0;
    e  &&  (n = !("boolean"  ==  typeof e.isLog  &&  !e.isLog)), null   == =  (t = this.handler)  ||  void 0   == =  t  ||  t.showFeedbackEntry(e ? Object.assign(e, {

        isLog: n
    }) : {

    isLog: n
})
}
}, {

key: "setHelpCenterFeedbackRecordData",
value: function(e) {

    var t;
    null   == =  (t = this.handler)  ||  void 0   == =  t  ||  t.setHelpCenterFeedbackRecordData(e)
}
}, {

key: "showFeedbackList",
value: function(e) {

    var t;
    null   == =  (t = this.handler)  ||  void 0   == =  t  ||  t.showFeedbackList(e)
}
}, {

key: "getCountNumber",
value: function() {

    var e;
    return null   == =  (e = this.handler)  ||  void 0   == =  e ? void 0 : e.getCountNumber()
}
}, {

key: "addHandlingFeedbackEntryDataItem",
value: function(e) {

    var t;
    null   == =  (t = this.handler)  ||  void 0   == =  t  ||  t.addHandlingFeedbackEntryDataItem(e)
}
}, {

key: "deleteFeedbackEntryDataItem",
value: function(e) {

    var t;
    null   == =  (t = this.handler)  ||  void 0   == =  t  ||  t.deleteFeedbackEntryDataItem(e)
}
}, {

key: "getHandlingFeedbackEntryDataItem",
value: function() {

    var e;
    return null   == =  (e = this.handler)  ||  void 0   == =  e ? void 0 : e.getHandlingFeedbackEntryDataItem()
}
}, {

key: "addSubmitDataHandleItem",
value: function(e) {

    var t;
    null   == =  (t = this.handler)  ||  void 0   == =  t  ||  t.addSubmitDataHandleItem(e)
}
}, {

key: "deleteSubmitDataHandleItem",
value: function(e) {

    var t;
    null   == =  (t = this.handler)  ||  void 0   == =  t  ||  t.deleteSubmitDataHandleItem(e)
}
}, {

key: "getSubmitDataHandleItem",
value: function() {

    var e;
    return null   == =  (e = this.handler)  ||  void 0   == =  e ? void 0 : e.getSubmitDataHandleItem()
}
}])
}(c.HSApp.Plugin.IPlugin);
c.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.Feedback, f)
}
