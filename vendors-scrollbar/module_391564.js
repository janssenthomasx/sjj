/**
 * Module: module_391564
 * Original ID: 391564
 */

(e, t, n) => {

    "use strict";
    var r = n(833588),
    a = n(194586),
    i = n(436476),
    s = n(289929);

    function o(e, t) {

        return e.settings.minScrollbarLength  &&  (t = Math.max(t, e.settings.minScrollbarLength)),
        e.settings.maxScrollbarLength  &&  (t = Math.min(t, e.settings.maxScrollbarLength)),
        t
    }
e.exports = function(e) {

    var t,
    n = i.get(e);
    n.containerWidth = e.clientWidth,
    n.containerHeight = e.clientHeight,
    n.contentWidth = e.scrollWidth,
    n.contentHeight = e.scrollHeight,
    e.contains(n.scrollbarXRail)  ||  ((t = a.queryChildren(e, ".ps__scrollbar-x-rail")).length > 0  &&  t.forEach((function(e) {

        a.remove(e)
    })), a.appendTo(n.scrollbarXRail, e)),
e.contains(n.scrollbarYRail)  ||  ((t = a.queryChildren(e, ".ps__scrollbar-y-rail")).length > 0  &&  t.forEach((function(e) {

    a.remove(e)
})), a.appendTo(n.scrollbarYRail, e)),
!n.settings.suppressScrollX  &&  n.containerWidth + n.settings.scrollXMarginOffset < n.contentWidth ? (n.scrollbarXActive = !0, n.railXWidth = n.containerWidth - n.railXMarginWidth, n.railXRatio = n.containerWidth / n.railXWidth, n.scrollbarXWidth = o(n, r.toInt(n.railXWidth * n.containerWidth / n.contentWidth)), n.scrollbarXLeft = r.toInt((n.negativeScrollAdjustment + e.scrollLeft) * (n.railXWidth - n.scrollbarXWidth) / (n.contentWidth - n.containerWidth))) : n.scrollbarXActive = !1,
!n.settings.suppressScrollY  &&  n.containerHeight + n.settings.scrollYMarginOffset < n.contentHeight ? (n.scrollbarYActive = !0, n.railYHeight = n.containerHeight - n.railYMarginHeight, n.railYRatio = n.containerHeight / n.railYHeight, n.scrollbarYHeight = o(n, r.toInt(n.railYHeight * n.containerHeight / n.contentHeight)), n.scrollbarYTop = r.toInt(e.scrollTop * (n.railYHeight - n.scrollbarYHeight) / (n.contentHeight - n.containerHeight))) : n.scrollbarYActive = !1,
n.scrollbarXLeft  >=  n.railXWidth - n.scrollbarXWidth  &&  (n.scrollbarXLeft = n.railXWidth - n.scrollbarXWidth),
n.scrollbarYTop  >=  n.railYHeight - n.scrollbarYHeight  &&  (n.scrollbarYTop = n.railYHeight - n.scrollbarYHeight),
function(e, t) {

    var n = {

        width: t.railXWidth
    };
t.isRtl ? n.left = t.negativeScrollAdjustment + e.scrollLeft + t.containerWidth - t.contentWidth : n.left = e.scrollLeft,
t.isScrollbarXUsingBottom ? n.bottom = t.scrollbarXBottom - e.scrollTop : n.top = t.scrollbarXTop + e.scrollTop,
a.css(t.scrollbarXRail, n);
var r = {

    top: e.scrollTop,
    height: t.railYHeight
};
t.isScrollbarYUsingRight ? t.isRtl ? r.right = t.contentWidth - (t.negativeScrollAdjustment + e.scrollLeft) - t.scrollbarYRight - t.scrollbarYOuterWidth : r.right = t.scrollbarYRight - e.scrollLeft : t.isRtl ? r.left = t.negativeScrollAdjustment + e.scrollLeft + 2 * t.containerWidth - t.contentWidth - t.scrollbarYLeft - t.scrollbarYOuterWidth : r.left = t.scrollbarYLeft + e.scrollLeft,
a.css(t.scrollbarYRail, r),
a.css(t.scrollbarX, {

    left: t.scrollbarXLeft,
    width: t.scrollbarXWidth - t.railBorderXWidth
}),
a.css(t.scrollbarY, {

    top: t.scrollbarYTop,
    height: t.scrollbarYHeight - t.railBorderYWidth
})
}(e, n),
n.scrollbarXActive ? e.classList.add("ps--active-x") : (e.classList.remove("ps--active-x"), n.scrollbarXWidth = 0, n.scrollbarXLeft = 0, s(e, "left", 0)),
n.scrollbarYActive ? e.classList.add("ps--active-y") : (e.classList.remove("ps--active-y"), n.scrollbarYHeight = 0, n.scrollbarYTop = 0, s(e, "top", 0))
}
}
