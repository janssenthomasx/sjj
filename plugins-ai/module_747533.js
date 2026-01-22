/**
 * Module: module_747533
 * Original ID: 747533
 */

(e, t, n) => {

    var a = n(684190),
    o = n(999944),
    i = n(126007),
    r = n(474653),
    l = n(690294);

    function s(e, t, n) {

        return t = r(t),
        i(e, c() ? Reflect.construct(t, n  ||  [], r(e).constructor) : t.apply(e, n))
    }

function c() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (c = function() {

    return !!e
})()
}
var u = function(e) {

    "use strict";

    function t(e) {

        var n;
        return a(this, t),
        (n = s(this, t, [e])).onMouseDown = n.onMouseDown.bind(n),
        n
    }
return l(t, e),
o(t, [{

        key: "componentWillUnmount",
        value: function() {

            document.removeEventListener("mousemove", this.mouseMove), document.removeEventListener("mouseup", this.mouseUp)
        }
}, {

key: "domNode",
value: function() {

    return ReactDOM.findDOMNode(this)
}
}, {

key: "onMouseDown",
value: function(e) {

    var t = this,
    n = this.props,
    a = n.mousedownhandle,
    o = n.dataSrc,
    i = HSApp.App.getApp();
    a  &&  a(e);
    var r = !1;
    i.cmdManager.receive("dragStart", {

        event: e,
        icon: o
    }), this.mouseMove = function(e) {

    r = !0, i.cmdManager.receive("dragMove", {

        event: e,
        icon: o
    })
}, this.mouseUp = function(e) {

document.removeEventListener("mousemove", t.mouseMove), document.removeEventListener("mouseup", t.mouseUp), r ? i.cmdManager.receive("dragEnd", {

    event: e,
    icon: o
}) : i.cmdManager.receive("mouseClick", {

event: e,
icon: o
})
}.bind(this), document.addEventListener("mousemove", this.mouseMove), document.addEventListener("mouseup", this.mouseUp)
}
}, {

key: "render",
value: function() {

    return React.createElement("div", {

        style: {

            width: "100%",
            height: "100%",
            cursor: "pointer",
            position: "absolute"
        },
    onClick: this.props.clickhandle,
    onMouseDown: this.onMouseDown,
    onMouseEnter: this.props.mouseenterhandle,
    onMouseLeave: this.props.mouseleavehandle
}, React.createElement("img", {

className: this.props.classes,
src: this.props.dataSrc,
alt: "",
draggable: "false"
}))
}
}])
}(React.Component);
e.exports = u
}
