/**
 * Module: module_4707
 * Original ID: 4707
 */

(t, r, e) => {

    var n = e(426);
    ! function(t) {

        "use strict";
        // Class: r
var r = function(r, e) {

            this.$element = t(r),
            this.$indicators = this.$element.find(".carousel-indicators"),
            this.options = e,
            this.paused = null,
            this.sliding = null,
            this.interval = null,
            this.$active = null,
            this.$items = null,
            this.options.keyboard  &&  this.$element.on("keydown.bs.carousel", t.proxy(this.keydown, this)),
            "hover"  ==  this.options.pause  &&  !("ontouchstart" in document.documentElement)  &&  this.$element.on("mouseenter.bs.carousel", t.proxy(this.pause, this)).on("mouseleave.bs.carousel", t.proxy(this.cycle, this))
        };

    function e(e) {

        return this.each((function() {

            var i = t(this),
            o = i.data("bs.carousel"),
            a = t.extend({
            }, r.DEFAULTS, i.data(), "object"  ==  n(e)  &&  e),
        s = "string"  ==  typeof e ? e : a.slide;
        o  ||  i.data("bs.carousel", o = new r(this, a)), "number"  ==  typeof e ? o.to(e) : s ? o[s]() : a.interval  &&  o.pause().cycle()
    }))
}
r.VERSION = "3.3.7",
r.TRANSITION_DURATION = 600,
r.DEFAULTS = {

    interval: 5e3,
    pause: "hover",
    wrap: !0,
    keyboard: !0
},
r.prototype.keydown = function(t) {

    if (!/input|textarea/i.test(t.target.tagName)) {

        switch (t.which) {

            case 37:
            this.prev();
            break;
            case 39:
            this.next();
            break;
            default:
            return
        }
    t.preventDefault()
}
},
r.prototype.cycle = function(r) {

    return r  ||  (this.paused = !1),
    this.interval  &&  clearInterval(this.interval),
    this.options.interval  &&  !this.paused  &&  (this.interval = setInterval(t.proxy(this.next, this), this.options.interval)),
    this
},
r.prototype.getItemIndex = function(t) {

    return this.$items = t.parent().children(".item"),
    this.$items.index(t  ||  this.$active)
},
r.prototype.getItemForDirection = function(t, r) {

    var e = this.getItemIndex(r);
    if (("prev"  ==  t  &&  0   == =  e  ||  "next"  ==  t  &&  e  ==  this.$items.length - 1)  &&  !this.options.wrap) return r;
    var n = (e + ("prev"  ==  t ? -1 : 1)) % this.$items.length;
    return this.$items.eq(n)
},
r.prototype.to = function(t) {

    var r = this,
    e = this.getItemIndex(this.$active = this.$element.find(".item.active"));
    if (!(t > this.$items.length - 1  ||  t < 0)) return this.sliding ? this.$element.one("slid.bs.carousel", (function() {

        r.to(t)
    })) : e  ==  t ? this.pause().cycle() : this.slide(t > e ? "next" : "prev", this.$items.eq(t))
},
r.prototype.pause = function(r) {

    return r  ||  (this.paused = !0),
    this.$element.find(".next, .prev").length  &&  t.support.transition  &&  (this.$element.trigger(t.support.transition.end), this.cycle(!0)),
    this.interval = clearInterval(this.interval),
    this
},
r.prototype.next = function() {

    if (!this.sliding) return this.slide("next")
},
r.prototype.prev = function() {

    if (!this.sliding) return this.slide("prev")
},
r.prototype.slide = function(e, n) {

    var i = this.$element.find(".item.active"),
    o = n  ||  this.getItemForDirection(e, i),
    a = this.interval,
    s = "next"  ==  e ? "left" : "right",
    u = this;
    if (o.hasClass("active")) return this.sliding = !1;
    var l = o[0],
    c = t.Event("slide.bs.carousel", {

        relatedTarget: l,
        direction: s
    });
if (this.$element.trigger(c), !c.isDefaultPrevented()) {

    if (this.sliding = !0, a  &&  this.pause(), this.$indicators.length) {

        this.$indicators.find(".active").removeClass("active");
        var h = t(this.$indicators.children()[this.getItemIndex(o)]);
        h  &&  h.addClass("active")
    }
var d = t.Event("slid.bs.carousel", {

    relatedTarget: l,
    direction: s
});
return t.support.transition  &&  this.$element.hasClass("slide") ? (o.addClass(e), o[0].offsetWidth, i.addClass(s), o.addClass(s), i.one("bsTransitionEnd", (function() {

    o.removeClass([e, s].join(" ")).addClass("active"), i.removeClass(["active", s].join(" ")), u.sliding = !1, setTimeout((function() {

        u.$element.trigger(d)
    }), 0)
})).emulateTransitionEnd(r.TRANSITION_DURATION)) : (i.removeClass("active"), o.addClass("active"), this.sliding = !1, this.$element.trigger(d)),
a  &&  this.cycle(),
this
}
};
var i = t.fn.carousel;
t.fn.carousel = e,
t.fn.carousel.Constructor = r,
t.fn.carousel.noConflict = function() {

    return t.fn.carousel = i,
    this
};
var o = function(r) {

    var n,
    i = t(this),
    o = t(i.attr("data-target")  ||  (n = i.attr("href"))  &&  n.replace(/.*(?=#[^\s]+$)/, ""));
    if (o.hasClass("carousel")) {

        var a = t.extend({
        }, o.data(), i.data()),
    s = i.attr("data-slide-to");
    s  &&  (a.interval = !1),
    e.call(o, a),
    s  &&  o.data("bs.carousel").to(s),
    r.preventDefault()
}
};
t(document).on("click.bs.carousel.data-api", "[data-slide]", o).on("click.bs.carousel.data-api", "[data-slide-to]", o),
t(window).on("load", (function() {

    t('[data-ride="carousel"]').each((function() {

        var r = t(this);
        e.call(r, r.data())
    }))
}))
}(jQuery)
}
