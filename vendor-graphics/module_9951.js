/**
 * Module: module_9951
 * Original ID: 9951
 */

(t, r, e) => {

    var n = e(426);
    ! function(t) {

        "use strict";
        // Class: r
var r = function(r, e) {

            this.options = e,
            this.$body = t(document.body),
            this.$element = t(r),
            this.$dialog = this.$element.find(".modal-dialog"),
            this.$backdrop = null,
            this.isShown = null,
            this.originalBodyPad = null,
            this.scrollbarWidth = 0,
            this.ignoreBackdropClick = !1,
            this.options.remote  &&  this.$element.find(".modal-content").load(this.options.remote, t.proxy((function() {

                this.$element.trigger("loaded.bs.modal")
            }), this))
    };

function e(e, i) {

    return this.each((function() {

        var o = t(this),
        a = o.data("bs.modal"),
        s = t.extend({
        }, r.DEFAULTS, o.data(), "object"  ==  n(e)  &&  e);
    a  ||  o.data("bs.modal", a = new r(this, s)), "string"  ==  typeof e ? a[e](i) : s.show  &&  a.show(i)
}))
}
r.VERSION = "3.3.7",
r.TRANSITION_DURATION = 300,
r.BACKDROP_TRANSITION_DURATION = 150,
r.DEFAULTS = {

    backdrop: !0,
    keyboard: !0,
    show: !0
},
r.prototype.toggle = function(t) {

    return this.isShown ? this.hide() : this.show(t)
},
r.prototype.show = function(e) {

    var n = this,
    i = t.Event("show.bs.modal", {

        relatedTarget: e
    });
this.$element.trigger(i),
this.isShown  ||  i.isDefaultPrevented()  ||  (this.isShown = !0, this.checkScrollbar(), this.setScrollbar(), this.$body.addClass("modal-open"), this.escape(), this.resize(), this.$element.on("click.dismiss.bs.modal", '[data-dismiss="modal"]', t.proxy(this.hide, this)), this.$dialog.on("mousedown.dismiss.bs.modal", (function() {

    n.$element.one("mouseup.dismiss.bs.modal", (function(r) {

        t(r.target).is(n.$element)  &&  (n.ignoreBackdropClick = !0)
    }))
})), this.backdrop((function() {

var i = t.support.transition  &&  n.$element.hasClass("fade");
n.$element.parent().length  ||  n.$element.appendTo(n.$body), n.$element.show().scrollTop(0), n.adjustDialog(), i  &&  n.$element[0].offsetWidth, n.$element.addClass("in"), n.enforceFocus();
var o = t.Event("shown.bs.modal", {

    relatedTarget: e
});
i ? n.$dialog.one("bsTransitionEnd", (function() {

    n.$element.trigger("focus").trigger(o)
})).emulateTransitionEnd(r.TRANSITION_DURATION) : n.$element.trigger("focus").trigger(o)
})))
},
r.prototype.hide = function(e) {

    e  &&  e.preventDefault(),
    e = t.Event("hide.bs.modal"),
    this.$element.trigger(e),
    this.isShown  &&  !e.isDefaultPrevented()  &&  (this.isShown = !1, this.escape(), this.resize(), t(document).off("focusin.bs.modal"), this.$element.removeClass("in").off("click.dismiss.bs.modal").off("mouseup.dismiss.bs.modal"), this.$dialog.off("mousedown.dismiss.bs.modal"), t.support.transition  &&  this.$element.hasClass("fade") ? this.$element.one("bsTransitionEnd", t.proxy(this.hideModal, this)).emulateTransitionEnd(r.TRANSITION_DURATION) : this.hideModal())
},
r.prototype.enforceFocus = function() {

    t(document).off("focusin.bs.modal").on("focusin.bs.modal", t.proxy((function(t) {

        document   == =  t.target  ||  this.$element[0]   == =  t.target  ||  this.$element.has(t.target).length  ||  this.$element.trigger("focus")
    }), this))
},
r.prototype.escape = function() {

    this.isShown  &&  this.options.keyboard ? this.$element.on("keydown.dismiss.bs.modal", t.proxy((function(t) {

        27  ==  t.which  &&  this.hide()
    }), this)) : this.isShown  ||  this.$element.off("keydown.dismiss.bs.modal")
},
r.prototype.resize = function() {

    this.isShown ? t(window).on("resize.bs.modal", t.proxy(this.handleUpdate, this)) : t(window).off("resize.bs.modal")
},
r.prototype.hideModal = function() {

    var t = this;
    this.$element.hide(),
    this.backdrop((function() {

        t.$body.removeClass("modal-open"), t.resetAdjustments(), t.resetScrollbar(), t.$element.trigger("hidden.bs.modal")
    }))
},
r.prototype.removeBackdrop = function() {

    this.$backdrop  &&  this.$backdrop.remove(),
    this.$backdrop = null
},
r.prototype.backdrop = function(e) {

    var n = this,
    i = this.$element.hasClass("fade") ? "fade" : "";
    if (this.isShown  &&  this.options.backdrop) {

        var o = t.support.transition  &&  i;
        if (this.$backdrop = t(document.createElement("div")).addClass("modal-backdrop " + i).appendTo(this.$body), this.$element.on("click.dismiss.bs.modal", t.proxy((function(t) {

            this.ignoreBackdropClick ? this.ignoreBackdropClick = !1 : t.target   == =  t.currentTarget  &&  ("static"  ==  this.options.backdrop ? this.$element[0].focus() : this.hide())
        }), this)), o  &&  this.$backdrop[0].offsetWidth, this.$backdrop.addClass("in"), !e) return;
    o ? this.$backdrop.one("bsTransitionEnd", e).emulateTransitionEnd(r.BACKDROP_TRANSITION_DURATION) : e()
} else if (!this.isShown  &&  this.$backdrop) {

this.$backdrop.removeClass("in");
var a = function() {

    n.removeBackdrop(),
    e  &&  e()
};
t.support.transition  &&  this.$element.hasClass("fade") ? this.$backdrop.one("bsTransitionEnd", a).emulateTransitionEnd(r.BACKDROP_TRANSITION_DURATION) : a()
} else e  &&  e()
},
r.prototype.handleUpdate = function() {

    this.adjustDialog()
},
r.prototype.adjustDialog = function() {

    var t = this.$element[0].scrollHeight > document.documentElement.clientHeight;
    this.$element.css({

        paddingLeft: !this.bodyIsOverflowing  &&  t ? this.scrollbarWidth : "",
        paddingRight: this.bodyIsOverflowing  &&  !t ? this.scrollbarWidth : ""
    })
},
r.prototype.resetAdjustments = function() {

    this.$element.css({

        paddingLeft: "",
        paddingRight: ""
    })
},
r.prototype.checkScrollbar = function() {

    var t = window.innerWidth;
    if (!t) {

        var r = document.documentElement.getBoundingClientRect();
        t = r.right - Math.abs(r.left)
    }
this.bodyIsOverflowing = document.body.clientWidth < t,
this.scrollbarWidth = this.measureScrollbar()
},
r.prototype.setScrollbar = function() {

    var t = parseInt(this.$body.css("padding-right")  ||  0, 10);
    this.originalBodyPad = document.body.style.paddingRight  ||  "",
    this.bodyIsOverflowing  &&  this.$body.css("padding-right", t + this.scrollbarWidth)
},
r.prototype.resetScrollbar = function() {

    this.$body.css("padding-right", this.originalBodyPad)
},
r.prototype.measureScrollbar = function() {

    var t = document.createElement("div");
    t.className = "modal-scrollbar-measure",
    this.$body.append(t);
    var r = t.offsetWidth - t.clientWidth;
    return this.$body[0].removeChild(t),
    r
};
var i = t.fn.modal;
t.fn.modal = e,
t.fn.modal.Constructor = r,
t.fn.modal.noConflict = function() {

    return t.fn.modal = i,
    this
},
t(document).on("click.bs.modal.data-api", '[data-toggle="modal"]', (function(r) {

    var n = t(this),
    i = n.attr("href"),
    o = t(n.attr("data-target")  ||  i  &&  i.replace(/.*(?=#[^\s]+$)/, "")),
    a = o.data("bs.modal") ? "toggle" : t.extend({

        remote: !/#/.test(i)  &&  i
    }, o.data(), n.data());
n.is("a")  &&  r.preventDefault(), o.one("show.bs.modal", (function(t) {

    t.isDefaultPrevented()  ||  o.one("hidden.bs.modal", (function() {

        n.is(":visible")  &&  n.trigger("focus")
    }))
})), e.call(o, a, this)
}))
}(jQuery)
}
