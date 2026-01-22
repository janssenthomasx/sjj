/**
 * Module: EditSkewTextTool
 * Original ID: 239
 * Exports: EditSkewTextTool
 */

function(e, t, n) {

    "use strict";
    var r,
    i = this  &&  this.__extends  ||  (r = function(e, t) {

        return (r = Object.setPrototypeOf  ||  {

            __proto__: []
        }instanceof Array  &&  function(e, t) {

        e.__proto__ = t
    }
 ||  function(e, t) {

    for (var n in t)
    t.hasOwnProperty(n)  &&  (e[n] = t[n])
}
)(e, t)
}
,
function(e, t) {

    function n() {

        this.constructor = e
    }
r(e, t),
e.prototype = null   == =  t ? Object.create(t) : (n.prototype = t.prototype,
new n)
}
),
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.EditSkewTextTool = void 0;
var a,
s = o(n(0)),
l = n(7),
h = n(8),
c = n(2),
u = n(5),
p = n(1);
a = u.Tool,
i(d, a),
Object.defineProperty(d.prototype, "cornerJoiner", {

    get: function() {

        return this.vshape.attrs.robot
    },
enumerable: !1,
configurable: !0
}),
d.prototype.dbclick = function(e) {

    var t = this;
    a.prototype.dbclick.call(this, e),
    this.vshape = e.target;
    var n = this.cornerJoiner.skewAngle;
    h.DrawParams.Ins.customDimEditor  &&  c.SystemParam.isMobileDevice ? this.emitCornerJoiner(e) : this.showNumberEditor(e, n, (function(e) {

        t.onConfirm(e)
    }
))
}
,
d.prototype.emitCornerJoiner = function(e) {

    this.view.eventBus.emit({

        type: l.EventType.edit_skew_text,
        payload: {

            event: e,
            initValue: this.cornerJoiner.skewAngle,
            onConfirm: this.onConfirm.bind(this)
        }
})
}
,
d.prototype.onConfirm = function(e) {

    this.cornerJoiner.skewAngle  ! ==   e  &&  (e  <=  0  ||  360  <=  e  ||  (this.cornerJoiner.updateSkewAngle(e, this.view, p.SkewPartEnum.TopView),
    this.view.mometoManager.checkPoint(),
    this.view.refresh()))
}
,
i = d;
function d(e) {

    var t = a.call(this, u.ToolType.editExtraDim, e)  ||  this;
    return t.view = e,
    t.prevPt = new s.default.Point,
    t
}
t.EditSkewTextTool = i
}
