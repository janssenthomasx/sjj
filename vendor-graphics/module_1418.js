/**
 * Module: module_1418
 * Original ID: 1418
 */

() => {

    ! function(t) {

        "use strict";
        var r = '[data-toggle="dropdown"]',
        e = function(r) {

            t(r).on("click.bs.dropdown", this.toggle)
        };

    function n(r) {

        var e = r.attr("data-target");
        e  ||  (e = (e = r.attr("href"))  &&  /#[A-Za-z]/.test(e)  &&  e.replace(/.*(?=#[^\s]*$)/, ""));
        var n = e  &&  t(e);
        return n  &&  n.length ? n : r.parent()
    }

function i(e) {

    e  &&  3   == =  e.which  ||  (t(".dropdown-backdrop").remove(), t(r).each((function() {

        var r = t(this),
        i = n(r),
        o = {

            relatedTarget: this
        };
    i.hasClass("open")  &&  (e  &&  "click"  ==  e.type  &&  /input|textarea/i.test(e.target.tagName)  &&  t.contains(i[0], e.target)  ||  (i.trigger(e = t.Event("hide.bs.dropdown", o)), e.isDefaultPrevented()  ||  (r.attr("aria-expanded", "false"), i.removeClass("open").trigger(t.Event("hidden.bs.dropdown", o)))))
})))
}
e.VERSION = "3.3.7",
e.prototype.toggle = function(r) {

    var e = t(this);
    if (!e.is(".disabled, :disabled")) {

        var o = n(e),
        a = o.hasClass("open");
        if (i(), !a) {

            "ontouchstart" in document.documentElement  &&  !o.closest(".navbar-nav").length  &&  t(document.createElement("div")).addClass("dropdown-backdrop").insertAfter(t(this)).on("click", i);
            var s = {

                relatedTarget: this
            };
        if (o.trigger(r = t.Event("show.bs.dropdown", s)), r.isDefaultPrevented()) return;
        e.trigger("focus").attr("aria-expanded", "true"),
        o.toggleClass("open").trigger(t.Event("shown.bs.dropdown", s))
    }
return !1
}
},
e.prototype.keydown = function(e) {

    if (/(38|40|27|32)/.test(e.which)  &&  !/input|textarea/i.test(e.target.tagName)) {

        var i = t(this);
        if (e.preventDefault(), e.stopPropagation(), !i.is(".disabled, :disabled")) {

            var o = n(i),
            a = o.hasClass("open");
            if (!a  &&  27  !=  e.which  ||  a  &&  27  ==  e.which) return 27  ==  e.which  &&  o.find(r).trigger("focus"),
            i.trigger("click");
            var s = o.find(".dropdown-menu li:not(.disabled):visible a");
            if (s.length) {

                var u = s.index(e.target);
                38  ==  e.which  &&  u > 0  &&  u--,
                40  ==  e.which  &&  u < s.length - 1  &&  u++,
                ~u  ||  (u = 0),
                s.eq(u).trigger("focus")
            }
    }
}
};
var o = t.fn.dropdown;
t.fn.dropdown = function(r) {

    return this.each((function() {

        var n = t(this),
        i = n.data("bs.dropdown");
        i  ||  n.data("bs.dropdown", i = new e(this)), "string"  ==  typeof r  &&  i[r].call(n)
    }))
},
t.fn.dropdown.Constructor = e,
t.fn.dropdown.noConflict = function() {

    return t.fn.dropdown = o,
    this
},
t(document).on("click.bs.dropdown.data-api", i).on("click.bs.dropdown.data-api", ".dropdown form", (function(t) {

    t.stopPropagation()
})).on("click.bs.dropdown.data-api", r, e.prototype.toggle).on("keydown.bs.dropdown.data-api", r, e.prototype.keydown).on("keydown.bs.dropdown.data-api", ".dropdown-menu", e.prototype.keydown)
}(jQuery)
}
