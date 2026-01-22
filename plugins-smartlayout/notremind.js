/**
 * Module: NotRemind
 * Original ID: 68034
 * Exports: NotRemind
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NotRemind = function(e) {

    var t = e.theme,
    n = e.className,
    a = (0, o.useRemindModalContext)().noRemind;
    return React.createElement("div", {

        className: "not-remind ".concat(t, " ").concat(n  ||  ""),
        onClick: a
    }, ResourceManager.getString("plugin_teaching_not_remind"))
};
var o = n(685904);
n(11668)
}
