/**
 * Module: module_1676
 * Original ID: 1676
 */

() => {

    ! function(t) {

        "use strict";
        t.fn.emulateTransitionEnd = function(r) {

            var e = !1,
            n = this;
            return t(this).one("bsTransitionEnd", (function() {

                e = !0
            })),
        setTimeout((function() {

            e  ||  t(n).trigger(t.support.transition.end)
        }), r),
    this
},
t((function() {

    t.support.transition = function() {

        var t = document.createElement("bootstrap"),
        r = {

            WebkitTransition: "webkitTransitionEnd",
            MozTransition: "transitionend",
            OTransition: "oTransitionEnd otransitionend",
            transition: "transitionend"
        };
    for (var e in r)
    if (void 0  ! ==   t.style[e]) return {

        end: r[e]
    };
return !1
}(), t.support.transition  &&  (t.event.special.bsTransitionEnd = {

bindType: t.support.transition.end,
delegateType: t.support.transition.end,
handle: function(r) {

    if (t(r.target).is(this)) return r.handleObj.handler.apply(this, arguments)
}
})
}))
}(jQuery)
}
