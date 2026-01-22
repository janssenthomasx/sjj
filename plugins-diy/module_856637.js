/**
 * Module: module_856637
 * Original ID: 856637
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

function c(e, t, n) {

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
n(5529);
var u = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = c(this, t, [e]))._changeTipPosition = function() {

            var e = document.getElementsByClassName("pointer-tool-tip-label")[0];
            if (e) {

                var t = window.innerWidth,
                a = window.innerHeight,
                o = e.offsetHeight,
                i = e.offsetWidth;
                n.state.mouseX + n.offsetX + o > t ? e.style.left = "".concat(n.state.mouseX - n.offsetX - 2 * o, "px") : e.style.left = "".concat(n.state.mouseX + n.offsetX, "px"),
                n.state.mouseY + n.offsetY + i > a ? e.style.top = "".concat(n.state.mouseY - n.offsetY - i, "px") : e.style.top = "".concat(n.state.mouseY - n.offsetY, "px")
            }
    },
n._showTipAnimation = function() {

    n.animationTimer  &&  clearTimeout(n.animationTimer);
    var e = document.getElementsByClassName("pointer-tool-tip-label");
    e  &&  e[0]  &&  e[0].setAttribute("class", "pointer-tool-tip-label show-tip pointer-tool-tip-animation"),
    n.animationTimer = setTimeout((function() {

        var e = document.getElementsByClassName("pointer-tool-tip-label");
        e  &&  e[0]  &&  e[0].setAttribute("class", "pointer-tool-tip-label show-tip")
    }), 300)
},
n.state = {

    content: e.data.content,
    mouseX: e.data.mouseX,
    mouseY: e.data.mouseY
},
n.createTimer = void 0,
n.destroyTimer = void 0,
n.animationTimer = void 0,
n.offsetX = 17,
n.offsetY = 15,
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this._changeTipPosition()
        }
}, {

key: "UNSAFE_componentWillReceiveProps",
value: function(e) {

    var t = this;
    this.createTimer  &&  clearTimeout(this.createTimer), this.destroyTimer  &&  clearTimeout(this.destroyTimer), this.createTimer = setTimeout((function() {

        t.setState({

            mouseX: e.data.mouseX,
            mouseY: e.data.mouseY,
            content: e.data.content
        }), t._changeTipPosition(), t._showTipAnimation()
}), 30), this.destroyTimer = setTimeout((function() {

p.destroy()
}), 5e3)
}
}, {

key: "render",
value: function() {

    return React.createElement("div", {

        className: "pointer-tool-tip-label"
    }, this.state.content)
}
}])
}(React.Component),
p = t.default = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e)
    }), null, [{

        key: "create",
        value: function(e) {

            var t, n;
            (n = document.getElementById("pointer-tool-tip-wrap"))  ||  (t = document.getElementsByTagName("body")[0], (n = document.createElement("div")).setAttribute("id", "pointer-tool-tip-wrap"), t.appendChild(n)), ReactDOM.render(React.createElement(u, {

                data: e
            }), n)
    }
}, {

key: "destroy",
value: function() {

    var e = document.getElementById("pointer-tool-tip-wrap");
    e  &&  (ReactDOM.unmountComponentAtNode(e), e.parentNode.removeChild(e))
}
}])
}()
}
