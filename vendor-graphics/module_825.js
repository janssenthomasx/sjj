/**
 * Module: module_825
 * Original ID: 825
 */

(t, r, e) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.Application = void 0;
var n = e(1921),
i = e(2549),
o = function t(r) {

    var e = this;
    r = Object.assign({

        forceCanvas: !1
    }, r),
this.renderer = (0, i.autoDetectRenderer)(r),
this.stage = new n.Container,
t._plugins.forEach((function(t) {

    t.init.call(e, r)
}))
};
r.Application = o;
var a = {

    view: {

        configurable: !0
    },
screen: {

    configurable: !0
}
};
o.registerPlugin = function(t) {

    o._plugins.push(t)
},
o.prototype.render = function() {

    this.renderer.render(this.stage)
},
a.view.get = function() {

    return this.renderer.view
},
a.screen.get = function() {

    return this.renderer.screen
},
o.prototype.destroy = function(t, r) {

    var e = this,
    n = o._plugins.slice(0);
    n.reverse(),
    n.forEach((function(t) {

        t.destroy.call(e)
    })),
this.stage.destroy(r),
this.stage = null,
this.renderer.destroy(t),
this.renderer = null,
this._options = null
},
Object.defineProperties(o.prototype, a),
o._plugins = [];
var s = function() {
};
s.init = function(t) {

    var r = this;
    Object.defineProperty(this, "resizeTo", {

        set: function(t) {

            window.removeEventListener("resize", this.resize), this._resizeTo = t, t  &&  (window.addEventListener("resize", this.resize), this.resize())
        },
    get: function() {

        return this._resizeTo
    }
}),
this.resize = function() {

    r._resizeTo  &&  (r._resizeTo   == =  window ? r.renderer.resize(window.innerWidth, window.innerHeight) : r.renderer.resize(r._resizeTo.clientWidth, r._resizeTo.clientHeight))
},
this._resizeTo = null,
this.resizeTo = t.resizeTo  ||  null
},
s.destroy = function() {

    this.resizeTo = null,
    this.resize = null
},
o.registerPlugin(s)
}
