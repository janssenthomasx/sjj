/**
 * Module: module_717811
 * Original ID: 717811
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(797560)),
r = i(n(684190)),
o = i(n(999944)),
s = n(985785),
l = n(635589);

function u(e, t) {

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

function c(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? u(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : u(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var d = new(function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e), this.userTrackLogger = void 0, this.pushSignal = void 0, this.pushSignal = new l.HSCore.Util.Signal, this.listenStart = this.listenStart.bind(this), this.listenEnd = this.listenEnd.bind(this), this.userTrackLogger = HSApp.App.getApp().userTrackLogger, this.userTrackLogger.on("usertack-push-log", this.listenStart), this.userTrackLogger.on("usertack-push-end", this.listenEnd)
    }), [{

        key: "listenStart",
        value: function(e) {

            var t = e.options,
            n = e.params,
            i = e.id;
            (null  ==  t ? void 0 : t.triggerType)   == =  s.LogTriggerType.START  &&  null  !=  n  &&  n.group  &&  this.pushSignal.dispatch({

                actionType: i,
                params: n,
                options: {

                    triggerType: s.LogTriggerType.START,
                    notSend: !0,
                    noDuration: !0
                }
        })
}
}, {

key: "listenEnd",
value: function(e) {

    var t = e.options,
    n = e.params,
    i = e.id,
    a = e.log;
    if ((null  ==  t ? void 0 : t.triggerType)   == =  s.LogTriggerType.END  &&  null  !=  n  &&  n.group) {

        var r, o, l = c(c({
        }, n), {
    }, {

    realDuration: null  ==  a  ||  null   == =  (r = a.customizedInfo)  ||  void 0   == =  r ? void 0 : r.realDuration,
    duration: null  ==  a  ||  null   == =  (o = a.customizedInfo)  ||  void 0   == =  o ? void 0 : o.duration
});
this.pushSignal.dispatch({

    actionType: i,
    params: l,
    options: {

        triggerType: s.LogTriggerType.END,
        noDuration: !0,
        actionTypeSuffix: ""
    }
})
}
}
}])
}()),
p = [{

        getListenSignal: function() {

            return d.pushSignal
        },
    listen: function(e) {

        return [e.data]
    }
}];
t.default = p
}
