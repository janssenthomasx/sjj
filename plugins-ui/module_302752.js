/**
 * Module: module_302752
 * Original ID: 302752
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
l = i(n(690294)),
c = i(n(304883));
n(610181);
var u = i(n(988889));

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = d(this, t, [e])).state = {

            provinceId: ""
        },
    n.proviceBlockOnClick = n.proviceBlockOnClick.bind(n),
    n
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "provinceSelected",
        value: function(e, t) {

            var n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
            i = !1;
            if (!t) return i;
            for (var o = 0; o < e.length; o++)
            if (e[o].id   == =  t  &&  (i = !0, n)) return e[o].children;
            return i
        }
}, {

key: "proviceBlockOnClick",
value: function(e) {

    this.props.openCityPannelHandler(e)
}
}, {

key: "render",
value: function() {

    var e, t = [],
    n = [];
    if (this.props.addressInfo  &&  this.props.addressInfo.length > 0)
    for (var i = 0; i < this.props.addressInfo.length; i++) {

        var o = this.props.addressInfo[i],
        a = "";
        this.props.id  &&  o.id   == =  this.props.id  &&  (a = " selected", e = this.provinceSelected(this.props.addressInfo, o.id, !0));
        var r = void 0;
        r = (this.props.id  &&  (o.id, this.props.id), c.default.createElement("div", {

            key: "key" + o.id,
            id: o.id,
            className: "provinceName" + a,
            onClick: this.proviceBlockOnClick
        }, o.name)), t.push(r)
}
var s = this.props.openCityPannel ? " " : " hide ";
if (e  &&  e.length > 0)
for (var l = 0; l < e.length; l++) {

    var d = e[l],
    p = c.default.createElement(u.default, {

        key: "cityId_" + d.id,
        id: d.id,
        name: d.name,
        clickHandler: this.props.clickHandler
    });
n.push(p)
}
return c.default.createElement("div", {

    className: "provinceBlock"
}, t, c.default.createElement("div", {

className: "cityBlock" + s
}, n))
}
}])
}(c.default.Component)
}
