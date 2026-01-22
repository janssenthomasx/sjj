/**
 * Module: module_790313
 * Original ID: 790313
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(859179)),
l = a(n(304883)),
s = a(n(276033)),
c = function(e) {

    return e.init = "init",
    e.show = "show",
    e.hide = "hide",
    e
}(c  ||  {
});
t.default = function() {

    return (0, i.default)((function e(t) {

        (0, o.default)(this, e), this.limitPage = void 0, this.JQDom = null, this.currStatus = c.init;
        var n = t.limitPage,
        a = t.node,
        i = t.currentPage;
        this.limitPage = n, this._init(a), this.handleView(i)
    }), [{

        key: "_init",
        value: function(e) {

            this._renderSurveyCom(e), this.JQDom = e
        }
}, {

key: "_renderSurveyCom",
value: function(e) {

    if (!e) return !1;
    s.default.render(l.default.createElement(r.default), e)
}
}, {

key: "handleView",
value: function(e) {

    e  >=  this.limitPage ? this.show() : this.hide()
}
}, {

key: "show",
value: function() {

    this.currStatus  ! ==   c.show  &&  (this.JQDom  &&  (this.JQDom.style.display = "block"), this.currStatus = c.show)
}
}, {

key: "hide",
value: function() {

    this.currStatus  ! ==   c.hide  &&  (this.JQDom  &&  (this.JQDom.style.display = "none"), this.currStatus = c.hide)
}
}])
}()
}
