/**
 * Module: module_3146
 * Original ID: 3146
 */

(t, r, e) => {

    var n = e(426);
    ! function(t) {

        "use strict";

        function r(e, n) {

            this.$body = t(document.body),
            this.$scrollElement = t(e).is(document.body) ? t(window) : t(e),
            this.options = t.extend({
            }, r.DEFAULTS, n),
        this.selector = (this.options.target  ||  "") + " .nav li > a",
        this.offsets = [],
        this.targets = [],
        this.activeTarget = null,
        this.scrollHeight = 0,
        this.$scrollElement.on("scroll.bs.scrollspy", t.proxy(this.process, this)),
        this.refresh(),
        this.process()
    }

function e(e) {

    return this.each((function() {

        var i = t(this),
        o = i.data("bs.scrollspy"),
        a = "object"  ==  n(e)  &&  e;
        o  ||  i.data("bs.scrollspy", o = new r(this, a)), "string"  ==  typeof e  &&  o[e]()
    }))
}
r.VERSION = "3.3.7",
r.DEFAULTS = {

    offset: 10
},
r.prototype.getScrollHeight = function() {

    return this.$scrollElement[0].scrollHeight  ||  Math.max(this.$body[0].scrollHeight, document.documentElement.scrollHeight)
},
r.prototype.refresh = function() {

    var r = this,
    e = "offset",
    n = 0;
    this.offsets = [],
    this.targets = [],
    this.scrollHeight = this.getScrollHeight(),
    t.isWindow(this.$scrollElement[0])  ||  (e = "position", n = this.$scrollElement.scrollTop()),
    this.$body.find(this.selector).map((function() {

        var r = t(this),
        i = r.data("target")  ||  r.attr("href"),
        o = /^#./.test(i)  &&  t(i);
        return o  &&  o.length  &&  o.is(":visible")  &&  [
            [o[e]().top + n, i]
        ]  ||  null
})).sort((function(t, r) {

return t[0] - r[0]
})).each((function() {

r.offsets.push(this[0]), r.targets.push(this[1])
}))
},
r.prototype.process = function() {

    var t,
    r = this.$scrollElement.scrollTop() + this.options.offset,
    e = this.getScrollHeight(),
    n = this.options.offset + e - this.$scrollElement.height(),
    i = this.offsets,
    o = this.targets,
    a = this.activeTarget;
    if (this.scrollHeight  !=  e  &&  this.refresh(), r  >=  n) return a  !=  (t = o[o.length - 1])  &&  this.activate(t);
    if (a  &&  r < i[0]) return this.activeTarget = null,
    this.clear();
    for (t = i.length; t--;) a  !=  o[t]  &&  r  >=  i[t]  &&  (void 0   == =  i[t + 1]  ||  r < i[t + 1])  &&  this.activate(o[t])
},
r.prototype.activate = function(r) {

    this.activeTarget = r,
    this.clear();
    var e = this.selector + '[data-target="' + r + '"], ' + this.selector + '[href="' + r + '"]',
    n = t(e).parents("li").addClass("active");
    n.parent(".dropdown-menu").length  &&  (n = n.closest("li.dropdown").addClass("active")),
    n.trigger("activate.bs.scrollspy")
},
r.prototype.clear = function() {

    t(this.selector).parentsUntil(this.options.target, ".active").removeClass("active")
};
var i = t.fn.scrollspy;
t.fn.scrollspy = e,
t.fn.scrollspy.Constructor = r,
t.fn.scrollspy.noConflict = function() {

    return t.fn.scrollspy = i,
    this
},
t(window).on("load.bs.scrollspy.data-api", (function() {

    t('[data-spy="scroll"]').each((function() {

        var r = t(this);
        e.call(r, r.data())
    }))
}))
}(jQuery)
}
