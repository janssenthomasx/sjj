/**
 * Module: CustomizedPMInsEdgeEntity
 * Original ID: 727039
 * Exports: CustomizedPMInsEdgeEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedPMInsEdgeEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(321465),
u = a(306931),
d = a(919367);

function p(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, f() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.CustomizedPMInsEdgeEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        p(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildChildren",
        value: function() {
        }
}, {

key: "buildEntityData",
value: function(e) {

    this.setInstanceData(this.getInstanceData(e)), this.setType({

        classType: "diy2_".concat(e.type)
    })
}
}, {

key: "getInstanceData",
value: function(e) {

    var t = new s.InstanceData(e.path);
    return t.addParameter(new s.Parameter("length", d.Utils.formatNumberPoints(e.length), s.DataType.Number)), t
}
}])
}(u.AcceptEntity)
}
