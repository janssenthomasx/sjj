/**
 * Module: ProgressContainer
 * Original ID: 188311
 * Exports: ProgressModeEnum, ProgressContainer
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ProgressModeEnum = t.ProgressContainer = void 0;
var o = n(538639);
n(404862);
var a = t.ProgressModeEnum = function(e) {

    return e.Simple = "Simple",
    e.Common = "Common",
    e
}({
});
t.ProgressContainer = function(e) {

    var t = e.customClassName,
    n = void 0   == =  t ? "" : t,
    i = e.processSchedule,
    r = e.processRemainingDuration,
    l = e.mode,
    s = void 0   == =  l ? a.Common : l,
    c = "".concat(i, "%"),
    u = "";
    if (s   == =  a.Simple  &&  (u = c, c = ""), void 0  ! ==   r) {

        var d,
        p = "".concat(Math.floor(r % 60)).padStart(2, "0"),
        g = "".concat(Math.floor(r / 60)).padStart(2, "0");
        u = null  !=  (d = r < 60 ? ResourceManager.getString("plugin_render_waiting_seconds").replace("#SECOND#", Math.floor(r)) : ResourceManager.getString("plugin_render_waiting_minutes").replace("#MINUTE#", Math.floor(r / 60))) ? d : ResourceManager.getString("plugin_render_waiting_times_calculate"),
        s  ==  a.Simple  &&  (c = "00: ".concat(g, ":").concat(p))
    }
return React.createElement("div", {

    className: "progress_container ".concat(n)
}, React.createElement("div", {

className: "process-info"
}, React.createElement("div", {

className: "process-left"
}, c), React.createElement("div", {

className: "process-right"
}, u)), React.createElement(o.Progress, {

percent: i,
showInfo: !1,
width: 120,
strokeWidth: 5
}))
}
}
