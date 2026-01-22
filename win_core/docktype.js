/**
 * Module: DockType
 * Original ID: 440
 * Exports: EdgeDock, EndpointDock, BarPositionType, CCDockType, Dock, DockType
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__values  ||  function(e) {

        var t = "function"  ==  typeof Symbol  &&  Symbol.iterator
        ,
        n = t  &&  e[t]
        ,
        r = 0;
        if (n)
        return n.call(e);
        if (e  &&  "number"  ==  typeof e.length)
        return {

            next: function() {

                return {

                    value: (e = e  &&  r  >=  e.length ? void 0 : e)  &&  e[r++],
                    done: !e
                }
        }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.EdgeDock = t.EndpointDock = t.BarPositionType = t.CCDockType = t.Dock = t.DockType = void 0;
var i,
o = n(1);
(n = i = t.DockType  ||  (t.DockType = {
}))[n.None = 0] = "None",
n[n.Frame = 1] = "Frame",
n[n.Mullion = 2] = "Mullion",
n[n.Sash = 3] = "Sash";
var a,
s,
l = (h.None = function() {

    return new h
}
,
h.Frame = function(e) {

    return new h(i.Frame, e)
}
,
h.Mullion = function(e) {

    return new h(i.Mullion, e)
}
,
h.Sash = function() {

    return new h(i.Sash)
}
,
h.prototype.clone = function() {

    return new h(this.type, this.id ? this.id.clone() : void 0)
}
,
h.prototype.equalTo = function(e) {

    return this.type   == =  e.type  &&  (void 0  ! ==   this.id  &&  void 0  ! ==   e.id ? this.id.equalTo(e.id) : this.id   == =  e.id)
}
,
h.prototype.toCCDockTypeSimple = function() {

    return this.type   == =  i.None ? a.None : this.type   == =  i.Frame ? a.Frame : a.Mullion
}
,
h.prototype.toCCDockTypeSlide = function(e) {

    return e = this.dockBar(e),
    e = e ? e.type : void 0,
    this.type   == =  i.None ? a.None : e   == =  o.ShapeType.SideTrack ? a.SideTrack : e   == =  o.ShapeType.DoubleSideTrack ? a.DoubleSideTrack : e   == =  o.ShapeType.UpTrack ? a.UpTrack : e   == =  o.ShapeType.FixedUpTrack ? a.FixedUpTrack : e   == =  o.ShapeType.DownTrack ? a.DownTrack : e   == =  o.ShapeType.FixedDownTrack ? a.FixedDownTrack : e   == =  o.ShapeType.UpDownTrack ? a.UpDownTrack : this.type   == =  i.Frame ? a.Frame : a.Mullion
}
,
h.prototype.dockBar = function(e) {

    if (void 0  ! ==   this.id)
    return e.findBarByPolyId(this.id)
}
,
h);
function h(e, t) {

    void 0   == =  e  &&  (e = i.None),
    this.type = e,
    this.id = t
}
function c(e, t) {

    void 0   == =  e  &&  (e = new l),
    void 0   == =  t  &&  (t = new l),
    this.stDock = e,
    this.etDock = t
}
function u() {

    this.docks = []
}
t.Dock = l,
(n = a = t.CCDockType  ||  (t.CCDockType = {
}))[n.None = 0] = "None",
n[n.Frame = 1] = "Frame",
n[n.Mullion = 2] = "Mullion",
n[n.UpTrack = 3] = "UpTrack",
n[n.FixedUpTrack = 4] = "FixedUpTrack",
n[n.DownTrack = 5] = "DownTrack",
n[n.FixedDownTrack = 6] = "FixedDownTrack",
n[n.UpDownTrack = 7] = "UpDownTrack",
n[n.SideTrack = 8] = "SideTrack",
n[n.DoubleSideTrack = 9] = "DoubleSideTrack",
(n = s = t.BarPositionType  ||  (t.BarPositionType = {
}))[n.NoneNone = 0] = "NoneNone",
n[n.NoneFrame = 1] = "NoneFrame",
n[n.NoneMullion = 2] = "NoneMullion",
n[n.FrameFrame = 3] = "FrameFrame",
n[n.FrameMullion = 4] = "FrameMullion",
n[n.MullionMullion = 5] = "MullionMullion",
n[n.SideTrackSideTrack = 6] = "SideTrackSideTrack",
n[n.SideTrackFrame = 7] = "SideTrackFrame",
n[n.SideTrackMullion = 8] = "SideTrackMullion",
n[n.UpTrackFrame = 9] = "UpTrackFrame",
n[n.UpTrackMullion = 10] = "UpTrackMullion",
n[n.UpTrackDownTrack = 11] = "UpTrackDownTrack",
n[n.DownTrackFrame = 12] = "DownTrackFrame",
n[n.FixedUpTrackFrame = 13] = "FixedUpTrackFrame",
n[n.FixedUpTrackMullion = 14] = "FixedUpTrackMullion",
n[n.FixedUpTrackDownTrack = 15] = "FixedUpTrackDownTrack",
n[n.FixedUpTrackFixedDownTrack = 16] = "FixedUpTrackFixedDownTrack",
n[n.FixedDownTrackFrame = 17] = "FixedDownTrackFrame",
n[n.FixedDownTrackMullion = 18] = "FixedDownTrackMullion",
n[n.FixedDownTrackUpTrack = 19] = "FixedDownTrackUpTrack",
n[n.UpTrackUpDownTrack = 20] = "UpTrackUpDownTrack",
n[n.UpDownTrackUpDownTrack = 21] = "UpDownTrackUpDownTrack",
n[n.DownTrackUpDownTrack = 22] = "DownTrackUpDownTrack",
n[n.FixedDownTrackUpDownTrack = 23] = "FixedDownTrackUpDownTrack",
n[n.FixedUpTrackUpDownTrack = 24] = "FixedUpTrackUpDownTrack",
n[n.SideTrackNone = 25] = "SideTrackNone",
n[n.DoubleSideTrackSideTrack = 26] = "DoubleSideTrackSideTrack",
n[n.DoubleSideTrackFrame = 27] = "DoubleSideTrackFrame",
n[n.DoubleSideTrackMullion = 28] = "DoubleSideTrackMullion",
n[n.DoubleSideTrackNone = 29] = "DoubleSideTrackNone",
n[n.DoubleSideTrackDoubleSideTrack = 30] = "DoubleSideTrackDoubleSideTrack",
n[n.NoneFixedUpTrack = 31] = "NoneFixedUpTrack",
n[n.NoneUpTrack = 32] = "NoneUpTrack",
Object.defineProperty(c.prototype, "posTypesMap", {

    get: function() {

        return new Map([[s.NoneNone, [a.None, a.None]], [s.NoneFrame, [a.None, a.Frame]], [s.NoneMullion, [a.None, a.Mullion]], [s.FrameFrame, [a.Frame, a.Frame]], [s.FrameMullion, [a.Frame, a.Mullion]], [s.MullionMullion, [a.Mullion, a.Mullion]], [s.SideTrackSideTrack, [a.SideTrack, a.SideTrack]], [s.SideTrackFrame, [a.SideTrack, a.Frame]], [s.SideTrackMullion, [a.SideTrack, a.Mullion]], [s.UpTrackDownTrack, [a.UpTrack, a.DownTrack]], [s.UpTrackFrame, [a.UpTrack, a.Frame]], [s.UpTrackMullion, [a.UpTrack, a.Mullion]], [s.FixedUpTrackFrame, [a.FixedUpTrack, a.Frame]], [s.FixedUpTrackMullion, [a.FixedUpTrack, a.Mullion]], [s.FixedUpTrackDownTrack, [a.FixedUpTrack, a.DownTrack]], [s.FixedUpTrackFixedDownTrack, [a.FixedUpTrack, a.FixedDownTrack]], [s.DownTrackFrame, [a.DownTrack, a.Frame]], [s.FixedDownTrackFrame, [a.FixedDownTrack, a.Frame]], [s.FixedDownTrackMullion, [a.FixedDownTrack, a.Mullion]], [s.FixedDownTrackUpTrack, [a.FixedDownTrack, a.UpTrack]], [s.UpTrackUpDownTrack, [a.UpTrack, a.UpDownTrack]], [s.UpDownTrackUpDownTrack, [a.UpDownTrack, a.UpDownTrack]], [s.DownTrackUpDownTrack, [a.DownTrack, a.UpDownTrack]], [s.FixedDownTrackUpDownTrack, [a.FixedDownTrack, a.UpDownTrack]], [s.FixedUpTrackUpDownTrack, [a.FixedUpTrack, a.UpDownTrack]], [s.SideTrackNone, [a.SideTrack, a.None]], [s.DoubleSideTrackSideTrack, [a.DoubleSideTrack, a.SideTrack]], [s.DoubleSideTrackFrame, [a.DoubleSideTrack, a.Frame]], [s.DoubleSideTrackMullion, [a.DoubleSideTrack, a.Mullion]], [s.DoubleSideTrackNone, [a.DoubleSideTrack, a.None]], [s.DoubleSideTrackDoubleSideTrack, [a.DoubleSideTrack, a.DoubleSideTrack]], [s.NoneFixedUpTrack, [a.None, a.FixedUpTrack]], [s.NoneUpTrack, [a.None, a.UpTrack]]])
    },
enumerable: !1,
configurable: !0
}),
c.prototype.clone = function() {

    var e = new c;
    return e.stDock = this.stDock.clone(),
    e.etDock = this.etDock.clone(),
    e
}
,
c.prototype.setDock = function(e, t) {

    e ? this.stDock = t : this.etDock = t
}
,
c.prototype.posType = function(e) {

    var t,
    n,
    i,
    o = void 0   == =  e ? (i = this.stDock.toCCDockTypeSimple(),
    this.etDock.toCCDockTypeSimple()) : (i = this.stDock.toCCDockTypeSlide(e),
    this.etDock.toCCDockTypeSlide(e));
    try {

        for (var a = r(this.posTypesMap), l = a.next(); !l.done; l = a.next()) {

            var h = l.value
            ,
            c = [i,
                o].sort()
            ,
            u = h[1].sort();
            if (c[0]   == =  u[0]  &&  c[1]   == =  u[1])
            return h[0]
        }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    l  &&  !l.done  &&  (n = a.return)  &&  n.call(a)
} finally {

if (t)
throw t.error
}
}
return s.NoneNone
}
,
n = c,
t.EndpointDock = n,
u.prototype.clone = function() {

    var e = new u;
    return this.docks.forEach((function(t, n) {

        return e.docks[n] = t
    }
)),
e
}
,
n = u,
t.EdgeDock = n
}
