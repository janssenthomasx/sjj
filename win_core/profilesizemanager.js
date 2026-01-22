/**
 * Module: ProfileSizeManager
 * Original ID: 460
 * Exports: ProfileSizeManager
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.ProfileSizeManager = void 0;
var i = r(n(0))
,
o = n(1);
Object.defineProperty(a.prototype, "frame", {

    get: function() {

        return this._frame
    },
set: function(e) {

    var t = this
    , n = this.host.polygon.edges
    , r = this.host.polygon.asMulEdgeIndexes;
    n.forEach((function(n, i) {

        r.some((function(e) {

            return e   == =  i
        }
))  ||  (t.host.frameManager._edgeWidth[i] = e)
}
)),
this._frame = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "frameMullion", {

    get: function() {

        return this._frameMullion
    },
set: function(e) {

    var t = this;
    this.host.mulManager.allProfileSize = e,
    this.host.polygon.asMulEdgeIndexes.forEach((function(n) {

        return t.host.frameManager._edgeWidth[n] = e
    }
)),
this._frameMullion = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "frameMullionLg", {

    get: function() {

        return this._frameMullionLg  ||  this._frameMullion
    },
set: function(e) {

    this._frameMullionLg = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "reinforcedFrameMullion", {

    get: function() {

        return this._reinforcedFrameMullion
    },
set: function(e) {

    this._reinforcedFrameMullion = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "guardSash", {

    get: function() {

        return this._guardSash
    },
set: function(e) {

    this.host.sashManager.allSashes.filter((function(e) {

        return e.type   == =  o.ShapeType.GuardSash
    }
)).forEach((function(t) {

    return t.frameManager.allProfileSize = e
}
)),
this._guardSash = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "sash", {

    get: function() {

        return this._sash
    },
set: function(e) {

    this.host.sashManager.allSashes.filter((function(e) {

        return e.type   == =  o.ShapeType.Sash  ||  e.type   == =  o.ShapeType.KfcSash
    }
)).forEach((function(t) {

    return t.frameManager.allProfileSize = e
}
)),
this._sash = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "upSash", {

    get: function() {

        return this._upSash
    },
set: function(e) {

    this.host.sashManager.allSashes.filter((function(e) {

        return e.type   == =  o.ShapeType.Sash  ||  e.type   == =  o.ShapeType.KfcSash
    }
)).forEach((function(t) {

    var n = t.polygon.edges
    , r = t.polygon.box.center;
    n = n.findIndex((function(e) {

        return 0 < i.default.segment(r, r.translate(0, -9999)).intersect(e).length
    }
));
t.frameManager.edgeWidth[n] = e
}
)),
this._upSash = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "downSash", {

    get: function() {

        return this._downSash
    },
set: function(e) {

    this.host.sashManager.allSashes.filter((function(e) {

        return e.type   == =  o.ShapeType.Sash  ||  e.type   == =  o.ShapeType.KfcSash
    }
)).forEach((function(t) {

    var n = t.polygon.edges
    , r = t.polygon.box.center;
    n = n.findIndex((function(e) {

        return 0 < i.default.segment(r, r.translate(0, 9999)).intersect(e).length
    }
));
t.frameManager.edgeWidth[n] = e
}
)),
this._downSash = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "interlock", {

    get: function() {

        return this._interlock
    },
set: function(e) {

    this.host.sashManager.slides.forEach((function(t) {

        t.sashes.forEach((function(t) {

            var n = t.polygon.edges
            , r = t.polygon.box.center
            , o = n.findIndex((function(e) {

                return 0 < i.default.segment(r, r.translate(9999, 0)).intersect(e).length
            }
    ));
    t.interlockOnRight  &&  (t.frameManager.edgeWidth[o] = e),
    n = n.findIndex((function(e) {

        return 0 < i.default.segment(r, r.translate(-9999, 0)).intersect(e).length
    }
)),
t.interlockOnLeft  &&  (t.frameManager.edgeWidth[n] = e)
}
))
}
)),
this._interlock = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "screen", {

    get: function() {

        return this._screen
    },
set: function(e) {

    this.host.sashManager.allSashes.filter((function(e) {

        return e.type   == =  o.ShapeType.Screen
    }
)).forEach((function(t) {

    return t.frameManager.allProfileSize = e
}
)),
this._screen = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "sashMullion", {

    get: function() {

        return this._sashMullion
    },
set: function(e) {

    this.host.sashManager.allSashes.filter((function(e) {

        return !(e instanceof o.KfcSash)
    }
)).forEach((function(t) {

    return t.mulManager.allProfileSize = e
}
)),
this._sashMullion = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "kfcWaist", {

    get: function() {

        return this._kfcWaist
    },
set: function(e) {

    this.host.sashManager.kfcSashes.forEach((function(t) {

        return t.mulManager.allProfileSize = e
    }
)),
this.host.sashManager.doubleKfcSashes.forEach((function(t) {

    return t.sashes.forEach((function(t) {

        return t.mulManager.allProfileSize = e
    }
))
}
)),
this._kfcWaist = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "bead", {

    get: function() {

        return this._bead
    },
set: function(e) {

    this.host.mulManager.glasses.forEach((function(t) {

        t.bead  &&  (t.bead.frameManager.allProfileSize = e)
    }
)),
this.host.mulManager.toJSON(),
this.host.sashManager.allSashes.forEach((function(t) {

    t.mulManager.glasses.forEach((function(t) {

        t.bead  &&  (t.bead.frameManager.allProfileSize = e)
    }
)),
t.mulManager.toJSON()
}
)),
this._bead = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "antiTheft", {

    get: function() {

        return this._antiTheft
    },
set: function(e) {

    this.host.sashManager.thefts.forEach((function(t) {

        return t.frameManager.allProfileSize = e
    }
)),
this._antiTheft = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "antiTheftMullion", {

    get: function() {

        return this._antiTheftMullion
    },
set: function(e) {

    this.host.sashManager.thefts.forEach((function(t) {

        return t.shutManager.allProfileSize = e
    }
)),
this._antiTheftMullion = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "antiTheftHoleHeight", {

    get: function() {

        return this._antiTheftHoleHeight
    },
set: function(e) {

    this._antiTheftHoleHeight = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "antiTheftGap", {

    get: function() {

        return this._antiTheftGap
    },
set: function(e) {

    this._antiTheftGap = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "antiTheftHandleW", {

    get: function() {

        return this._antiTheftHandleW
    },
set: function(e) {

    this._antiTheftHandleW = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "shadeSash", {

    get: function() {

        return this._shadeSash
    },
set: function(e) {

    this.host.sashManager.allSashes.filter((function(e) {

        return e.type   == =  o.ShapeType.ShadePushSash
    }
)).forEach((function(t) {

    return t.frameManager.allProfileSize = e
}
)),
this._shadeSash = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "shadeSashMullion", {

    get: function() {

        return this._shadeSashMullion
    },
set: function(e) {

    this.host.sashManager.allSashes.filter((function(e) {

        return e.type   == =  o.ShapeType.ShadePushSash
    }
)).forEach((function(t) {

    return t.mulManager.allProfileSize = e
}
)),
this._shadeSashMullion = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "shadeMullion", {

    get: function() {

        return this._shadeMullion
    },
set: function(e) {

    this._shadeMullion = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "params", {

    get: function() {

        return this.view.params
    },
enumerable: !1,
configurable: !0
}),
a.prototype.get = function(e) {

    return this.sizeMap.get(e)()
}
,
Object.defineProperty(a.prototype, "millingSash", {

    get: function() {

        return this._millingSash
    },
set: function(e) {

    this._millingSash = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "millingFrame", {

    get: function() {

        return this._millingFrame
    },
set: function(e) {

    this._millingFrame = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "glassGap", {

    get: function() {

        return this._glassGap
    },
set: function(e) {

    this._glassGap = e
},
enumerable: !1,
configurable: !0
}),
a.prototype.output = function() {

    return {

        frame: this.frame,
        frameMullion: this.frameMullion,
        frameMullionLg: this.frameMullionLg,
        sash: this.sash,
        upSash: this.upSash,
        downSash: this.downSash,
        interlock: this.interlock,
        screen: this.screen,
        sashMullion: this.sashMullion,
        kfcWaist: this.kfcWaist,
        bead: this.bead,
        antiTheft: this.antiTheft,
        antiTheftMullion: this.antiTheftMullion,
        millingFrame: this.millingFrame,
        millingSash: this.millingSash,
        glassGap: this.glassGap,
        shadeSash: this.shadeSash,
        shadeMullion: this.shadeMullion
    }
}
,
a.prototype.toJSON = function() {

    return {

        f: this.frame,
        fm: this.frameMullion,
        sa: this.sash,
        usa: this.upSash,
        dsa: this.downSash,
        il: this.interlock,
        sc: this.screen,
        sm: this.sashMullion,
        kw: this.kfcWaist,
        b: this.bead,
        a: this.antiTheft,
        am: this.antiTheftMullion,
        ahh: this.antiTheftHoleHeight,
        ag: this.antiTheftGap,
        ahw: this.antiTheftHandleW,
        mf: this.millingFrame,
        ms: this.millingSash,
        gg: this.glassGap
    }
}
,
a.prototype.deserialize = function(e) {

    e = e  ||  {

        f: this.params.frame,
        fm: this.params.frameMullion,
        sa: this.params.sash,
        sc: this.params.screen,
        sm: this.params.sashMullion,
        kw: this.params.kfcWaist,
        b: this.params.bead,
        a: this.params.antiTheft,
        am: this.params.antiTheftMullion,
        ahh: this.params.antiTheftHoleHeight,
        ag: this.params.antiTheftGap,
        ahw: this.params.antiTheftHandleW,
        ms: this.params.millingSash,
        mf: this.params.millingFrame,
        gg: this.params.glassGap
    },
this._frame = e.f,
this._frameMullion = e.fm,
this._sash = e.sa,
this._upSash = e.usa  ||  this._sash,
this._downSash = e.dsa  ||  this._sash,
this._interlock = e.il  ||  this._sash,
this._screen = e.sc,
this._sashMullion = e.sm  ||  this._sashMullion,
this._kfcWaist = e.kw  ||  this._kfcWaist,
this._bead = e.b,
this._antiTheft = e.a,
this._antiTheftMullion = e.am,
this._antiTheftHoleHeight = void 0   == =  e.ahh ? this._antiTheftHoleHeight : e.ahh,
this._antiTheftGap = void 0   == =  e.ag ? this._antiTheftGap : e.ag,
this._antiTheftHandleW = void 0   == =  e.ahw ? this._antiTheftHandleW : e.ahw,
this._millingFrame = e.mf  ||  this._millingFrame,
this._millingSash = e.ms  ||  this._millingSash,
this._glassGap = e.gg  ||  this._glassGap
}
,
n = a;
function a(e, t) {

    var n = this;
    this.host = e,
    this.view = t,
    this._frame = this.params.frame,
    this._frameMullion = this.params.frameMullion,
    this._frameMullionLg = this.params.frameMullionLg,
    this._reinforcedFrameMullion = this.params.reinforcedFrameMullion,
    this._sash = this.params.sash,
    this._guardSash = this.params.guardSash,
    this._upSash = this.params.upSash,
    this._downSash = this.params.downSash,
    this._interlock = this.params.interlock,
    this._screen = this.params.screen,
    this._sashMullion = this.params.sashMullion,
    this._kfcWaist = this.params.kfcWaist,
    this._bead = this.params.bead,
    this._antiTheft = this.params.antiTheft,
    this._antiTheftMullion = this.params.antiTheftMullion,
    this._antiTheftHoleHeight = this.params.antiTheftHoleHeight,
    this._antiTheftGap = this.params.antiTheftGap,
    this._antiTheftHandleW = this.params.antiTheftHandleW,
    this._shadeSash = this.params.shadeSash,
    this._shadeSashMullion = this.params.shadeSashMullion,
    this._shadeMullion = this.params.shadeMullion,
    this._millingFrame = this.params.millingFrame,
    this._millingSash = this.params.millingSash,
    this._glassGap = this.params.glassGap,
    this.sizeMap = new Map([[o.ShapeType.Frame, function() {

                return n.frame
            }
    ], [o.ShapeType.FrameMullion, function() {

        return n.frameMullion
    }
], [o.ShapeType.Sash, function() {

    return n.sash
}
], [o.ShapeType.GuardSash, function() {

    return n.guardSash
}
], [o.ShapeType.CircleSash, function() {

    return n.sash
}
], [o.ShapeType.KfcSash, function() {

    return n.sash
}
], [o.ShapeType.Screen, function() {

    return n.screen
}
], [o.ShapeType.SashMullion, function() {

    return n.sashMullion
}
], [o.ShapeType.ScreenMullion, function() {

    return n.sashMullion
}
], [o.ShapeType.KfcWaist, function() {

    return n.kfcWaist
}
], [o.ShapeType.Bead, function() {

    return n.bead
}
], [o.ShapeType.AntiTheft, function() {

    return n.antiTheft
}
], [o.ShapeType.AntiTheftMullion, function() {

    return n.antiTheftMullion
}
], [o.ShapeType.AntiTheftHoleHeight, function() {

    return n.antiTheftHoleHeight
}
], [o.ShapeType.AntiTheftGap, function() {

    return n.antiTheftGap
}
], [o.ShapeType.AntiTheftHandleW, function() {

    return n.antiTheftHandleW
}
], [o.ShapeType.ShadePushSash, function() {

    return n.shadeSash
}
], [o.ShapeType.ShadePushSashMullion, function() {

    return n.shadeSashMullion
}
], [o.ShapeType.Shade, function() {

    return n.shadeMullion
}
], [o.ShapeType.MillingFrame, function() {

    return n._millingFrame
}
], [o.ShapeType.MillingSash, function() {

    return n._millingSash
}
], [o.ShapeType.GlassGap, function() {

    return n._glassGap
}
]])
}
t.ProfileSizeManager = n
}
