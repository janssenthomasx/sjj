/**
 * Module: module_459005
 * Original ID: 459005
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294));
n(375074);
var c = a(n(526209)),
u = n(678797);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
var g = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = p(this, t, [e]))._onDelete = n._onDelete.bind(n),
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_onDelete",
        value: function(e) {

            var t = this.props,
            n = t.onDeleteClicked,
            a = t.index;
            t.isReadonly  ||  ((e = e  ||  window.event).stopPropagation ? e.stopPropagation() : e.cancelBubble = !0, n(a))
        }
}, {

key: "clickCamera",
value: function(e, t) {

    this.props.onCameraClicked(e), t  &&  this.props.nextpageHandler(e)
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.camera,
    a = (t.onNameChange, t.index),
    o = t.isActive,
    i = t.goToNextPage,
    r = t.isReadonly,
    l = (n.get("name"), n.get("thumbnail")),
    s = {

        backgroundImage: "url(".concat(l, ")"),
        backgroundPosition: "center center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat"
    };
return React.createElement("div", {

    key: a,
    onClick: function() {

        return e.clickCamera(a, i)
    },
className: "cameraItem col-md-2 col-sm-2 col-xs-2 ".concat(o)
}, React.createElement("div", {

className: "cameraImg",
style: s
}, React.createElement("li", {

className: "".concat(r ? "delete_icon delete_icon_disable" : "delete_icon"),
onClick: this._onDelete
}, React.createElement(u.IconfontView, {

showType: "hs_mian_shanchu",
customStyle: {

    color: "#888888",
    fontSize: "16px"
},
customBgStyle: {

    background: "rgba(255, 255, 255, 0.60)"
},
hoverColor: "#396EFE",
clickColor: "#396EFE",
hoverBgColor: "rgba(255, 255, 255, 0.60)",
bgExtendSize: 12
}))))
}
}])
}(React.Component);
g.defaultProps = {

    onCameraClicked: function() {
    },
onDeleteClicked: function() {
},
onNameChanged: function() {
}
},
g.propTypes = {

    camera: c.default.object.isRequired,
    onCameraClicked: c.default.func,
    onDeleteClicked: c.default.func,
    onNameChange: c.default.func,
    index: c.default.number.isRequired,
    isActive: c.default.string.isRequired
};
t.default = g
}
