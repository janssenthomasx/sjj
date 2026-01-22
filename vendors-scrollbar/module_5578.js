/**
 * Module: module_5578
 * Original ID: 5578
 */

(e, t, n) => {

    "use strict";
    var r = n(833588),
    a = n(194586),
    i = n(436476),
    s = n(391564),
    o = n(289929);

    function d(e, t) {

        var n = null,
        i = null;
        var d = function(a) {

            ! function(a) {

                var i = n + a * t.railXRatio,
                s = Math.max(0, t.scrollbarXRail.getBoundingClientRect().left) + t.railXRatio * (t.railXWidth - t.scrollbarXWidth);
                t.scrollbarXLeft = i < 0 ? 0 : i > s ? s : i;
                var d = r.toInt(t.scrollbarXLeft * (t.contentWidth - t.containerWidth) / (t.containerWidth - t.railXRatio * t.scrollbarXWidth)) - t.negativeScrollAdjustment;
                o(e, "left", d)
            }(a.pageX - i),
        s(e),
        a.stopPropagation(),
        a.preventDefault()
    },
l = function() {

    r.stopScrolling(e, "x"),
    t.event.unbind(t.ownerDocument, "mousemove", d)
};
t.event.bind(t.scrollbarX, "mousedown", (function(s) {

    i = s.pageX, n = r.toInt(a.css(t.scrollbarX, "left")) * t.railXRatio, r.startScrolling(e, "x"), t.event.bind(t.ownerDocument, "mousemove", d), t.event.once(t.ownerDocument, "mouseup", l), s.stopPropagation(), s.preventDefault()
}))
}

function l(e, t) {

    var n = null,
    i = null;
    var d = function(a) {

        ! function(a) {

            var i = n + a * t.railYRatio,
            s = Math.max(0, t.scrollbarYRail.getBoundingClientRect().top) + t.railYRatio * (t.railYHeight - t.scrollbarYHeight);
            t.scrollbarYTop = i < 0 ? 0 : i > s ? s : i;
            var d = r.toInt(t.scrollbarYTop * (t.contentHeight - t.containerHeight) / (t.containerHeight - t.railYRatio * t.scrollbarYHeight));
            o(e, "top", d)
        }(a.pageY - i),
    s(e),
    a.stopPropagation(),
    a.preventDefault()
},
l = function() {

    r.stopScrolling(e, "y"),
    t.event.unbind(t.ownerDocument, "mousemove", d)
};
t.event.bind(t.scrollbarY, "mousedown", (function(s) {

    i = s.pageY, n = r.toInt(a.css(t.scrollbarY, "top")) * t.railYRatio, r.startScrolling(e, "y"), t.event.bind(t.ownerDocument, "mousemove", d), t.event.once(t.ownerDocument, "mouseup", l), s.stopPropagation(), s.preventDefault()
}))
}
e.exports = function(e) {

    var t = i.get(e);
    d(e, t),
    l(e, t)
}
}
