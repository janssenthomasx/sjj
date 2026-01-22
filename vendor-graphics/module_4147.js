/**
 * Module: module_4147
 * Original ID: 4147
 */

(t, r, e) => {

    var n = e(426);
    ! function(t) {

        "use strict";
        var r = function r(e, n) {

            this.options = t.extend({
            }, r.DEFAULTS, n),
        this.$target = t(this.options.target).on("scroll.bs.affix.data-api", t.proxy(this.checkPosition, this)).on("click.bs.affix.data-api", t.proxy(this.checkPositionWithEventLoop, this)),
        this.$element = t(e),
        this.affixed = null,
        this.unpin = null,
        this.pinnedOffset = null,
        this.checkPosition()
    };

function e(e) {

    return this.each((function() {

        var i = t(this),
        o = i.data("bs.affix"),
        a = "object"  ==  n(e)  &&  e;
        o  ||  i.data("bs.affix", o = new r(this, a)), "string"  ==  typeof e  &&  o[e]()
    }))
}
r.VERSION = "3.3.7",
r.RESET = "affix affix-top affix-bottom",
r.DEFAULTS = {

    offset: 0,
    target: window
},
r.prototype.getState = function(t, r, e, n) {

    var i = this.$target.scrollTop(),
    o = this.$element.offset(),
    a = this.$target.height();
    if (null  !=  e  &&  "top"  ==  this.affixed) return i < e  &&  "top";
    if ("bottom"  ==  this.affixed) return null  !=  e ? !(i + this.unpin  <=  o.top)  &&  "bottom" : !(i + a  <=  t - n)  &&  "bottom";
    var s = null  ==  this.affixed,
    u = s ? i : o.top;
    return null  !=  e  &&  i  <=  e ? "top" : null  !=  n  &&  u + (s ? a : r)  >=  t - n  &&  "bottom"
},
r.prototype.getPinnedOffset = function() {

    if (this.pinnedOffset) return this.pinnedOffset;
    this.$element.removeClass(r.RESET).addClass("affix");
    var t = this.$target.scrollTop(),
    e = this.$element.offset();
    return this.pinnedOffset = e.top - t
},
r.prototype.checkPositionWithEventLoop = function() {

    setTimeout(t.proxy(this.checkPosition, this), 1)
},
r.prototype.checkPosition = function() {

    if (this.$element.is(":visible")) {

        var e = this.$element.height(),
        i = this.options.offset,
        o = i.top,
        a = i.bottom,
        s = Math.max(t(document).height(), t(document.body).height());
        "object"  !=  n(i)  &&  (a = o = i),
        "function"  ==  typeof o  &&  (o = i.top(this.$element)),
        "function"  ==  typeof a  &&  (a = i.bottom(this.$element));
        var u = this.getState(s, e, o, a);
        if (this.affixed  !=  u) {

            null  !=  this.unpin  &&  this.$element.css("top", "");
            var l = "affix" + (u ? "-" + u : ""),
            c = t.Event(l + ".bs.affix");
            if (this.$element.trigger(c), c.isDefaultPrevented()) return;
            this.affixed = u,
            this.unpin = "bottom"  ==  u ? this.getPinnedOffset() : null,
            this.$element.removeClass(r.RESET).addClass(l).trigger(l.replace("affix", "affixed") + ".bs.affix")
        }
    "bottom"  ==  u  &&  this.$element.offset({

        top: s - e - a
    })
}
};
var i = t.fn.affix;
t.fn.affix = e,
t.fn.affix.Constructor = r,
t.fn.affix.noConflict = function() {

    return t.fn.affix = i,
    this
},
t(window).on("load", (function() {

    t('[data-spy="affix"]').each((function() {

        var r = t(this),
        n = r.data();
        n.offset = n.offset  ||  {
        }, null  !=  n.offsetBottom  &&  (n.offset.bottom = n.offsetBottom), null  !=  n.offsetTop  &&  (n.offset.top = n.offsetTop), e.call(r, n)
}))
}))
}(jQuery)
}
