/**
 * Module: module_230986
 * Original ID: 230986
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
n(912872);
var c = i(n(522954)),
u = i(n(304883));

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
        (n = d(this, t, [e])).openDetailView = n.openDetailView.bind(n),
        n
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "openDetailView",
        value: function() {

            $("#list-item-detail-view-container").length  >=  1 ? $("#list-item-detail-view-container").removeClass("hide") : $("#collectionFrame").append('<div id="list-item-detail-view-container"> </div > '), ReactDOM.render(u.default.createElement(c.default, {

                item: this.props.item
            }), document.querySelector("#list-item-detail-view-container"))
    }
}, {

key: "render",
value: function() {

    return u.default.createElement("div", {

        className: "listItem",
        ref: "listItem",
        onClick: this.openDetailView
    }, u.default.createElement("div", {

    className: "masker"
}), u.default.createElement("img", {

src: this.props.item.imageUrl + "?x-oss-process=style/small",
alt: this.props.item.neighbor + " 2d view"
}), u.default.createElement("div", {

className: "detailInfo"
}, u.default.createElement("div", {

className: "room-detail"
}, u.default.createElement("span", null, this.props.item.grossAreaNum, " "), u.default.createElement("span", null, "㎡ "), u.default.createElement("span", null, this.props.item.bedroomNum, " "), u.default.createElement("span", null, "室")), u.default.createElement("span", {

className: "neighbor-name"
}, this.props.item.neighbor, " ")))
}
}])
}(u.default.Component)
}
