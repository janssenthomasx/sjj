/**
 * Module: module_4657
 * Original ID: 4657
 */

(t, r, e) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.AnimatedSprite = void 0;
var n = e(2549),
i = e(2699),
o = e(4791),
a = function(t) {

    function r(r, e) {

        t.call(this, r[0] instanceof n.Texture ? r[0] : r[0].texture),
        this._textures = null,
        this._durations = null,
        this._autoUpdate = !1  ! ==   e,
        this._isConnectedToTicker = !1,
        this.animationSpeed = 1,
        this.loop = !0,
        this.updateAnchor = !1,
        this.onComplete = null,
        this.onFrameChange = null,
        this.onLoop = null,
        this._currentTime = 0,
        this._playing = !1,
        this._previousFrame = null,
        this.textures = r
    }
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    totalFrames: {

        configurable: !0
    },
textures: {

    configurable: !0
},
currentFrame: {

    configurable: !0
},
playing: {

    configurable: !0
},
autoUpdate: {

    configurable: !0
}
};
return r.prototype.stop = function() {

    this.playing  &&  (this._playing = !1, this._autoUpdate  &&  this._isConnectedToTicker  &&  (o.Ticker.shared.remove(this.update, this), this._isConnectedToTicker = !1))
},
r.prototype.play = function() {

    this.playing  ||  (this._playing = !0, this._autoUpdate  &&  !this._isConnectedToTicker  &&  (o.Ticker.shared.add(this.update, this, o.UPDATE_PRIORITY.HIGH), this._isConnectedToTicker = !0))
},
r.prototype.gotoAndStop = function(t) {

    this.stop();
    var r = this.currentFrame;
    this._currentTime = t,
    r  ! ==   this.currentFrame  &&  this.updateTexture()
},
r.prototype.gotoAndPlay = function(t) {

    var r = this.currentFrame;
    this._currentTime = t,
    r  ! ==   this.currentFrame  &&  this.updateTexture(),
    this.play()
},
r.prototype.update = function(t) {

    var r = this.animationSpeed * t,
    e = this.currentFrame;
    if (null  ! ==   this._durations) {

        var n = this._currentTime % 1 * this._durations[this.currentFrame];
        for (n  +=  r / 60 * 1e3; n < 0;) this._currentTime--,
        n  +=  this._durations[this.currentFrame];
        var i = Math.sign(this.animationSpeed * t);
        for (this._currentTime = Math.floor(this._currentTime); n  >=  this._durations[this.currentFrame];) n  -=  this._durations[this.currentFrame] * i,
        this._currentTime  +=  i;
        this._currentTime  +=  n / this._durations[this.currentFrame]
    } else this._currentTime  +=  r;
this._currentTime < 0  &&  !this.loop ? (this.gotoAndStop(0), this.onComplete  &&  this.onComplete()) : this._currentTime  >=  this._textures.length  &&  !this.loop ? (this.gotoAndStop(this._textures.length - 1), this.onComplete  &&  this.onComplete()) : e  ! ==   this.currentFrame  &&  (this.loop  &&  this.onLoop  &&  (this.animationSpeed > 0  &&  this.currentFrame < e  ||  this.animationSpeed < 0  &&  this.currentFrame > e)  &&  this.onLoop(), this.updateTexture())
},
r.prototype.updateTexture = function() {

    var t = this.currentFrame;
    this._previousFrame  ! ==   t  &&  (this._previousFrame = t, this._texture = this._textures[t], this._textureID = -1, this._textureTrimmedID = -1, this._cachedTint = 16777215, this.uvs = this._texture._uvs.uvsFloat32, this.updateAnchor  &&  this._anchor.copyFrom(this._texture.defaultAnchor), this.onFrameChange  &&  this.onFrameChange(this.currentFrame))
},
r.prototype.destroy = function(r) {

    this.stop(),
    t.prototype.destroy.call(this, r),
    this.onComplete = null,
    this.onFrameChange = null,
    this.onLoop = null
},
r.fromFrames = function(t) {

    for (var e = [], i = 0; i < t.length; ++i) e.push(n.Texture.from(t[i]));
    return new r(e)
},
r.fromImages = function(t) {

    for (var e = [], i = 0; i < t.length; ++i) e.push(n.Texture.from(t[i]));
    return new r(e)
},
e.totalFrames.get = function() {

    return this._textures.length
},
e.textures.get = function() {

    return this._textures
},
e.textures.set = function(t) {

    if (t[0] instanceof n.Texture) this._textures = t,
    this._durations = null;
    else {

        this._textures = [],
        this._durations = [];
        for (var r = 0; r < t.length; r++) this._textures.push(t[r].texture),
        this._durations.push(t[r].time)
    }
this._previousFrame = null,
this.gotoAndStop(0),
this.updateTexture()
},
e.currentFrame.get = function() {

    var t = Math.floor(this._currentTime) % this._textures.length;
    return t < 0  &&  (t  +=  this._textures.length),
    t
},
e.playing.get = function() {

    return this._playing
},
e.autoUpdate.get = function() {

    return this._autoUpdate
},
e.autoUpdate.set = function(t) {

    t  ! ==   this._autoUpdate  &&  (this._autoUpdate = t, !this._autoUpdate  &&  this._isConnectedToTicker ? (o.Ticker.shared.remove(this.update, this), this._isConnectedToTicker = !1) : this._autoUpdate  &&  !this._isConnectedToTicker  &&  this._playing  &&  (o.Ticker.shared.add(this.update, this), this._isConnectedToTicker = !0))
},
Object.defineProperties(r.prototype, e),
r
}(i.Sprite);
r.AnimatedSprite = a
}
