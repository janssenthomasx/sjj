/**
 * Module: MoveSplitEdge
 * Original ID: 702894
 * Exports: MoveSplitEdge
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MoveSplitEdge = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
var p = HSApp.View.SVG.Temp;
t.MoveSplitEdge = function(e) {

    function t(e, n, i) {

        var r;
        return (0, a.default)(this, t),
        (r = c(this, t, [e, n, i])).cmd = i,
        r.inference = new HSApp.View.SVG.EdgeInference(e),
        r.alignmentLines = [],
        r.reset(),
        r
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "reset",
        value: function() {

            this.fp = HSApp.App.getApp().floorplan, this.current = void 0
        }
}, {

key: "onDraw",
value: function() {

    this.current  ||  this._build();
    var e = this.context;
    if (this.element) {

        if (!this.layer.hasChild(this.drawing)) {

            n = 0;
            for (var t = this.element.length; n < t; ++n) this.layer.appendChild(this.element[n])
        }
} else {

this.element = [];
for (var n = 0; n < 6; n++) {

    var i = e.path().attr({

        "stroke-width": 1,
        stroke: "#ff521d"
    }).hide();
this.alignmentLines.push(i), this.element.push(i)
}
this.element.push(this.drawing), this.onDraw()
}
}
}, {

key: "_build",
value: function() {

    this.current = this.getCurrentEdge()
}
}, {

key: "getCurrentEdge",
value: function() {

    return this.cmd.entity
}
}, {

key: "hideAlignmentLines",
value: function() {

    for (var e = 0; e < this.alignmentLines.length; e++) {

        this.alignmentLines[e].hide()
    }
}
}, {

key: "updateAlignmentLines",
value: function(e) {

    if (this.hideAlignmentLines(), e)
    for (var t = 0; t < this.alignmentLines.length; t++) {

        var n = this.alignmentLines[t];
        if (e.length > t) {

            var i = e[t];
            HSApp.View.SVG.Util.UpdateSnappedLineSVGElements(this.context, i[0], i[1], n), n.show()
        }
}
}
}, {

key: "onMouseDown",
value: function(e, t, n) {

    var i = HSApp.View.SVG.Util.ScreenPointToModel([t, n], this.context);
    this.beginPosition = {

        x: i[0],
        y: i[1]
    }, this.cmd.receive("gizmo." + e.type, {

    position: this.beginPosition,
    event: e
}), this.draw()
}
}, {

key: "onMouseMove",
value: function(e, t, n) {

    if (!this.lastPosition  ||  this.lastPosition.x  ! ==   t  ||  this.lastPosition.y  ! ==   n)
    if (this.lastPosition = {

        x: t,
        y: n
    }, this.hideAlignmentLines(), this.current) {

    var i = HSApp.View.SVG.Util.ScreenPointToModel([t, n], this.context),
    a = {

        x: i[0],
        y: i[1]
    },
r = this.current;
if (!this.beginPosition) {

    this.beginPosition = this.cmd.moveBeginPosition;
    var o = r.middle;
    this.beginCursorOffset = {

        x: o.x - this.beginPosition.x,
        y: o.y - this.beginPosition.y
    }, this.inference.setSourceEdge(r)
}
if (this.context.application.appSettings.orthoModeOn) {

    var s = a.x - this.beginPosition.x,
    l = a.y - this.beginPosition.y;
    Math.abs(s)  >=  Math.abs(l) ? a.y = this.beginPosition.y : a.x = this.beginPosition.x
}
if (this.snapResult = {
}, !e.ctrlKey) {

var u = {

    x: a.x + this.beginCursorOffset.x,
    y: a.y + this.beginCursorOffset.y
};
this.inference.solve(u, this.snapResult, {

    isBlockSnapEndPoint: e.altKey
})
}
this.updateAlignmentLines(this.snapResult.indicateLines);
var c = {

    x: a.x - this.beginPosition.x,
    y: a.y - this.beginPosition.y
};
this.snapResult.offset  &&  (c.x  +=  this.snapResult.offset.x, c.y  +=  this.snapResult.offset.y), this.cmd.receive("gizmo." + e.type, {

    offset: c,
    event: e
}), this.draw()
} else this.draw()
}
}, {

key: "onMouseUp",
value: function(e, t, n) {

    var i = HSApp.View.SVG.Util.ScreenPointToModel([t, n], this.context),
    a = {

        x: i[0],
        y: i[1]
    };
this.beginPosition = void 0, this.lastPosition = void 0, this.hideAlignmentLines();
var r = this.snapResult ? this.snapResult.targets : void 0;
this.cmd.receive("gizmo." + e.type, {

    position: a,
    entities: r,
    event: e
})
}
}, {

key: "onCleanup",
value: function() {

    var e, n, i, a, r;
    (e = t, n = "onCleanup", i = this, a = 3, r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(i, e)
    } : r)([]), this.reset()
}
}])
}(p)
}
