/**
 * Module: module_9968
 * Original ID: 9968
 */

(t, r, e) => {

    var n = e(426);
    ! function(t) {

        "use strict";
        var r = function r(e, n) {

            this.$element = t(e),
            this.options = t.extend({
            }, r.DEFAULTS, n),
        this.$trigger = t('[data-toggle="collapse"][href="#' + e.id + '"], [data-toggle="collapse"][data-target="#' + e.id + '"]'),
        this.transitioning = null,
        this.options.parent ? this.$parent = this.getParent() : this.addAriaAndCollapsedClass(this.$element, this.$trigger),
        this.options.toggle  &&  this.toggle()
    };

function e(r) {

    var e,
    n = r.attr("data-target")  ||  (e = r.attr("href"))  &&  e.replace(/.*(?=#[^\s]+$)/, "");
    return t(n)
}

function i(e) {

    return this.each((function() {

        var i = t(this),
        o = i.data("bs.collapse"),
        a = t.extend({
        }, r.DEFAULTS, i.data(), "object"  ==  n(e)  &&  e);
    !o  &&  a.toggle  &&  /show|hide/.test(e)  &&  (a.toggle = !1), o  ||  i.data("bs.collapse", o = new r(this, a)), "string"  ==  typeof e  &&  o[e]()
}))
}
r.VERSION = "3.3.7",
r.TRANSITION_DURATION = 350,
r.DEFAULTS = {

    toggle: !0
},
r.prototype.dimension = function() {

    return this.$element.hasClass("width") ? "width" : "height"
},
r.prototype.show = function() {

    if (!this.transitioning  &&  !this.$element.hasClass("in")) {

        var e,
        n = this.$parent  &&  this.$parent.children(".panel").children(".in, .collapsing");
        if (!(n  &&  n.length  &&  (e = n.data("bs.collapse"))  &&  e.transitioning)) {

            var o = t.Event("show.bs.collapse");
            if (this.$element.trigger(o), !o.isDefaultPrevented()) {

                n  &&  n.length  &&  (i.call(n, "hide"), e  ||  n.data("bs.collapse", null));
                var a = this.dimension();
                this.$element.removeClass("collapse").addClass("collapsing")[a](0).attr("aria-expanded", !0),
                this.$trigger.removeClass("collapsed").attr("aria-expanded", !0),
                this.transitioning = 1;
                var s = function() {

                    this.$element.removeClass("collapsing").addClass("collapse in")[a](""),
                    this.transitioning = 0,
                    this.$element.trigger("shown.bs.collapse")
                };
            if (!t.support.transition) return s.call(this);
            var u = t.camelCase(["scroll", a].join("-"));
            this.$element.one("bsTransitionEnd", t.proxy(s, this)).emulateTransitionEnd(r.TRANSITION_DURATION)[a](this.$element[0][u])
        }
}
}
},
r.prototype.hide = function() {

    if (!this.transitioning  &&  this.$element.hasClass("in")) {

        var e = t.Event("hide.bs.collapse");
        if (this.$element.trigger(e), !e.isDefaultPrevented()) {

            var n = this.dimension();
            this.$element[n](this.$element[n]())[0].offsetHeight,
            this.$element.addClass("collapsing").removeClass("collapse in").attr("aria-expanded", !1),
            this.$trigger.addClass("collapsed").attr("aria-expanded", !1),
            this.transitioning = 1;
            var i = function() {

                this.transitioning = 0,
                this.$element.removeClass("collapsing").addClass("collapse").trigger("hidden.bs.collapse")
            };
        if (!t.support.transition) return i.call(this);
        this.$element[n](0).one("bsTransitionEnd", t.proxy(i, this)).emulateTransitionEnd(r.TRANSITION_DURATION)
    }
}
},
r.prototype.toggle = function() {

    this[this.$element.hasClass("in") ? "hide" : "show"]()
},
r.prototype.getParent = function() {

    return t(this.options.parent).find('[data-toggle="collapse"][data-parent="' + this.options.parent + '"]').each(t.proxy((function(r, n) {

        var i = t(n);
        this.addAriaAndCollapsedClass(e(i), i)
    }), this)).end()
},
r.prototype.addAriaAndCollapsedClass = function(t, r) {

    var e = t.hasClass("in");
    t.attr("aria-expanded", e),
    r.toggleClass("collapsed", !e).attr("aria-expanded", e)
};
var o = t.fn.collapse;
t.fn.collapse = i,
t.fn.collapse.Constructor = r,
t.fn.collapse.noConflict = function() {

    return t.fn.collapse = o,
    this
},
t(document).on("click.bs.collapse.data-api", '[data-toggle="collapse"]', (function(r) {

    var n = t(this);
    n.attr("data-target")  ||  r.preventDefault();
    var o = e(n),
    a = o.data("bs.collapse") ? "toggle" : n.data();
    i.call(o, a)
}))
}(jQuery)
}
