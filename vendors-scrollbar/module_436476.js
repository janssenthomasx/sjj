/**
 * Module: module_436476
 * Original ID: 436476
 */

(e, t, n) => {

    "use strict";
    var r = n(833588),
    a = n(386128),
    i = n(194586),
    s = n(808e3),
    o = n(193601),
    d = {
    };

function l(e, t) {

    var n,
    o,
    d = this;
    for (var l in d.settings = a(), t) d.settings[l] = t[l];

    function u() {

        e.classList.add("ps--focus")
    }

function _() {

    e.classList.remove("ps--focus")
}
d.containerWidth = null,
d.containerHeight = null,
d.contentWidth = null,
d.contentHeight = null,
d.isRtl = "rtl"   == =  i.css(e, "direction"),
d.isNegativeScroll = (o = e.scrollLeft, e.scrollLeft = -1, n = e.scrollLeft < 0, e.scrollLeft = o, n),
d.negativeScrollAdjustment = d.isNegativeScroll ? e.scrollWidth - e.clientWidth : 0,
d.event = new s,
d.ownerDocument = e.ownerDocument  ||  document,
d.scrollbarXRail = i.appendTo(i.create("div", "ps__scrollbar-x-rail"), e),
d.scrollbarX = i.appendTo(i.create("div", "ps__scrollbar-x"), d.scrollbarXRail),
d.scrollbarX.setAttribute("tabindex", 0),
d.event.bind(d.scrollbarX, "focus", u),
d.event.bind(d.scrollbarX, "blur", _),
d.scrollbarXActive = null,
d.scrollbarXWidth = null,
d.scrollbarXLeft = null,
d.scrollbarXBottom = r.toInt(i.css(d.scrollbarXRail, "bottom")),
d.isScrollbarXUsingBottom = d.scrollbarXBottom  ==  d.scrollbarXBottom,
d.scrollbarXTop = d.isScrollbarXUsingBottom ? null : r.toInt(i.css(d.scrollbarXRail, "top")),
d.railBorderXWidth = r.toInt(i.css(d.scrollbarXRail, "borderLeftWidth")) + r.toInt(i.css(d.scrollbarXRail, "borderRightWidth")),
i.css(d.scrollbarXRail, "display", "block"),
d.railXMarginWidth = r.toInt(i.css(d.scrollbarXRail, "marginLeft")) + r.toInt(i.css(d.scrollbarXRail, "marginRight")),
i.css(d.scrollbarXRail, "display", ""),
d.railXWidth = null,
d.railXRatio = null,
d.scrollbarYRail = i.appendTo(i.create("div", "ps__scrollbar-y-rail"), e),
d.scrollbarY = i.appendTo(i.create("div", "ps__scrollbar-y"), d.scrollbarYRail),
d.scrollbarY.setAttribute("tabindex", 0),
d.event.bind(d.scrollbarY, "focus", u),
d.event.bind(d.scrollbarY, "blur", _),
d.scrollbarYActive = null,
d.scrollbarYHeight = null,
d.scrollbarYTop = null,
d.scrollbarYRight = r.toInt(i.css(d.scrollbarYRail, "right")),
d.isScrollbarYUsingRight = d.scrollbarYRight  ==  d.scrollbarYRight,
d.scrollbarYLeft = d.isScrollbarYUsingRight ? null : r.toInt(i.css(d.scrollbarYRail, "left")),
d.scrollbarYOuterWidth = d.isRtl ? r.outerWidth(d.scrollbarY) : null,
d.railBorderYWidth = r.toInt(i.css(d.scrollbarYRail, "borderTopWidth")) + r.toInt(i.css(d.scrollbarYRail, "borderBottomWidth")),
i.css(d.scrollbarYRail, "display", "block"),
d.railYMarginHeight = r.toInt(i.css(d.scrollbarYRail, "marginTop")) + r.toInt(i.css(d.scrollbarYRail, "marginBottom")),
i.css(d.scrollbarYRail, "display", ""),
d.railYHeight = null,
d.railYRatio = null
}

function u(e) {

    return e.getAttribute("data-ps-id")
}
t.add = function(e, t) {

    var n = o();
    return function(e, t) {

        e.setAttribute("data-ps-id", t)
    }(e, n),
d[n] = new l(e, t),
d[n]
},
t.remove = function(e) {

    delete d[u(e)],
    function(e) {

        e.removeAttribute("data-ps-id")
    }(e)
},
t.get = function(e) {

    return d[u(e)]
}
}
