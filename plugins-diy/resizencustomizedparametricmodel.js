/**
 * Module: ResizeNCustomizedParametricModel
 * Original ID: 804270
 * Exports: ResizeNCustomizedParametricModel
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ResizeNCustomizedParametricModel = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(635589);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.ResizeNCustomizedParametricModel = function(e) {

    function t(e, n, a, i) {

        var r;
        return (0, o.default)(this, t),
        (r = d(this, t))._content = void 0,
        r._beginSize = void 0,
        r._endSize = void 0,
        r._offset = void 0,
        r._content = e,
        r._beginSize = n,
        r._endSize = a  ||  {

            x: e.XSize,
            y: e.YSize,
            z: e.ZSize
        },
    r._offset = Object.assign({

        x: 0,
        y: 0,
        z: 0
    }, i),
r
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            this._content  &&  this._content instanceof c.HSCore.Model.NCustomizedParametricModel  &&  (this.updateSize(this._endSize), this.updatePosition(this._offset, !0), this._content.initBySize())
        }
}, {

key: "onUndo",
value: function() {

    this.updateSize(this._beginSize), this._content.initBySize(), this.updatePosition(this._offset, !1)
}
}, {

key: "onRedo",
value: function() {

    this.updateSize(this._endSize), this._content.initBySize(), this.updatePosition(this._offset, !0)
}
}, {

key: "updateSize",
value: function(e) {

    e  &&  e.x  &&  e.y  &&  e.z  &&  (this._content.XScale = e.x / this._content.XLength, this._content.YScale = e.y / this._content.YLength, this._content.ZScale = e.z / this._content.ZLength)
}
}, {

key: "updatePosition",
value: function(e, t) {

    t ? (this._content.x  +=  e.x, this._content.y  +=  e.y, this._content.z  +=  e.z) : (this._content.x  -=  e.x, this._content.y  -=  e.y, this._content.z  -=  e.z)
}
}, {

key: "canTransactField",
value: function() {

    return !1
}
}, {

key: "getCategory",
value: function() {

    return this._content instanceof c.HSCore.Model.NCustomizedParametricBackgroundWall ? HSFPConstants.LogGroupTypes.ParametricBackgroundWall : this._content instanceof c.HSCore.Model.NCPBackgroundWallUnit ? HSFPConstants.LogGroupTypes.ParametricBackgroundWallUnit : this._content instanceof c.HSCore.Model.ParametricCurtain ? HSFPConstants.LogGroupTypes.ParametricCurtain : this._content instanceof c.HSCore.Model.ParametricBathroomCabinet ? HSFPConstants.LogGroupTypes.ParametricBathroomCabinet : HSFPConstants.LogGroupTypes.ParametricModel
}
}, {

key: "getDescription",
value: function() {

    return this._content instanceof c.HSCore.Model.NCustomizedParametricBackgroundWall ? "修改参数化背景墙尺寸" : this._content instanceof c.HSCore.Model.NCPBackgroundWallUnit ? "修改参数化背景墙单元尺寸" : this._content instanceof c.HSCore.Model.ParametricCurtain ? "修改参数化窗帘尺寸" : this._content instanceof c.HSCore.Model.ParametricBathroomCabinet ? "修改参数化浴室柜尺寸" : "修改参数化模型尺寸"
}
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
