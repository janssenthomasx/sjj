/**
 * Module: module_988889
 * Original ID: 988889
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
l = i(n(690294));
n(610181);
var c = i(n(304883));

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

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = u(this, t, [e])).state = {

            selectedFlag: !1
        },
    n.clickCityHandler = n.clickCityHandler.bind(n),
    n
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "clickCityHandler",
        value: function(e) {

            "showUp"   == =  $("#addressViewContainer").attr("class")  &&  ($("#addressViewContainer").removeClass("showUp"), $("#addressViewContainer").addClass("hide")), -1  ! ==   $(".cityZone").attr("class").search("selected")  &&  $(".cityZone").removeClass("selected"), this.setState({

                selectedFlag: !0
            }), this.props.clickHandler(e), this.forceUpdate()
    }
}, {

key: "render",
value: function() {

    var e = this.state.selectedFlag ? " seleted" : " ";
    return c.default.createElement("div", {

        className: "cityNameBlock" + e,
        id: this.props.id,
        onClick: this.clickCityHandler
    }, this.props.name)
}
}])
}(c.default.Component)
}
