/**
 * Module: Param
 * Original ID: 436
 * Exports: Param
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Param = void 0;
var r = n(1);
i.prototype.get = function(e) {

    return e = this.sobj.get(e),
    e ? e() : void 0
}
,
i.prototype.outputProfileSizes = function() {

    return {

        frame: this.frame,
        frameMullion: this.frameMullion,
        frameMullionLg: this.frameMullionLg,
        sash: this.sash,
        upSash: this.upSash,
        downSash: this.downSash,
        interlock: this.interlock,
        sashMullion: this.sashMullion,
        screen: this.screen,
        kfcWaist: this.kfcWaist,
        bead: this.bead,
        antiTheft: this.antiTheft,
        antiTheftMullion: this.antiTheftMullion,
        antiTheftHoleHeight: this.antiTheftHoleHeight,
        antiTheftGap: this.antiTheftGap,
        antiTheftHandleW: this.antiTheftHandleW,
        decorationBar: this.decorationBar,
        cornerJoiner: this.cornerJoiner,
        connector: this.connector,
        millingFrame: this.millingFrame,
        millingSash: this.millingSash,
        glassGap: this.glassGap,
        shadeSash: this.shadeSash,
        shadeMullion: this.shadeMullion
    }
}
,
n = i;
function i() {

    var e = this;
    this.frame = 60,
    this.frameMullion = 90,
    this.frameMullionLg = 0,
    this.reinforcedFrameMullion = 90,
    this.sashMullion = 60,
    this.sash = 60,
    this.guardSash = 15,
    this.upSash = 60,
    this.downSash = 60,
    this.interlock = 60,
    this.screen = 60,
    this.bead = 15,
    this.antiTheft = 24,
    this.antiTheftMullion = 45,
    this.antiTheftHoleHeight = 240,
    this.antiTheftGap = 120,
    this.antiTheftHandleW = 240,
    this.shadeSash = 60,
    this.shadeSashMullion = 60,
    this.shadeMullion = 35,
    this.kfcWaist = 200,
    this.cornerJoiner = 100,
    this.connector = 60,
    this.extraDim = 40,
    this.extraDimSnapDist = 20,
    this.angleLength = 200,
    this.decorationBar = 20,
    this.millingFrame = 5,
    this.millingSash = 5,
    this.glassGap = 6,
    this.sobj = new Map,
    this.sobj.set(r.ShapeType.Frame, (function() {

        return e.frame
    }
)),
this.sobj.set(r.ShapeType.FrameMullion, (function() {

    return e.frameMullion
}
)),
this.sobj.set(r.ShapeType.SashMullion, (function() {

    return e.sashMullion
}
)),
this.sobj.set(r.ShapeType.ScreenMullion, (function() {

    return e.sashMullion
}
)),
this.sobj.set(r.ShapeType.Sash, (function() {

    return e.sash
}
)),
this.sobj.set(r.ShapeType.Screen, (function() {

    return e.screen
}
)),
this.sobj.set(r.ShapeType.Bead, (function() {

    return e.bead
}
)),
this.sobj.set(r.ShapeType.AntiTheft, (function() {

    return e.antiTheft
}
)),
this.sobj.set(r.ShapeType.AntiTheftMullion, (function() {

    return e.antiTheftMullion
}
)),
this.sobj.set(r.ShapeType.AntiTheftHoleHeight, (function() {

    return e.antiTheftHoleHeight
}
)),
this.sobj.set(r.ShapeType.AntiTheftGap, (function() {

    return e.antiTheftGap
}
)),
this.sobj.set(r.ShapeType.AntiTheftHandleW, (function() {

    return e.antiTheftHandleW
}
)),
this.sobj.set(r.ShapeType.CornerJoiner, (function() {

    return e.cornerJoiner
}
)),
this.sobj.set(r.ShapeType.ExtraDim, (function() {

    return e.extraDim
}
)),
this.sobj.set(r.ShapeType.DecorationBar, (function() {

    return e.decorationBar
}
)),
this.sobj.set(r.ShapeType.MillingFrame, (function() {

    return e.millingFrame
}
)),
this.sobj.set(r.ShapeType.MillingSash, (function() {

    return e.millingSash
}
)),
this.sobj.set(r.ShapeType.GlassGap, (function() {

    return e.glassGap
}
))
}
t.Param = n
}
