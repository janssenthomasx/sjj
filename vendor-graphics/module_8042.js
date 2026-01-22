/**
 * Module: module_8042
 * Original ID: 8042
 */

() => {

    ! function(t) {

        "use strict";
        var r = '[data-dismiss="alert"]',
        e = function(e) {

            t(e).on("click", r, this.close)
        };
    e.VERSION = "3.3.7",
    e.TRANSITION_DURATION = 150,
    e.prototype.close = function(r) {

        var n = t(this),
        i = n.attr("data-target");
        i  ||  (i = (i = n.attr("href"))  &&  i.replace(/.*(?=#[^\s]*$)/, ""));
        var o = t("#"   == =  i ? [] : i);

        function a() {

            o.detach().trigger("closed.bs.alert").remove()
        }
    r  &&  r.preventDefault(),
    o.length  ||  (o = n.closest(".alert")),
    o.trigger(r = t.Event("close.bs.alert")),
    r.isDefaultPrevented()  ||  (o.removeClass("in"), t.support.transition  &&  o.hasClass("fade") ? o.one("bsTransitionEnd", a).emulateTransitionEnd(e.TRANSITION_DURATION) : a())
};
var n = t.fn.alert;
t.fn.alert = function(r) {

    return this.each((function() {

        var n = t(this),
        i = n.data("bs.alert");
        i  ||  n.data("bs.alert", i = new e(this)), "string"  ==  typeof r  &&  i[r].call(n)
    }))
},
t.fn.alert.Constructor = e,
t.fn.alert.noConflict = function() {

    return t.fn.alert = n,
    this
},
t(document).on("click.bs.alert.data-api", r, e.prototype.close)
}(jQuery)
}
