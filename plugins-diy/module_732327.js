/**
 * Module: module_732327
 * Original ID: 732327
 */

(e, t, n) => {

    var a = n(684190),
    o = n(999944),
    i = n(126007),
    r = n(474653),
    l = n(713688),
    s = n(690294);

    function c(e, t, n) {

        return t = r(t),
        i(e, d() ? Reflect.construct(t, n  ||  [], r(e).constructor) : t.apply(e, n))
    }

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}

function u(e, t, n, a) {

    var o = l(r(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
var p = "hsw.plugin.customizedmodeling",
g = HSApp.Util.Core.define(p),
f = HSApp.Util.Core.define(p + ".cmd"),
h = function(e) {

    "use strict";

    function t(e, n, o) {

        var i;
        return a(this, t),
        (i = c(this, t, [e, n, o, !1]))._roomHighlight = void 0,
        i._room = void 0,
        i._face = void 0,
        i.element = [],
        i
    }
return s(t, e),
o(t, [{

        key: "buildRoomHighlight",
        value: function() {

            if (!this._roomHighlight) {

                this._roomHighlight = this.context.path("M-0.1, -0.1L-0.1, 0.1L0.1, 0.1L0.1, -0.1Z").attr({

                    stroke: HSFPConstants.Constants.DEFAULT_FLOOR_SELECTED_COLOR,
                    "stroke-width": 1,
                    fill: HSFPConstants.Constants.DEFAULT_FLOOR_SELECTED_COLOR,
                    opacity: .3
                })
        }
    this._roomHighlight.hide(), this.element.push(this._roomHighlight)
}
}, {

key: "updateRoomHighlight",
value: function() {

    var e = this.buildRoomHighlightPath();
    e ? (this._roomHighlight.attr({

        d: e
    }), this._roomHighlight.show()) : this._roomHighlight.hide()
}
}, {

key: "buildRoomHighlightPath",
value: function() {

    var e = this._room;
    if (e) {

        var t = HSFPConstants.Constants.PIXEL_TO_M_FACTOR,
        n = HSApp.App.getApp().geometryManager,
        a = void 0,
        o = HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.CeilingMakeProcess;
        if (e instanceof HSCore.Model.Floor) {

            var i = n.getRoomGeometry(e);
            a = o ? i.ceiling : i.floor
        } else e instanceof HSCore.Model.Ceiling  &&  (a = n.getGeometry(e));
    if (!a  ||  a.length < 3) return "";
    for (var r = "", l = 0, s = a.length; l < s; ++l) {

        var c = a[l];
        r  +=  (0   == =  l ? "M" : "L") + Math.round(c.x * t) + ", " + Math.round(-c.y * t)
    }
return r  +=  "Z"
}
}
}, {

key: "onCleanup",
value: function() {

    var e = this;
    this.element  &&  (this.element.forEach((function(t) {

        e.layer.removeChild(t)
    }), this), this.element = []), u(t, "onCleanup", this, 3)([]), this.drawing = void 0
}
}, {

key: "roomHover",
value: function(e) {

    this._room = e
}
}, {

key: "reset",
value: function() {

    HSApp.Selection.Manager.unselectAll(), this._room = void 0
}
}, {

key: "pick",
value: function(e, t, n) {

    var a = this.context,
    o = a.hscanvas,
    i = a.getBoundingClientRect(),
    r = t,
    l = n,
    s = a._viewBox,
    c = HSApp.View.SVG.Util.TransformPoint([i.left, i.top, i.width, i.height], s, [r, l]);
    return HSApp.View.SVG.Pick(c, o, void 0, !0)
}
}])
}(HSApp.View.SVG.Temp),
m = function(e) {

    "use strict";

    function t(e, n, o) {

        var i;
        return a(this, t),
        (i = c(this, t, [e, n, o]))._coWallsHighlight = void 0,
        i._coWallsBorderHighlight = void 0,
        i._coWall = void 0,
        i._coWallsInLine = [],
        i._svgWallsInLine = [],
        i
    }
return s(t, e),
o(t, [{

        key: "setCoWall",
        value: function(e) {

            this._coWall  ! ==   e  &&  (this._coWall = e, this.element  &&  (this.element.forEach((function(e) {

                this.layer.removeChild(e)
            }), this), this.element = []), this._svgWallsInLine = [], this._coWallsInLine = g.UI.getCoWallsInLine(e), !this._coWallsInLine  ||  this._coWallsInLine.length  <=  0  ||  this._coWallsInLine.forEach((function(e) {

            var t = this.view.displayList[e.id];
            this._svgWallsInLine.push(t)
        }), this))
}
}, {

key: "buildCoWallsHighlight",
value: function() {

    var e = "M-0.1, -0.1L-0.1, 0.1L0.1, 0.1L0.1, -0.1Z";
    this._coWallsHighlight = [], this._coWallsBorderHighlight = [];
    for (var t = 0; t < this._svgWallsInLine.length; t++) {

        var n = this.context.path(e).attr({

            stroke: "#d5dfff",
            "stroke-width": 1,
            fill: "#d5e8f3",
            opacity: .75
        });
    n.hide(), this._coWallsHighlight.push(n), this.element.push(n);
    var a = this.context.path(e).attr({

        stroke: HSFPConstants.Constants.DEFAULT_WALLBORDER_SELECTED_COLOR,
        "stroke-width": 1,
        fill: HSFPConstants.Constants.DEFAULT_WALLBORDER_SELECTED_COLOR,
        opacity: 1
    });
a.hide(), this._coWallsBorderHighlight.push(a), this.element.push(a)
}
}
}, {

key: "updateCoWallsHighlight",
value: function() {

    for (var e = 0; e < this._svgWallsInLine.length; e++) {

        var t = this._svgWallsInLine[e],
        n = t.buildFillPath(),
        a = t.buildHighlightBorderPath(),
        o = this._coWallsHighlight[e];
        o.attr({

            d: n
        }), o.show();
    var i = this._coWallsBorderHighlight[e];
    i.attr({

        d: a
    }), i.show()
}
}
}, {

key: "onDraw",
value: function() {

    var e = this;
    this.element.length  <=  0 ? (this.buildRoomHighlight(), this.buildCoWallsHighlight(), this.element.push(this.drawing), this.onDraw()) : (this.layer.hasChild(this.drawing)  ||  this.element.forEach((function(t) {

        e.layer.appendChild(t)
    }), this), this.updateRoomHighlight(), this.updateCoWallsHighlight())
}
}, {

key: "onMouseMove",
value: function(e, t, n) {

    var a = this.pick(e, t, n);
    if (a) {

        var o = a.toEntityArray(),
        i = !1;
        for (var r in o) {

            var l = o[r];
            l.instanceOf(HSConstants.ModelClass.NgWall)  &&  !HSCore.Util.Wall.isArcWall(l)  &&  (i = !0, this.ngWallHover(l, t, n))
        }
    i  ||  (this.setCoWall(void 0), this._room = void 0), this.draw()
}
}
}, {

key: "roomHover",
value: function(e) {

    if (this._room = e, !this.isCowallInRoom(this._coWall)) {

        if (this._coWall) {

            var t = this._coWall.partner;
            t  &&  this.isCowallInRoom(t)  &&  this.setCoWall(t)
        }
    this.setCoWall(void 0)
}
}
}, {

key: "ngWallHover",
value: function(e, t, n) {

    this.setCoWall(e);
    var a = HSApp.View.SVG.Util.ScreenPointToModel([t, n], this.context),
    o = HSApp.App.getApp().geometryManager.getWallRoomsInfo(e),
    i = HSApp.Util.Wall.findNearestSlabFace(e, {

        x: a[0],
        y: a[1]
    });
if (i)
if (this._face = i, o  &&  1  ==  o.length) this._room = o[0].floor;
else {

    var r = HSApp.Util.Face.findSlabTopFace(i);
    this._room = r
}
else this._room = void 0, this._face = void 0
}
}, {

key: "coWallHover",
value: function(e) {

    if (e)
    if (this.isCowallInRoom(e)) this.setCoWall(e);
    else {

        var t = e.partner;
        t  &&  this.isCowallInRoom(t) ? this.setCoWall(t) : (this.setCoWall(e), this._room = null)
    }
else this.setCoWall(void 0)
}
}, {

key: "isCowallInRoom",
value: function(e) {

    return !!e  &&  (!!this._room  &&  this._room)
}
}, {

key: "reset",
value: function() {

    HSApp.Selection.Manager.unselectAll(), this.setCoWall(void 0), this._room = void 0
}
}, {

key: "onMouseClick",
value: function(e, t, n) {

    if (this._coWall  &&  this._room) {

        var a = void 0,
        o = this.pick(e, t, n).toEntityArray();
        for (var i in o) {

            var r = o[i];
            r.instanceOf(HSConstants.ModelClass.NgWall)  &&  (a = r)
        }
    if (a) {

        if (!this.isCowallInRoom(this._coWall)) {

            var l = this._coWall.partner;
            if (!this.isCowallInRoom(l)) return;
            this.setCoWall(l)
        }
    HSApp.App.getApp().cmdManager.receive("gizmo." + e.type, {

        room: this._room,
        cowall: this._coWall,
        face: this._face
    })
}
}
}
}])
}(h),
y = function(e) {

    "use strict";

    function t(e, n, o) {

        var i;
        return a(this, t),
        (i = c(this, t, [e, n, o])).cmdMove = null,
        i
    }
return s(t, e),
o(t, [{

        key: "activate",
        value: function() {
        }
}, {

key: "deactivate",
value: function() {
}
}, {

key: "draw",
value: function() {

    this.cmd  &&  this.cmd.type   == =  HSFPConstants.CommandType.MoveContent ? this.cmdMove = this.cmd : this.cmd  &&  this.cmd.subs  &&  this.cmd.subs.forEach(function(e) {

        e  &&  e.type   == =  HSFPConstants.CommandType.MoveContent  &&  (this.cmdMove = e)
    }.bind(this)), this.cmdMove  &&  u(t, "draw", this, 3)([])
}
}, {

key: "onMouseClick",
value: function(e, t, n) {
}
}, {

key: "onMouseMove",
value: function(e, t, n) {

    this.cmdMove  &&  this.cmdMove.type   == =  HSFPConstants.CommandType.MoveContent  &&  this.cmdMove.snappedEntity;
    this.roomHover(undefined), this.setCoWall(undefined), this.draw()
}
}])
}(m),
_ = function(e) {

    "use strict";

    function t(e, n, o) {

        return a(this, t),
        c(this, t, [e, n, o])
    }
return s(t, e),
o(t, [{

        key: "draw",
        value: function() {

            u(t, "draw", this, 3)([]), this.element.length  <=  0 ? (this.buildRoomHighlight(), this.element.push(this.drawing), this.draw()) : (this.layer.hasChild(this.drawing)  ||  this.element.forEach((function(e) {

                this.layer.appendChild(e)
            }), this), this.updateRoomHighlight())
    }
}, {

key: "onMouseMove",
value: function(e, t, n) {

    var a = this.pick(e, t, n);
    if (a) {

        var o = a.toEntityArray(),
        i = !1;
        for (var r in o) {

            var l = o[r];
            if (l instanceof HSCore.Model.Floor  ||  l instanceof HSCore.Model.Ceiling) {

                if (i = !0, this._room  &&  this._room   == =  l) return;
                this.roomHover(l)
            }
    }
i  ||  (this._room = void 0), this.draw()
}
}
}, {

key: "onMouseClick",
value: function(e, t, n) {

    if (this._room) {

        var a = void 0,
        o = this.pick(e, t, n).toEntityArray();
        for (var i in o) {

            var r = o[i];
            (r instanceof HSCore.Model.Floor  ||  r instanceof HSCore.Model.Ceiling)  &&  (a = r)
        }
    if (a) {

        var l = HSApp.App.getApp().cmdManager,
        s = this.cmd._contentType;
        this.cmd instanceof f.CmdEditCustomizedModelType  &&  (s = this.cmd._strContentType), (s   == =  HSCatalog.ContentTypeEnum.CustomizedCeiling  ||  s   == =  HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  this._room instanceof HSCore.Model.Floor  &&  (this._room = HSCore.Util.Floor.getFloorCeiling(this._room)), l.receive("gizmo." + e.type, {

            room: this._room
        })
}
}
}
}])
}(h),
v = function(e) {

    "use strict";

    function t(e, n, o) {

        var i;
        return a(this, t),
        (i = c(this, t, [e, n, o])).cmdMove = null,
        i
    }
return s(t, e),
o(t, [{

        key: "activate",
        value: function() {
        }
}, {

key: "deactivate",
value: function() {
}
}, {

key: "draw",
value: function() {

    this.cmd  &&  this.cmd.type   == =  HSFPConstants.CommandType.MoveContent ? this.cmdMove = this.cmd : this.cmd  &&  this.cmd.subs  &&  this.cmd.subs.forEach(function(e) {

        e  &&  e.type   == =  HSFPConstants.CommandType.MoveContent  &&  (this.cmdMove = e)
    }.bind(this)), this.cmdMove  &&  u(t, "draw", this, 3)([])
}
}, {

key: "onMouseClick",
value: function(e, t, n) {
}
}, {

key: "onMouseMove",
value: function(e, t, n) {

    this.cmdMove  &&  this.cmdMove.type   == =  HSFPConstants.CommandType.MoveContent  &&  this.cmdMove.content.getHost();
    this.roomHover(undefined), this.draw()
}
}])
}(m);
g.GizmoBase = h,
g.WallAttchedGizmo = m,
g.MoveWallAttchedGizmo = y,
g.RoomAttachedGizmo = _,
g.MoveRoomAttachedGizmo = v,
e.exports = {

    RoomAttachedGizmo: _
}
}
