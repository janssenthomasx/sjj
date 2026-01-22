/**
 * Module: module_614287
 * Original ID: 614287
 */

(e, t, n) => {

    "use strict";
    var r = n(833588),
    a = n(194586),
    i = n(436476),
    s = n(391564),
    o = n(289929);
    e.exports = function(e) {

        var t = i.get(e);
        t  &&  (t.negativeScrollAdjustment = t.isNegativeScroll ? e.scrollWidth - e.clientWidth : 0, a.css(t.scrollbarXRail, "display", "block"), a.css(t.scrollbarYRail, "display", "block"), t.railXMarginWidth = r.toInt(a.css(t.scrollbarXRail, "marginLeft")) + r.toInt(a.css(t.scrollbarXRail, "marginRight")), t.railYMarginHeight = r.toInt(a.css(t.scrollbarYRail, "marginTop")) + r.toInt(a.css(t.scrollbarYRail, "marginBottom")), a.css(t.scrollbarXRail, "display", "none"), a.css(t.scrollbarYRail, "display", "none"), s(e), o(e, "top", e.scrollTop), o(e, "left", e.scrollLeft), a.css(t.scrollbarXRail, "display", ""), a.css(t.scrollbarYRail, "display", ""))
    }
}
