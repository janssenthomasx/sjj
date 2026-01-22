/**
 * Module: Pagination
 * Original ID: 668295
 * Exports: Pagination
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Pagination = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = o(n(304883)),
u = n(500992);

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
n(385386);
t.Pagination = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = d(this, t, [e])).state = {

            total: n.props.total,
            offset: n.props.offset,
            items: []
        },
    n.getTotalPageNum = n.getTotalPageNum.bind(n),
    n.getCurrentPageNum = n.getCurrentPageNum.bind(n),
    n.paging = n.paging.bind(n),
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            ResourceManager.injectSVGImage(this.refs.prevPageBtn), ResourceManager.injectSVGImage(this.refs.nextPageBtn)
        }
}, {

key: "UNSAFE_componentWillReceiveProps",
value: function(e) {

    this.setState({

        total: e.total,
        offset: e.offset
    }, (function() {

    var e = Array.from({

        length: this.getTotalPageNum()
    }, (function(e, t) {

    return t + 1
}));
this.paging(this.getTotalPageNum(), this.getCurrentPageNum(), e)
}))
}
}, {

key: "getTotalPageNum",
value: function() {

    return Math.ceil(this.state.total / this.props.limit)
}
}, {

key: "getCurrentPageNum",
value: function() {

    return Math.ceil(this.state.offset / this.props.limit) + 1
}
}, {

key: "paging",
value: function(e, t, n) {

    var o;
    e  <=  0 ? o = [] : e  <=  (arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : 5) ? o = n : t < 4 ? ((o = Array.from({

        length: 4
    }, (function(e, t) {

    return t + 1
}))).push(" ... "), o = o.concat(Array.from({

length: 1
}, (function(t, n) {

return e + n
})))) : t < e - 2 ? ((o = Array.from({

length: 1
}, (function(e, t) {

return t + 1
}))).push(" ... "), (o = o.concat(Array.from({

length: 3
}, (function(e, n) {

return t - 1 + n
})))).push(" ... "), o = o.concat(Array.from({

length: 1
}, (function(t, n) {

return e + n
})))) : t  <=  e  &&  ((o = Array.from({

length: 1
}, (function(e, t) {

return t + 1
}))).push(" ... "), o = o.concat(Array.from({

length: 4
}, (function(t, n) {

return e - 3 + n
})))), this.setState({

items: o
})
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.getTotalPageNum(),
    n = this.getCurrentPageNum();
    return c.default.createElement("div", {

        className: "grid-viewer-pagination"
    }, !!this.state.total  &&  c.default.createElement("div", {

    className: "prev-button".concat(1   == =  n ? " disable" : ""),
    onClick: this.props.jumpToPrevPage
}, c.default.createElement(u.IconfontView, {

customStyle: {

    color: "rgba(255, 255, 255, 0.84)",
    fontSize: "14px"
},
showType: "hs_xiao_danjiantou_zuo"
})), this.state.items.map((function(t) {

return " ... "   == =  t ? c.default.createElement("div", {

    className: "ellipsis-icon"
}, c.default.createElement(u.IconfontView, {

customStyle: {

    color: "rgba(255, 255, 255, 0.84)",
    fontSize: "14px"
},
showType: "hs_mian_gengduo"
})) : t   == =  n ? c.default.createElement("div", {

className: "page-item current",
onClick: e.props.jumpToPage
}, t) : c.default.createElement("div", {

className: "page-item",
onClick: e.props.jumpToPage
}, t)
})), !!this.state.total  &&  c.default.createElement("div", {

className: "next-button".concat(n   == =  t ? " disable" : ""),
onClick: this.props.jumpToNextPage
}, c.default.createElement(u.IconfontView, {

customStyle: {

    color: "rgba(255, 255, 255, 0.84)",
    fontSize: "14px"
},
showType: "hs_xiao_danjiantou_you"
})))
}
}])
}(c.default.Component)
}
