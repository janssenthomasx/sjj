/**
 * Module: module_7420
 * Original ID: 7420
 */

(t, r, e) => {

    var n = e(426);
    ! function(t) {

        "use strict";
        // Class: r
var r = function(t, r) {

            this.init("popover", t, r)
        };
    if (!t.fn.tooltip) throw new Error("Popover requires tooltip.js");
    r.VERSION = "3.3.7",
    r.DEFAULTS = t.extend({
    }, t.fn.tooltip.Constructor.DEFAULTS, {

    placement: "right",
    trigger: "click",
    content: "",
    template: '<div class="popover" role="tooltip"><div class="arrow"></div><h3 class="popover-title"></h3><div class="popover-content"></div></div>'
}),
(r.prototype = t.extend({
}, t.fn.tooltip.Constructor.prototype)).constructor = r,
r.prototype.getDefaults = function() {

    return r.DEFAULTS
},
r.prototype.setContent = function() {

    var t = this.tip(),
    r = this.getTitle(),
    e = this.getContent();
    t.find(".popover-title")[this.options.html ? "html" : "text"](r),
    t.find(".popover-content").children().detach().end()[this.options.html ? "string"  ==  typeof e ? "html" : "append" : "text"](e),
    t.removeClass("fade top bottom left right in"),
    t.find(".popover-title").html()  ||  t.find(".popover-title").hide()
},
r.prototype.hasContent = function() {

    return this.getTitle()  ||  this.getContent()
},
r.prototype.getContent = function() {

    var t = this.$element,
    r = this.options;
    return t.attr("data-content")  ||  ("function"  ==  typeof r.content ? r.content.call(t[0]) : r.content)
},
r.prototype.arrow = function() {

    return this.$arrow = this.$arrow  ||  this.tip().find(".arrow")
};
var e = t.fn.popover;
t.fn.popover = function(e) {

    return this.each((function() {

        var i = t(this),
        o = i.data("bs.popover"),
        a = "object"  ==  n(e)  &&  e;
        !o  &&  /destroy|hide/.test(e)  ||  (o  ||  i.data("bs.popover", o = new r(this, a)), "string"  ==  typeof e  &&  o[e]())
    }))
},
t.fn.popover.Constructor = r,
t.fn.popover.noConflict = function() {

    return t.fn.popover = e,
    this
}
}(jQuery)
}
