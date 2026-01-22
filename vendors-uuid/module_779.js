/**
 * Module: module_779
 * Original ID: 779
 */

function(t, e) {

    "use strict";
    Object.defineProperty(e, "__esModule", {

        value: !0
    }),
e.FpsUtil = void 0;
var n = function() {

    function t(t) {

        var e;
        this.fpsMap = new Map,
        this.fpsDuration = null  ! ==   (e = null  ==  t ? void 0 : t.fpsDuration)  &&  void 0  ! ==   e ? e : 500
    }
return t.prototype.start = function(t) {

    if (!this.fpsMap.has(t)) {

        var e = new o({

            fpsDuration: this.fpsDuration
        });
    e.start(),
    this.fpsMap.set(t, e)
}
},
t.prototype.end = function(t) {

    if (this.fpsMap.has(t)) {

        var e = this.fpsMap.get(t);
        if (e) return this.fpsMap.delete(t),
        e.end()
    }
},
t
}();
e.FpsUtil = n;
var o = function() {

    function t(t) {

        var e;
        this.isCounting = !1,
        this.fpsList = [],
        this.fpsDuration = null  ! ==   (e = null  ==  t ? void 0 : t.fpsDuration)  &&  void 0  ! ==   e ? e : 500,
        this.loop = this.loop.bind(this),
        this.start = this.start.bind(this),
        this.end = this.end.bind(this)
    }
return t.prototype.loop = function() {

    var t = performance.now();
    this.isCounting  &&  (this.frame++, t > this.fpsDuration + this.lastTime  &&  this.fpsPush(t), window.requestAnimationFrame(this.loop))
},
t.prototype.fpsPush = function(t) {

    if (t = t  ||  performance.now(), this.frame) {

        var e = Math.round(1e3 * this.frame / (t - this.lastTime));
        this.fpsList.push(e)
    }
this.frame = 0,
this.lastTime = t
},
t.prototype.avg = function(t) {

    return t.reduce((function(t, e) {

        return t + e
    }), 0) / t.length
},
t.prototype.start = function() {

    if (!this.isCounting) {

        this.isCounting = !0;
        var t = performance.now();
        this.lastTime = t,
        this.frame = 0,
        this.fpsList = [],
        window.requestAnimationFrame(this.loop)
    }
},
t.prototype.end = function() {

    this.isCounting = !1;
    var t = this.fpsList  ||  [];
    if (t.length) return {

        avg: Math.round(this.avg(t)),
        min: Math.min.apply(Math, t),
        max: Math.max.apply(Math, t)
    }
},
t
}()
}
