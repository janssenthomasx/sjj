/**
 * Module: ResizeTgWallsRequest
 * Original ID: 501400
 * Exports: ResizeTgWallsRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ResizeTgWallsRequest = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(635589);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.ResizeTgWallsRequest = function(e) {

    function t() {

        var e,
        n = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : [];
        (0, a.default)(this, t);
        var i = n.map((function(e) {

            return e.getUniqueParent()
        })).filter((function(e) {

        return !!e
    }));
return i = Array.from(new Set(i)),
console.assert(1  ==  i.length, "walls should be on the same layer"),
(e = d(this, t))._walls = void 0,
e._name = void 0,
e._value = void 0,
e._updatedFields = void 0,
e._walls = n,
e._name = "",
e._value = -1,
e._updatedFields = new Set,
u.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(i),
e
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, i, a, o, r = this._name,
            c = this._value;
            switch (r) {

                case "width":
                this._walls.forEach((function(e) {

                    e.width = c
                })), this._updatedFields.add("width");
            break;
            case "height":
            this._walls.forEach((function(e) {

                e.height3d = c, e.isLoadBearing  &&  !e.isFullHeight  &&  (e.isLoadBearing = !1), e.isFullHeight ? e.setFlagOff(u.HSCore.Model.WallFlagEnum.heightEditable) : e.setFlagOn(u.HSCore.Model.WallFlagEnum.heightEditable)
            })), this._updatedFields.add("height");
        break;
        default:
        console.assert(!1, "unsupported yet!")
    }
if (this._walls.length > 0) {

    var d = u.HSCore.Util.Layer.getEntityLayer(this._walls[0]),
    p = Object.values(d.walls);
    u.HSCore.Util.TgWall.updateLayerByWalls(p, d)
}
return u.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), (e = t, n = "onCommit", i = this, a = 3, o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof o ? function(e) {

    return o.apply(i, e)
} : o)([]), this._walls
}
}, {

key: "onReceive",
value: function(e, t) {

    return "sliderdragmove"   == =  e  &&  (this._name = t.name, this._value = t.value, !0)
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "修改墙体大小"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
