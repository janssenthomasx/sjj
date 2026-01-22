/**
 * Module: module_487888
 * Original ID: 487888
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294));

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e, n, i) {

        var a;
        return (0, o.default)(this, t),
        (a = u(this, t, [e, n, i, !1])).cmd = i,
        a.layer = n,
        a.context = e,
        a.reset(),
        a.newVec = [i._startPoint.x,
            i._startPoint.y],
        a.originVec = a.newVec.slice(0),
        a.isPreview,
        a.previewElement,
        a.firstMove = 0,
        a.previewStyle = {

            "stroke-width": 1,
            stroke: "#606060",
            "fill-opacity": .3,
            fill: "#118ef5"
        },
    a.falsePreviewStyle = {

        "stroke-width": 1,
        stroke: "#53d1a0",
        "stroke-dasharray": "5 5",
        "fill-opacity": .3,
        fill: "rgb(134, 172, 157)"
    },
a
}
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "onDraw",
        value: function() {

            this.previewElement ? (this.layer.appendChild(this.previewElement), this.updatePreview()) : (this.previewElement = this.context.rect(0, 0).attr(this.previewStyle).hide(), this.onDraw())
        }
}, {

key: "onMouseMove",
value: function(e, t, n) {

    if (!(this.lastMoveTime  &&  (new Date).getTime() - this.lastMoveTime < 40)) {

        var i = HSApp.View.SVG.Util.ScreenPointToCanvas([t, n], this.canvas.context),
        o = {

            x: i[0],
            y: i[1]
        };
    this.newVec[0] = o.x, this.newVec[1] = o.y, void 0   == =  this.originVec[0]  &&  (this.originVec[0] = o.x), void 0   == =  this.originVec[1]  &&  (this.originVec[1] = o.y);
    var a = HSApp.App.getApp().cmdManager;
    this.firstMove = this.firstMove + 1, this.isPreview = !0, this.updatePreview();
    a = HSApp.App.getApp().cmdManager;
    1   == =  this.firstMove  &&  a.receive("gizmo." + e.type, {

        position: o,
        event: e
    }), this.lastMoveTime = (new Date).getTime()
}
}
}, {

key: "onMouseUp",
value: function(e, t, n) {

    if (this.context) {

        var i = HSApp.View.SVG.Util.ScreenPointToCanvas([t, n], this.canvas.context),
        o = {

            x: i[0],
            y: i[1]
        };
    if (1   == =  e.which) {

        this.isPreview = !1, this.updatePreview(), this.firstMove = 0;
        var a = HSApp.App.getApp(),
        r = a.environmentManager.getEnvironment("mixpaint");
        if (r  &&  !r.active) a.pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu).showLeftMenuBar({

            x: e.pageX,
            y: e.pageY
        });
    a.cmdManager.receive("gizmo." + e.type, {

        position: o,
        event: e
    })
}
}
}
}, {

key: "updatePreview",
value: function() {

    if (this.previewElement) {

        this.width = this.newVec[0] - this.originVec[0], this.height = this.newVec[1] - this.originVec[1];
        var e = {

            x: Math.min(this.originVec[0], this.newVec[0]),
            y: Math.min(this.originVec[1], this.newVec[1]),
            width: Math.abs(this.width),
            height: Math.abs(this.height)
        };
    this.isPreview ? this.newVec[0] < this.originVec[0] ? (Object.assign(e, this.falsePreviewStyle), this.previewElement.attr(e).show()) : (Object.assign(e, this.previewStyle), this.previewElement.attr(e).show()) : this.previewElement  &&  this.previewElement.attr({

        x: 0,
        y: 0,
        width: 0,
        height: 0
    }).hide()
}
}
}, {

key: "onCleanup",
value: function() {

    var e, n, i, o, a;
    this.reset(), (e = t, n = "onCleanup", i = this, o = 3, a = (0, l.default)((0, s.default)(1 & o ? e.prototype : e), n, i), 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(i, e)
    } : a)([])
}
}, {

key: "reset",
value: function() {

    this.isPreview = !1, this.previewElement  &&  (this.layer.removeChild(this.previewElement), delete this.previewElement)
}
}])
}(HSApp.View.SVG.Temp)
}
