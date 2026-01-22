/**
 * Module: GotoTeaching
 * Original ID: 608822
 * Exports: GotoTeaching
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GotoTeaching = function(e) {

    var t = e.className,
    n = e.content,
    r = (0, a.useTheme)(),
    l = (0, i.useRemindModalContext)().checkTeaching;
    return React.createElement("div", {

        className: "goto-teaching ".concat(t, " ").concat(r),
        onClick: function() {

            null  ==  l  ||  l(n)
        }
}, React.createElement("div", {

className: "goto-teaching-split"
}, "｜"), React.createElement("div", {

className: "goto-teaching-title"
}, ResourceManager.getString("check_detail")), React.createElement(o.Icons, {

className: "goto-teaching-icon",
size: 12,
type: "hs_xiao_danjiantou_you"
}))
};
var o = n(500992),
a = n(806794),
i = n(685904);
n(430004)
}
