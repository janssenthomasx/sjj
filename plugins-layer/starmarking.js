/**
 * Module: StarMarking
 * Original ID: 414918
 * Exports: StarMarking
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.StarMarking = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
u = n(678797);

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.StarMarking = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = c(this, t, [e])).state = void 0,
        n.props = void 0,
        n.state = {

            clickIndex: 0,
            hoverIndex: 0
        },
    n.getStar = n.getStar.bind(n),
    n.handleClick = n.handleClick.bind(n),
    n.handleOnMouseEnter = n.handleOnMouseEnter.bind(n),
    n.handleOnMouseOut = n.handleOnMouseOut.bind(n),
    n.changeMarkingScore = n.changeMarkingScore.bind(n),
    n
}
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "handleClick",
        value: function(e) {

            this.setState({

                clickIndex: e
            }), this.changeMarkingScore(e)
    }
}, {

key: "handleOnMouseEnter",
value: function(e) {

    this.setState({

        hoverIndex: e
    })
}
}, {

key: "handleOnMouseOut",
value: function(e) {

    this.setState({

        hoverIndex: 0
    })
}
}, {

key: "changeMarkingScore",
value: function(e) {

    var t = {

        module: this.props.data,
        score: e
    };
this.props.changeMarkingScores(t)
}
}, {

key: "getStar",
value: function() {

    var e = this,
    t = 0   == =  this.state.hoverIndex ? this.state.clickIndex : this.state.hoverIndex,
    n = [];
    return [1, 2, 3, 4, 5].map((function(i) {

        var a = "rgb(237, 181, 70)";
        i > t  &&  (a = "#C9C7C7"), n.push(React.createElement("div", {

            onClick: e.handleClick.bind(e, i)
        }, React.createElement(u.IconfontView, {

        onMouseEnter: e.handleOnMouseEnter.bind(e, i),
        onMouseOut: e.handleOnMouseOut.bind(e),
        showType: "hs_mian_shoucang",
        customStyle: {

            color: a,
            hoverColor: "rgb(255, 183, 57)",
            fontSize: "28px"
        }
})))
})), n
}
}, {

key: "render",
value: function() {

    var e = this.getStar();
    return React.createElement("div", {

        className: "starmarkingentry"
    }, React.createElement("div", {

    className: "functionname"
}, this.props.data), React.createElement("div", {

className: "starcontainer"
}, e))
}
}])
}(React.Component)
}
