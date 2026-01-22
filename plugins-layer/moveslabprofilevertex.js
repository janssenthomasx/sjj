/**
 * Module: MoveSlabProfileVertex
 * Original ID: 148972
 * Exports: MoveSlabProfileVertex, ID
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MoveSlabProfileVertex = void 0;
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
t.MoveSlabProfileVertex = function(e) {

    function t(e, n, i) {

        var r;
        return (0, a.default)(this, t),
        (r = c(this, t, [e, n, i, !1])).alignmentLines = [],
        r.inference = new HSApp.View.SVG.PointInference(e),
        r.inference.enableWallAxes = !0,
        r.inference.enableWallBorders = !1,
        r.cmd = i,
        r.reset(),
        r
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "reset",
        value: function() {

            this.referencePoint = void 0, this.beginPosition = void 0, this.beginCursorOffset = {

                x: 0,
                y: 0
            }, this.inference.setSnapWalls([]), this.inference.setSnapLines([])
    }
}, {

key: "onDraw",
value: function() {

    this.referencePoint  ||  this._build();
    var e = this.context;
    if (this.element) {

        if (!this.layer.hasChild(this.drawing))
        for (t = 0, i = this.element.length; t < i; ++t) this.layer.appendChild(this.element[t])
    } else {

    this.element = [];
    for (var t = 0; t < 2; t++) {

        var n = e.path().attr({

            "stroke-width": 1,
            stroke: "#ff521d"
        }).hide();
    this.alignmentLines.push(n), this.element.push(n)
}
for (var t = 0, i = this.element.length; t < i; ++t) this.layer.appendChild(this.element[t]);
this.element.push(this.drawing), this.onDraw()
}
}
}, {

key: "updateInference",
value: function() {

    var e = this,
    t = this.cmd.vertex,
    n = this.cmd.modelLayer,
    i = [],
    a = [],
    r = [n];
    n.prev  &&  r.push(n.prev), r.forEach((function(n) {

        n.forEachWall((function(e) {

            t.ID   == =  e.from.ID ? i.push(e.to) : t.ID   == =  e.to.ID ? i.push(e.from) : a.push(e)
        }), e)
}), this), this.inference.setSnapWalls(a), n.forEachFloorSlab((function(e) {

e.baseProfile.getLoopVertices().forEach((function(e) {

    e  ! ==   t  &&  i.push(e)
}))
}));
var o = [];
if (this.context.application.appSettings.orthoModeOn) {

    var s = [{

            x: t.x,
            y: t.y
        }, {

        x: t.x + 1,
        y: t.y
    }],
l = [{

        x: t.x,
        y: t.y
    }, {

    x: t.x,
    y: t.y + 1
}];
o.push(s, l)
}
i.forEach((function(e) {

    var t = [{

            x: e.x,
            y: e.y
        }, {

        x: e.x + 1,
        y: e.y
    }],
n = [{

        x: e.x,
        y: e.y
    }, {

    x: e.x,
    y: e.y + 1
}];
o.push(t, n)
})), this.inference.setSnapLines(o)
}
}, {

key: "_build",
value: function() {

    this.referencePoint = this.cmd.vertex, this.updateInference()
}
}, {

key: "onMouseMove",
value: function(e, t, n) {

    if (this.referencePoint) {

        var i = HSApp.View.SVG.Util.ScreenPointToModel([t, n], this.context),
        a = {

            x: i[0],
            y: i[1]
        };
    this.beginPosition  ||  (this.beginPosition = this.cmd.moveBeginPosition, this.beginCursorOffset = {

        x: this.referencePoint.x - this.beginPosition.x,
        y: this.referencePoint.y - this.beginPosition.y
    }, this.updateInference());
var r = {
};
if (!e.ctrlKey) {

    var o = {

        x: a.x + this.beginCursorOffset.x,
        y: a.y + this.beginCursorOffset.y
    };
this.inference.solve(o, r) ? this.updateAlignmentLines(r.indicateLines) : this.hideAlignmentLines()
}
var s = a.x - this.beginPosition.x,
l = a.y - this.beginPosition.y,
u = this.context.application.appSettings.orthoModeOn;
u  &&  (Math.abs(s)  >=  Math.abs(l) ? a.y = this.beginPosition.y : a.x = this.beginPosition.x);
var c = {

    x: a.x - this.beginPosition.x,
    y: a.y - this.beginPosition.y
};
r.offset  &&  (u ? Math.abs(s)  >=  Math.abs(l) ? c.x  +=  r.offset.x : c.y  +=  r.offset.y : (c.x  +=  r.offset.x, c.y  +=  r.offset.y)), HSApp.App.getApp().cmdManager.receive("gizmo.mousemove", {

    offset: c,
    event: e
})
}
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

    this.hideAlignmentLines();
    for (var t = 0; t < this.alignmentLines.length; t++) {

        var n = this.alignmentLines[t];
        if (e.length > t) {

            var i = e[t];
            HSApp.View.SVG.Util.UpdateSnappedLineSVGElements(this.context, i[0], i[1], n), n.show()
        }
}
}
}, {

key: "onCleanup",
value: function() {

    var e, n, i, a, r;
    this.reset(), (e = t, n = "onCleanup", i = this, a = 3, r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(i, e)
    } : r)([])
}
}])
}(p)
}
