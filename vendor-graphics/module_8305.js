/**
 * Module: module_8305
 * Original ID: 8305
 */

(t, r, e) => {

    var n = e(426);
    ! function(t) {

        "use strict";
        // Class: r
var r = function(t, r) {

            this.type = null,
            this.options = null,
            this.enabled = null,
            this.timeout = null,
            this.hoverState = null,
            this.$element = null,
            this.inState = null,
            this.init("tooltip", t, r)
        };
    r.VERSION = "3.3.7",
    r.TRANSITION_DURATION = 150,
    r.DEFAULTS = {

        animation: !0,
        placement: "top",
        selector: !1,
        template: '<div class="tooltip" role="tooltip"><div class="tooltip-arrow"></div><div class="tooltip-inner"></div></div>',
        trigger: "hover focus",
        title: "",
        delay: 0,
        html: !1,
        container: !1,
        viewport: {

            selector: "body",
            padding: 0
        }
},
r.prototype.init = function(r, e, n) {

    if (this.enabled = !0, this.type = r, this.$element = t(e), this.options = this.getOptions(n), this.$viewport = this.options.viewport  &&  t(t.isFunction(this.options.viewport) ? this.options.viewport.call(this, this.$element) : this.options.viewport.selector  ||  this.options.viewport), this.inState = {

        click: !1,
        hover: !1,
        focus: !1
    }, this.$element[0] instanceof document.constructor  &&  !this.options.selector) throw new Error("`selector` option must be specified when initializing " + this.type + " on the window.document object!");
for (var i = this.options.trigger.split(" "), o = i.length; o--;) {

    var a = i[o];
    if ("click"  ==  a) this.$element.on("click." + this.type, this.options.selector, t.proxy(this.toggle, this));
    else if ("manual"  !=  a) {

        var s = "hover"  ==  a ? "mouseenter" : "focusin",
        u = "hover"  ==  a ? "mouseleave" : "focusout";
        this.$element.on(s + "." + this.type, this.options.selector, t.proxy(this.enter, this)),
        this.$element.on(u + "." + this.type, this.options.selector, t.proxy(this.leave, this))
    }
}
this.options.selector ? this._options = t.extend({
}, this.options, {

trigger: "manual",
selector: ""
}) : this.fixTitle()
},
r.prototype.getDefaults = function() {

    return r.DEFAULTS
},
r.prototype.getOptions = function(r) {

    return (r = t.extend({
    }, this.getDefaults(), this.$element.data(), r)).delay  &&  "number"  ==  typeof r.delay  &&  (r.delay = {

    show: r.delay,
    hide: r.delay
}),
r
},
r.prototype.getDelegateOptions = function() {

    var r = {
    },
e = this.getDefaults();
return this._options  &&  t.each(this._options, (function(t, n) {

    e[t]  !=  n  &&  (r[t] = n)
})),
r
},
r.prototype.enter = function(r) {

    var e = r instanceof this.constructor ? r : t(r.currentTarget).data("bs." + this.type);
    if (e  ||  (e = new this.constructor(r.currentTarget, this.getDelegateOptions()), t(r.currentTarget).data("bs." + this.type, e)), r instanceof t.Event  &&  (e.inState["focusin"  ==  r.type ? "focus" : "hover"] = !0), e.tip().hasClass("in")  ||  "in"  ==  e.hoverState) e.hoverState = "in";
    else {

        if (clearTimeout(e.timeout), e.hoverState = "in", !e.options.delay  ||  !e.options.delay.show) return e.show();
        e.timeout = setTimeout((function() {

            "in"  ==  e.hoverState  &&  e.show()
        }), e.options.delay.show)
}
},
r.prototype.isInStateTrue = function() {

    for (var t in this.inState)
    if (this.inState[t]) return !0;
    return !1
},
r.prototype.leave = function(r) {

    var e = r instanceof this.constructor ? r : t(r.currentTarget).data("bs." + this.type);
    if (e  ||  (e = new this.constructor(r.currentTarget, this.getDelegateOptions()), t(r.currentTarget).data("bs." + this.type, e)), r instanceof t.Event  &&  (e.inState["focusout"  ==  r.type ? "focus" : "hover"] = !1), !e.isInStateTrue()) {

        if (clearTimeout(e.timeout), e.hoverState = "out", !e.options.delay  ||  !e.options.delay.hide) return e.hide();
        e.timeout = setTimeout((function() {

            "out"  ==  e.hoverState  &&  e.hide()
        }), e.options.delay.hide)
}
},
r.prototype.show = function() {

    var e = t.Event("show.bs." + this.type);
    if (this.hasContent()  &&  this.enabled) {

        this.$element.trigger(e);
        var n = t.contains(this.$element[0].ownerDocument.documentElement, this.$element[0]);
        if (e.isDefaultPrevented()  ||  !n) return;
        var i = this,
        o = this.tip(),
        a = this.getUID(this.type);
        this.setContent(),
        o.attr("id", a),
        this.$element.attr("aria-describedby", a),
        this.options.animation  &&  o.addClass("fade");
        var s = "function"  ==  typeof this.options.placement ? this.options.placement.call(this, o[0], this.$element[0]) : this.options.placement,
        u = /\s?auto?\s?/i,
        l = u.test(s);
        l  &&  (s = s.replace(u, "")  ||  "top"),
        o.detach().css({

            top: 0,
            left: 0,
            display: "block"
        }).addClass(s).data("bs." + this.type, this),
    this.options.container ? o.appendTo(this.options.container) : o.insertAfter(this.$element),
    this.$element.trigger("inserted.bs." + this.type);
    var c = this.getPosition(),
    h = o[0].offsetWidth,
    d = o[0].offsetHeight;
    if (l) {

        var v = s,
        p = this.getPosition(this.$viewport);
        s = "bottom"  ==  s  &&  c.bottom + d > p.bottom ? "top" : "top"  ==  s  &&  c.top - d < p.top ? "bottom" : "right"  ==  s  &&  c.right + h > p.width ? "left" : "left"  ==  s  &&  c.left - h < p.left ? "right" : s,
        o.removeClass(v).addClass(s)
    }
var f = this.getCalculatedOffset(s, c, h, d);
this.applyPlacement(f, s);
var m = function() {

    var t = i.hoverState;
    i.$element.trigger("shown.bs." + i.type),
    i.hoverState = null,
    "out"  ==  t  &&  i.leave(i)
};
t.support.transition  &&  this.$tip.hasClass("fade") ? o.one("bsTransitionEnd", m).emulateTransitionEnd(r.TRANSITION_DURATION) : m()
}
},
r.prototype.applyPlacement = function(r, e) {

    var n = this.tip(),
    i = n[0].offsetWidth,
    o = n[0].offsetHeight,
    a = parseInt(n.css("margin-top"), 10),
    s = parseInt(n.css("margin-left"), 10);
    isNaN(a)  &&  (a = 0),
    isNaN(s)  &&  (s = 0),
    r.top  +=  a,
    r.left  +=  s,
    t.offset.setOffset(n[0], t.extend({

        using: function(t) {

            n.css({

                top: Math.round(t.top),
                left: Math.round(t.left)
            })
    }
}, r), 0),
n.addClass("in");
var u = n[0].offsetWidth,
l = n[0].offsetHeight;
"top"  ==  e  &&  l  !=  o  &&  (r.top = r.top + o - l);
var c = this.getViewportAdjustedDelta(e, r, u, l);
c.left ? r.left  +=  c.left : r.top  +=  c.top;
var h = /top|bottom/.test(e),
d = h ? 2 * c.left - i + u : 2 * c.top - o + l,
v = h ? "offsetWidth" : "offsetHeight";
n.offset(r),
this.replaceArrow(d, n[0][v], h)
},
r.prototype.replaceArrow = function(t, r, e) {

    this.arrow().css(e ? "left" : "top", 50 * (1 - t / r) + "%").css(e ? "top" : "left", "")
},
r.prototype.setContent = function() {

    var t = this.tip(),
    r = this.getTitle();
    t.find(".tooltip-inner")[this.options.html ? "html" : "text"](r),
    t.removeClass("fade in top bottom left right")
},
r.prototype.hide = function(e) {

    var n = this,
    i = t(this.$tip),
    o = t.Event("hide.bs." + this.type);

    function a() {

        "in"  !=  n.hoverState  &&  i.detach(),
        n.$element  &&  n.$element.removeAttr("aria-describedby").trigger("hidden.bs." + n.type),
        e  &&  e()
    }
if (this.$element.trigger(o), !o.isDefaultPrevented()) return i.removeClass("in"),
t.support.transition  &&  i.hasClass("fade") ? i.one("bsTransitionEnd", a).emulateTransitionEnd(r.TRANSITION_DURATION) : a(),
this.hoverState = null,
this
},
r.prototype.fixTitle = function() {

    var t = this.$element;
    (t.attr("title")  ||  "string"  !=  typeof t.attr("data-original-title"))  &&  t.attr("data-original-title", t.attr("title")  ||  "").attr("title", "")
},
r.prototype.hasContent = function() {

    return this.getTitle()
},
r.prototype.getPosition = function(r) {

    var e = (r = r  ||  this.$element)[0],
    n = "BODY"  ==  e.tagName,
    i = e.getBoundingClientRect();
    null  ==  i.width  &&  (i = t.extend({
    }, i, {

    width: i.right - i.left,
    height: i.bottom - i.top
}));
var o = window.SVGElement  &&  e instanceof window.SVGElement,
a = n ? {

    top: 0,
    left: 0
} : o ? null : r.offset(),
s = {

    scroll: n ? document.documentElement.scrollTop  ||  document.body.scrollTop : r.scrollTop()
},
u = n ? {

    width: t(window).width(),
    height: t(window).height()
} : null;
return t.extend({
}, i, s, u, a)
},
r.prototype.getCalculatedOffset = function(t, r, e, n) {

    return "bottom"  ==  t ? {

        top: r.top + r.height,
        left: r.left + r.width / 2 - e / 2
    } : "top"  ==  t ? {

    top: r.top - n,
    left: r.left + r.width / 2 - e / 2
} : "left"  ==  t ? {

top: r.top + r.height / 2 - n / 2,
left: r.left - e
} : {

top: r.top + r.height / 2 - n / 2,
left: r.left + r.width
}
},
r.prototype.getViewportAdjustedDelta = function(t, r, e, n) {

    var i = {

        top: 0,
        left: 0
    };
if (!this.$viewport) return i;
var o = this.options.viewport  &&  this.options.viewport.padding  ||  0,
a = this.getPosition(this.$viewport);
if (/right|left/.test(t)) {

    var s = r.top - o - a.scroll,
    u = r.top + o - a.scroll + n;
    s < a.top ? i.top = a.top - s : u > a.top + a.height  &&  (i.top = a.top + a.height - u)
} else {

var l = r.left - o,
c = r.left + o + e;
l < a.left ? i.left = a.left - l : c > a.right  &&  (i.left = a.left + a.width - c)
}
return i
},
r.prototype.getTitle = function() {

    var t = this.$element,
    r = this.options;
    return t.attr("data-original-title")  ||  ("function"  ==  typeof r.title ? r.title.call(t[0]) : r.title)
},
r.prototype.getUID = function(t) {

    do {

        t  +=  ~~(1e6 * Math.random())
    } while (document.getElementById(t));
return t
},
r.prototype.tip = function() {

    if (!this.$tip  &&  (this.$tip = t(this.options.template), 1  !=  this.$tip.length)) throw new Error(this.type + " `template` option must consist of exactly 1 top-level element!");
    return this.$tip
},
r.prototype.arrow = function() {

    return this.$arrow = this.$arrow  ||  this.tip().find(".tooltip-arrow")
},
r.prototype.enable = function() {

    this.enabled = !0
},
r.prototype.disable = function() {

    this.enabled = !1
},
r.prototype.toggleEnabled = function() {

    this.enabled = !this.enabled
},
r.prototype.toggle = function(r) {

    var e = this;
    r  &&  ((e = t(r.currentTarget).data("bs." + this.type))  ||  (e = new this.constructor(r.currentTarget, this.getDelegateOptions()), t(r.currentTarget).data("bs." + this.type, e))),
    r ? (e.inState.click = !e.inState.click, e.isInStateTrue() ? e.enter(e) : e.leave(e)) : e.tip().hasClass("in") ? e.leave(e) : e.enter(e)
},
r.prototype.destroy = function() {

    var t = this;
    clearTimeout(this.timeout),
    this.hide((function() {

        t.$element.off("." + t.type).removeData("bs." + t.type), t.$tip  &&  t.$tip.detach(), t.$tip = null, t.$arrow = null, t.$viewport = null, t.$element = null
    }))
};
var e = t.fn.tooltip;
t.fn.tooltip = function(e) {

    return this.each((function() {

        var i = t(this),
        o = i.data("bs.tooltip"),
        a = "object"  ==  n(e)  &&  e;
        !o  &&  /destroy|hide/.test(e)  ||  (o  ||  i.data("bs.tooltip", o = new r(this, a)), "string"  ==  typeof e  &&  o[e]())
    }))
},
t.fn.tooltip.Constructor = r,
t.fn.tooltip.noConflict = function() {

    return t.fn.tooltip = e,
    this
}
}(jQuery)
}
