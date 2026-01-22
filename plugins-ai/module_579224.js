/**
 * Module: module_579224
 * Original ID: 579224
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
s = a(n(690294)),
c = a(n(526209)),
u = n(304883),
p = n(326845);
n(375074);
var d = a(n(459005));

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
var m = function(e) {

    function t(e) {

        return (0, o.default)(this, t),
        g(this, t, [e])
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "render",
        value: function() {

            var e = this.props,
            t = e.positions,
            n = e.selectedCamera,
            a = e.clickCameraHandler,
            o = e.deleteHandler,
            i = e.onNameChange,
            r = e.startIndex,
            l = e.remainIdx,
            s = e.nextpageHandler,
            c = e.isReadonly,
            u = t.map((function(e, t) {

                var r = n   == =  t ? "active" : "",
                u = l  ==  t,
                p = e.get("id");
                return React.createElement(d.default, {

                    isReadonly: c,
                    key: p,
                    camera: e,
                    onCameraClicked: a,
                    onDeleteClicked: o,
                    onNameChange: i,
                    index: t,
                    isActive: r,
                    goToNextPage: u,
                    nextpageHandler: s
                })
        })),
    p = {

        width: 280 * t.size
    };
return React.createElement("div", {

    id: "camera_lg_list_slider",
    ref: "container"
}, React.createElement("div", {

className: "camera_bar",
style: p
}, u.slice(r)))
}
}])
}(u.PureComponent);
m.defaultProps = {

    clickCameraHandler: function() {
    },
onNameChange: function() {
}
},
m.propTypes = {

    isReadonly: c.default.bool.isRequired,
    positions: c.default.instanceOf(p.List).isRequired,
    selectedCamera: c.default.number.isRequired,
    clickCameraHandler: c.default.func.isRequired,
    onNameChange: c.default.func.isRequired,
    deleteHandler: c.default.func.isRequired
};
t.default = m
}
