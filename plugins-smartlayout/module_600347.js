/**
 * Module: module_600347
 * Original ID: 600347
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = o(n(526209)),
u = o(n(511363));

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
n(875720);
var g = t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = d(this, t, [e])).state = {

            data: e.data
        },
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            this.setState({

                data: e.data
            })
    }
}, {

key: "render",
value: function() {

    var e = this.state.data,
    t = e.selectedIndex,
    n = e.btns,
    o = this.props.data.disable,
    a = void 0  ! ==   o  &&  o,
    i = n[t];
    return React.createElement("div", {

        className: "camera-root-container ".concat(a  &&  "disable")
    }, i.cameraposition  &&  React.createElement("div", {

    className: "camera-position"
}, React.createElement(u.default, {

data: i.cameraposition
})), i.setting  &&  React.createElement("div", {

className: "camera-setting"
}, React.createElement(u.default, {

data: i.setting
})), i.view  &&  React.createElement("div", {

className: "camera-view"
}, " ", React.createElement(u.default, {

data: i.view
}), " "), i.fitcenter  &&  React.createElement("div", {

className: "camera-fitcenter"
}, React.createElement(u.default, {

data: i.fitcenter
})))
}
}])
}(React.Component);
g.propTypes = {

    data: c.default.object
},
g.defaultProps = {

    data: {

        selectedIndex: 0,
        btns: []
    }
}
}
