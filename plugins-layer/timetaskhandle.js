/**
 * Module: TimeTaskHandle
 * Original ID: 280069
 * Exports: TimeTaskHandle
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TimeTaskHandle = void 0;
var a = i(n(797560)),
r = i(n(684190)),
o = i(n(999944)),
s = n(518193);

function l(e, t) {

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

function u(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? l(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : l(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var c = t.TimeTaskHandle = function() {

    function e() {

        (0, r.default)(this, e),
        this.taskMap = {
        }
}
return (0, o.default)(e, [{

        key: "start",
        value: function(e) {

            if (this.taskMap[e.actionType]) {

                var t = performance.now();
                this.taskMap[e.actionType].time = t
            } else {

            s.HSApp.Logger.performanceLogger.push(e.actionType, e.params, u(u({
            }, e.options), {
        }, {

        enableNotes: !1
    }));
var n = performance.now();
this.taskMap[e.actionType] = {

    time: n
}
}
}
}, {

key: "end",
value: function(e) {

    var t = this,
    n = this.taskMap[e.actionType];
    if (n) {

        var i = performance.now();
        if (n.timer  &&  window.clearTimeout(n.timer), i - n.time  >=  1e3) return n.timer  &&  window.clearTimeout(n.timer), s.HSApp.Logger.performanceLogger.push(e.actionType, e.params, u(u({
        }, e.options), {
    }, {

    actionTypeSuffix: ""
})), void delete this.taskMap[e.actionType];
n.timer = window.setTimeout((function() {

    s.HSApp.Logger.performanceLogger.push(e.actionType, e.params, u(u({
    }, e.options), {
}, {

actionTypeSuffix: ""
})), delete t.taskMap[e.actionType]
}), 1e3)
}
}
}], [{

key: "getTimeTaskHandle",
value: function() {

    return e.timeTaskHandle  ||  (e.timeTaskHandle = new e), e.timeTaskHandle
}
}])
}();
c.timeTaskHandle = void 0
}
