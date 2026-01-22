/**
 * Module: module_9129
 * Original ID: 9129
 */

(e, t, i) => {

    "use strict";
    i.r(t),
    i.d(t, {

        CursorEnum: () => n,
        CursorStatus: () => o
    });
var n,
s = i(9859);
! function(e) {

    e.grab = "cursor:default;
    cursor:-moz-grab;
    cursor:-webkit-grab;
    ",
    e.grabbing = "cursor:grabbing;
    cursor:-moz-grabbing;
    cursor:-webkit-grabbing;
    ",
    e.none = "cursor: pointer;
    ",
    e.move = "cursor: move;
    ",
    e.default = "cursor: default;
    ",
    e.crosshair = "cursor: crosshair;
    ",
    e.nsResize = "cursor: ns-resize;
    ",
    e.ewResize = "cursor: ew-resize;
    ",
    e.pointer = "cursor: pointer",
    e.notallowed = "cursor: not-allowed"
}(n  ||  (n = {
}));
class o {

    constructor(e) {

        this.logger = log.logger("HSApp.View.CursorStatus"),
        this._owner = e,
        this._locked = !1,
        this._cursorStatus = "",
        this._holdingStatus = []
    }
_setStatus(e) {

    this._replaceItemOfStyle(this._owner, "cursor", e);
    var t = "Apply: " + e;
    this.logger.debug(t)
}
_replaceItemOfStyle(e, t, i) {

    if (t  &&  e  &&  e.getAttribute  &&  e.setAttribute) {

        var n = e.getAttribute("style"),
        s = "";
        if (n) {

            var o = n.split(";
            "),
            r = new RegExp("s*" + t + "s*:");
            o.forEach((function(e) {

                -1   == =  e.search(r)  &&  (s  +=  e + ";")
            })),
        s.length > 0  &&  (s = s.substring(0, s.length - 1))
    }
s  +=  i,
this._cacheStyle  !=  s  &&  (this._cacheStyle = s, e.setAttribute("style", s))
}
}
lock() {

    this.logger.debug("lock = true"),
    this._locked = !0
}
unlock() {

    this.logger.debug("lock = false"),
    this._locked = !1
}
holdingStatus(e, t) {

    this.logger.debug("holdingStatus"),
    e  &&  this._owner  &&  (this._holdingStatus = this._holdingStatus.filter((e => e.key  ! ==   t)), this._holdingStatus.push({

        key: t,
        cursor: e
    }), this._setStatus(e), this._locked  ||  this.lock())
}
releaseStatus(e) {

    if (this.logger.debug("releaseStatus"), this._owner) {

        for (let t = 0; t < this._holdingStatus.length; t++)
        if (this._holdingStatus[t].key   == =  e) {

            this._holdingStatus = this._holdingStatus.slice(0, t);
            break
        }
    this._holdingStatus.length > 0 ? this._setStatus(this._holdingStatus[this._holdingStatus.length - 1].cursor) : (this.unlock(), this._setStatus(this._cursorStatus))
}
}
setCurrentStatus(e, t) {

    e  &&  this._owner  &&  (this._cursorStatus = e, t  &&  (this._holdingStatus.length = 0, this._locked = !1), this._locked  ||  this._setStatus(e))
}
calWallCursorStatus(e) {

    var t = n.move,
    i = !1;
    if (e instanceof s.HSCore.Model.Wall  &&  (HSApp.Util.Wall.canFreeMove(e)  ||  (i = !0)), i) {

        var o = s.HSCore.Util.Math.getAngleHorizontaleCCW(e.from, e.to);
        o  >=  -180  &&  o  <=  -135  ||  o > -45  &&  o  <=  45  ||  o > 135  &&  o  <=  180 ? t = n.nsResize : (o > -135  &&  o  <=  -45  ||  o > 45  &&  o  <=  135)  &&  (t = n.ewResize)
    }
return t
}
calEdgeCursorStatus(e) {

    var t = n.move,
    i = s.HSCore.Util.Math.getAngleHorizontaleCCW(e.from, e.to);
    return i  >=  -180  &&  i  <=  -135  ||  i > -45  &&  i  <=  45  ||  i > 135  &&  i  <=  180 ? t = n.nsResize : (i > -135  &&  i  <=  -45  ||  i > 45  &&  i  <=  135)  &&  (t = n.ewResize),
    t
}
}
}
