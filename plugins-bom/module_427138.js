/**
 * Module: module_427138
 * Original ID: 427138
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(797560)),
o = n(a(684190)),
i = n(a(999944)),
l = n(a(735138));

function c(e, t) {

    var a = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var n = Object.getOwnPropertySymbols(e);
        t  &&  (n = n.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    a.push.apply(a, n)
}
return a
}
t.default = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e)
    }), [{

        key: "start",
        value: function() {

            HSApp.Util.EventTrack.instance().signalEventTrack.listen(this.track, this), this.logger = log.logger("AliWebTracking"), this.logger.silence = !0
        }
}, {

key: "track",
value: function(e) {

    var t = e.data;
    if (t  &&  t.group  &&  t.action) {

        var a = l.default["".concat(t.group, "_").concat(t.action)];
        if (a) {

            var n = function(e) {

                for (var t = 1; t < arguments.length; t++) {

                    var a = null  !=  arguments[t] ? arguments[t] : {
                    };
                t % 2 ? c(Object(a), !0).forEach((function(t) {

                    (0, r.default)(e, t, a[t])
                })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : c(Object(a)).forEach((function(t) {

                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
            }))
    }
return e
}({

category: "AliWebTracking",
publishVersion: window.publishVersion,
publishVersionByType: window.publishVersionByType,
appVersion: "v3",
topic: a.topic
}, t.param);
this.logger.info(JSON.stringify(n), !0)
}
}
}
}])
}()
}
