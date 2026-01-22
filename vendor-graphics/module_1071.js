/**
 * Module: module_1071
 * Original ID: 1071
 */

(t, r, e) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.TimeLimiter = r.Prepare = r.CountLimiter = r.BasePrepare = void 0;
var n = e(3722),
i = e(2549),
o = e(3593),
a = e(4791),
s = e(1921),
u = e(9518);
/*!
* @pixi/prepare - v5.2.4
* Compiled Sun,
03 May 2020 22:38:52 UTC
*
* @pixi/prepare is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
n.settings.UPLOADS_PER_FRAME = 4;
// Class: l
var l = function(t) {

    this.maxItemsPerFrame = t,
    this.itemsLeft = 0
};
r.CountLimiter = l,
l.prototype.beginFrame = function() {

    this.itemsLeft = this.maxItemsPerFrame
},
l.prototype.allowedToUpload = function() {

    return this.itemsLeft-- > 0
};
// Class: c
var c = function(t) {

    var r = this;
    this.limiter = new l(n.settings.UPLOADS_PER_FRAME),
    this.renderer = t,
    this.uploadHookHelper = null,
    this.queue = [],
    this.addHooks = [],
    this.uploadHooks = [],
    this.completes = [],
    this.ticking = !1,
    this.delayedTick = function() {

        r.queue  &&  r.prepareItems()
    },
this.registerFindHook(m),
this.registerFindHook(g),
this.registerFindHook(h),
this.registerFindHook(d),
this.registerFindHook(v),
this.registerUploadHook(p),
this.registerUploadHook(f)
};

function h(t, r) {

    var e = !1;
    if (t  &&  t._textures  &&  t._textures.length)
    for (var n = 0; n < t._textures.length; n++)
    if (t._textures[n] instanceof i.Texture) {

        var o = t._textures[n].baseTexture;
        - 1   == =  r.indexOf(o)  &&  (r.push(o), e = !0)
    }
return e
}

function d(t, r) {

    if (t.baseTexture instanceof i.BaseTexture) {

        var e = t.baseTexture;
        return -1   == =  r.indexOf(e)  &&  r.push(e),
        !0
    }
return !1
}

function v(t, r) {

    if (t._texture  &&  t._texture instanceof i.Texture) {

        var e = t._texture.baseTexture;
        return -1   == =  r.indexOf(e)  &&  r.push(e),
        !0
    }
return !1
}

function p(t, r) {

    return r instanceof u.Text  &&  (r.updateText(!0), !0)
}

function f(t, r) {

    if (r instanceof u.TextStyle) {

        var e = r.toFontString();
        return u.TextMetrics.measureFont(e),
        !0
    }
return !1
}

function m(t, r) {

    if (t instanceof u.Text) {

        -1   == =  r.indexOf(t.style)  &&  r.push(t.style),
        -1   == =  r.indexOf(t)  &&  r.push(t);
        var e = t._texture.baseTexture;
        return -1   == =  r.indexOf(e)  &&  r.push(e),
        !0
    }
return !1
}

function g(t, r) {

    return t instanceof u.TextStyle  &&  (-1   == =  r.indexOf(t)  &&  r.push(t), !0)
}
r.BasePrepare = c,
c.prototype.upload = function(t, r) {

    "function"  ==  typeof t  &&  (r = t, t = null),
    t  &&  this.add(t),
    this.queue.length ? (r  &&  this.completes.push(r), this.ticking  ||  (this.ticking = !0, a.Ticker.system.addOnce(this.tick, this, a.UPDATE_PRIORITY.UTILITY))) : r  &&  r()
},
c.prototype.tick = function() {

    setTimeout(this.delayedTick, 0)
},
c.prototype.prepareItems = function() {

    for (this.limiter.beginFrame(); this.queue.length  &&  this.limiter.allowedToUpload();) {

        var t = this.queue[0],
        r = !1;
        if (t  &&  !t._destroyed)
        for (var e = 0, n = this.uploadHooks.length; e < n; e++)
        if (this.uploadHooks[e](this.uploadHookHelper, t)) {

            this.queue.shift(),
            r = !0;
            break
        }
    r  ||  this.queue.shift()
}
if (this.queue.length) a.Ticker.system.addOnce(this.tick, this, a.UPDATE_PRIORITY.UTILITY);
else {

    this.ticking = !1;
    var i = this.completes.slice(0);
    this.completes.length = 0;
    for (var o = 0, s = i.length; o < s; o++) i[o]()
}
},
c.prototype.registerFindHook = function(t) {

    return t  &&  this.addHooks.push(t),
    this
},
c.prototype.registerUploadHook = function(t) {

    return t  &&  this.uploadHooks.push(t),
    this
},
c.prototype.add = function(t) {

    for (var r = 0, e = this.addHooks.length; r < e  &&  !this.addHooks[r](t, this.queue); r++);
    if (t instanceof s.Container)
    for (var n = t.children.length - 1; n  >=  0; n--) this.add(t.children[n]);
    return this
},
c.prototype.destroy = function() {

    this.ticking  &&  a.Ticker.system.remove(this.tick, this),
    this.ticking = !1,
    this.addHooks = null,
    this.uploadHooks = null,
    this.renderer = null,
    this.completes = null,
    this.queue = null,
    this.limiter = null,
    this.uploadHookHelper = null
};
var x = function(t) {

    function r(r) {

        t.call(this, r),
        this.uploadHookHelper = this.renderer,
        this.registerFindHook(b),
        this.registerUploadHook(y),
        this.registerUploadHook(w)
    }
return t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r,
r
}(c);

function y(t, r) {

    return r instanceof i.BaseTexture  &&  (r._glTextures[t.CONTEXT_UID]  ||  t.texture.bind(r), !0)
}

function w(t, r) {

    if (!(r instanceof o.Graphics)) return !1;
    var e = r.geometry;
    r.finishPoly(),
    e.updateBatches();
    for (var n = e.batches, i = 0; i < n.length; i++) {

        var a = n[i].style.texture;
        a  &&  y(t, a.baseTexture)
    }
return e.batchable  ||  t.geometry.bind(e, r._resolveDirectShader(t)),
!0
}

function b(t, r) {

    return t instanceof o.Graphics  &&  (r.push(t), !0)
}
r.Prepare = x;
// Class: _
var _ = function(t) {

    this.maxMilliseconds = t,
    this.frameStart = 0
};
r.TimeLimiter = _,
_.prototype.beginFrame = function() {

    this.frameStart = Date.now()
},
_.prototype.allowedToUpload = function() {

    return Date.now() - this.frameStart < this.maxMilliseconds
}
}
